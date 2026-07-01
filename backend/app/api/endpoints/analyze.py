import logging
from typing import Optional
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, status
from app.services.parser_service import ParserService
from app.services.gemini_service import GeminiService
from app.schemas.analysis import ATSReportSchema

router = APIRouter()
logger = logging.getLogger(__name__)

# Max upload limit (5MB)
MAX_FILE_SIZE = 5 * 1024 * 1024  

@router.post("/analyze", response_model=ATSReportSchema)
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: Optional[str] = Form(None)
):
    """
    Upload a resume file (PDF or DOCX), parse the text, automatically determine
    analysis type (resume_quality or ats_match) based on the presence of a
    job description, and perform the AI audit evaluation.
    """
    filename = file.filename
    if not filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File has no name."
        )

    # Validate file extension
    ext = filename.split(".")[-1].lower()
    if ext not in ["pdf", "docx", "doc"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file format: .{ext}. Only PDF and DOCX files are allowed."
        )

    # Validate file size
    try:
        file_bytes = await file.read(MAX_FILE_SIZE + 1)
        if len(file_bytes) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail="File size exceeds the maximum limit of 5MB."
            )
        
        if not file_bytes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The uploaded file is empty."
            )

        # Parse text from file using a separate worker thread to prevent event-loop blockages
        logger.info(f"Starting text extraction for file: {filename}")
        from anyio import to_thread
        resume_text = await to_thread.run_sync(ParserService.parse_file, filename, file_bytes)
        logger.info(f"Successfully extracted {len(resume_text)} characters of text from {filename}")
        
    except ValueError as ve:
        logger.warning(f"Validation error parsing file {filename}: {ve}")
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(ve)
        )
    except Exception as e:
        logger.error(f"Error parsing file {filename}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error reading or parsing file: {str(e)}"
        )

    # Determine analysis type
    analysis_type = "resume_quality"
    if job_description and job_description.strip():
        analysis_type = "ats_match"
        logger.info(f"Job Description detected. Running analysis mode: {analysis_type}")
    else:
        logger.info(f"No Job Description detected. Running default mode: {analysis_type}")

    # Trigger Gemini Analysis
    try:
        logger.info(f"Sending resume text from {filename} to Gemini Service (Mode: {analysis_type})")
        gemini_service = GeminiService()
        report = gemini_service.analyze_resume(
            resume_text=resume_text,
            analysis_type=analysis_type,
            job_description=job_description
        )
        logger.info(f"Gemini analysis complete for file: {filename} (Mode: {analysis_type})")
        return report
        
    except RuntimeError as re:
        logger.error(f"Gemini Analysis runtime error: {re}")
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=str(re)
        )
    except Exception as e:
        logger.error(f"Failed to analyze resume {filename}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"AI analysis failed: {str(e)}"
        )
