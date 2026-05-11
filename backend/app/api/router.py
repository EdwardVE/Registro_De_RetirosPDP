from fastapi import APIRouter

from app.api.routes.correspondent_routes import router as correspondent_router

from app.api.routes.withdrawal_routes import router as withdrawal_router


api_router = APIRouter()

api_router.include_router(correspondent_router)

api_router.include_router(withdrawal_router)