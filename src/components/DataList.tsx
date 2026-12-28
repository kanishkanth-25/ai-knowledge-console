import type { ReactNode } from "react";

interface DataListProps<T> {
  items: Readonly<T[]>;
  keyExtractor: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  emptyMessage?: string;
  className?: string;
}

export default function DataList<T>({
  items,
  keyExtractor,
  renderItem,
  emptyMessage = "No items found.",
  className = "article-grid"
}: DataListProps<T>) {
  if (items.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <section className={className}>
      {items.map((item) => (
        <div key={keyExtractor(item)}>{renderItem(item)}</div>
      ))}
    </section>
  );
}
