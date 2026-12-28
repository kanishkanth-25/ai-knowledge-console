/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WIKIPEDIA_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
