import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The CRM live demo is a compiled Flutter app (web/scripts/sync-crm-demo.sh).
    "public/crm/demo/**",
    // Client website demos: plain static sites, not part of this Next.js app.
    "public/demo/**",
    // Unlisted clinic compliance demo preview (static HTML + assets).
    "public/clinic-demo-preview/**",
  ]),
]);

export default eslintConfig;
