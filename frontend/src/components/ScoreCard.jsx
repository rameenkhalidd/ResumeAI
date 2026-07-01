import React from 'react';

export default function ScoreCard({ score, analysisType, analysis_type }) {
  const radius = 70;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const isMatch = (analysisType || analysis_type) === 'ats_match';
  const label = isMatch ? 'ATS Match Score' : 'Resume Quality Score';

  const getStatusLabel = (val) => {
    if (val >= 90) return { text: 'Excellent', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (val >= 75) return { text: 'Good', color: 'bg-blue-50 text-blue-700 border-blue-200' };
    if (val >= 60) return { text: 'Needs Improvement', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    return { text: 'Critical', color: 'bg-red-50 text-red-700 border-red-200' };
  };

  const status = getStatusLabel(score);

  return (
    <div className="premium-card rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-8 w-full">
      {/* Circular Progress Indicator */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
          {/* Base circle background */}
          <circle
            stroke="#f1f5f9"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Active progress indicator circle */}
          <circle
            stroke="#2563eb"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        {/* Score overlay */}
        <div className="absolute text-center">
          <span className="text-4xl font-black text-slate-800">{score}</span>
          <span className="text-slate-400 text-xs block font-bold">/ 100</span>
        </div>
      </div>

      {/* Info & Score Details */}
      <div className="text-center sm:text-left space-y-3 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
          <h3 className="text-lg font-bold text-slate-800">{label}</h3>
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${status.color} uppercase tracking-wider`}>
            {status.text}
          </span>
        </div>
        
        <p className="text-slate-500 text-sm leading-relaxed max-w-md">
          {score >= 90
            ? 'Excellent! Your resume exhibits correct structural headings, keywords, and action items matching modern scanning software.'
            : score >= 75
            ? 'Good. You have solid experience and sections present, but you are missing key industry keywords or action-oriented phrases.'
            : score >= 60
            ? 'Needs Improvement. Your resume structure contains sections or formatting styles that might benefit from adjustments.'
            : 'Critical. Your resume lacks major formatting or structural standards that automated parsing software requires.'}
        </p>
      </div>
    </div>
  );
}
