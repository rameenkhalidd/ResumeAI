import React from 'react';

export default function ResumeSkills({ skillsFound, missingSkills }) {
  return (
    <div className="premium-card rounded-3xl p-8 w-full bg-white space-y-6">
      {/* Header section with icon */}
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
            Skill Keywords Audit
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            Core Competency Scan
          </p>
        </div>
      </div>

      {/* Grid for Skills Found & Missing Keywords */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills Found */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Skills Found ({skillsFound?.length || 0})
          </h4>
          {skillsFound && skillsFound.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skillsFound.map((skill, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm"
                >
                  <svg className="h-3.5 w-3.5 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-xs italic">No skills extracted from the resume.</p>
          )}
        </div>

        {/* Missing Keywords */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Missing Keywords ({missingSkills?.length || 0})
          </h4>
          {missingSkills && missingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((word, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100/50 cursor-pointer transition-colors shadow-sm"
                >
                  <svg className="h-3.5 w-3.5 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  {word}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-slate-400 text-xs italic">Wow, your resume is fully keyword optimized.</p>
          )}
        </div>
      </div>
    </div>
  );
}
