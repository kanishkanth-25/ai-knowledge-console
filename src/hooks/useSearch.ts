import { useCallback, useEffect, useRef, useState } from "react";
import { ArticleService } from "../services/articleService";
import type { Article, SearchStatus } from "../types/article";

export function useSearch(service?: ArticleService) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const serviceRef = useRef<ArticleService>(service ?? new ArticleService());
  const controllerRef = useRef<AbortController | null>(null);

  const search = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) return;

    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setStatus("loading");
      setError(null);

      const results = await serviceRef.current.searchArticles(
        query.trim(),
        controller.signal
      );

      setArticles(results);
      setStatus("success");
    } catch (err: unknown) {
      if (controller.signal.aborted) return;

      setArticles([]);
      setStatus("error");

      setError(
        err instanceof Error
          ? err.message
          : "Unexpected error occurred"
      );
    }
  }, []);

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  return { articles, status, error, search };
}
