import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchArticles, createArticle, updateArticle, deleteArticle
} from "../api/admin";

export default function AdminPanel() {
  const [articles, setArticles] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadArticles = async () => {
    try {
      const data = await fetchArticles();
      setArticles(data);
    } catch {
      // Token expiré
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateArticle(editingId, { title, content });
      } else {
        await createArticle({ title, content });
      }
      setTitle("");
      setContent("");
      setEditingId(null);
      loadArticles();
    } catch (err) {
      alert("Erreur lors de la sauvegarde");
    }
  };

  const handleEdit = (article) => {
    setTitle(article.title);
    setContent(article.content);
    setEditingId(article.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cet article ?")) return;
    try {
      await deleteArticle(id);
      loadArticles();
    } catch {
      alert("Erreur lors de la suppression");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              🛠️ Admin — AI Blog
            </h1>
            <p className="text-gray-500 text-sm">
              Gérer les articles du blog
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-lg transition"
          >
            Déconnexion
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6 mb-8 border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {editingId ? "✏️ Modifier l'article" : "📝 Nouvel article"}
          </h2>
          <div className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de l'article"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Contenu de l'article..."
              rows={8}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-y"
              required
            />
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition"
              >
                {editingId ? "Mettre à jour" : "Publier"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition"
                >
                  Annuler
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Liste des articles */}
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          📚 Articles existants ({articles.length})
        </h2>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
          </div>
        ) : articles.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Aucun article. Créez le premier !
          </p>
        ) : (
          <div className="space-y-3">
            {articles.map((article) => (
              <div key={article.id} className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                    {article.content}
                  </p>
                  <p className="text-gray-400 text-xs mt-2">
                    {new Date(article.created_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(article)}
                    className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
