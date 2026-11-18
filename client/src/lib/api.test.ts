import { afterEach, describe, expect, it, vi } from "vitest";
import { solveMix } from "./api";

function jsonResponse(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" }
    });
}

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("solveMix", () => {
    it("sends the palette and normalizes the returned colors", async () => {
        const fetchMock = vi.fn().mockResolvedValue(
            jsonResponse([
                { hex: "#FF0000", weight: 0.75 },
                { hex: "00ff00", weight: 0.25 }
            ])
        );
        vi.stubGlobal("fetch", fetchMock);

        const result = await solveMix("#0000ff", ["#ff0000", "#00ff00"]);

        expect(result).toEqual([
            { hex: "#ff0000", weight: 0.75 },
            { hex: "#00ff00", weight: 0.25 }
        ]);

        expect(fetchMock).toHaveBeenCalledOnce();
        const [url, init] = fetchMock.mock.calls[0];
        expect(url).toContain("/api/mix");
        expect(JSON.parse(init.body)).toEqual({
            target_hex: "#0000ff",
            input_colors: ["#ff0000", "#00ff00"]
        });
    });

    it("surfaces the error message from the server", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(
                jsonResponse({ error: "target_hex must be a hex color" }, 400)
            )
        );

        await expect(solveMix("#0000ff", ["#ff0000"])).rejects.toThrow(
            "target_hex must be a hex color"
        );
    });

    it("reports a status code when the error body is missing", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(jsonResponse(null, 500))
        );

        await expect(solveMix("#0000ff", ["#ff0000"])).rejects.toThrow(
            /status 500/
        );
    });

    it("rejects malformed payloads", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(jsonResponse({ nope: true }))
        );

        await expect(solveMix("#0000ff", ["#ff0000"])).rejects.toThrow(
            /unexpected response/i
        );
    });

    it("reports network failures", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockRejectedValue(new TypeError("failed to fetch"))
        );

        await expect(solveMix("#0000ff", ["#ff0000"])).rejects.toThrow(
            /could not reach/i
        );
    });
});
