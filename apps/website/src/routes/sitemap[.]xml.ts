import { swr } from "@/lib/cache";
import { getPosts } from "@/lib/ghost";
import { getTemplates } from "@/lib/templates";
import { createFileRoute } from "@tanstack/react-router";

type SitemapEntry = {
	url: string;
	lastModified: Date;
	changeFrequency: "yearly" | "monthly" | "weekly";
	priority: number;
};

const BASE_URL = "https://dokploy.com";

const corePages: { path: string; priority: number }[] = [
	{ path: "/pricing", priority: 0.9 },
	{ path: "/enterprise", priority: 0.9 },
	{ path: "/deploy-ai", priority: 0.8 },
	{ path: "/self-hosted-paas", priority: 0.8 },
	{ path: "/sandbox-software", priority: 0.8 },
	{ path: "/contact", priority: 0.7 },
	{ path: "/partners", priority: 0.6 },
	{ path: "/jobs", priority: 0.7 },
];

const featurePages = [
	"/features/application-deployment-platform",
	"/features/application-management-software",
	"/features/database-management-tool",
	"/features/container-server-monitoring",
	"/features/security",
	"/features/role-based-access-control",
	"/features/single-sign-on",
	"/features/audit-logs",
	"/features/white-labeling",
];

const comparisonPages = [
	"/comparison",
	"/dokploy-vs-coolify",
	"/dokploy-vs-portainer",
	"/dokploy-vs-caprover",
	"/dokploy-vs-dokku",
	"/dokploy-vs-render",
	"/dokploy-vs-railway",
	"/dokploy-vs-vercel",
	"/dokploy-vs-easypanel",
];

const industryPages = [
	"/industries",
	"/industries/finance-banking",
	"/industries/agencies",
	"/industries/healthcare",
	"/industries/government",
	"/industries/manufacturing",
	"/industries/pharmaceuticals",
	"/industries/higher-education",
];

const legalPages = ["/terms-of-service", "/terms", "/privacy", "/security"];

async function sitemap(): Promise<SitemapEntry[]> {
	const posts = await getPosts();
	const templates = await getTemplates();
	const now = new Date();

	return [
		{
			url: BASE_URL,
			lastModified: now,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${BASE_URL}/blog`,
			lastModified: now,
			changeFrequency: "weekly",
			priority: 0.8,
		},
		...corePages.map(({ path, priority }) => ({
			url: `${BASE_URL}${path}`,
			lastModified: now,
			changeFrequency: "monthly" as const,
			priority,
		})),
		...featurePages.map((path) => ({
			url: `${BASE_URL}${path}`,
			lastModified: now,
			changeFrequency: "monthly" as const,
			priority: 0.7,
		})),
		...comparisonPages.map((path) => ({
			url: `${BASE_URL}${path}`,
			lastModified: now,
			changeFrequency: "monthly" as const,
			priority: 0.6,
		})),
		...industryPages.map((path) => ({
			url: `${BASE_URL}${path}`,
			lastModified: now,
			changeFrequency: "monthly" as const,
			priority: 0.7,
		})),
		...legalPages.map((path) => ({
			url: `${BASE_URL}${path}`,
			lastModified: now,
			changeFrequency: "yearly" as const,
			priority: 0.3,
		})),
		...posts.map((post) => ({
			url: `${BASE_URL}/blog/${post.slug}`,
			lastModified: new Date(post.published_at),
			changeFrequency: "monthly" as const,
			priority: 0.8,
		})),
		{
			url: `${BASE_URL}/templates`,
			lastModified: now,
			changeFrequency: "weekly" as const,
			priority: 0.8,
		},
		...templates.map((template) => ({
			url: `${BASE_URL}/templates/${template.id}`,
			lastModified: now,
			changeFrequency: "weekly" as const,
			priority: 0.7,
		})),
	];
}

// Same XML serialization Next.js used for app/sitemap.ts.
function toXml(entries: SitemapEntry[]): string {
	let content = '<?xml version="1.0" encoding="UTF-8"?>\n';
	content += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
	for (const item of entries) {
		content += "<url>\n";
		content += `<loc>${item.url}</loc>\n`;
		content += `<lastmod>${item.lastModified.toISOString()}</lastmod>\n`;
		content += `<changefreq>${item.changeFrequency}</changefreq>\n`;
		content += `<priority>${item.priority}</priority>\n`;
		content += "</url>\n";
	}
	content += "</urlset>\n";
	return content;
}

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: async () => {
				const xml = await swr("sitemap.xml", 3600 * 1000, async () =>
					toXml(await sitemap()),
				);
				return new Response(xml, {
					headers: {
						"Content-Type": "application/xml",
						"Cache-Control": "public, max-age=0, must-revalidate",
					},
				});
			},
		},
	},
});
