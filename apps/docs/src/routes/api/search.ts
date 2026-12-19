import { source } from "@/lib/source";
import { createFileRoute } from "@tanstack/react-router";
import { createFromSource } from "fumadocs-core/search/server";

const server = createFromSource(source, {
	// https://docs.orama.com/docs/orama-js/supported-languages
	language: "english",
	// Configure tag filter based on the first slug (core, cli, api)
	async buildIndex(page) {
		const structuredData =
			typeof page.data.structuredData === "function"
				? await page.data.structuredData()
				: page.data.structuredData;

		return {
			title: page.data.title ?? "",
			description: page.data.description,
			url: page.url,
			id: page.url,
			structuredData,
			// Assign tag based on the first slug (core, cli, api)
			tag: page.slugs[0] || "all",
		};
	},
});

export const Route = createFileRoute("/api/search")({
	server: {
		handlers: {
			GET: async ({ request }) => server.GET(request),
		},
	},
});
