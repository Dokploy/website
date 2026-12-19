import { baseUrl } from "@/lib/shared";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(
					`User-Agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
					{ headers: { "Content-Type": "text/plain" } },
				),
		},
	},
});
