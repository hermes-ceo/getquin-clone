"""API v1 router."""

from fastapi import APIRouter

api_router = APIRouter()

# Health check
@api_router.get("/health", tags=["health"])
async def health_check() -> dict:
    """API health check endpoint."""
    return {"status": "healthy", "api_version": "v1"}

# Placeholder routes - to be implemented
# @api_router.get("/portfolio", tags=["portfolio"])
# async def get_portfolio():
#     pass

# @api_router.get("/assets", tags=["assets"])
# async def get_assets():
#     pass

# @api_router.get("/transactions", tags=["transactions"])
# async def get_transactions():
#     pass