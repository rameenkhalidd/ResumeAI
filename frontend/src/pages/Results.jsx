import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import ResumeResults from '../components/ResumeResults';

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const report = state?.report;
  const fileName = state?.fileName;

  // Redirect to landing if accessed directly without report data
  useEffect(() => {
    if (!report) {
      navigate('/', { replace: true });
    }
  }, [report, navigate]);

  const handleReset = () => {
    navigate('/', { replace: true });
  };

  if (!report) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 relative overflow-hidden">
      {/* Premium Decorative Glow */}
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
            {/* Features link navigates back to landing and triggers features scroll */}
            <Link to="/?scroll=features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm shadow-blue-500/10 cursor-pointer">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Responsive Container wrapper */}
      <main className="flex-1 py-12 relative z-10">
        <ResumeResults report={report} fileName={fileName} onReset={handleReset} />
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
