import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchArticles } from "../api/articles";

export default function ArticlesList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticles()
      .then((data) => setArticles(data))
      .catch((err) => setError("Impossible de charger les articles"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg">
        {error}
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-4xl mb-4">📝</p>
        <p>Aucun article pour le moment.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Articles récents
      </h1>
      <div className="space-y-4">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/article/${article.id}`}
            className="block bg-white p-6 rounded-xl shadow-sm border hover:shadow-md hover:border-indigo-200 transition"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {article.title}
            </h2>
            <p className="text-gray-500 line-clamp-2">
              {article.content}
            </p>
            <p className="text-indigo-500 text-sm mt-3">
              Lire la suite →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
