import { CallToAction } from "@/components/CallToAction";
import { ComparisonStats } from "@/components/comparison-stats";
import { Band } from "@/components/page/Band";
import { MediaGrid, type MediaItem } from "@/components/page/MediaGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { CompareTable, SpecTable } from "@/components/page/Tables";
import { Versus } from "@/components/page/Versus";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Globe, Shield, Users, Zap } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Dokku Comparison",
	description:
		"Dokploy vs. Dokku: Compare self-hosted PaaS platforms. See how Dokploy's UI-first approach stacks up against Dokku's CLI-based workflow for deployments.",
};

export const Route = createFileRoute("/dokploy-vs-dokku")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsDokkuPage,
});

type FeatureValue = boolean | "limited";

interface FeatureRow {
	feature: string;
	dokploy: FeatureValue;
	dokku: FeatureValue;
	section?: string;
}

const featureComparisonRows: FeatureRow[] = [
	// Setup & Installation
	{
		feature: "One-command installation",
		dokploy: true,
		dokku: true,
		section: "Setup & Installation",
	},
	{ feature: "Web-based UI dashboard", dokploy: true, dokku: false },
	{
		feature: "Works with firewall and Tailscale out of the box",
		dokploy: true,
		dokku: false,
	},
	{ feature: "Lightweight CPU usage while idle", dokploy: true, dokku: true },
	// Deployment
	{
		feature: "Deploy from GitHub, GitLab, Bitbucket",
		dokploy: true,
		dokku: "limited",
		section: "Deployment",
	},
	{ feature: "Auto-deploy on git push", dokploy: true, dokku: true },
	{ feature: "Docker Compose support", dokploy: true, dokku: "limited" },
	{ feature: "Deploy from custom Docker images", dokploy: true, dokku: true },
	{ feature: "Nixpacks and Buildpack support", dokploy: true, dokku: true },
	{
		feature: "Preview deployments for GitHub pull requests",
		dokploy: true,
		dokku: false,
	},
	{ feature: "One-click app templates", dokploy: true, dokku: false },
	// Networking & Domains
	{
		feature: "Built-in reverse proxy",
		dokploy: true,
		dokku: true,
		section: "Networking & Domains",
	},
	{ feature: "Automatic SSL via Let's Encrypt", dokploy: true, dokku: true },
	{ feature: "Custom domain management via UI", dokploy: true, dokku: false },
	// Data & Backups
	{
		feature: "Database deployment (Postgres, MySQL, Redis, etc.)",
		dokploy: true,
		dokku: true,
		section: "Data & Backups",
	},
	{
		feature: "Scheduled database backups (S3)",
		dokploy: true,
		dokku: "limited",
	},
	{ feature: "Back up arbitrary Docker volumes", dokploy: true, dokku: false },
	// Monitoring & Alerts
	{
		feature: "Real-time monitoring (CPU, RAM, disk)",
		dokploy: true,
		dokku: false,
		section: "Monitoring & Alerts",
	},
	{ feature: "Metrics enabled by default", dokploy: true, dokku: false },
	{ feature: "CPU and memory threshold alerts", dokploy: true, dokku: false },
	{ feature: "Application log viewer in UI", dokploy: true, dokku: false },
	// Teams & Access
	{
		feature: "Teams and multi-user support",
		dokploy: true,
		dokku: false,
		section: "Teams & Access",
	},
	{ feature: "Role-based access control (RBAC)", dokploy: true, dokku: false },
	{ feature: "Projects grouping", dokploy: true, dokku: false },
	{ feature: "Multi-server deployment", dokploy: true, dokku: false },
	{ feature: "API access", dokploy: true, dokku: true },
	{ feature: "AI-assisted deployments", dokploy: true, dokku: false },
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Zap,
		title: "Skip the CLI, ship from a dashboard",
		description:
			"Dokku requires SSH access and CLI commands for every operation—deploying, scaling, configuring domains, managing databases. Dokploy puts all of that in a visual dashboard. Connect your repo, configure your service, and deploy—all without touching a terminal. You still get full Docker access when you need it.",
		image: {
			src: "/images/dokploy-build-logs.webp",
			alt: "Dokploy deployment panel showing build and deployment logs",
		},
	},
	{
		icon: Bell,
		title: "Get monitoring and backups out of the box",
		description:
			"Dokku has no built-in monitoring or backup system—you'd need to set up separate tools and cron jobs. Dokploy includes real-time CPU, memory, and disk metrics, CPU and memory threshold alerts, and scheduled S3-compatible backups for both databases and Docker volumes.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
	{
		icon: Users,
		title: "Built for teams, not just solo operators",
		description:
			"Dokku is fundamentally a single-server, single-user tool. Dokploy supports multi-user access with role-based permissions, project organization, and multi-server deployments. When your project grows from a solo effort to a team operation, Dokploy scales with you.",
		image: {
			src: "/images/dokploy-environments.webp",
			alt: "Dokploy project organization with production and staging environments",
		},
	},
	{
		icon: Globe,
		title: "Manage everything in one place",
		description:
			"With Dokku, databases, SSL, and domains each require separate plugins and CLI commands. Dokploy integrates database management, domain configuration, SSL certificates, Docker Compose, scheduled jobs, rollbacks, and deployment pipelines into a single, cohesive interface—reducing context-switching and operational overhead.",
		image: {
			src: "/images/dokploy-domains.webp",
			alt: "Dokploy domains configuration with automatic HTTPS certificates",
		},
	},
	{
		icon: Shield,
		title: "Give teams more control over access",
		description:
			"Dokploy gives teams built-in role-based access and project organization in the UI, so you can manage services, databases, and infrastructure as you grow across multiple servers—with the right level of oversight for developers seeking control without handing out broad server access. Dokku user access starts at the SSH key level. More granular control for users with specific needs depends on extra plugins or tooling.",
		image: {
			src: "/images/dokploy-users.webp",
			alt: "Dokploy team access and role-based permissions dashboard",
		},
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		dokku: "Git push via SSH",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		dokku: "Docker, Heroku Buildpacks (via plugins)",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		dokku: "None built-in",
	},
];

function DokployVsDokkuPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. Dokku"
				description="Both platforms let you self-host applications on your own server. But they take fundamentally different approaches—GUI-first vs. CLI-first—and that shapes everything about the experience."
				actions={
					<Button size="lg" asChild>
						<Link
							href="https://app.dokploy.com/register"
							target="_blank"
							rel="noopener noreferrer"
						>
							Get started with Dokploy
						</Link>
					</Button>
				}
				footer={
					<Versus
						items={[
							{
								name: "Dokploy",
								text: "For teams that want a visual, full-featured deployment platform with a polished UI, built-in monitoring, database management, multi-server support, and team collaboration—choose Dokploy.",
							},
							{
								name: "Dokku",
								text: "For experienced developers who prefer a CLI-driven, Heroku-like PaaS that's minimal and scriptable, with a plugin ecosystem for extending functionality—choose Dokku. Trade-offs include fewer enterprise features and integrations.",
							},
						]}
					/>
				}
			/>
			<Band
				title="A Dokploy vs. Dokku comparison for growing teams"
				description="Choose Dokploy if you want complete control over your infrastructure with a simpler way to manage apps, databases, and multiple servers."
			/>
			<Section
				center
				title="Dokploy vs. Dokku at a glance"
				description="Read our comprehensive Dokploy vs. Dokku comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "Dokku"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.dokku],
						section: row.section,
					}))}
				/>
			</Section>
			<Section center title="Why you should go with Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				title="Dokploy integrates with the leading solutions"
				description="When it comes to a Dokploy vs. Dokku comparison, you want the self-hosted PaaS that syncs with the tools in your workflow."
			>
				<SpecTable
					columns={["Category", "Dokploy", "Dokku"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.dokku,
					])}
				/>
			</Section>
			<Section
				title="Why Dokploy is perfect for teams of any size"
				description="Whether you've outgrown Dokku's CLI-only workflow or you're choosing your first self-hosted PaaS, Dokploy gives you the visual interface, team features, Docker Compose support, and built-in tooling that Dokku relies on plugins and shell scripts for—all in one cohesive platform."
			/>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
