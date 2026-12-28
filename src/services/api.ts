import type { ApiResponse, ApiError } from "../types/article";

const BASE_URL = "https://en.wikipedia.org/w/rest.php/v1";

export async function apiRequest<T>(
  endpoint: string
): Promise<ApiResponse<T>> {

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw {
        message: `API Error: ${response.status}`,
        statusCode: response.status
      } satisfies ApiError;
    }

    const data: T = await response.json();

    return {
      success: true,
      data,
      message: "Request successful"
    };

  } catch (error: unknown) {

    if (error instanceof Error) {
      throw new Error(error.message);
    }

    if (
      typeof error === "object" &&
      error !== null &&
      "message" in error &&
      typeof (error as ApiError).message === "string"
    ) {
      throw new Error((error as ApiError).message);
    }

    throw new Error("Something went wrong while fetching data");
  }
}
