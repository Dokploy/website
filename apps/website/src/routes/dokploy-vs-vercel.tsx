import { CallToAction } from "@/components/CallToAction";
import { ComparisonStats } from "@/components/comparison-stats";
import { MediaGrid, type MediaItem } from "@/components/page/MediaGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { CompareTable, SpecTable } from "@/components/page/Tables";
import { Versus } from "@/components/page/Versus";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bot,
	Container as ContainerLucide,
	Gauge,
	HardDrive,
	Settings,
} from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Vercel: Docker-Native vs. Serverless",
	description:
		"Compare Dokploy vs. Vercel: Docker support, runtime limits, persistent storage, pricing, and full-stack infrastructure. Decide which fits your team.",
};

export const Route = createFileRoute("/dokploy-vs-vercel")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsVercelPage,
});

const featureComparisonRows = [
	{
		feature: "Self-hostable on your own VPS or server",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Run on any cloud provider via SSH",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Deploy Docker images and containers",
		dokploy: true,
		vercel: false,
	},
	{ feature: "Docker Compose support", dokploy: true, vercel: false },
	{ feature: "Docker Stack support", dokploy: true, vercel: false },
	{
		feature: "Persistent filesystem (Docker volumes)",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Persistent disk shared across services",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Named Docker volume backups to S3",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "One-click scheduled database backups to S3",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Long-running processes and background workers",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "WebSocket connections without function duration limits",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "No platform-imposed execution timeouts",
		dokploy: true,
		vercel: false,
	},
	{ feature: "Custom build servers", dokploy: true, vercel: false },
	{
		feature: "Nixpacks and Railpack build support",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Heroku and Paketo Buildpacks support",
		dokploy: true,
		vercel: false,
	},
	{
		feature: "Preview deployments for pull requests",
		dokploy: true,
		vercel: true,
	},
	{ feature: "Multi-server deployment", dokploy: true, vercel: false },
	{ feature: "Docker Swarm clustering", dokploy: true, vercel: false },
	{ feature: "One-command installation", dokploy: true, vercel: false },
	{ feature: "Scheduled jobs (cron)", dokploy: true, vercel: true },
	{
		feature: "Built-in monitoring metrics (CPU, RAM, Disk)",
		dokploy: true,
		vercel: false,
	},
	{ feature: "Automated metric alerts built in", dokploy: true, vercel: true },
	{ feature: "AI-assisted deployments", dokploy: true, vercel: true },
	{ feature: "MCP server support", dokploy: true, vercel: true },
	{ feature: "API and CLI automation", dokploy: true, vercel: true },
	{ feature: "Fine-grained RBAC (Enterprise)", dokploy: true, vercel: false },
	{ feature: "SSO / SAML (Enterprise)", dokploy: true, vercel: true },
	{ feature: "Audit logs (Enterprise)", dokploy: true, vercel: true },
	{
		feature: "Predictable per-server platform pricing",
		dokploy: true,
		vercel: false,
	},
	{ feature: "No per-seat billing", dokploy: true, vercel: false },
];

