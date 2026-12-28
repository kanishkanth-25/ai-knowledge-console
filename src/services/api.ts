import type { ApiResponse } from "../types/article";

const BASE_URL =
  import.meta.env.VITE_WIKIPEDIA_API_BASE_URL ||
  "https://en.wikipedia.org/w/rest.php/v1";

export class ApiRequestError extends Error {
  statusCode?: number;

  constructor(
    message: string,
    statusCode?: number
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.statusCode = statusCode;
  }
}

export async function apiRequest<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      signal,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new ApiRequestError(
        `Request failed: ${response.statusText}`,
        response.status
      );
    }

    const data: T = await response.json();

    return {
      success: true,
      data,
      message: "Request successful"
    };

  } catch (error: unknown) {
    if (error instanceof ApiRequestError) {
      throw error;
    }

    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }

    throw new ApiRequestError(
      error instanceof Error
        ? error.message
        : "Unexpected API error"
    );
  }
}
