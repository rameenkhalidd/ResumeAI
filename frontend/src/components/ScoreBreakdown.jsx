import React from 'react';

export default function ScoreBreakdown({ title, subtitle, breakdown, metrics }) {
  if (!breakdown || !metrics) return null;

  const getScoreColor = (val) => {
    if (val >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (val >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (val >= 60) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  return (
    <div className="space-y-4 w-full">
      {/* Title & Icon Header */}
      <div className="premium-card rounded-2xl p-6 bg-white flex items-center gap-2.5">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
            {title}
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Grid of score breakdown detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map(({ key, label }) => {
          const detail = breakdown[key];
          if (!detail) return null;
          const colorClasses = getScoreColor(detail.score);
          
          return (
            <div 
              key={key} 
              className="premium-card rounded-2xl p-5 bg-white border border-slate-200/80 space-y-3 hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* Highlight strip on card hover */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="font-bold text-slate-800 text-sm block">{label}</span>
                  <span className="text-[11px] text-slate-400 font-bold block">
                    Weight in Final Score: {detail.weight_percentage}%
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-extrabold border shrink-0 ${colorClasses}`}>
                  {detail.score} <span className="text-[10px] opacity-70">/ 100</span>
                </span>
              </div>
              
              <p className="text-xs text-slate-500 leading-relaxed font-light mt-2 border-t border-slate-100 pt-2">
                {detail.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
