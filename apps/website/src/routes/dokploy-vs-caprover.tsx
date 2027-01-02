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
import { Bell, LayoutDashboard, Users, Zap } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. CapRover Comparison",
	description:
		"Dokploy vs. CapRover: Compare self-hosted PaaS platforms for app deployment, database management, monitoring, and team collaboration.",
};

export const Route = createFileRoute("/dokploy-vs-caprover")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsCapRoverPage,
});

type FeatureValue = boolean | "limited";

interface FeatureRow {
	feature: string;
	dokploy: FeatureValue;
	caprover: FeatureValue;
	section?: string;
}

const featureComparisonRows: FeatureRow[] = [
	// Setup & Installation
	{
		feature: "One-command installation",
		dokploy: true,
		caprover: true,
		section: "Setup & Installation",
	},
	{
		feature: "Installation feedback and progress logs",
		dokploy: true,
		caprover: false,
	},
	{
		feature: "Works with firewall and Tailscale out of the box",
		dokploy: true,
		caprover: false,
	},
	{
		feature: "Lightweight CPU usage while idle",
		dokploy: true,
		caprover: false,
	},
	{
		feature: "Built with Next.js / TypeScript",
		dokploy: true,
		caprover: false,
	},
	// Deployment
	{
		feature: "Deploy from GitHub, GitLab, Bitbucket",
		dokploy: true,
		caprover: "limited",
		section: "Deployment",
	},
	{ feature: "Auto-deploy on git push", dokploy: true, caprover: true },
	{ feature: "Docker Compose support", dokploy: true, caprover: "limited" },
	{
		feature: "Deploy from custom Docker images",
		dokploy: true,
		caprover: true,
	},
	{ feature: "Nixpacks and Buildpack support", dokploy: true, caprover: false },
	{
		feature: "Preview deployments for GitHub pull requests",
		dokploy: true,
		caprover: false,
	},
	{ feature: "One-click app templates", dokploy: true, caprover: true },
	// Networking & Domains
	{
		feature: "Built-in reverse proxy (Dokploy: Traefik, CapRover: Nginx)",
		dokploy: true,
		caprover: true,
		section: "Networking & Domains",
	},
	{ feature: "Automatic SSL via Let's Encrypt", dokploy: true, caprover: true },
	{ feature: "Custom domain management", dokploy: true, caprover: true },
	// Infrastructure
	{
		feature: "Multi-server deployment",
		dokploy: true,
		caprover: "limited",
		section: "Infrastructure",
	},
	{ feature: "Docker Swarm clustering", dokploy: true, caprover: true },
	{
		feature: "Scheduled database backups (S3)",
		dokploy: true,
		caprover: false,
	},
	{
		feature: "Back up arbitrary Docker volumes",
		dokploy: true,
		caprover: false,
	},
	// Monitoring & Alerts
	{
		feature: "Real-time monitoring (CPU, RAM, disk)",
		dokploy: true,
		caprover: false,
		section: "Monitoring & Alerts",
	},
	{ feature: "Metrics enabled by default", dokploy: true, caprover: false },
	{
		feature: "CPU and memory threshold alerts",
		dokploy: true,
		caprover: false,
	},
	// Teams & Access
	{
		feature: "Teams and multi-user support",
		dokploy: true,
		caprover: false,
		section: "Teams & Access",
	},
	{
		feature: "Role-based access control (RBAC)",
		dokploy: true,
		caprover: false,
	},
	{ feature: "Projects grouping", dokploy: true, caprover: false },
	{ feature: "API and CLI access", dokploy: true, caprover: true },
	{ feature: "AI-assisted deployments", dokploy: true, caprover: false },
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Zap,
		title: "Go beyond simple app hosting",
		description:
			"CapRover is great for getting a single app online fast, but Dokploy handles the full deployment lifecycle. From git-connected builds with Nixpacks, Railpack, and Buildpacks to Docker Compose orchestration, preview deployments, rollbacks, and multi-server scaling—Dokploy grows with your project instead of hitting a ceiling.",
		image: {
			src: "/images/dokploy-build-logs.webp",
			alt: "Dokploy deployment panel showing build and deployment logs",
		},
	},
	{
		icon: Bell,
		title: "Monitor, alert, and back up without plugins",
		description:
			"CapRover doesn't include built-in monitoring or backup tools—you'd need to bolt on Prometheus, Grafana, or custom scripts. Dokploy ships with real-time CPU, memory, and disk metrics, CPU and memory threshold alerts, and scheduled S3-compatible backups for databases and volumes, all in one dashboard.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
	{
		icon: Users,
		title: "Collaborate with your team from day one",
		description:
			"CapRover is designed for single-user setups with no built-in team management, RBAC, or project organization. Dokploy supports multiple users, role-based permissions, and project grouping out of the box—making it ready for teams and agencies, not just solo side projects.",
		image: {
			src: "/images/dokploy-users.webp",
			alt: "Dokploy team members with role-based access permissions",
		},
	},
	{
		icon: LayoutDashboard,
		title: "Work in a modern, polished interface",
		description:
			"Dokploy's UI is built with Next.js and TypeScript, offering a fast, consistent experience with predictable workflows. CapRover's captain dashboard is functional but dated, and many operations require CLI commands or manual configuration. Dokploy keeps everything accessible in the browser.",
		image: {
			src: "/images/dokploy-projects-dashboard.webp",
			alt: "Dokploy dashboard with projects and services grid",
		},
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		caprover: "GitHub (via webhook), custom Git",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		caprover: "Docker, Captain Definition file",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		caprover: "None built-in",
	},
];

function DokployVsCapRoverPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. CapRover"
				description="Both platforms let you self-host applications on your own server. But they take very different approaches to deployment, monitoring, and team workflows—here's how they compare."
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
								text: "For teams that want a modern, polished deployment platform with built-in monitoring, automated backups, multi-server support, and a clean UI designed for productivity—choose Dokploy.",
							},
							{
								name: "CapRover",
								text: "For solo developers who want a simple, Heroku-like PaaS with one-click apps and a straightforward captain dashboard that's easy to get started with—choose CapRover.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. CapRover at a glance"
				description="Read our comprehensive Dokploy vs. CapRover comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "CapRover"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.caprover],
						section: row.section,
					}))}
				/>
			</Section>
			<Section center title="Why you should go with Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				title="Dokploy integrates with the leading solutions"
				description="When it comes to a Dokploy vs. CapRover comparison, you want the deployment platform that syncs with the tools in your workflow."
			>
				<SpecTable
					columns={["Category", "Dokploy", "CapRover"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.caprover,
					])}
				/>
			</Section>
			<Section
				title="Why Dokploy is perfect for teams of any size"
				description="Whether you're outgrowing CapRover's single-user setup or planning a production deployment from the start, Dokploy gives you the team features, monitoring, and automation that CapRover leaves out—without sacrificing the simplicity of self-hosted deployments."
			/>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
