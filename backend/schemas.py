from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str

class ProjectCreate(BaseModel):
    name: str
    description: str
    created_by: int

class IssueCreate(BaseModel):
    title: str
    description: str
    priority: str
    project_id: int

class CommentCreate(BaseModel):
    user_id: int
    message: str