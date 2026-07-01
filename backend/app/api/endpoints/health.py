from fastapi import APIRouter
from app.core.config import settings

router = APIRouter()

@router.get("/health")
def health_check():
    """
    Check API health and status of Gemini configuration.
    """
    has_api_key = bool(settings.GEMINI_API_KEY.strip())
    return {
        "status": "healthy",
        "project": settings.PROJECT_NAME,
        "gemini_configured": has_api_key
    }
