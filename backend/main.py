from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
import models, schemas
from database import engine, SessionLocal

models.Base.metadata.create_all(bind=engine)

app = FastAPI()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/users")
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    new_user = models.User(name=user.name, email=user.email)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/projects")
def create_project(project: schemas.ProjectCreate, db: Session = Depends(get_db)):
    new_project = models.Project(**project.dict())
    db.add(new_project)
    db.commit()
    return new_project


@app.get("/projects")
def get_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).all()


@app.get("/projects/{id}")
def get_project(id: int, db: Session = Depends(get_db)):
    return db.query(models.Project).filter(models.Project.id == id).first()

@app.post("/issues")
def create_issue(issue: schemas.IssueCreate, db: Session = Depends(get_db)):
    new_issue = models.Issue(**issue.dict())
    db.add(new_issue)
    db.commit()
    return new_issue

@app.get("/projects/{project_id}/issues")
def get_issues(project_id: int, db: Session = Depends(get_db)):
    return db.query(models.Issue).filter(models.Issue.project_id == project_id).all()


@app.put("/issues/{issue_id}/status")
def update_status(issue_id: int, status: str, db: Session = Depends(get_db)):
    issue = db.query(models.Issue).get(issue_id)
    issue.status = status
    db.commit()
    return issue


@app.put("/issues/{issue_id}/assign")
def assign_issue(issue_id: int, user_id: int, db: Session = Depends(get_db)):
    issue = db.query(models.Issue).get(issue_id)
    issue.assigned_to = user_id
    db.commit()
    return issue


@app.get("/issues/{issue_id}")
def get_issue(issue_id: int, db: Session = Depends(get_db)):
    return db.query(models.Issue).get(issue_id)

@app.post("/issues/{issue_id}/comments")
def add_comment(issue_id: int, comment: schemas.CommentCreate, db: Session = Depends(get_db)):
    new_comment = models.Comment(issue_id=issue_id, **comment.dict())
    db.add(new_comment)
    db.commit()
    return new_comment

@app.get("/issues/{issue_id}/comments")
def get_comments(issue_id: int, db: Session = Depends(get_db)):
    return db.query(models.Comment).filter(models.Comment.issue_id == issue_id).all()