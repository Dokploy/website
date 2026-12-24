import { swr } from "@/lib/cache";
import pages from "@/lib/generated/pages.json";
import { getPosts } from "@/lib/ghost";
import {
	CLOUD_SIZES,
	CONNECT_EXTRA_SERVER_MONTHLY,
	CONNECT_PLANS,
	CONNECT_YEARLY_DISCOUNT,
} from "@/lib/pricing-plans";
import { getTemplates } from "@/lib/templates";
import { createFileRoute } from "@tanstack/react-router";

// Cached in memory and regenerated at most once an hour so new blog posts,
// templates and docs pages show up without a redeploy.
const REVALIDATE_MS = 3600 * 1000;

const BASE_URL = "https://dokploy.com";
const DOCS_URL = "https://docs.dokploy.com";

type Page = { path: string; title: string; description?: string };

const SECTIONS: { heading: string; match: (path: string) => boolean }[] = [
	{
		heading: "Product pages",
		match: (p) =>
			[
				"/",
				"/enterprise",
				"/deploy-ai",
				"/sandbox-software",
				"/self-hosted-paas",
			].includes(p) || p.startsWith("/features/"),
	},
	{
		heading: "Compare",
		match: (p) => p === "/comparison" || p.startsWith("/dokploy-vs-"),
	},
	{ heading: "Industries", match: (p) => p.startsWith("/industries") },
	{
		heading: "Company",
		match: (p) => ["/partners", "/jobs", "/contact"].includes(p),
	},
	{
		heading: "Legal",
		match: (p) =>
			["/terms-of-service", "/terms", "/privacy", "/security"].includes(p),
	},
];

// Rendered on their own below.
const HANDLED_ELSEWHERE = new Set(["/pricing", "/blog", "/templates"]);

const usd = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

const link = (page: Page) =>
	`- [${page.title}](${BASE_URL}${page.path === "/" ? "/" : page.path})${
		page.description ? `: ${page.description}` : ""
	}`;

function pricingSection(): string[] {
	const cloud = CLOUD_SIZES.map(
		(s) =>
			`  - ${s.name}: ${usd(s.price)}/mo (${s.cpus} vCPU, ${
				s.memoryGb
			} GB RAM, ${s.storageGb} GB storage, ${s.transferTb} TB transfer)`,
	);
	const connect = CONNECT_PLANS.map(
		(p) =>
			`  - ${p.name}: ${usd(p.monthly)}${p.unit.replace(
				/\s+/g,
				"",
			)}. ${p.detail.replace("{extra}", usd(CONNECT_EXTRA_SERVER_MONTHLY))}`,
	);

	return [
		"## Pricing",
		"",
		`- [Pricing](${BASE_URL}/pricing): Three ways to run Dokploy.`,
		"- **Dokploy Cloud**: fully managed, the server is included in the price. Billed monthly.",
		...cloud,
		`- **Dokploy Connect**: Dokploy runs the dashboard, you connect servers from any provider. ${Math.round(
			CONNECT_YEARLY_DISCOUNT * 100,
		)}% off when billed yearly.`,
		...connect,
		"  - Enterprise: SSO, SCIM, audit logs, custom roles, MSA/SLA. Contact sales.",
		"- **Self-hosted**: the open source edition is free with unlimited servers and users. Enterprise (SSO, audit logs, custom roles, white labeling, SLA) requires a commercial licence; contact sales.",
	];
}

/** Pulls the docs page list from the docs site's own generated llms.txt. */
async function docsSection(): Promise<string[]> {
	const fallback = [
		`- [Documentation](${DOCS_URL}/docs/core): Full technical documentation`,
	];
	try {
		const res = await fetch(`${DOCS_URL}/llms.txt`);
		if (!res.ok) throw new Error(`status ${res.status}`);
		const text = await res.text();
		const lines = text.split("\n");
		const start = lines.findIndex((l) => l.trim() === "## Docs");
		if (start === -1) return fallback;
		const end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
		const docs = lines
			.slice(start + 1, end === -1 ? undefined : end)
			.filter((l) => l.startsWith("- "));
		return docs.length ? docs : fallback;
	} catch (error) {
		console.error("[llms.txt] could not load docs index:", error);
		return fallback;
	}
}

