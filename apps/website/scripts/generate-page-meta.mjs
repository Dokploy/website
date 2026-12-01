// Collects the title and description of every static page under app/ and
// writes them to lib/generated/pages.json. /llms.txt reads that file, so new
// pages show up there automatically on the next build.
//
// Runs before `dev`, `build` and `typecheck` (see package.json).

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const appDir = join(root, "app");
const outFile = join(root, "lib", "generated", "pages.json");

// Landing pages for ads are not meant to be indexed.
const EXCLUDED_PREFIXES = ["/lp"];

const STRING = String.raw`("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\`(?:[^\`\\]|\\.)*\`)`;
const titleRe = new RegExp(
	String.raw`\btitle:\s*(?:\{\s*(?:absolute|default):\s*)?${STRING}`,
);
const descriptionRe = new RegExp(String.raw`\bdescription:\s*${STRING}`);

const unquote = (literal) =>
	literal
		.slice(1, -1)
		.replace(/\\(["'`\\])/g, "$1")
		.replace(/\s+/g, " ")
		.trim();

/** Returns the top-level `metadata` object source, or null. */
function metadataBlock(source) {
	const start = source.search(/export const metadata\b[^=]*=\s*\{/);
	if (start === -1) return null;
	const open = source.indexOf("{", source.indexOf("=", start));
	let depth = 0;
	for (let i = open; i < source.length; i++) {
		if (source[i] === "{") depth++;
		else if (source[i] === "}" && --depth === 0) {
			// Drop nested objects (openGraph, twitter, ...) so their titles
			// do not shadow the page title. Keep `title: { absolute }`.
			return source
				.slice(open + 1, i)
				.replace(/\b(?!title\b)\w+:\s*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, "");
		}
	}
	return null;
}

function readMeta(file) {
	try {
		const block = metadataBlock(readFileSync(file, "utf8"));
		if (!block) return null;
		const title = block.match(titleRe);
		const description = block.match(descriptionRe);
		return {
			title: title ? unquote(title[1]) : undefined,
			description: description ? unquote(description[1]) : undefined,
		};
	} catch {
		return null;
	}
}

const pages = [];

function walk(dir) {
	const entries = readdirSync(dir, { withFileTypes: true });
	const names = new Set(entries.map((e) => e.name));

	if (names.has("page.tsx")) {
		const route = `/${relative(appDir, dir)
			.split(sep)
			.filter((s) => s && !s.startsWith("("))
			.join("/")}`.replace(/\/$/, "");
		const path = route || "/";

		if (!EXCLUDED_PREFIXES.some((p) => path.startsWith(p))) {
			// Client pages keep their metadata in the sibling layout.
			const meta =
				readMeta(join(dir, "page.tsx")) ??
				(names.has("layout.tsx") && dir !== appDir
					? readMeta(join(dir, "layout.tsx"))
					: null);
			if (meta?.title) pages.push({ path, ...meta });
			else console.warn(`[page-meta] no static metadata in ${path}`);
		}
	}

	for (const entry of entries) {
		if (!entry.isDirectory()) continue;
		// Skip dynamic segments, private folders and route handlers.
		if (/^[[_]/.test(entry.name) || entry.name === "api") continue;
		walk(join(dir, entry.name));
	}
}

walk(appDir);
pages.sort((a, b) => a.path.localeCompare(b.path));

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, `${JSON.stringify(pages, null, "\t")}\n`);
console.log(`[page-meta] wrote ${pages.length} pages`);
