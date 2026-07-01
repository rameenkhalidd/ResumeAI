import json
import logging
from typing import Optional
from google import genai
from google.genai import types
from google.genai.errors import APIError

from app.core.config import settings
from app.schemas.analysis import ATSReportSchema

logger = logging.getLogger(__name__)

def validate_job_description(jd: Optional[str]) -> tuple[bool, Optional[str]]:
    """
    Validates whether the provided Job Description is sufficient for an ATS comparison.
    Checks length and the presence of meaningful hiring requirements.
    """
    if not jd or not jd.strip():
        return False, None

    cleaned = jd.strip()
    words = cleaned.split()

    # 1. Word count check (minimum 50 words to represent a meaningful description)
    if len(words) < 50:
        return False, (
            "The provided Job Description is too brief for an accurate ATS comparison. "
            "Please paste the complete job description to receive ATS-specific insights."
        )

    # 2. Key indicator terms check (responsibilities, skills, qualifications, experience, education)
    hiring_indicators = [
        "responsibilit", "duti", "role", "key", "skill", "technolog", 
        "qualification", "experience", "education", "degree", "requirement", "prerequisite"
    ]
    has_meaningful_reqs = any(indicator in cleaned.lower() for indicator in hiring_indicators)
    if not has_meaningful_reqs:
        return False, (
            "The provided Job Description does not appear to contain meaningful requirements "
            "(such as responsibilities, skills, or qualifications). Please paste the complete "
            "job description to receive ATS-specific insights."
        )

    return True, None


