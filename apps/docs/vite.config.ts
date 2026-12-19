import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig({
	server: {
		port: 3002,
	},
	plugins: [
		fumadocsMdx(),
		tailwindcss(),
		tanstackStart(),
		react(),
		// Node.js server output: `node .output/server/index.mjs`
		nitro({
			preset: "node-server",
			// pre-compressed (gzip + brotli) static assets and prerendered pages
			compressPublicAssets: { gzip: true, brotli: true },
			// Static HTML for every docs page at build time (same as `generateStaticParams` in the Next.js app),
			// served from the public asset manifest. Starts from the root of each sidebar tab and follows links.
			prerender: {
				routes: ["/docs/core", "/docs/cli", "/docs/api"],
				crawlLinks: true,
				ignore: [(path: string) => !path.startsWith("/docs/")],
			},
		}),
	],
	resolve: {
		tsconfigPaths: true,
		alias: {
			tslib: "tslib/tslib.es6.js",
		},
	},
});
