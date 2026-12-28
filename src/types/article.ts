export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}

export type SearchStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";
