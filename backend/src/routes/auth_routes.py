from fastapi import APIRouter, Request
from src.controllers.auth_controller import (
    get_me_controller,
    login_controller,
    logout_controller,
)
from src.schemas.auth_schema import LoginRequest

router = APIRouter()


@router.post("/login")
def login(http_request: Request, request: LoginRequest):
    return login_controller(http_request, request)


@router.post("/logout")
def logout(http_request: Request):
    return logout_controller(http_request)


@router.get("/me")
def get_me(http_request: Request):
    return get_me_controller(http_request)