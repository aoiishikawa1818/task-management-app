from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware
from src.routes.auth_routes import router as auth_router
from src.routes.health_routes import router as health_router

app = FastAPI(title="Team Task App API")

app.add_middleware(
    SessionMiddleware,
    secret_key="dev-secret-key",
)

app.include_router(health_router)
app.include_router(auth_router)