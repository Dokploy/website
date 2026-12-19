import { baseUrl } from "@/lib/shared";
import { source } from "@/lib/source";
import { createFileRoute } from "@tanstack/react-router";

type Entry = {
	url: string;
	lastModified: Date;
	changeFrequency: string;
	priority: number;
};

function toXml(entries: Entry[]) {
	const urls = entries
		.map(
			(e) =>
				`<url>\n<loc>${e.url}</loc>\n<lastmod>${e.lastModified.toISOString()}</lastmod>\n<changefreq>${e.changeFrequency}</changefreq>\n<priority>${e.priority}</priority>\n</url>`,
		)
		.join("\n");

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () => {
				const now = new Date();
				const pages = source.getPages().map((page) => ({
					url: `${baseUrl}${page.url}`,
					lastModified: now,
					changeFrequency: "weekly",
					priority: 0.7,
				}));

				return new Response(
					toXml([
						{
							url: baseUrl,
							lastModified: now,
							changeFrequency: "monthly",
							priority: 1,
						},
						...pages,
					]),
					{ headers: { "Content-Type": "application/xml" } },
				);
			},
		},
	},
});
