from typing import List, Optional
from pydantic import BaseModel, Field

class ResumeSectionsPresence(BaseModel):
    education: bool = Field(..., description="True if education details are present in the resume")
    experience: bool = Field(..., description="True if professional work experience details are present")
    projects: bool = Field(..., description="True if personal or academic projects are highlighted")
    skills: bool = Field(..., description="True if a technical/soft skills section exists")
    summary: bool = Field(..., description="True if a professional summary or objective statement exists")

class ScoreBreakdownDetail(BaseModel):
    weight_percentage: int = Field(..., description="Weight of this criterion in the final score (0-100)", ge=0, le=100)
    score: int = Field(..., description="Score awarded for this criterion (0-100)", ge=0, le=100)
    explanation: str = Field(..., description="Brief justification explaining the score")

class ResumeQualityBreakdown(BaseModel):
    completeness_organization: ScoreBreakdownDetail = Field(..., description="Evaluation of required resume sections presence")
    grammar_language: ScoreBreakdownDetail = Field(..., description="Spelling, typos, and phrasing quality")
    formatting_readability: ScoreBreakdownDetail = Field(..., description="Layout, font consistency, and design readability")
    action_verbs: ScoreBreakdownDetail = Field(..., description="Presence and strength of active verbs")
    quantified_achievements: ScoreBreakdownDetail = Field(..., description="Quantity and quality of metrics-driven results")

class ATSMatchBreakdown(BaseModel):
    keyword_alignment: ScoreBreakdownDetail = Field(..., description="Match density of industry keywords in Job Description")
    skill_match: ScoreBreakdownDetail = Field(..., description="Relevance of technical and soft skills to the JD requirements")
    experience_alignment: ScoreBreakdownDetail = Field(..., description="Comparison of candidate's career details to the JD expectations")
    education_alignment: ScoreBreakdownDetail = Field(..., description="Comparison of candidate's credentials to JD prerequisites")
    formatting_compatibility: ScoreBreakdownDetail = Field(..., description="Formatting check to ensure structural compatibility with ATS crawlers")

class ATSMatchDetails(BaseModel):
    overall_match_summary: str = Field(..., description="High-level evaluation of alignment to the JD")
    matching_keywords: List[str] = Field(..., description="Shared keywords found in both resume and JD")
    missing_keywords: List[str] = Field(..., description="Keywords present in JD but missing in resume")
    matching_skills: List[str] = Field(..., description="Shared skills found in both resume and JD")
    missing_skills: List[str] = Field(..., description="Required skills in JD but missing in resume")
    experience_match: str = Field(..., description="Comparison details regarding years, roles, and depth of work experience")
    education_match: str = Field(..., description="Comparison details regarding degrees, majors, and credentials")

class ATSReportSchema(BaseModel):
    analysis_type: str = Field(..., description="The type of analysis executed ('resume_quality' or 'ats_match')")
    overall_score: int = Field(..., description="Overall calculated score (0-100)", ge=0, le=100)
    
    # Custom score breakdowns based on mode
    quality_breakdown: ResumeQualityBreakdown = Field(..., description="Score breakdown details for Resume Quality Review (always returned)")
    match_breakdown: Optional[ATSMatchBreakdown] = Field(None, description="Score breakdown details for ATS Match Review (only populated when ats_available is True)")
    
    # ATS Availability states
    ats_available: bool = Field(..., description="True if ATS comparison details were successfully populated")
    ats_warning: Optional[str] = Field(None, description="Warning message if the job description was insufficient for analysis")

    # General / Resume Quality details (always returned)
    overall_summary: str = Field(..., description="General executive critique of the resume")
    resume_sections: ResumeSectionsPresence = Field(..., description="Checklist of sections found")
    skills_found: List[str] = Field(..., description="Keywords/skills extracted from the text")
    grammar_issues: List[str] = Field(..., description="Spelling, syntax, and writing feedback")
    formatting_feedback: List[str] = Field(..., description="Formatting, alignment, margins, and whitespace feedback")
    action_verbs_score: int = Field(..., description="Specific action verb strength (0-100)", ge=0, le=100)
    quantified_achievement_score: int = Field(..., description="Quantified metrics quality (0-100)", ge=0, le=100)
    strengths: List[str] = Field(..., description="List of top 3 strengths")
    weaknesses: List[str] = Field(..., description="List of top 3 weaknesses")
    recommendations: List[str] = Field(..., description="Prioritized recommendations checklist")
    
    # ATS Match details (only filled if analysis_type is 'ats_match')
    ats_match_details: Optional[ATSMatchDetails] = Field(None, description="Detailed alignment review against Job Description")
