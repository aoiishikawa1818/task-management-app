from pwdlib import PasswordHash

from src.repositories.user_repository import find_user_by_email, find_user_by_id

password_hasher = PasswordHash.recommended()


def verify_password(password: str, password_hash: str) -> bool:
    """入力されたパスワードと保存済みハッシュを照合する。"""
    try:
        return password_hasher.verify(password, password_hash)
    except (ValueError, TypeError):
        return False


def login_user(email: str, password: str) -> dict | None:
    user = find_user_by_email(email)

    if user is None:
        return None

    if not verify_password(password, user["password_hash"]):
        return None

    return user


def get_current_user(user_id: int):
    return find_user_by_id(user_id)
