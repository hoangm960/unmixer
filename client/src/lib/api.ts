import { API_BASE } from "@constants/api";
import { isHexColor, normalizeHex } from "@/lib/color";

export interface MixResult {
    hex: string;
    weight: number;
}

/**
 * Ask the mixing service for a recipe that approximates `targetHex` using
 * `inputColors`. Weights are fractions of the total mix and sum to 1.
 */
export async function solveMix(
    targetHex: string,
    inputColors: string[]
): Promise<MixResult[]> {
    let response: Response;

    try {
        response = await fetch(`${API_BASE}/api/mix`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                target_hex: targetHex,
                input_colors: inputColors
            })
        });
    } catch {
        throw new Error(
            "Could not reach the mixing service. Check your connection and try again."
        );
    }

    const payload: unknown = await response.json().catch(() => null);

    if (!response.ok) {
        const message =
            isRecord(payload) && typeof payload.error === "string"
                ? payload.error
                : `The mixing service returned status ${response.status}.`;
        throw new Error(message);
    }

    if (!Array.isArray(payload) || payload.length === 0) {
        throw new Error("The mixing service returned an unexpected response.");
    }

    return payload.map((item) => {
        if (
            !isRecord(item) ||
            !isHexColor(item.hex) ||
            typeof item.weight !== "number" ||
            !Number.isFinite(item.weight)
        ) {
            throw new Error("The mixing service returned an unexpected response.");
        }

        return { hex: normalizeHex(item.hex), weight: item.weight };
    });
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}
