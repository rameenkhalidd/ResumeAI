import React, { useState, useCallback } from 'react';

export default function ResumeUpload({ onUpload, loading, loadingText }) {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    if (loading) return;
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, [loading]);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleClear = () => {
    if (loading) return;
    setFile(null);
  };

  const handleAnalyze = () => {
    if (!file || loading) return;
    onUpload(file);
  };

  return (
    <div className="max-w-xl mx-auto w-full px-4">
      <div 
        className={`premium-card rounded-3xl p-10 border-2 border-dashed transition-all duration-300 relative text-center flex flex-col items-center justify-center min-h-[300px]
          ${dragActive ? 'border-blue-600 bg-blue-50/30 scale-[1.01]' : 'border-slate-200 hover:border-blue-400/50 bg-white'}
          ${loading ? 'opacity-90 pointer-events-none' : ''}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          id="resume-file-input" 
          className="hidden" 
          accept=".pdf,.docx" 
          onChange={handleChange}
          disabled={loading}
        />

        {!file ? (
          <>
            <div className="mb-6 p-4.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 shadow-sm transition-transform duration-300 hover:scale-105">
              <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            
            <h3 className="text-xl font-bold tracking-tight text-slate-800 mb-2">
              Drag and drop your resume
            </h3>
            
            <p className="text-slate-400 text-xs mb-6 max-w-xs">
              Supports <strong className="text-slate-600 font-semibold">PDF</strong> or <strong className="text-slate-600 font-semibold">DOCX</strong> formats up to 5MB
            </p>
            
            <label 
              htmlFor="resume-file-input" 
              className="px-5 py-2.5 rounded-lg font-bold text-xs cursor-pointer transition-all border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent shadow-sm hover:shadow-md hover:shadow-blue-500/10"
            >
              Browse Files
            </label>
          </>
        ) : (
          <div className="w-full space-y-6">
            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left max-w-md mx-auto relative shadow-sm">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div className="flex-1 truncate pr-8">
                <p className="font-bold text-slate-800 text-sm truncate">{file.name}</p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!loading && (
                <button 
                  onClick={handleClear}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label="Remove file"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className={`px-6 py-3.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all w-full max-w-xs flex items-center justify-center gap-2 mx-auto
                ${loading ? 'opacity-80 bg-blue-600/90 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>{loadingText || "Analyzing your resume..."}</span>
                </>
              ) : (
                <span>Analyze Resume</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
