import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ArticlesList from "./components/ArticlesList";
import ArticleDetail from "./components/ArticleDetail";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Link to="/" className="text-2xl font-bold text-indigo-600">
              🤖 AI Blog
            </Link>
            <p className="text-gray-500 text-sm">
              Actualités et articles sur l'Intelligence Artificielle
            </p>
          </div>
        </nav>

        {/* Routes */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<ArticlesList />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t bg-white mt-12">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-400 text-sm">
            © 2025 AI Blog — Propulsé par FastAPI & React
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
