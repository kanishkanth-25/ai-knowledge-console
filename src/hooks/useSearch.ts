import { useState } from "react";
import { searchArticles } from "../services/articleService";
import type { Article, SearchStatus } from "../types/article";

export function useSearch() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const search = async (query: string): Promise<void> => {
    if (!query.trim()) return;

    try {
      setStatus("loading");
      setError(null);

      const results = await searchArticles(query);

      setArticles(results);
      setStatus("success");

    } catch (err: unknown) {
      setStatus("error");

      setError(
        err instanceof Error
          ? err.message
          : "Failed to fetch articles"
      );
    }
  };

  return {
    articles,
    status,
    error,
    search
  };
}
