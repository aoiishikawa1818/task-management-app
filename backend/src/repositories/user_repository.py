from sqlmodel import select

from src.config.db import get_db_session
from src.models.user import User


def find_user_by_email(email: str):
    with get_db_session() as session:
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()

    if user is None:
        return None

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "password_hash": user.password_hash,
        "role": user.role,
    }



def find_user_by_id(user_id: int):
    with get_db_session() as session:
        statement = select(User).where(User.id == user_id)
        user = session.exec(statement).first()

    if user is None:
        return None

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "password_hash": user.password_hash,
        "role": user.role,
    }