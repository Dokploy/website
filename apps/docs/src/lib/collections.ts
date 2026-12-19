import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";

// Content collection compiled by the Fumadocs MDX Vite plugin.
// Kept free of server-only code so client components can import `docsClient`.
export const docs = defineDocs({
	dir: "content/docs",
	docs: {
		mdxOptions: applyMdxPreset({
			rehypeCodeOptions: {
				// `language-*` class on <code>, read by the code block header (components/mdx.tsx)
				addLanguageClass: true,
				themes: { light: "github-light", dark: "houston" },
			},
		}),
		postprocess: {
			// same output as before (no explicit `[#id]` heading ids)
			includeProcessedMarkdown: { headingIds: false },
		},
	},
});

export const docsClient = docs.client();
