# Project Documentation — AI Knowledge Intelligence Console

## 1. Architecture Overview

The application separates responsibilities across dedicated layers inside `src/`:

| Layer | Directory / File | Responsibility |
| --- | --- | --- |
| **Types** | `src/types/article.ts` | TypeScript contracts for domain models, API responses, and UI state |
| **Services** | `src/services/api.ts`, `src/services/articleService.ts` | HTTP communication, error normalization, and Wikipedia response mapping |
| **Hooks** | `src/hooks/useSearch.ts` | React state management and async search orchestration |
| **Components** | `src/components/*.tsx` | Reusable, typed UI presentation components |
| **Composition** | `src/App.tsx`, `src/App.css`, `src/index.css` | Top-level layout, state-driven rendering, and styling |

---

## 2. Data Flow

```text
User enters query in SearchBar
        │
        ▼
  onSearch(query) ──► useSearch.ts (sets status = "loading")
                            │
                            ▼
                      articleService.ts :: searchArticles(query)
                            │
                            ▼
                      api.ts :: apiRequest<WikipediaResult>(endpoint)
                            │
                            ▼
                      Wikipedia REST API (/w/rest.php/v1/search/page)
                            │
                            ▼
                      Mapped Article[] returned to App.tsx
                            │
                            ▼
                      ArticleList ──► ArticleCard[]
```

---

## 3. TypeScript Contracts (`src/types/article.ts`)

- **`Article`**: Normalized article model used by the UI (`id`, `title`, `description`, `url`, optional `thumbnail`).
- **`User`**: User model demonstrating union role literals (`"admin" | "user"`) and typed fields.
- **`ApiResponse<T>`**: Generic wrapper interface (`success`, `data: T`, `message`) for typed API responses.
- **`ApiError`**: Error shape containing `message` and optional `statusCode`.
- **`SearchStatus`**: Union type (`"idle" | "loading" | "success" | "error"`) driving UI state transitions.

---

## 4. API & Service Layer

### `src/services/api.ts`
- **`BASE_URL`**: `https://en.wikipedia.org/w/rest.php/v1`
- **`apiRequest<T>(endpoint: string): Promise<ApiResponse<T>>`**:
  - Executes `fetch(`${BASE_URL}${endpoint}`)`.
  - Checks `response.ok`; on failure throws an `ApiError` with the HTTP status code.
  - Parses JSON as generic type `T` and returns `ApiResponse<T>`.
  - Catches `unknown` errors and normalizes `Error` instances and `ApiError` objects into `Error` messages.

### `src/services/articleService.ts`
- **`searchArticles(query: string): Promise<Article[]>`**:
  - Requests `/search/page?q=${encodeURIComponent(query)}&limit=10`.
  - Maps `WikipediaResult["pages"]` into `Article[]`:
    - Converts numeric `id` to `string`.
    - Falls back to `"No description available"` when `description` is missing.
    - Builds the Wikipedia article URL from `page.title`.
    - Prefixes protocol-relative thumbnail URLs (`//...`) with `https:`.

---

## 5. Custom Hook (`src/hooks/useSearch.ts`)

`useSearch()` manages:
- `articles: Article[]`
- `status: SearchStatus` (`"idle"` initially)
- `error: string | null`
- `search(query: string): Promise<void>` — ignores empty/whitespace queries, sets `"loading"`, calls `searchArticles`, updates `articles` and sets `"success"`, or sets `"error"` with the error message on failure.

---

## 6. UI Components (`src/components/`)

- **`Header.tsx`**: Displays the `KnowledgeAI` brand with `BrainCircuit` icon and subtitle.
- **`SearchBar.tsx`**: Controlled form input accepting `onSearch: (query: string) => void` and `loading: boolean`.
- **`Loading.tsx`**: Displays an animated `LoaderCircle` spinner and status text during `"loading"`.
- **`ArticleList.tsx`**: Renders an empty-state message when `articles` is empty, or a 2-column responsive grid of `ArticleCard` items.
- **`ArticleCard.tsx`**: Renders optional thumbnail, title, description, and an external link (`target="_blank"`, `rel="noreferrer"`) to the Wikipedia page.

---

## 7. Verification & Build

Run type-checking and production build:

```bash
npm run build
```

Run linter:

```bash
npm run lint
```
