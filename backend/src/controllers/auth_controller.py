from fastapi import HTTPException, Request
from src.schemas.auth_schema import (
    LoginRequest,
    LoginResponse,
    LogoutResponse,
    MeResponse,
)
from src.services.auth_service import (
    get_current_user,
    login_user,
)


def login_controller(http_request: Request, request: LoginRequest):
    result = login_user(request.email, request.password)

    if result is None:
        raise HTTPException(status_code=401, detail="invalid credentials")

    http_request.session["user_id"] = result["id"]

    return LoginResponse(
        id=result["id"],
        name=result["name"],
        email=result["email"],
        role=result["role"],
    )


def logout_controller(http_request: Request):
    http_request.session.pop("user_id", None)
    return LogoutResponse(message="logged out")


def get_me_controller(http_request: Request):
    user_id = http_request.session.get("user_id")

    if user_id is None:
        raise HTTPException(status_code=401, detail="authentication required")

    user = get_current_user(user_id)

    if user is None:
        http_request.session.pop("user_id", None)
        raise HTTPException(status_code=401, detail="user not found")

    return MeResponse(
        id=user["id"],
        name=user["name"],
        email=user["email"],
        role=user["role"],
    )