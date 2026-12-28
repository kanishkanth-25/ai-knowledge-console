import { createContext } from "react";
import type { Article, SearchStatus } from "../types/article";

export interface SearchContextValue {
  articles: Readonly<Article[]>;
  status: SearchStatus;
  error: string | null;
  search: (query: string) => Promise<void>;
}

export const SearchContext = createContext<SearchContextValue | undefined>(
  undefined
);
