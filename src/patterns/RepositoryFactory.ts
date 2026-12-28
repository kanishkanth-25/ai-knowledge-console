import type { SearchableRepository } from "./BaseRepository";
import { WikipediaArticleRepository } from "../repositories/WikipediaArticleRepository";
import type { Article, SearchQueryPair } from "../types/article";

export type RepositoryProvider = "wikipedia";

export class RepositoryFactory {
  static createArticleRepository(
    provider: RepositoryProvider = "wikipedia"
  ): SearchableRepository<Article, SearchQueryPair> {
    switch (provider) {
      case "wikipedia":
        return new WikipediaArticleRepository();
    }
  }
}
