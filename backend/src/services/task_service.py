from src.models.task import Task
from src.repositories.task_repository import create_task, find_tasks_by_user_id


def get_tasks_service(user_id: int) -> list[Task]:
    return find_tasks_by_user_id(user_id)


def create_task_service(
    user_id: int,
    title: str,
    description: str | None,
    status: str,
) -> Task:
    return create_task(
        user_id=user_id,
        title=title,
        description=description,
        status=status,
    )