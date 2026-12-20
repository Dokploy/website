import { createFileRoute } from "@tanstack/react-router";

// Same body Next.js generated from the former app/robots.ts.
const ROBOTS = `User-Agent: *
Allow: /

Sitemap: https://dokploy.com/sitemap.xml
Sitemap: https://dokploy.com/llms.txt
`;

export const Route = createFileRoute("/robots.txt")({
	server: {
		handlers: {
			GET: () =>
				new Response(ROBOTS, {
					headers: {
						"Content-Type": "text/plain",
						"Cache-Control": "public, max-age=0, must-revalidate",
					},
				}),
		},
	},
});
