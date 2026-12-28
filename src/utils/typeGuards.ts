import type { Article } from "../types/article";

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function normalizeQueryInput(input: string | number): string {
  if (typeof input === "number") {
    return String(input);
  }
  return input.trim();
}

export function isArticle(value: unknown): value is Article {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.description === "string" &&
    typeof record.url === "string"
  );
}
