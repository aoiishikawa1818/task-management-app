from pydantic import BaseModel


class TaskItemResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: str
    user_id: int


class TaskListResponse(BaseModel):
    tasks: list[TaskItemResponse]