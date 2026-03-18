from src.schemas.task_schema import (
    CreateTaskRequest,
    CreateTaskResponse,
    TaskItemResponse,
    TaskListResponse,
)
from src.services.task_service import create_task_service, get_tasks_service


# レスポンスで返す status 表記をそろえる

def format_task_status(status) -> str:
    return status.value.upper() if hasattr(status, "value") else str(status).upper()


# task 系レスポンスの共通 payload を作る

def build_task_payload(task) -> dict:
    return {
        "id": task.id,
        "title": task.title,
        "description": task.description,
        "status": format_task_status(task.status),
        "user_id": task.user_id,
    }


# service の結果を response schema に整える

def get_tasks_controller(user_id: int) -> TaskListResponse:
    tasks = get_tasks_service(user_id)

    response_tasks = [
        TaskItemResponse(**build_task_payload(task))
        for task in tasks
    ]

    return TaskListResponse(tasks=response_tasks)


# 作成結果を response schema に整える

def create_task_controller(user_id: int, request: CreateTaskRequest) -> CreateTaskResponse:
    task = create_task_service(
        user_id=user_id,
        title=request.title,
        description=request.description,
        status=request.status,
    )

    return CreateTaskResponse(**build_task_payload(task))