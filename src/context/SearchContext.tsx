import type { ReactNode } from "react";
import { useSearch } from "../hooks/useSearch";
import type { ArticleService } from "../services/articleService";
import { SearchContext } from "./SearchContextDef";

interface SearchProviderProps {
  children: ReactNode;
  service?: ArticleService;
}

export function SearchProvider({ children, service }: SearchProviderProps) {
  const searchState = useSearch(service);

  return (
    <SearchContext.Provider value={searchState}>
      {children}
    </SearchContext.Provider>
  );
}