const whyChooseItems: MediaItem[] = [
	{
		icon: ContainerLucide,
		title: "Deploy apps with Docker, Compose, and Stack",
		description:
			"Dokploy supports Docker, Docker Compose, and Docker Stack, so your containers run exactly as they do locally—no rewriting for a serverless model. Vercel does not support deploying Docker images or running Docker containers.",
		image: {
			src: "/images/dokploy-compose-editor.webp",
			alt: "Dokploy Docker Compose editor with multi-service configuration",
		},
	},
	{
		icon: Settings,
		title: "Run services without runtime limits",
		description:
			"Dokploy runs apps as containers on servers you control, with no platform-imposed timeouts. Vercel Functions have duration, memory, and payload caps that rule out long-running processes, persistent connections, and media pipelines.",
		image: {
			src: "/images/dokploy-deployment-log.webp",
			alt: "Dokploy application logs streaming from long-running services",
		},
	},
	{
		icon: HardDrive,
		title: "Keep persistent data on your own servers",
		description:
			"Dokploy supports persistent Docker volumes with scheduled S3 backups, making it a stronger fit for stateful apps, SQLite-backed tools, and self-hosted services that need durable local storage. Vercel's filesystem is read-only outside a small scratch space.",
		image: {
			src: "/images/dokploy-create-backup.webp",
			alt: "Dokploy Create Backup modal for database and volume backups",
		},
	},
	{
		icon: Gauge,
		title: "Monitor and alert without extra tooling",
		description:
			"Get CPU, memory, and disk metrics out of the box, with CPU and memory threshold alerts built in. Vercel offers observability for function invocations and edge requests, but not server-level infrastructure metrics.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
	{
		icon: Bot,
		title: "Deploy AI-built apps in governed environments",
		description:
			"Give your team a governed sandbox to ship AI-assisted apps, complete with RBAC, audit logs, SSO, and a path from AI-generated code to a live URL.",
		image: {
			src: "/images/dokploy-audit-logs.webp",
			alt: "Dokploy audit logs tracking deployments in governed environments",
		},
	},
];

const pricingRows = [
	{
		label: "Pricing model",
		dokploy: "Per server",
		vercel: "Per seat + metered usage",
	},
	{
		label: "Entry price",
		dokploy:
			"Managed servers from $19.99/month, or $4.50/month per server you bring (Hobby); self-hosting is free",
		vercel: "Free (Hobby, non-commercial only)",
	},
	{
		label: "Production tier",
		dokploy: "$15/month (Startup, 3 servers)",
		vercel: "$20/month per deploying seat",
	},
	{ label: "Apps per plan", dokploy: "Unlimited", vercel: "Unlimited on Pro" },
	{
		label: "Databases",
		dokploy: "Unlimited per server",
		vercel: "Not included – third-party add-ons",
	},
	{
		label: "Bandwidth",
		dokploy: "Included (your server's allowance)",
		vercel: "1 TB included on Pro; metered above that",
	},
	{
		label: "Infrastructure",
		dokploy: "Your own servers (any provider)",
		vercel: "Vercel-managed only",
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		vercel: "GitHub, GitLab, Bitbucket, Azure DevOps",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		vercel: "Vercel framework detection (35+ frameworks), Vercel CLI",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		vercel: "Slack, Email, Webhook",
	},
];

function DokployVsVercelPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. Vercel"
				description="Learn why so many teams are choosing Dokploy as their application deployment tool over Vercel."
				actions={
					<>
						<Button size="lg" asChild>
							<Link
								href="https://app.dokploy.com/register"
								target="_blank"
								rel="noopener noreferrer"
							>
								Register now
							</Link>
						</Button>
						<Button size="lg" variant="outline" asChild>
							<Link href="/contact">Talk to sales</Link>
						</Button>
					</>
				}
				footer={
					<Versus
						items={[
							{
								name: "Dokploy",
								text: "For full-stack, Docker-native deployment on infrastructure you own—apps, databases, background workers, and Compose stacks on any server, with predictable per-server pricing—choose Dokploy.",
							},
							{
								name: "Vercel",
								text: "For frontend and serverless-first teams that want a managed platform with a global edge network, zero-config framework support, and instant preview deployments—without managing infrastructure.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. Vercel at a glance"
				description="Read our comprehensive Vercel vs. Dokploy features comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "Vercel"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.vercel],
					}))}
				/>
			</Section>
			<Section center title="Why you should choose Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				title="Pricing comparison: per-server vs. per-seat and per-function"
				description="Dokploy Cloud charges per server, not per seat or per function, so your platform cost stays flat as your team and app count grow. Vercel charges $20 per deploying team member per month, plus metered usage across bandwidth, function invocations, active CPU time, and edge requests. For backend-heavy or multi-developer teams, costs can accrue quickly."
			>
				<SpecTable
					columns={["", "Dokploy Cloud", "Vercel"]}
					rows={pricingRows.map((row) => [row.label, row.dokploy, row.vercel])}
				/>
			</Section>
			<Section title="Dokploy integrates with the leading solutions">
				<SpecTable
					columns={["Category", "Dokploy", "Vercel"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.vercel,
					])}
				/>
			</Section>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
