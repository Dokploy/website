import { readFileSync } from "node:fs";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// Same split as the Next.js build: every static page (lib/generated/pages.json,
// written by scripts/generate-page-meta.mjs before the build) is prerendered to
// HTML at build time; /blog and /templates read query params and fresh
// Ghost/templates data, so they stay server-rendered per request, as do the
// dynamic routes (/blog/$slug, /templates/$id, ...).
const SERVER_RENDERED = new Set(["/blog", "/templates"]);
const pages: { path: string }[] = JSON.parse(
	readFileSync(new URL("./lib/generated/pages.json", import.meta.url), "utf8"),
);
const staticPages = [
	...pages.map((p) => p.path).filter((p) => !SERVER_RENDERED.has(p)),
	"/lp/deployment-platform",
];

export default defineConfig({
	resolve: {
		tsconfigPaths: true,
	},
	plugins: [
		tanstackStart(),
		nitro({
			handlers: [
				{
					route: "/**",
					middleware: true,
					handler: "./server/trailing-slash.ts",
				},
			],
			routeRules: Object.fromEntries(
				staticPages.flatMap((path) => [
					[path, { prerender: true }],
					// Prerendered pages are served before middleware runs, so
					// their trailing-slash redirect is a route rule.
					...(path === "/"
						? []
						: [[`${path}/`, { redirect: { to: path, status: 308 } }]]),
				]),
			),
			// satori loads its yoga/harfbuzz .wasm files from disk at runtime,
			// so it must stay an external node_modules package (Next.js used
			// `serverExternalPackages: ["satori"]` for the same reason).
			traceDeps: ["satori*", "harfbuzzjs*", "yoga-layout*"],
			// Serve gzip/brotli versions of the static assets.
			compressPublicAssets: { gzip: true, brotli: true },
		}),
		viteReact(),
	],
});
