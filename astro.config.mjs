// VEON demo: Astro static build. Scoped styles use the class strategy so a parent can style a child component's root.
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "auto" },
  compressHTML: true,
  scopedStyleStrategy: "class",
});
