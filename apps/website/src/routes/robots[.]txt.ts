import { createFileRoute } from "@tanstack/react-router";

// llms.txt is not a sitemap, so it is not listed here.
const ROBOTS = `User-Agent: *
Allow: /

Sitemap: https://dokploy.com/sitemap.xml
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
