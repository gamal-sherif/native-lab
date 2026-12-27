import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
// The Pages workflow supplies its project path. Keep the normal build at /.
const base = process.env.NATIVE_LAB_BASE || "/";
if (
  !/^\/(?:[a-zA-Z0-9_.-]+\/)*$/.test(base) ||
  base.split("/").some((part) => part === "." || part === "..")
) {
  throw new Error(
    "NATIVE_LAB_BASE must be a URL path with leading and trailing slashes.",
  );
}
export default defineConfig(({ mode }) => ({
  base,
  // The type-checking worker is lazy. Prebundle its dependency so the first
  // validation in the dev server does not reload an in-progress exercise.
  optimizeDeps: { include: ["typescript"] },
  resolve: {
    alias:
      mode === "test"
        ? [
            {
              find: /^\.\/deferredRoutes$/,
              replacement: fileURLToPath(
                new URL(
                  "./src/app/deferredRoutes.testAdapter.ts",
                  import.meta.url,
                ),
              ),
            },
          ]
        : [],
  },
  worker: { format: "es" },
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id: string) {
          const path = id.replace(/\\/g, "/");
          if (path.includes("/src/content/detailsAr/"))
            return "course-content-ar";
          if (
            /(?:\/src\/content\/(?:v7\/(?:catalog|source)|legacyCatalog|catalog)\.ts)$/.test(
              path,
            )
          )
            return "course-catalog";
          if (path.includes("/src/content/authored/")) return "course-authored";
          if (!path.includes("/node_modules/")) return;
          if (path.includes("prismjs")) return "prism";
          if (path.includes("fuse.js")) return "search";
          if (path.includes("lucide-react")) return "icons";
          if (path.includes("@fontsource")) return "fonts";
          if (
            path.includes("quickjs") ||
            path.includes("sucrase") ||
            path.includes("@babel")
          )
            return "runtime-tools";
        },
      },
    },
  },
}));
