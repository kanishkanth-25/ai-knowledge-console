export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}

export type SearchStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";

/* Tuples */
export type SearchQueryPair = [query: string, limit: number];
export type SearchCacheEntry = [articles: Readonly<Article[]>, timestamp: number];

/* Intersection types */
export interface Timestamped {
  fetchedAt: string;
}

export type CachedArticleResult = ApiResponse<Article[]> & Timestamped;

/* Utility types: Pick, Partial, Omit, Record, Readonly */
export type ArticlePreview = Pick<Article, "id" | "title" | "url">;
export type ArticleUpdate = Partial<Omit<Article, "id">>;
export type SearchCache = Record<string, SearchCacheEntry>;
export type ReadonlyArticle = Readonly<Article>;

/* Advanced types: Indexed access, Mapped, Conditional */
export type ArticleId = Article["id"];
export type ApiResponseData<T> = ApiResponse<T>["data"];

export type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

export type UnwrapArray<T> = T extends Array<infer U> ? U : T;
