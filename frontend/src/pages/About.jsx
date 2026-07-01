import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-blue-500/5 to-transparent blur-3xl pointer-events-none" />

      {/* Modern Navbar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm relative z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-blue-600">
              ResumeAI
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm font-semibold text-slate-600">
            {/* Features link navigates back to landing and targets #features */}
            <Link to="/?scroll=features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link to="/about" className="text-blue-600 transition-colors">About</Link>
            <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm shadow-blue-500/10 cursor-pointer">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* About Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-12 relative z-10 animate-fade-in">
        {/* Intro */}
        <div className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            About <span className="text-blue-600">ResumeAI</span>
          </h1>
          <p className="text-slate-500 text-base leading-relaxed max-w-2xl font-light">
            An advanced Applicant Tracking System (ATS) optimization assistant designed to streamline your job search and boost callback rates.
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Project Purpose */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">Project Overview & Purpose</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              ResumeAI was built to bridge the gap between candidates and automated recruitment screening procedures. Most modern corporations employ ATS keyword filters that discard qualified candidates due to layout fragmentation or missing key industry phrases. ResumeAI parses documents, audits structure, and highlights corrections to maximize match rates.
            </p>
          </div>

          {/* AI Mechanics */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">How the AI Analysis Works</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              Once text is extracted, it is fed to Google Gemini 2.5 Flash using Structured Outputs. The model executes a multi-dimensional analysis reviewing active verbs, grammar typos, format inconsistencies, missing skills, and achievement metrics, ensuring the response matches the expected validator schema.
            </p>
          </div>
        </div>

        {/* Tech Stack & Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Technology Stack */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">Technology Stack</h3>
            <ul className="space-y-2 text-slate-500 text-sm font-light">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /><strong>Frontend</strong>: React (Vite) + Tailwind CSS v4</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /><strong>Backend</strong>: FastAPI (Python)</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /><strong>AI Model</strong>: Google Gemini API (gemini-2.5-flash)</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" /><strong>File Parsers</strong>: PyMuPDF (PDF) & python-docx (DOCX)</li>
            </ul>
          </div>

          {/* Core Features */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">Core Features</h3>
            <ul className="space-y-2 text-slate-500 text-sm font-light">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Instant circular ATS match score generation</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Competency scan displaying missing keywords</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Formatting diagnostics and typo identification</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Actionable recommendations checklists</li>
            </ul>
          </div>
        </div>

        {/* Developer & Roadmap details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Developer Information */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">Developer Information</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              ResumeAI is designed and maintained by professional software engineers focused on bridging generative AI workflows with everyday utility. Built with clean, decoupled architecture rules ensuring maintainability.
            </p>
          </div>

          {/* Future Improvements */}
          <div className="premium-card rounded-2xl p-6 bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 tracking-wide uppercase text-xs">Future Improvements</h3>
            <ul className="space-y-2 text-slate-500 text-sm font-light">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Tailored job role resume matching</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Interactive AI resume editor and rewriter</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />Export optimized formats directly</li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 font-medium relative z-10 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with 💙 for professional growth.
          </p>
        </div>
      </footer>
    </div>
  );
}
