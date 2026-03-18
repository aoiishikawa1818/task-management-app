from sqlmodel import select

from src.config.db import get_db_session
from src.models.task import Task, TaskStatus


# user_id に紐づく task 一覧を取得する

def find_tasks_by_user_id(user_id: int) -> list[Task]:
    with get_db_session() as session:
        statement = select(Task).where(Task.user_id == user_id)
        return session.exec(statement).all()


# task を新規作成する

def create_task(
    user_id: int,
    title: str,
    description: str | None,
    status: str,
) -> Task:
    with get_db_session() as session:
        task = Task(
            user_id=user_id,
            title=title,
            description=description,
            status=TaskStatus[status.upper()],
        )
        session.add(task)
        session.commit()
        session.refresh(task)
        return task