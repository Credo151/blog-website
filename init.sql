-- ============================================
-- AI Blog — Schéma SQL pour PostgreSQL
-- ============================================

-- Table des articles
CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ
);

-- Table des administrateurs
CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admins_username ON admins(username);

-- Commentaires
COMMENT ON TABLE articles IS 'Articles du blog sur l''IA';
COMMENT ON TABLE admins IS 'Administrateurs du blog';
COMMENT ON COLUMN articles.title IS 'Titre de l''article';
COMMENT ON COLUMN articles.content IS 'Contenu texte de l''article';
