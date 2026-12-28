import type { SearchableRepository } from "../patterns/BaseRepository";
import { RepositoryFactory } from "../patterns/RepositoryFactory";
import type {
  Article,
  SearchCache,
  SearchQueryPair
} from "../types/article";
import { isNonEmptyString, normalizeQueryInput } from "../utils/typeGuards";

export class ArticleService {
  private readonly repository: SearchableRepository<Article, SearchQueryPair>;
  private readonly cache: SearchCache = {};

  constructor(
    repository: SearchableRepository<Article, SearchQueryPair> =
      RepositoryFactory.createArticleRepository("wikipedia")
  ) {
    this.repository = repository;
  }

  public async searchArticles(
    rawQuery: string,
    signal?: AbortSignal,
    limit = 10
  ): Promise<Article[]> {
    const query = normalizeQueryInput(rawQuery);
    if (!isNonEmptyString(query)) {
      return [];
    }

    const cacheKey = `${query.toLowerCase()}:${limit}`;
    const cached = this.cache[cacheKey];
    if (cached) {
      const [cachedArticles] = cached;
      return [...cachedArticles];
    }

    const results = await this.repository.search([query, limit], signal);
    this.cache[cacheKey] = [results, Date.now()];

    return results;
  }

  public getRequestCount(): number {
    return this.repository.getRequestCount();
  }
}

const defaultArticleService = new ArticleService();

export async function searchArticles(
  query: string,
  signal?: AbortSignal
): Promise<Article[]> {
  return defaultArticleService.searchArticles(query, signal);
}
