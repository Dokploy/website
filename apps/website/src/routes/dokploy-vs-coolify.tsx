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
import { Bell, Bot, Cpu, LayoutDashboard, Plug, Zap } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Coolify Comparison",
	description:
		"Dokploy vs. Coolify at a glance: How to choose the right self-hosted open deployment option for your applications.",
};

export const Route = createFileRoute("/dokploy-vs-coolify")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsCoolifyPage,
});

const featureComparisonRows = [
	{ feature: "One-command installation", dokploy: true, coolify: true },
	{
		feature: "Installation feedback and progress logs",
		dokploy: true,
		coolify: true,
	},
	{
		feature: "Works with firewall and Tailscale out of the box",
		dokploy: true,
		coolify: false,
	},
	{
		feature: "Lightweight CPU usage while idle",
		dokploy: true,
		coolify: false,
	},
	{ feature: "Low memory usage", dokploy: true, coolify: true },
	{ feature: "Teams and organizations support", dokploy: true, coolify: true },
	{ feature: "Projects grouping", dokploy: true, coolify: true },
	{ feature: "Consistent, responsive UI", dokploy: true, coolify: false },
	{ feature: "Built with Next.js / TypeScript", dokploy: true, coolify: false },
	{ feature: "AI-assisted deployments", dokploy: true, coolify: false },
	{ feature: "Deploy from custom Docker images", dokploy: true, coolify: true },
	{
		feature: "Database deployment (Postgres, MySQL, Redis, etc.)",
		dokploy: true,
		coolify: true,
	},
	{ feature: "Scheduled database backups (S3)", dokploy: true, coolify: true },
	{
		feature: "Back up arbitrary Docker volumes, not just databases",
		dokploy: true,
		coolify: false,
	},
	{
		feature: "Preview deployments for GitHub pull requests",
		dokploy: true,
		coolify: true,
	},
	{ feature: "API and CLI tools for automation", dokploy: true, coolify: true },
	{ feature: "Multi-server deployment", dokploy: true, coolify: true },
	{ feature: "Docker Swarm clustering", dokploy: true, coolify: "limited" },
	{ feature: "Cron jobs inside containers", dokploy: true, coolify: true },
	{ feature: "Cron jobs on your host machine", dokploy: true, coolify: false },
	{
		feature: "Monitoring metrics (CPU, RAM, Disk)",
		dokploy: true,
		coolify: "limited",
	},
	{ feature: "Metrics enabled by default", dokploy: true, coolify: false },
	{ feature: "CPU and memory threshold alerts", dokploy: true, coolify: false },
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Zap,
		title: "Benefit from a fast, reliable setup",
		description:
			"Use a single command to deploy with Dokploy, which works seamlessly across firewalls, Tailscale, and secure environments. Launch applications faster with Dokploy's optimized build system.",
		image: {
			src: "/images/dokploy-build-logs.webp",
			alt: "Dokploy deployment panel showing build and deployment logs",
		},
	},
	{
		icon: Cpu,
		title: "Do more with less",
		description:
			"Keep your VPS fast and responsive with Dokploy's lightweight architecture, which uses minimal CPU and memory, even while idle. Automate builds, alerts, and scaling events effortlessly.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
	{
		icon: Plug,
		title: "Integrate with your favorite platforms",
		description:
			"Connect Dokploy to GitHub, GitLab, Bitbucket, and Gitea. Dokploy supports Docker, Compose, Nixpacks, Railpack, and Heroku and Paketo Buildpacks, pulls secrets from providers like HashiCorp Vault, Infisical, and Doppler, and lets you automate everything through the API, CLI, and MCP server.",
		image: {
			src: "/images/dokploy-provider-settings.webp",
			alt: "Dokploy deploy settings with GitHub, GitLab, Bitbucket and other providers",
		},
	},
	{
		icon: LayoutDashboard,
		title: "Experience an intuitive, polished UX",
		description:
			"Enjoy a clean, consistent UI, powered by Next.js and TypeScript. Dokploy is the modern deployment dashboard, optimized for productivity and clarity, with smooth navigation and predictable save behavior.",
		image: {
			src: "/images/dokploy-projects-dashboard.webp",
			alt: "Dokploy projects dashboard with services grid and environment selector",
		},
	},
	{
		icon: Bell,
		title: "Know what's happening before it's a problem",
		description:
			"Built-in metrics, CPU and memory threshold alerts, and volume backups make Dokploy ideal for serious deployments. Monitor CPU, memory, and disk usage, export logs and metrics to tools like Loki and Datadog, roll back to a previous release, and keep data safe with S3-compatible backups.",
		image: {
			src: "/images/dokploy-backups.webp",
			alt: "Dokploy scheduled database backups with S3 destination",
		},
	},
	{
		icon: Bot,
		title: "Deploy apps built with AI tools",
		description:
			"Provide your team with a governed environment to ship AI-built apps, including sandboxed environments, enterprise security, and a path from AI-generated code to a live URL.",
		image: {
			src: "/images/dokploy-audit-logs.webp",
			alt: "Dokploy audit logs tracking deployments in governed environments",
		},
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		coolify: "GitHub, Git Generic",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		coolify: "Docker, Docker Compose, Nixpacks",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		coolify: "Slack, Discord, Telegram, Email (SMTP), Pushover, Resend, Teams",
	},
];

function DokployVsCoolifyPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. Coolify"
				description="If you're looking for a self-hosted, open deployment solution that lets you run applications on your own VPS or hardware, Dokploy and Coolify are the two leading options. But which should you choose?"
				actions={
					<Button size="lg" asChild>
						<Link
							href="https://app.dokploy.com/register"
							target="_blank"
							rel="noopener noreferrer"
						>
							Register now
						</Link>
					</Button>
				}
				footer={
					<Versus
						items={[
							{
								name: "Dokploy",
								text: "For a polished, intuitive, open deployment solution with powerful automation, AI, monitoring and integration features – designed for developers who want control without complexity – choose Dokploy.",
							},
							{
								name: "Coolify",
								text: "For an open source deployment tool that's geared toward indie devs and OSS hobbyists, with an accessible, less polished approach that suits individuals over businesses, choose Coolify.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. Coolify at a glance"
				description="Read our comprehensive Coolify vs. Dokploy features comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "Coolify"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.coolify],
					}))}
				/>
			</Section>
			<Section center title="Why you should choose Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section title="Dokploy integrates with the leading solutions">
				<SpecTable
					columns={["Category", "Dokploy", "Coolify"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.coolify,
					])}
				/>
			</Section>
			<Section
				title="Why Dokploy is perfect for teams of any size"
				description="Empower every team, from solo developers to enterprise engineering squads, with a deployment platform built for collaboration and control. Dokploy's organizational and project structuring features make it simple for you to manage users, permissions, and environments, while its automation and monitoring tools scale seamlessly as your team grows. Whether you're running one app or hundreds, Dokploy adapts to your needs without adding complexity."
			/>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
