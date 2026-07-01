import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import ResumeUpload from '../components/ResumeUpload';
import { fn_analyze_resume } from '../services/api';

export default function Landing() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Scroll to features section on load if searchParam scroll=features is present
  useEffect(() => {
    const scrollTarget = searchParams.get('scroll');
    if (scrollTarget === 'features') {
      const element = document.getElementById('features');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [searchParams]);

  const handleUpload = async (file) => {
    setError(null);
    if (!file) {
      setError("No file selected.");
      return;
    }

    const ext = file.name.split('.').pop().toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx') {
      setError("Unsupported file type. Please upload a PDF (.pdf) or Word Document (.docx).");
      return;
    }

    if (file.size === 0) {
      setError("Empty file. The selected file contains no readable content.");
      return;
    }

    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setError("File is too large. The maximum upload size is 5MB.");
      return;
    }

    setLoading(true);
    try {
      const data = await fn_analyze_resume(file, jobDescription);
      // Navigate to results page passing data via routing state
      navigate('/results', { state: { report: data, fileName: file.name } });
    } catch (err) {
      console.error(err);
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError("Network Error: Could not connect to the backend server. Please verify that the FastAPI backend is running at http://127.0.0.1:8000.");
      } else if (err.response) {
        const detail = err.response.data?.detail || "";
        
        if (typeof detail === 'string') {
          if (detail.includes("Gemini API returned an error")) {
            setError("Gemini API Error: The AI analysis engine returned an error. Please verify that your Gemini API Key in the backend .env configuration is valid and active.");
          } else if (detail.includes("malformed") || detail.includes("could not be decoded as JSON") || detail.includes("validation failed")) {
            setError("Invalid JSON Error: The AI service returned a response that did not conform to the expected format. Please try analyzing your resume again.");
          } else if (detail.includes("empty") || detail.includes("contains no readable text")) {
            setError("Empty Resume Error: The uploaded document has no readable text. If this is a scanned document, please convert it to searchable text first.");
          } else {
            setError(detail || "Backend Error: The server encountered an issue auditing your resume.");
          }
        } else {
          setError("Server Error: An unexpected error occurred while communicating with the backend.");
        }
      } else {
        setError(err.message || "An unexpected error occurred during resume analysis.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 relative overflow-hidden">
      {/* Premium Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-blue-500/5 to-transparent blur-3xl pointer-events-none" />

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
            {/* Scroll smoothly on landing page */}
            <a href="#features" onClick={(e) => {
              e.preventDefault();
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }} className="hover:text-blue-600 transition-colors">Features</a>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all shadow-sm shadow-blue-500/10 cursor-pointer">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Centered Responsive Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-16 flex flex-col justify-center items-center gap-12 relative z-10">
        <div className="max-w-3xl text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100 shadow-sm">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
            Next Generation ATS Audit Engine
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Optimize Your Resume for <span className="text-blue-600">Industry Success</span>
          </h1>
          <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-xl mx-auto font-light">
            Upload your resume to perform a detailed ATS parsability audit, format diagnostic, and receive structured optimization suggestions in real-time.
          </p>
        </div>

        {/* Resume Upload Panel */}
        <ResumeUpload 
          onUpload={handleUpload} 
          loading={loading} 
          loadingText={jobDescription && jobDescription.trim() 
            ? "Comparing your resume with the Job Description..." 
            : "Analyzing your resume..."} 
        />

        {/* Job Description Textarea */}
        <div className="max-w-xl w-full px-4 space-y-2">
          <label htmlFor="job-description-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
            Job Description (Optional)
          </label>
          <textarea
            id="job-description-input"
            rows="5"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={loading}
            placeholder="Paste a Job Description to receive an ATS Match Score. Leave empty for a general Resume Quality Review."
            className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all shadow-sm placeholder:text-slate-400 font-light"
          />
        </div>

        {/* Error Message banner */}
        {error && (
          <div className="max-w-xl w-full px-4">
            <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 flex gap-3 text-sm items-center">
              <svg className="h-5 w-5 text-red-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Premium Features Highlight Cards */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl pt-8 border-t border-slate-200/80 scroll-mt-20">
          <div className="bg-white border border-slate-200/80 p-5.5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-3">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="22" y1="12" x2="18" y2="12" />
                <line x1="6" y1="12" x2="2" y2="12" />
                <line x1="12" y1="6" x2="12" y2="2" />
                <line x1="12" y1="22" x2="12" y2="18" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">ATS Parser Diagnostic</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Analyze how well automated parsing crawlers read your layout, fonts, and headers.</p>
          </div>

          <div className="bg-white border border-slate-200/80 p-5.5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-3">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">Grammar & Formatting Audit</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Pinpoint grammatical issues, structural gaps, repetitive terminology, and generic clichés.</p>
          </div>

          <div className="bg-white border border-slate-200/80 p-5.5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-3">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">Quantified Impact Scores</h4>
            <p className="text-xs text-slate-400 leading-relaxed">Evaluate achievement rates, action verb usage, and missing high-impact industry terms.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer id="about" className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500 font-medium relative z-10">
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
