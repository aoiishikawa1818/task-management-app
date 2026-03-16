from fastapi import FastAPI
from src.routes.health_routes import router as health_router

app = FastAPI(title="Team Task App API")

app.include_router(health_router)