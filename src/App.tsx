import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ArticleList from "./components/ArticleList";
import Loading from "./components/Loading";
import { useSearchContext } from "./hooks/useSearchContext";
import { BrainCircuit, AlertCircle } from "lucide-react";
import "./App.css";

function App() {
  const { articles, status, error, search } = useSearchContext();

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero">
          <span className="eyebrow">AI KNOWLEDGE PLATFORM</span>

          <h1>
            Explore Knowledge.
            <br />
            <span>Discover Intelligence.</span>
          </h1>

          <p>
            Search technical topics and discover structured
            knowledge from across the web.
          </p>

          <SearchBar
            onSearch={search}
            loading={status === "loading"}
          />
        </section>

        <section className="results-section">
          {status === "idle" && (
            <div className="welcome">
              <BrainCircuit size={42} />
              <h2>Ready to explore?</h2>
              <p>Search for AI, Python, Machine Learning or any topic.</p>
            </div>
          )}

          {status === "loading" && <Loading />}

          {status === "error" && (
            <div className="error-message">
              <AlertCircle size={22} />
              <p>{error}</p>
            </div>
          )}

          {status === "success" && (
            <>
              <h2>Search Results</h2>
              <p className="result-count">
                Found {articles.length} articles
              </p>
              <ArticleList articles={articles} />
            </>
          )}
        </section>
      </main>

      <footer>
        Built with React, TypeScript and Wikipedia API
      </footer>
    </div>
  );
}

export default App;
