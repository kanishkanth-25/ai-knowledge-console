import { useContext } from "react";
import {
  SearchContext,
  type SearchContextValue
} from "../context/SearchContextDef";

export function useSearchContext(): SearchContextValue {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within a SearchProvider");
  }
  return context;
}
