from fastapi import FastAPI

from app.api.router import api_router

app = FastAPI(
    title="Registro de Retiros PDP API",
)

app.include_router(api_router)


@app.get("/")
def root():
    return {
        "message": "Server running"
    }