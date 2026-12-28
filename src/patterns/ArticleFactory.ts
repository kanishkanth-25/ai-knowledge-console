import type { Article, ArticlePreview, ArticleUpdate } from "../types/article";

export interface RawWikipediaPage {
  id: number;
  title: string;
  description?: string;
  thumbnail?: {
    url: string;
  };
}

export class ArticleFactory {
  static createFromWikipediaPage(page: RawWikipediaPage): Article {
    return {
      id: String(page.id),
      title: page.title,
      description: page.description ?? "No description available",
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
      thumbnail: page.thumbnail?.url
        ? page.thumbnail.url.startsWith("//")
          ? `https:${page.thumbnail.url}`
          : page.thumbnail.url
        : undefined
    };
  }

  static createPreview(article: Article): ArticlePreview {
    return {
      id: article.id,
      title: article.title,
      url: article.url
    };
  }

  static createWithOverrides(
    base: Article,
    overrides: ArticleUpdate
  ): Article {
    return {
      ...base,
      ...overrides
    };
  }
}
