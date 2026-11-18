import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const resolvePath = (path: string) =>
    fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
    resolve: {
        alias: {
            "@": resolvePath("./src"),
            "@components": resolvePath("./src/components"),
            "@constants": resolvePath("./src/constants")
        }
    },
    test: {
        environment: "node",
        include: ["src/**/*.test.ts"]
    }
});
