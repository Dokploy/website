import { baseUrl } from "@/lib/shared";
import { getLLMText, source } from "@/lib/source";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/llms-full.txt")({
	server: {
		handlers: {
			GET: async () => {
				const pages = source
					.getPages()
					.filter((page) => !page.url.startsWith("/docs/api/"));

				const scanned = await Promise.all(pages.map(getLLMText));

				const content = [
					...scanned,
					"# API Reference",
					"",
					`For the complete API reference, see the OpenAPI specification: ${baseUrl}/openapi.json`,
				];

				return new Response(content.join("\n\n"), {
					headers: { "Content-Type": "text/plain;charset=UTF-8" },
				});
			},
		},
	},
});
