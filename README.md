# AI Knowledge Intelligence Console

A React + TypeScript knowledge research dashboard that queries the live Wikipedia REST API to search technical topics and display structured results in a dark-themed UI.

## Features

- **Live Knowledge Search:** Queries Wikipedia's REST search API (`https://en.wikipedia.org/w/rest.php/v1/search/page`) for topics such as Artificial Intelligence, Machine Learning, Python, and LangChain.
- **Strongly Typed Architecture:** Uses TypeScript interfaces, union types (`SearchStatus`), and generics (`ApiResponse<T>`, `apiRequest<T>`).
- **State & Error Handling:** Handles `idle`, `loading`, `success`, and `error` states via a custom `useSearch` hook.
- **Responsive Dark UI:** Built with custom CSS and `lucide-react` icons, with direct links to open full Wikipedia articles.

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite 8
- **Icons:** `lucide-react`
- **Linter:** `oxlint`

## Project Structure

```text
ai-knowledge-console/
├── public/
├── src/
│   ├── components/
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleList.tsx
│   │   ├── Header.tsx
│   │   ├── Loading.tsx
│   │   └── SearchBar.tsx
│   ├── hooks/
│   │   └── useSearch.ts
│   ├── services/
│   │   ├── api.ts
│   │   └── articleService.ts
│   ├── types/
│   │   └── article.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── DOCUMENTATION.md
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build for production
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build locally

## Documentation

For detailed architecture, TypeScript contracts, API integration, and component documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md).
