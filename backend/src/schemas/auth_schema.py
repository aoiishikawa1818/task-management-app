from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str


class MeResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str


class LogoutResponse(BaseModel):
    message: str