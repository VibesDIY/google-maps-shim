import { defineConfig } from "vitest/config";
import { ciMaxWorkers } from "../../scripts/vitest-workers.js";

export default defineConfig({
  test: {
    fsModuleCache: true, // vitest 5: per project, not inherited from the root config
    ...ciMaxWorkers(), // vitest 5: per project too; scripts/vitest-workers.ts
    name: "google-maps-shim",
    include: ["test/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/dist/**"],
  },
});
