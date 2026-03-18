from src.schemas.task_schema import TaskItemResponse, TaskListResponse
from src.services.task_service import get_tasks_service


# service の結果を response schema に整える

def get_tasks_controller(user_id: int) -> TaskListResponse:
    tasks = get_tasks_service(user_id)

    response_tasks = [
        TaskItemResponse(
            id=task.id,
            title=task.title,
            description=task.description,
            status=task.status.value.upper() if hasattr(task.status, "value") else str(task.status).upper(),
            user_id=task.user_id,
        )
        for task in tasks
    ]

    return TaskListResponse(tasks=response_tasks)