import { describe, expect, it } from "vitest";
import {
    getReadableTextColor,
    isHexColor,
    normalizeHex
} from "./color";

describe("normalizeHex", () => {
    it("lowercases six-digit colors", () => {
        expect(normalizeHex("A1B2C3")).toBe("#a1b2c3");
    });

    it("expands shorthand colors", () => {
        expect(normalizeHex("#ABC")).toBe("#aabbcc");
    });

    it("rejects invalid values", () => {
        expect(() => normalizeHex("#zzzzzz")).toThrow(/invalid hex/i);
        expect(() => normalizeHex("#12345")).toThrow(/invalid hex/i);
    });
});

describe("isHexColor", () => {
    it("accepts hex colors with or without a leading hash", () => {
        expect(isHexColor("#a1b2c3")).toBe(true);
        expect(isHexColor("abc")).toBe(true);
    });

    it("rejects everything else", () => {
        expect(isHexColor("a1b2c3d")).toBe(false);
        expect(isHexColor(42)).toBe(false);
        expect(isHexColor(null)).toBe(false);
    });
});

describe("getReadableTextColor", () => {
    it("uses black text on light colors", () => {
        expect(getReadableTextColor("#ffffff")).toBe("#000000");
        expect(getReadableTextColor("#83c5e6")).toBe("#000000");
    });

    it("uses white text on dark colors", () => {
        expect(getReadableTextColor("#000000")).toBe("#ffffff");
        expect(getReadableTextColor("#444444")).toBe("#ffffff");
    });

    it("chooses based on luminance rather than perceived brightness", () => {
        expect(getReadableTextColor("#777777")).toBe("#000000");
    });
});
