from pydantic import BaseModel, Field


class TaskItemResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: str
    user_id: int


class TaskListResponse(BaseModel):
    tasks: list[TaskItemResponse]


class CreateTaskRequest(BaseModel):
    title: str = Field(min_length=1)
    description: str | None = None
    status: str = Field(min_length=1)


class CreateTaskResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    status: str
    user_id: int