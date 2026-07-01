import React from 'react';

export default function ResumeFeedback({ strengths, weaknesses }) {
  return (
    <div className="premium-card rounded-3xl p-8 w-full bg-white space-y-6">
      {/* Header section with icon */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
            Strengths & Weaknesses
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            AI Quality Audit
          </p>
        </div>
      </div>

      {/* Lists Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Strengths List */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-emerald-700 flex items-center gap-2">
            <span className="p-0.5 rounded-full bg-emerald-100 text-emerald-600">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Key Strengths
          </h4>
          
          {strengths && strengths.length > 0 ? (
            <ul className="space-y-3">
              {strengths.map((strength, i) => (
                <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm leading-relaxed font-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 text-xs italic">No strengths highlighted.</p>
          )}
        </div>

        {/* Weaknesses List */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-red-700 flex items-center gap-2">
            <span className="p-0.5 rounded-full bg-red-100 text-red-600">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </span>
            Areas for Improvement
          </h4>

          {weaknesses && weaknesses.length > 0 ? (
            <ul className="space-y-3">
              {weaknesses.map((weakness, i) => (
                <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm leading-relaxed font-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 text-xs italic">No weaknesses highlighted.</p>
          )}
        </div>
      </div>
    </div>
  );
}
