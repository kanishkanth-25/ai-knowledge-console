export interface SearchableRepository<T, TQuery = string> {
  search(query: TQuery, signal?: AbortSignal): Promise<T[]>;
  getRequestCount(): number;
}

export abstract class BaseRepository<T, TQuery = string>
  implements SearchableRepository<T, TQuery>
{
  protected readonly sourceName: string;
  private requestCount = 0;

  constructor(sourceName: string) {
    this.sourceName = sourceName;
  }

  protected incrementRequests(): number {
    this.requestCount += 1;
    return this.requestCount;
  }

  public getRequestCount(): number {
    return this.requestCount;
  }

  public getSourceName(): string {
    return this.sourceName;
  }

  public abstract search(query: TQuery, signal?: AbortSignal): Promise<T[]>;
}
