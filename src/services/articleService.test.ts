import { describe, it, expect, vi, afterEach } from "vitest";
import { searchArticles } from "./articleService";

describe("searchArticles", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should transform API results into articles", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        statusText: "OK",
        json: async () => ({
          pages: [
            {
              id: 1,
              title: "Python",
              description: "Programming language"
            }
          ]
        })
      })
    );

    const result = await searchArticles("Python");

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Python");
    expect(result[0].id).toBe("1");
  });

  it("should throw an error for failed API requests", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found"
      })
    );

    await expect(searchArticles("Invalid"))
      .rejects.toThrow("Request failed");
  });
});
