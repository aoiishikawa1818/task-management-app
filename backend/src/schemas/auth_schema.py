from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class AuthUserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str


class LoginResponse(AuthUserResponse):
    pass


class MeResponse(AuthUserResponse):
    pass


class LogoutResponse(BaseModel):
    message: str