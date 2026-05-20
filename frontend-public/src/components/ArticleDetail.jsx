import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchArticle } from "../api/articles";

export default function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle(id)
      .then((data) => setArticle(data))
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">😕</p>
        <p className="text-gray-500">Article introuvable</p>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 inline-block">
          ← Retour aux articles
        </Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/" className="text-indigo-600 hover:underline text-sm mb-4 inline-block">
        ← Retour aux articles
      </Link>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        {article.title}
      </h1>
      <time className="text-gray-400 text-sm">
        {new Date(article.created_at).toLocaleDateString("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
      <div className="mt-6 prose prose-lg max-w-none">
        <p className="text-gray-700 whitespace-pre-wrap">
          {article.content}
        </p>
      </div>
    </article>
  );
}
