# ResumeAI - AI-Powered Resume Audit & ATS Match Engine

ResumeAI is a full-stack, premium web application designed to evaluate resume quality and analyze compatibility with job descriptions using state-of-the-art Generative AI. 

The platform leverages **Google Gemini 2.5 Flash** with Pydantic structured schemas to perform detailed, multi-layered audits of resume organization, formatting, grammar, action verbs, and quantified achievements. Additionally, it offers optional Job Description matching, identifying matching/missing keywords, skill gaps, and experience/education alignment.

---

## 🚀 Key Features

* **Resume Quality Audit (Primary)**: Always audits the candidate's resume, scoring readability, grammar, action-oriented phrasing, and quantified metrics.
* **Semantic Job Description Validation**: Automatically evaluates JDs for sufficient length and hiring indicator criteria (responsibilities, skills, qualifications) before making expensive AI queries.
* **ATS Match Score (Optional)**: Performs keyword alignment scans, core skill gap audits, and education/experience matching against JDs.
* **Non-Blocking File Ingestion**: Wraps CPU-heavy text extraction for PDFs (PyMuPDF) and Word documents (python-docx) in worker threads to prevent ASGI event loop blocking.
* **Premium Dashboard**: High-fidelity React components utilizing Tailind CSS v4, smooth fadeInUp micro-animations, circular SVG gauges, and granular error banners for network, parsing, or API failures.

---

## 🛠 Tech Stack

* **Backend**: FastAPI (Python), Google GenAI SDK, Pydantic v2 (Validation), PyMuPDF (fitz), python-docx.
* **Frontend**: React.js (Vite), Tailwind CSS v4, Axios (API Client), React Router.
* **AI Engine**: Google Gemini 2.5 Flash (utilizing strict JSON structured outputs).

---

## 📁 Repository Structure

```text
ResumeAI/
├── backend/
│   ├── app/
│   │   ├── api/          # Route handlers and FastAPI endpoints
│   │   ├── core/         # Settings and configurations
│   │   ├── schemas/      # Pydantic data schemas & validation models
│   │   ├── services/     # Gemini service wrapper & text parsers
│   │   └── main.py       # FastAPI application entrypoint
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/   # Modular UI widgets (ScoreCard, ScoreBreakdown, etc.)
│   │   ├── pages/        # Views (Landing, Results, About)
│   │   ├── services/     # Axios client integration
│   │   ├── App.jsx       # Routing configurations
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## ⚙ Setup & Installation

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment**:
   ```bash
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On macOS/Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment Variables**:
   Create a `.env` file in the `backend/` directory:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```

5. **Start the FastAPI Server**:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend API will run at `http://localhost:8000`.

---

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd ../frontend
   ```

2. **Install node dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📡 API Contract (`POST /api/analyze`)

Accepts a multipart form upload containing the resume file and optional job description text.

### Request Payload (FormData)
* `file`: UploadFile (PDF or DOCX, max 5MB).
* `job_description`: string (optional).

### Response Schema (`ATSReportSchema`)
```json
{
  "analysis_type": "ats_match",
  "overall_score": 85,
  "ats_available": true,
  "ats_warning": null,
  "quality_breakdown": {
    "completeness_organization": { "weight_percentage": 20, "score": 90, "explanation": "..." },
    "grammar_language": { "weight_percentage": 20, "score": 85, "explanation": "..." },
    "formatting_readability": { "weight_percentage": 20, "score": 80, "explanation": "..." },
    "action_verbs": { "weight_percentage": 20, "score": 88, "explanation": "..." },
    "quantified_achievements": { "weight_percentage": 20, "score": 87, "explanation": "..." }
  },
  "match_breakdown": {
    "keyword_alignment": { "weight_percentage": 20, "score": 80, "explanation": "..." },
    "skill_match": { "weight_percentage": 20, "score": 85, "explanation": "..." },
    "experience_alignment": { "weight_percentage": 20, "score": 75, "explanation": "..." },
    "education_alignment": { "weight_percentage": 20, "score": 90, "explanation": "..." },
    "formatting_compatibility": { "weight_percentage": 20, "score": 95, "explanation": "..." }
  },
  "overall_summary": "...",
  "resume_sections": {
    "education": true,
    "experience": true,
    "projects": true,
    "skills": true,
    "summary": true
  },
  "skills_found": ["React", "FastAPI", "Python"],
  "grammar_issues": [],
  "formatting_feedback": [],
  "action_verbs_score": 88,
  "quantified_achievement_score": 87,
  "strengths": ["...", "...", "..."],
  "weaknesses": ["...", "...", "..."],
  "recommendations": ["...", "..."],
  "ats_match_details": {
    "overall_match_summary": "...",
    "matching_keywords": ["React", "FastAPI"],
    "missing_keywords": ["Docker"],
    "matching_skills": ["Frontend development"],
    "missing_skills": ["Kubernetes"],
    "experience_match": "...",
    "education_match": "..."
  }
}
```
