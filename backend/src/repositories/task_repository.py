from sqlmodel import select

from src.config.db import get_db_session
from src.models.task import Task


# user_id に紐づく task 一覧を取得する

def find_tasks_by_user_id(user_id: int) -> list[Task]:
    with get_db_session() as session:
        statement = select(Task).where(Task.user_id == user_id)
        return session.exec(statement).all()