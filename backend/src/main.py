from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from src.routes.auth_routes import router as auth_router
from src.routes.health_routes import router as health_router
from src.routes.task_routes import router as task_router
from src.config.db import init_db
from src.models.user import User
from src.models.task import Task

app = FastAPI(title="Team Task App API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(
    SessionMiddleware,
    secret_key="dev-secret-key",
)

app.include_router(health_router)
app.include_router(auth_router)
app.include_router(task_router)


@app.on_event("startup")
def on_startup():
    init_db()