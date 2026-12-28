import { ExternalLink } from "lucide-react";
import type { Article } from "../types/article";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="article-card">
      {article.thumbnail && (
        <img
          src={article.thumbnail}
          alt={article.title}
          className="article-image"
        />
      )}

      <div className="article-content">
        <h3>{article.title}</h3>

        <p>{article.description}</p>

        <a href={article.url} target="_blank" rel="noreferrer">
          Read article <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}
