import { apiRequest } from "../services/api";
import { BaseRepository } from "../patterns/BaseRepository";
import { ArticleFactory, type RawWikipediaPage } from "../patterns/ArticleFactory";
import type { Article, SearchQueryPair } from "../types/article";

interface WikipediaResult {
  pages: RawWikipediaPage[];
}

export class WikipediaArticleRepository extends BaseRepository<
  Article,
  SearchQueryPair
> {
  constructor() {
    super("Wikipedia REST API");
  }

  public async search(
    [query, limit]: SearchQueryPair,
    signal?: AbortSignal
  ): Promise<Article[]> {
    this.incrementRequests();

    const endpoint = `/search/page?q=${encodeURIComponent(query)}&limit=${limit}`;
    const response = await apiRequest<WikipediaResult>(endpoint, signal);

    return response.data.pages.map((page) =>
      ArticleFactory.createFromWikipediaPage(page)
    );
  }
}
