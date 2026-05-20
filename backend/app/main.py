import os
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from .database import engine, get_db, Base
from .models import Article, Admin
from .schemas import (
    ArticleCreate, ArticleUpdate, ArticleResponse,
    LoginRequest, TokenResponse
)
from .auth import verify_password, create_token, verify_token, init_admin

# Créer les tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Blog API",
    description="API pour le blog sur l'Intelligence Artificielle",
    version="1.0.0"
)

# CORS
origins = os.getenv(
    "CORS_ORIGINS", "http://localhost:3000,http://localhost:3001"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    db = next(get_db())
    init_admin(db)
    db.close()


# ─── Health Check ────────────────────────────────────────
@app.get("/health")
def health_check():
    return {"status": "ok"}


# ─── Auth ────────────────────────────────────────────────
@app.post("/api/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.username == data.username).first()
    if not admin or not verify_password(data.password, admin.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Identifiants incorrects"
        )
    token = create_token(admin.username)
    return {"access_token": token, "token_type": "bearer"}


# ─── Articles (Public) ──────────────────────────────────
@app.get("/api/articles", response_model=List[ArticleResponse])
def list_articles(db: Session = Depends(get_db)):
    return db.query(Article).order_by(Article.created_at.desc()).all()


@app.get("/api/articles/{article_id}", response_model=ArticleResponse)
def get_article(article_id: int, db: Session = Depends(get_db)):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article non trouvé")
    return article


# ─── Articles (Admin) ───────────────────────────────────
@app.post("/api/articles", response_model=ArticleResponse, status_code=201)
def create_article(
    data: ArticleCreate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_token)
):
    article = Article(title=data.title, content=data.content)
    db.add(article)
    db.commit()
    db.refresh(article)
    return article


@app.put("/api/articles/{article_id}", response_model=ArticleResponse)
def update_article(
    article_id: int,
    data: ArticleUpdate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_token)
):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article non trouvé")
    if data.title is not None:
        article.title = data.title
    if data.content is not None:
        article.content = data.content
    db.commit()
    db.refresh(article)
    return article


@app.delete("/api/articles/{article_id}", status_code=204)
def delete_article(
    article_id: int,
    db: Session = Depends(get_db),
    _: str = Depends(verify_token)
):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article non trouvé")
    db.delete(article)
    db.commit()
