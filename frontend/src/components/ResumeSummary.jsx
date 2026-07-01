import React from 'react';

export default function ResumeSummary({ summary }) {
  return (
    <div className="premium-card rounded-3xl p-8 w-full bg-white space-y-4">
      {/* Header section with icon */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <line x1="10" y1="9" x2="9" y2="9" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 tracking-wide uppercase text-xs">
            Executive Summary
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            AI Profile Overview
          </p>
        </div>
      </div>

      {/* Body content */}
      <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-light">
        {summary || "No executive summary parsed from the resume."}
      </div>
    </div>
  );
}
