import { describe, it, expect, vi, afterEach } from "vitest";
import { ArticleService, searchArticles } from "./articleService";
import { ArticleFactory } from "../patterns/ArticleFactory";
import type { SearchableRepository } from "../patterns/BaseRepository";
import type { Article, SearchQueryPair } from "../types/article";
import { isArticle, isNonEmptyString, normalizeQueryInput } from "../utils/typeGuards";

describe("searchArticles", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should transform API results into articles", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        statusText: "OK",
        json: async () => ({
          pages: [
            {
              id: 1,
              title: "Python",
              description: "Programming language"
            }
          ]
        })
      })
    );

    const result = await searchArticles("Python");

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Python");
    expect(result[0].id).toBe("1");
  });

  it("should throw an error for failed API requests", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found"
      })
    );

    await expect(searchArticles("Invalid"))
      .rejects.toThrow("Request failed");
  });
});

describe("ArticleService with dependency injection", () => {
  it("should use injected repository and cache repeated queries", async () => {
    const mockArticle = ArticleFactory.createFromWikipediaPage({
      id: 42,
      title: "TypeScript",
      description: "Typed JavaScript"
    });

    const mockSearch = vi.fn().mockResolvedValue([mockArticle]);
    const mockRepo: SearchableRepository<Article, SearchQueryPair> = {
      search: mockSearch,
      getRequestCount: () => mockSearch.mock.calls.length
    };

    const service = new ArticleService(mockRepo);

    const first = await service.searchArticles("TypeScript");
    const second = await service.searchArticles("typescript");

    expect(first).toEqual([mockArticle]);
    expect(second).toEqual([mockArticle]);
    expect(mockSearch).toHaveBeenCalledTimes(1);
    expect(service.getRequestCount()).toBe(1);
  });
});

describe("typeGuards", () => {
  it("validates articles, non-empty strings, and normalizes query input", () => {
    expect(isNonEmptyString("  ai  ")).toBe(true);
    expect(isNonEmptyString("   ")).toBe(false);
    expect(normalizeQueryInput(123)).toBe("123");
    expect(normalizeQueryInput("  react ")).toBe("react");
    expect(
      isArticle({
        id: "1",
        title: "AI",
        description: "Artificial Intelligence",
        url: "https://example.com"
      })
    ).toBe(true);
    expect(isArticle({ id: 1 })).toBe(false);
  });
});
