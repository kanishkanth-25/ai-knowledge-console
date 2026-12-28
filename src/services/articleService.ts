import { apiRequest } from "./api";
import type { Article } from "../types/article";

interface WikipediaResult {
  pages: {
    id: number;
    title: string;
    description?: string;
    thumbnail?: {
      url: string;
    };
  }[];
}

export async function searchArticles(
  query: string,
  signal?: AbortSignal
): Promise<Article[]> {
  const endpoint =
    `/search/page?q=${encodeURIComponent(query)}&limit=10`;

  const response = await apiRequest<WikipediaResult>(
    endpoint,
    signal
  );

  return response.data.pages.map((page) => ({
    id: String(page.id),
    title: page.title,
    description: page.description ?? "No description available",
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
    thumbnail: page.thumbnail?.url
      ? page.thumbnail.url.startsWith("//")
        ? `https:${page.thumbnail.url}`
        : page.thumbnail.url
      : undefined
  }));
}
