import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

export default function SearchBar({
  onSearch,
  loading
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (query.trim().length < 2) return;

    timerRef.current = setTimeout(() => {
      onSearch(query.trim());
    }, 500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [query, onSearch]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (query.trim().length >= 2) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={20} />

      <input
        type="text"
        placeholder="Search AI, Python, Machine Learning..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button type="submit" disabled={loading || query.trim().length < 2}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
