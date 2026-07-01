import React from 'react';
import ScoreCard from './ScoreCard';
import ResumeSummary from './ResumeSummary';
import ResumeFeedback from './ResumeFeedback';
import ResumeRecommendations from './ResumeRecommendations';
import ScoreBreakdown from './ScoreBreakdown';

export default function ResumeResults({ report, fileName, onReset }) {
  if (!report) return null;

  // Section presence list config
  const sectionsList = [
    { key: 'summary', label: 'Summary / Profile Objective' },
    { key: 'experience', label: 'Work Experience' },
    { key: 'projects', label: 'Projects Section' },
    { key: 'skills', label: 'Skills Section' },
    { key: 'education', label: 'Education Section' }
  ];

  // Quality metrics map for transparent score breakdown
  const qualityMetrics = [
    { key: 'completeness_organization', label: 'Completeness & Organization' },
    { key: 'grammar_language', label: 'Grammar & Language' },
    { key: 'formatting_readability', label: 'Formatting & Readability' },
    { key: 'action_verbs', label: 'Action Verbs' },
    { key: 'quantified_achievements', label: 'Quantified Achievements' }
  ];

  // Match metrics map for transparent score breakdown
  const matchMetrics = [
    { key: 'keyword_alignment', label: 'Keyword Alignment' },
    { key: 'skill_match', label: 'Skills Alignment' },
    { key: 'experience_alignment', label: 'Experience Match' },
    { key: 'education_alignment', label: 'Education Match' },
    { key: 'formatting_compatibility', label: 'ATS Parsability' }
  ];

  // Compute the overall ATS Match Score from the match breakdown details if present
  const atsMatchScore = report.match_breakdown 
    ? Math.round(
        matchMetrics.reduce((acc, { key }) => {
          const detail = report.match_breakdown[key];
          return acc + (detail ? detail.score * (detail.weight_percentage / 100) : 0);
        }, 0)
      )
    : 0;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 space-y-8 animate-fade-in pb-16">
      {/* Premium Dashboard Header */}
      <div className="premium-card rounded-2xl p-6 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 truncate max-w-xs sm:max-w-md">
              {fileName || 'Analyzed Resume'}
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5 uppercase tracking-wider">
              {report.ats_available ? 'ATS Match & Quality Audit' : 'Resume Quality evaluation'}
            </p>
          </div>
        </div>
        
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all cursor-pointer shadow-sm shrink-0"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L18 8" />
            <path d="M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L6 16" />
          </svg>
          Analyze Another
        </button>
      </div>

      {/* Warning Notice Bar (If job description was provided but insufficient) */}
      {report.ats_warning && (
        <div className="premium-card rounded-2xl p-5 border border-amber-200 bg-amber-50/50 text-amber-800 flex gap-3 text-xs items-start leading-relaxed shadow-sm">
          <svg className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <h4 className="font-extrabold mb-1 uppercase tracking-wider text-[10px]">ATS Match Bypassed</h4>
            <p className="font-light text-slate-600">{report.ats_warning}</p>
          </div>
        </div>
      )}

      {/* SECTION 1: PRIMARY RESUME QUALITY AUDIT */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
          Primary Resume Quality Audit
        </h3>

        {/* Quality Score Card */}
        <ScoreCard 
          score={report.overall_score}
          analysisType="resume_quality"
          overallSummary={report.overall_summary}
        />

        {/* Quality Score Breakdown */}
        {report.quality_breakdown && (
          <ScoreBreakdown 
            title="Score Breakdown Details"
            subtitle="Transparent calculation metrics"
            breakdown={report.quality_breakdown}
            metrics={qualityMetrics}
          />
        )}

        {/* Quality summary & sections presence */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <ResumeSummary summary={report.overall_summary} />

          {/* Sections Audit */}
          <div className="premium-card rounded-3xl p-8 bg-white space-y-6">
            <h3 className="text-zinc-400 tracking-wide uppercase text-xs font-bold">
              Required Sections Audit
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sectionsList.map(({ key, label }) => {
                const isPresent = report.resume_sections?.[key];
                return (
                  <div 
                    key={key} 
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-sm font-semibold
                      ${isPresent 
                        ? 'bg-emerald-50/50 border-emerald-100 text-emerald-700' 
                        : 'bg-red-50/50 border-red-100 text-red-700'}`}
                  >
                    <span className="font-medium text-xs">{label}</span>
                    {isPresent ? (
                      <span className="p-0.5 rounded-full bg-emerald-100 text-emerald-600">
                        <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                    ) : (
                      <span className="p-0.5 rounded-full bg-red-100 text-red-600">
                        <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grammar & formatting feedback grids */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Grammar Issues */}
          <div className="premium-card rounded-3xl p-8 bg-white space-y-4">
            <h3 className="text-zinc-400 tracking-wide uppercase text-xs font-bold">
              Grammar, Spelling & Language Auditing
            </h3>
            {report.grammar_issues && report.grammar_issues.length > 0 ? (
              <div className="space-y-2">
                {report.grammar_issues.map((issue, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-amber-800 bg-amber-50/50 border border-amber-100 p-3 rounded-xl">
                    <svg className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    <span>{issue}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                No spelling, grammar, or phrasing concerns detected.
              </p>
            )}
          </div>

          {/* Formatting Feedback */}
          <div className="premium-card rounded-3xl p-8 bg-white space-y-4">
            <h3 className="text-zinc-400 tracking-wide uppercase text-xs font-bold">
              Formatting & Layout Audit
            </h3>
            {report.formatting_feedback && report.formatting_feedback.length > 0 ? (
              <ul className="space-y-3">
                {report.formatting_feedback.map((tip, i) => (
                  <li key={i} className="flex gap-2.5 text-xs text-slate-600 items-start">
                    <span className="p-0.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 mt-0.5">
                      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </span>
                    <span className="font-light">{tip}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Resume layout structure follows standard formatting policies.
              </p>
            )}
          </div>
        </div>

        {/* Strengths & weaknesses */}
        <ResumeFeedback 
          strengths={report.strengths} 
          weaknesses={report.weaknesses} 
        />
      </div>

      {/* SECTION 2: OPTIONAL ATS MATCH AUDIT ENHANCEMENT */}
      {report.ats_available && report.ats_match_details && (
        <div className="space-y-6 pt-6 border-t border-slate-200">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
            Job Description ATS Match Audit
          </h3>

          {/* ATS Score Card */}
          <ScoreCard 
            score={atsMatchScore}
            analysisType="ats_match"
            overallSummary={report.ats_match_details.overall_match_summary}
          />

          {/* ATS Compatibility Breakdown */}
          {report.match_breakdown && (
            <ScoreBreakdown 
              title="ATS Compatibility Breakdown"
              subtitle="Alignment calculation breakdown"
              breakdown={report.match_breakdown}
              metrics={matchMetrics}
            />
          )}

          {/* Keywords Match Card */}
          <div className="premium-card rounded-3xl p-8 bg-white space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="9" />
                  <rect x="14" y="3" width="7" height="5" />
                  <rect x="14" y="12" width="7" height="9" />
                  <rect x="3" y="16" width="7" height="5" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
                  Keywords Comparison Scan
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                  ATS Keyword matching & density
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Matching Keywords */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Matching Keywords ({report.ats_match_details.matching_keywords?.length || 0})
                </h4>
                {report.ats_match_details.matching_keywords && report.ats_match_details.matching_keywords.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {report.ats_match_details.matching_keywords.map((kw, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
                        <svg className="h-3.5 w-3.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic">No matching keywords found in the resume.</p>
                )}
              </div>

              {/* Missing Keywords */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  Missing Keywords ({report.ats_match_details.missing_keywords?.length || 0})
                </h4>
                {report.ats_match_details.missing_keywords && report.ats_match_details.missing_keywords.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {report.ats_match_details.missing_keywords.map((kw, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 shadow-sm">
                        <svg className="h-3.5 w-3.5 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic">All key JD keywords are present in your resume.</p>
                )}
              </div>
            </div>
          </div>

          {/* Skills Match Card */}
          <div className="premium-card rounded-3xl p-8 bg-white space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="9" />
                  <rect x="14" y="3" width="7" height="5" />
                  <rect x="14" y="12" width="7" height="9" />
                  <rect x="3" y="16" width="7" height="5" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
                  Technical & Core Skills Audit
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                  Skill gaps vs Job Description
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Matching Skills */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Matching Skills ({report.ats_match_details.matching_skills?.length || 0})
                </h4>
                {report.ats_match_details.matching_skills && report.ats_match_details.matching_skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {report.ats_match_details.matching_skills.map((skill, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
                        <svg className="h-3.5 w-3.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic">No matching skills found in the resume.</p>
                )}
              </div>

              {/* Missing Skills */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  Missing Skills ({report.ats_match_details.missing_skills?.length || 0})
                </h4>
                {report.ats_match_details.missing_skills && report.ats_match_details.missing_skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {report.ats_match_details.missing_skills.map((skill, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 shadow-sm">
                        <svg className="h-3.5 w-3.5 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic">All key JD required skills are present in your resume.</p>
                )}
              </div>
            </div>
          </div>

          {/* Experience and Education Match Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Experience Match */}
            <div className="premium-card rounded-3xl p-8 bg-white space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Experience Match Details
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {report.ats_match_details.experience_match}
              </p>
            </div>

            {/* Education Match */}
            <div className="premium-card rounded-3xl p-8 bg-white space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Education Match Details
                  </h4>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                {report.ats_match_details.education_match}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: RECOMMENDATIONS */}
      <div className="pt-6 border-t border-slate-200">
        <ResumeRecommendations recommendations={report.recommendations} />
      </div>
    </div>
  );
}