class GeminiService:
    def __init__(self):
        api_key = settings.GEMINI_API_KEY.strip() if settings.GEMINI_API_KEY else None
        try:
            if api_key:
                self.client = genai.Client(api_key=api_key)
            else:
                self.client = genai.Client()
        except Exception as e:
            logger.error(f"Failed to initialize Gemini Client: {e}")
            self.client = None

    def analyze_resume(
        self,
        resume_text: str,
        analysis_type: str,
        job_description: Optional[str] = None
    ) -> ATSReportSchema:
        """
        Analyze resume text using gemini-2.5-flash and return a structured report.
        Always runs Resume Quality analysis. If job description is present and sufficient,
        runs ATS Match analysis in addition.
        """
        if not self.client:
            try:
                self.client = genai.Client()
            except Exception as e:
                raise RuntimeError(
                    "Gemini Client is not initialized. Please ensure GEMINI_API_KEY is set in your environment."
                )

        # Validate Job Description and determine execution mode
        is_valid_jd, warning_msg = validate_job_description(job_description)
        ats_available = is_valid_jd
        ats_warning = warning_msg
        actual_analysis_type = "ats_match" if ats_available else "resume_quality"

        logger.info(f"Analysis Type determined: {actual_analysis_type} (ats_available: {ats_available})")

        # Generate custom prompt based on actual_analysis_type
        if actual_analysis_type == "ats_match":
            prompt = f"""
You are an expert recruiter and Applicant Tracking System (ATS) optimization specialist.
Perform a detailed dual-mode review containing:
1. A primary Resume Quality Review (general writing, organization, and completeness of the candidate's resume).
2. A secondary ATS Match Review (alignment comparison of Candidate's Resume against the provided Job Description).

Resume Content:
---
{resume_text}
---

Job Description:
---
{job_description}
---

Your response MUST match the schema requirements. Provide accurate scores and detailed feedback:
1. Set "analysis_type" to "ats_match".
2. Set "overall_score" representing the overall general Resume Quality score (0-100) calculated from quality_breakdown.
3. Populate "quality_breakdown" with exact weights, scores (0-100), and explanations for:
    - completeness_organization
    - grammar_language
    - formatting_readability
    - action_verbs
    - quantified_achievements
4. Populate "match_breakdown" with exact weights, scores (0-100), and explanations for:
    - keyword_alignment
    - skill_match
    - experience_alignment
    - education_alignment
    - formatting_compatibility
5. Populate "ats_match_details" containing:
    - overall_match_summary: high-level evaluation of alignment to the JD. If there is insufficient information to evaluate match accuracy, state it explicitly here instead of guessing.
    - matching_keywords: shared technical keywords found in both resume and JD. Prioritize technical keywords and role-specific technologies. Do NOT include generic words like "software", "development", "solutions", or "applications".
    - missing_keywords: key technical keywords present in JD but missing in resume. Prioritize technical keywords and role-specific technologies. Do NOT include generic words like "software", "development", "solutions", or "applications".
    - matching_skills: shared technical and soft skills found in both resume and JD. Prioritize role-specific technologies and concrete skills.
    - missing_skills: required technical skills in JD but missing in resume. Prioritize role-specific technologies and concrete skills.
    - experience_match: comparison details regarding years, roles, and depth. If insufficient info exists in the JD, explicitly state that comparison cannot be completed accurately instead of guessing.
    - education_match: comparison details regarding degrees and qualifications. If insufficient info exists in the JD, explicitly state that comparison cannot be completed accurately instead of guessing.
6. Populate all general critique fields: overall_summary, resume_sections (checklist of sections found), skills_found, grammar_issues, formatting_feedback, action_verbs_score, quantified_achievement_score, strengths, weaknesses, and recommendations.
"""
        else:
            prompt = f"""
You are an expert recruiter and resume coach.
Perform a detailed Resume Quality Review to evaluate the overall writing quality, organization, and formatting of the candidate's resume.

Resume Content:
---
{resume_text}
---

Your response MUST match the schema requirements. Provide accurate scores and detailed feedback:
1. Set "analysis_type" to "resume_quality".
2. Calculate "overall_score" representing the overall quality score (0-100).
3. Populate "quality_breakdown" with exact weights, scores (0-100), and explanations for:
    - completeness_organization
    - grammar_language
    - formatting_readability
    - action_verbs
    - quantified_achievements
   Set "match_breakdown" and "ats_match_details" to null.
4. Populate all general critique fields:
    - overall_summary: general executive critique of the resume structure and writing.
    - resume_sections: checklist of required sections present.
    - skills_found: skills/keywords extracted from the text.
    - grammar_issues: spelling, typos, syntax issues.
    - formatting_feedback: layout, white space, and alignment details.
    - action_verbs_score (0-100)
    - quantified_achievement_score (0-100)
    - strengths: top 3 strengths.
    - weaknesses: top 3 weaknesses.
    - recommendations: prioritized checklists of updates.
"""

        try:
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=ATSReportSchema,
                    temperature=0.2,
                )
            )
            
            raw_text = response.text
            if not raw_text:
                raise ValueError("Received empty response from Gemini API.")
            
            # Clean potential markdown wrapping if present
            cleaned_text = raw_text.strip()
            if cleaned_text.startswith("```json"):
                cleaned_text = cleaned_text[7:]
            if cleaned_text.endswith("```"):
                cleaned_text = cleaned_text[:-3]
            cleaned_text = cleaned_text.strip()
            
            # Parse JSON
            try:
                report_data = json.loads(cleaned_text)
            except json.JSONDecodeError as json_err:
                logger.error(f"Failed to parse Gemini output as JSON. Raw: {raw_text}. Error: {json_err}")
                raise RuntimeError("Gemini API response was malformed and could not be decoded as JSON.")
            
            # Inject validation states calculated locally
            report_data['ats_available'] = ats_available
            report_data['ats_warning'] = ats_warning

            # Validate JSON against Pydantic schema
            from pydantic import ValidationError
            try:
                validated_report = ATSReportSchema.model_validate(report_data)
                
                # Enforce exact mathematical correctness for the quality overall_score
                if validated_report.quality_breakdown:
                    qb = validated_report.quality_breakdown
                    weighted_sum = (
                        qb.completeness_organization.score * (qb.completeness_organization.weight_percentage / 100.0) +
                        qb.grammar_language.score * (qb.grammar_language.weight_percentage / 100.0) +
                        qb.formatting_readability.score * (qb.formatting_readability.weight_percentage / 100.0) +
                        qb.action_verbs.score * (qb.action_verbs.weight_percentage / 100.0) +
                        qb.quantified_achievements.score * (qb.quantified_achievements.weight_percentage / 100.0)
                    )
                    validated_report.overall_score = round(weighted_sum)

                return validated_report
            except ValidationError as val_err:
                logger.error(f"Pydantic Validation Error on Gemini response: {val_err}. Data: {report_data}")
                raise RuntimeError(f"AI response validation failed. The returned structure did not conform to specifications.")

        except APIError as api_err:
            logger.error(f"Gemini API Error: {api_err}")
            raise RuntimeError(f"Gemini API returned an error: {api_err.message}")
        except Exception as e:
            if isinstance(e, RuntimeError):
                raise e
            logger.error(f"Unexpected error in Gemini Service: {e}")
            raise RuntimeError(f"Resume analysis failed: {str(e)}")
