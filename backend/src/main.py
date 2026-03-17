from fastapi import FastAPI
from src.routes.health_routes import router as health_router
from src.config.db import init_db
from src.models.user import User
from src.models.task import Task

app = FastAPI(title="Team Task App API")

app.include_router(health_router)

@app.on_event("startup")
def on_startup():
    init_db()