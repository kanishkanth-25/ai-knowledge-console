import type { Article } from "../types/article";
import ArticleCard from "./ArticleCard";
import DataList from "./DataList";

interface ArticleListProps {
  articles: Readonly<Article[]>;
}

export default function ArticleList({ articles }: ArticleListProps) {
  return (
    <DataList<Article>
      items={articles}
      keyExtractor={(article) => article.id}
      renderItem={(article) => <ArticleCard article={article} />}
      emptyMessage="No articles found."
    />
  );
}
