import { baseUrl } from "@/lib/shared";
import { source } from "@/lib/source";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/llms.txt")({
	server: {
		handlers: {
			GET: () => {
				const pages = source.getPages();
				const docsPages = pages.filter(
					(page) => !page.url.startsWith("/docs/api/"),
				);

				const lines = [
					"# Dokploy Documentation",
					"",
					"> Dokploy is an open-source, self-hostable Platform as a Service (PaaS) that simplifies the deployment and management of applications, databases, and services.",
					"",
					"## Docs",
					"",
					...docsPages.map(
						(page) =>
							`- [${page.data.title}](${baseUrl}${page.url})${page.data.description ? `: ${page.data.description}` : ""}`,
					),
					"",
					"## API Reference",
					"",
					`- [OpenAPI Specification](${baseUrl}/openapi.json): Complete API reference in OpenAPI format`,
					"",
					"## Full Documentation",
					"",
					`- [llms-full.txt](${baseUrl}/llms-full.txt): All documentation pages as plain text`,
				];

				return new Response(lines.join("\n"), {
					headers: { "Content-Type": "text/plain;charset=UTF-8" },
				});
			},
		},
	},
});