async function render(): Promise<string> {
	const [docs, posts, templates] = await Promise.all([
		docsSection(),
		getPosts(),
		getTemplates().catch(() => []),
	]);

	const all = pages as Page[];
	const used = new Set<string>(HANDLED_ELSEWHERE);

	const pageSections = SECTIONS.flatMap(({ heading, match }) => {
		const items = all.filter((p) => match(p.path));
		for (const p of items) used.add(p.path);
		return items.length ? [`## ${heading}`, "", ...items.map(link), ""] : [];
	});
	// Any page that no section claims still gets listed.
	const other = all.filter((p) => !used.has(p.path));

	const sortedPosts = [...posts].sort(
		(a, b) =>
			new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
	);

	const lines = [
		"# Dokploy",
		"",
		"> Dokploy is an open source, self-hostable Platform as a Service (PaaS) that simplifies deploying and managing applications, databases and Docker Compose stacks on your own servers. It is built on Docker and Traefik, and is available as a free self-hosted install, as Dokploy Cloud (managed, server included) or as Dokploy Connect (managed dashboard, your own servers). Enterprise features such as SSO, fine-grained RBAC, audit logs and white labeling require a commercial licence.",
		"",
		"Dokploy deploys any application using Nixpacks, Heroku Buildpacks or a Dockerfile, alongside databases and Docker Compose stacks, across one or many servers. It supports Docker Swarm clustering, real-time monitoring, automated backups, role-based access control, isolated sandboxes for AI-generated code, and a built-in MCP server (OAuth, at /api/mcp on each instance) so AI agents can operate Dokploy directly.",
		"",
		"Key facts:",
		"- Source code: https://github.com/dokploy/dokploy",
		"- Databases: PostgreSQL, MySQL, MariaDB, MongoDB and Redis, with built-in backups",
		"- Multi-server and Docker Swarm cluster support",
		"- Enterprise: SSO/SAML, SCIM, fine-grained RBAC, audit logs, white labeling",
		`- ${
			templates.length ? `${templates.length}+` : "Hundreds of"
		} one-click templates (${BASE_URL}/templates)`,
		"- REST API (OpenAPI) with scoped API key permissions, CLI, and a built-in MCP server",
		"- Notifications via Slack, Discord, Telegram, email and webhooks",
		"",
		...pricingSection(),
		"",
		...pageSections,
		...(other.length ? ["## Other pages", "", ...other.map(link), ""] : []),
		"## Docs",
		"",
		...docs,
		"",
		`- [Full docs as plain text](${DOCS_URL}/llms-full.txt)`,
		`- [OpenAPI specification](${DOCS_URL}/openapi.json)`,
		"",
		"## Blog",
		"",
		`- [Blog](${BASE_URL}/blog): Deployment guides and product updates`,
		...sortedPosts.map(
			(post) =>
				`- [${post.title}](${BASE_URL}/blog/${post.slug})${
					post.custom_excerpt
						? `: ${post.custom_excerpt.replace(/\s+/g, " ")}`
						: ""
				}`,
		),
		"",
		"## External",
		"",
		"- [GitHub](https://github.com/dokploy/dokploy): Source code and issues",
		"- [Discord](https://discord.gg/2tBnJ3jDJc): Community support",
		"- [X / Twitter](https://x.com/getdokploy): Product updates",
		"",
	];

	return lines.join("\n");
}

async function GET() {
	const body = await swr("llms.txt", REVALIDATE_MS, render);
	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}

export const Route = createFileRoute("/llms.txt")({
	server: {
		handlers: { GET: () => GET() },
	},
});
