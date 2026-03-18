from fastapi import APIRouter, HTTPException, Request
from src.controllers.task_controller import create_task_controller, get_tasks_controller
from src.schemas.task_schema import CreateTaskRequest, CreateTaskResponse, TaskListResponse

router = APIRouter()


def require_login(http_request: Request) -> int:
    user_id = http_request.session.get("user_id")

    if user_id is None:
        raise HTTPException(status_code=401, detail="authentication required")

    http_request.state.user_id = user_id
    return user_id


@router.get("/tasks")
def get_tasks(http_request: Request) -> TaskListResponse:
    require_login(http_request)
    return get_tasks_controller(http_request.state.user_id)


@router.post("/tasks")
def create_task(http_request: Request, request: CreateTaskRequest) -> CreateTaskResponse:
    require_login(http_request)
    return create_task_controller(http_request.state.user_id, request)