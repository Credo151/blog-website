# 🤖 AI Blog — Full-Stack Application

Blog sur l'Intelligence Artificielle construit avec **FastAPI**, **React** et **PostgreSQL**.  
Prêt à être déployé sur un VPS avec **Docker Compose** et **Coolify**.

## 📋 Architecture

```
┌─────────────────┐     ┌─────────────────┐
│ Frontend Public │     │  Frontend Admin │
│   (React/Nginx) │     │  (React/Nginx)  │
│     :3000       │     │      :3001      │
└────────┬────────┘     └────────┬────────┘
         │                       │
         └───────────┬───────────┘
                     │
              ┌──────▼──────┐
              │ Backend API │
              │  (FastAPI)  │
              │    :8000    │
              └──────┬──────┘
                     │
              ┌──────▼──────┐
              │ PostgreSQL  │
              │    :5432    │
              └─────────────┘
```

## 🚀 Démarrage rapide (Docker)

```bash
# 1. Cloner le projet
git clone https://github.com/user/ai-blog.git
cd ai-blog

# 2. Configurer les variables d'environnement
cp .env.example .env

# 3. Lancer tous les services
docker compose up -d --build

# 4. Vérifier que tout fonctionne
docker compose ps
```

## 🌐 Accès aux services

| Service | URL | Description |
|---------|-----|-------------|
| Blog public | http://localhost:3000 | Lecture des articles |
| Admin panel | http://localhost:3001 | Gestion des articles |
| API docs | http://localhost:8000/docs | Swagger UI |
| API | http://localhost:8000/api | Endpoints REST |

## 🔐 Identifiants admin

- **Username :** `admin`
- **Password :** `azerty123`

## 📁 Structure du projet

```
ai-blog/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # Point d'entrée FastAPI
│   │   ├── models.py        # Modèles SQLAlchemy
│   │   ├── schemas.py       # Schémas Pydantic
│   │   ├── database.py      # Configuration DB
│   │   └── auth.py          # Authentification
│   ├── requirements.txt
│   └── Dockerfile
├── frontend-public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── api/
│   ├── nginx.conf
│   └── Dockerfile
├── frontend-admin/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── api/
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── init.sql
├── .env.example
└── README.md
```

## 🔌 API Endpoints

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| `GET` | `/api/articles` | Liste tous les articles | ❌ |
| `GET` | `/api/articles/{id}` | Détail d'un article | ❌ |
| `POST` | `/api/articles` | Créer un article | ✅ Bearer |
| `PUT` | `/api/articles/{id}` | Modifier un article | ✅ Bearer |
| `DELETE` | `/api/articles/{id}` | Supprimer un article | ✅ Bearer |
| `POST` | `/api/login` | Connexion admin | ❌ |
| `GET` | `/health` | Healthcheck | ❌ |

## 🛠️ Développement local (sans Docker)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

export DATABASE_URL="postgresql://bloguser:blogpass@localhost:5432/aiblog"
export SECRET_KEY="dev-secret-key"
export CORS_ORIGINS="http://localhost:5173,http://localhost:5174"

uvicorn app.main:app --reload
```

### Frontend Public

```bash
cd frontend-public
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
npm run dev
```

### Frontend Admin

```bash
cd frontend-admin
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
npm run dev -- --port 5174
```

## 🚢 Déploiement Coolify

1. Pousser le projet sur un dépôt Git
2. Dans Coolify, créer un service **Docker Compose**
3. Pointer vers le dépôt contenant `docker-compose.yml`
4. Configurer les variables d'environnement :
   - `VITE_API_URL` : URL publique de l'API
   - `CORS_ORIGINS` : URLs des frontends
   - `SECRET_KEY` : Clé secrète forte
   - `POSTGRES_PASSWORD` : Mot de passe fort
5. Déployer !

## 📝 Licence

MIT © 2025
