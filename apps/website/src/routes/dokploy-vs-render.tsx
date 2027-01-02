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
	Archive,
	Bot,
	Building2,
	Container as ContainerIcon,
	Gauge,
} from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Render: Self-Hosted vs. Managed PaaS",
	description:
		"Compare Dokploy vs. Render: infrastructure ownership, Docker Compose support, pricing, and deployment architecture—decide which fits your team.",
};

export const Route = createFileRoute("/dokploy-vs-render")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsRenderPage,
});

const featureComparisonRows = [
	{
		feature: "Self-hostable on your own VPS or server",
		dokploy: true,
		render: false,
	},
	{
		feature: "Run on any cloud provider via SSH",
		dokploy: true,
		render: false,
	},
	{ feature: "Docker Compose support", dokploy: true, render: false },
	{ feature: "Docker Stack support", dokploy: true, render: false },
	{
		feature: "Dockerfile and prebuilt image deploys",
		dokploy: true,
		render: true,
	},
	{
		feature: "Nixpacks and Railpack build support",
		dokploy: true,
		render: false,
	},
	{ feature: "Heroku Buildpacks support", dokploy: true, render: true },
	{ feature: "Paketo Buildpacks support", dokploy: true, render: false },
	{ feature: "Railpack build support", dokploy: true, render: false },
	{ feature: "Custom build servers", dokploy: true, render: false },
	{
		feature: "Named Docker volume backups to S3",
		dokploy: true,
		render: false,
	},
	{
		feature: "Scheduled database backups to S3 (built-in)",
		dokploy: true,
		render: false,
	},
	{
		feature: "Preview deployments for pull requests",
		dokploy: true,
		render: true,
	},
	{ feature: "Multi-server deployment", dokploy: true, render: false },
	{ feature: "Docker Swarm clustering", dokploy: true, render: false },
	{ feature: "One-command installation", dokploy: true, render: false },
	{ feature: "Scheduled jobs (cron)", dokploy: true, render: true },
	{ feature: "Background workers", dokploy: true, render: true },
	{
		feature: "Built-in monitoring metrics (CPU, RAM, Disk)",
		dokploy: true,
		render: false,
	},
	{ feature: "CPU and memory threshold alerts", dokploy: true, render: false },
	{ feature: "Metrics enabled by default", dokploy: true, render: false },
	{ feature: "AI-assisted deployments", dokploy: true, render: false },
	{ feature: "MCP server support", dokploy: true, render: true },
	{ feature: "API and CLI automation", dokploy: true, render: true },
	{ feature: "Fine-grained RBAC (Enterprise)", dokploy: true, render: false },
	{ feature: "SSO / SAML (Enterprise)", dokploy: true, render: true },
	{ feature: "Audit logs (Enterprise)", dokploy: true, render: true },
	{
		feature: "Predictable per-server platform pricing",
		dokploy: true,
		render: false,
	},
	{
		feature: "Persistent disk shared across services",
		dokploy: true,
		render: false,
	},
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Building2,
		title: "Own your infrastructure",
		description:
			"Deploy to any VPS, cloud instance, or dedicated server reachable by SSH—Hetzner, DigitalOcean, AWS, or your own hardware. Render runs services on its own infrastructure; Dokploy puts you in control.",
		image: {
			src: "/images/dokploy-remote-servers.webp",
			alt: "Dokploy remote servers showing connected VPS infrastructure",
		},
	},
	{
		icon: ContainerIcon,
		title: "Keep your Docker Compose workflow",
		description:
			"Deploy multi-service applications directly from your existing Docker Compose or Docker Stack files. Render has no native Compose support, so teams lose the same architecture they use locally.",
		image: {
			src: "/images/dokploy-compose-editor.webp",
			alt: "Dokploy Docker Compose editor with multi-service configuration",
		},
	},
	{
		icon: Archive,
		title: "Back up volumes and databases reliably",
		description:
			"Schedule backups of any named Docker volume, not just managed databases, to S3-compatible storage. Render's persistent disks are tied to a single service instance with no native volume backup export.",
		image: {
			src: "/images/dokploy-create-backup.webp",
			alt: "Dokploy Create Backup modal for database and volume backups",
		},
	},
	{
		icon: Gauge,
		title: "Monitor and alert without extra tooling",
		description:
			"Get CPU, memory, and disk metrics out of the box, with CPU and memory threshold alerts built in. Render has no native monitoring dashboard or automated alerting—you need a third-party solution.",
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
		render: "Workspace plan + per-service compute",
	},
	{
		label: "Entry price",
		dokploy:
			"Managed servers from $19.99/month, or $4.50/month per server you bring (Hobby); self-hosting is free",
		render: "$0/month workspace + compute per service",
	},
	{
		label: "Production tier",
		dokploy: "$15/month (Startup, 3 servers)",
		render: "$25/month workspace + compute per service",
	},
	{
		label: "Apps per server or plan",
		dokploy: "Unlimited",
		render: "No service cap on paid plans",
	},
	{
		label: "Databases",
		dokploy: "Unlimited per server",
		render: "Billed separately per instance",
	},
	{
		label: "Bandwidth",
		dokploy: "Included (your server's allowance)",
		render: "25 GB included on Pro; metered above that",
	},
	{
		label: "Infrastructure",
		dokploy: "Your own servers (any provider)",
		render: "Render-managed only",
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		render: "GitHub, GitLab, Bitbucket",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		render: "Docker (Dockerfile + prebuilt images), Heroku Buildpacks",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		render: "Slack, Email, Webhook (Pro plan+)",
	},
];

function DokployVsRenderPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. Render"
				description="Choose Dokploy and choose control over your servers, setup, and infrastructure bill."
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
								text: "Dokploy gives you PaaS-level simplicity on infrastructure you own. Deploy apps, Docker Compose stacks, databases, and background workers on any VPS or cloud server, with predictable pricing and no vendor lock-in.",
							},
							{
								name: "Render",
								text: "A hosted, fully managed PaaS, Render handles servers, networking, and scaling for you, with service types for web apps, background workers, cron jobs, and managed databases, all billed per service.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. Render at a glance"
				description="Read our comprehensive Render vs. Dokploy features comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "Render"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.render],
					}))}
				/>
			</Section>
			<Section center title="Why you should choose Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				title="Pricing comparison: platform fees vs. per-service compute"
				description="Dokploy Cloud charges per server, not per service, so your platform cost stays flat as your app count grows. Render charges a workspace plan fee plus a separate compute for every service instance, with managed databases, storage, and bandwidth each billed on top."
			>
				<SpecTable
					columns={["", "Dokploy Cloud", "Render"]}
					rows={pricingRows.map((row) => [row.label, row.dokploy, row.render])}
				/>
			</Section>
			<Section title="Dokploy integrates with the leading solutions">
				<SpecTable
					columns={["Category", "Dokploy", "Render"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.render,
					])}
				/>
			</Section>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
