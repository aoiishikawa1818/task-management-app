from enum import Enum

from pydantic import BaseModel, Field


class TaskItemResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: str
    user_id: int


class TaskListResponse(BaseModel):
    tasks: list[TaskItemResponse]


# 作成APIで受け付ける status の許可値
class TaskStatusRequest(str, Enum):
    TODO = "TODO"
    DOING = "DOING"
    DONE = "DONE"


class CreateTaskRequest(BaseModel):
    title: str = Field(min_length=1)
    description: str | None = None
    status: TaskStatusRequest


class CreateTaskResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: str
    user_id: int