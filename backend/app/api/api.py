from fastapi import APIRouter
from app.api.endpoints import health, analyze

api_router = APIRouter()

# Include endpoint routes
api_router.include_router(health.router, tags=["health"])
api_router.include_router(analyze.router, prefix="/api", tags=["analyze"])
