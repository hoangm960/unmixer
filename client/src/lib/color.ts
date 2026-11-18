/**
 * Normalize a hex color to lowercase, expanding shorthand (`#abc` -> `#aabbcc`).
 * Throws on anything that is not a 3- or 6-digit hex color.
 */
export function normalizeHex(hex: string): string {
    const stripped = hex.trim().replace(/^#/, "");

    if (/^[0-9a-fA-F]{3}$/.test(stripped)) {
        return `#${stripped
            .split("")
            .map((channel) => channel + channel)
            .join("")}`.toLowerCase();
    }

    if (!/^[0-9a-fA-F]{6}$/.test(stripped)) {
        throw new Error(`Invalid hex color: ${hex}`);
    }

    return `#${stripped}`.toLowerCase();
}

export function isHexColor(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^#?(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value.trim())
    );
}

/**
 * Return black or white, whichever has more contrast against the color.
 * Uses WCAG relative luminance rather than the HSV value channel.
 */
export function getReadableTextColor(hex: string): "#000000" | "#ffffff" {
    const [r, g, b] = hexToRgb(hex).map((channel) => {
        const value = channel / 255;
        return value <= 0.04045
            ? value / 12.92
            : ((value + 0.055) / 1.055) ** 2.4;
    });

    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    // Crossover point where black and white contrast are equal.
    return luminance > 0.179 ? "#000000" : "#ffffff";
}

function hexToRgb(hex: string): [number, number, number] {
    const normalized = normalizeHex(hex);
    return [
        Number.parseInt(normalized.slice(1, 3), 16),
        Number.parseInt(normalized.slice(3, 5), 16),
        Number.parseInt(normalized.slice(5, 7), 16)
    ];
}
