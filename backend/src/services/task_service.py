from src.repositories.task_repository import find_tasks_by_user_id


def get_tasks_service(user_id: int):
    return find_tasks_by_user_id(user_id)