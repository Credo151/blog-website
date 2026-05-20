import os
import hashlib
import hmac
import json
import base64
import time
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
import bcrypt
from .database import get_db
from .models import Admin

SECRET_KEY = os.getenv("SECRET_KEY", "super-secret-key-change-me")
security = HTTPBearer()


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())


def create_token(username: str) -> str:
    """Crée un token JWT-like simple."""
    header = base64.urlsafe_b64encode(json.dumps(
        {"alg": "HS256", "typ": "JWT"}
    ).encode()).decode().rstrip("=")

    payload = base64.urlsafe_b64encode(json.dumps({
        "sub": username,
        "exp": int(time.time()) + 86400  # 24h
    }).encode()).decode().rstrip("=")

    signature = hmac.new(
        SECRET_KEY.encode(), f"{header}.{payload}".encode(), hashlib.sha256
    ).hexdigest()

    return f"{header}.{payload}.{signature}"


def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Vérifie le token Bearer."""
    token = credentials.credentials
    try:
        parts = token.split(".")
        if len(parts) != 3:
            raise ValueError("Invalid token format")

        header, payload_b64, signature = parts
        expected_sig = hmac.new(
            SECRET_KEY.encode(), f"{header}.{payload_b64}".encode(), hashlib.sha256
        ).hexdigest()

        if not hmac.compare_digest(signature, expected_sig):
            raise ValueError("Invalid signature")

        # Vérifier l'expiration
        padding = 4 - len(payload_b64) % 4
        payload = json.loads(base64.urlsafe_b64decode(
            payload_b64 + "=" * padding
        ))

        if payload.get("exp", 0) < time.time():
            raise ValueError("Token expired")

        return payload["sub"]
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token invalide ou expiré"
        )


def init_admin(db: Session):
    """Crée l'admin par défaut s'il n'existe pas."""
    admin = db.query(Admin).filter(Admin.username == "admin").first()
    if not admin:
        admin = Admin(
            username="admin",
            password_hash=hash_password("azerty123")
        )
        db.add(admin)
        db.commit()
        print("✅ Admin créé : admin / azerty123")
