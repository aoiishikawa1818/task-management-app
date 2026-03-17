import hashlib

from src.repositories.user_repository import find_user_by_email, find_user_by_id


def verify_password(password: str, password_hash: str) -> bool:
    sha256_hash = hashlib.sha256(password.encode("utf-8")).hexdigest()

    if password_hash == sha256_hash:
        return True

    return password_hash == password



def login_user(email: str, password: str):
    user = find_user_by_email(email)

    if user is None:
        return {"error": "user not found"}

    if not verify_password(password, user["password_hash"]):
        return {"error": "invalid password"}

    return user



def logout_user():
    return {"message": "logged out"}



def get_current_user(user_id: int):
    return find_user_by_id(user_id)