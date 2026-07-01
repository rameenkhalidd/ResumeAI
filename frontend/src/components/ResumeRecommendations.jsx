import React from 'react';

export default function ResumeRecommendations({ recommendations }) {
  return (
    <div className="w-full space-y-6">
      {/* Header card for the section */}
      <div className="premium-card rounded-2xl p-6 bg-white flex items-center gap-2.5">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.663 17h4.673M12 3v1m6.364.364l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
            Actionable Recommendations
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            Step-by-step optimization path
          </p>
        </div>
      </div>

      {/* Individual recommendation cards */}
      {recommendations && recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, i) => (
            <div 
              key={i} 
              className="premium-card rounded-2xl p-6 bg-white border border-slate-200/80 flex gap-4 hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* Vertical left border accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Step indicator */}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-black text-xs shrink-0 select-none">
                {i + 1}
              </div>

              {/* Content */}
              <p className="text-slate-600 text-sm leading-relaxed font-light pt-0.5">
                {rec}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="premium-card rounded-2xl p-6 text-center text-slate-400 text-xs italic bg-white">
          No recommendations provided. Your resume is good!
        </div>
      )}
    </div>
  );
}
