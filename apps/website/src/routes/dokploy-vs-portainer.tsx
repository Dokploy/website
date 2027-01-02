import { CallToAction } from "@/components/CallToAction";
import { ComparisonStats } from "@/components/comparison-stats";
import { MediaGrid, type MediaItem } from "@/components/page/MediaGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { CompareTable, SpecTable } from "@/components/page/Tables";
import { Versus } from "@/components/page/Versus";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Globe, Users, Zap } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Portainer Comparison",
	description:
		"Comparing Dokploy vs. Portainer? See how these self-hosted or cloud container tools stack up on deployment, reverse proxy, multi-server support, and more.",
};

export const Route = createFileRoute("/dokploy-vs-portainer")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsPortainerPage,
});

type FeatureValue = boolean | "limited";

interface FeatureRow {
	feature: string;
	dokploy: FeatureValue;
	portainer: FeatureValue;
	section?: string;
}

const featureComparisonRows: FeatureRow[] = [
	// Setup & Installation
	{
		feature: "One-command installation",
		dokploy: true,
		portainer: true,
		section: "Setup & Installation",
	},
	{
		feature: "Installation feedback and progress logs",
		dokploy: true,
		portainer: false,
	},
	{
		feature: "Works with firewall and Tailscale out of the box",
		dokploy: true,
		portainer: false,
	},
	{
		feature: "Lightweight CPU usage while idle",
		dokploy: true,
		portainer: true,
	},
	// Deployment
	{
		feature: "Deploy web apps from git repos (GitHub, GitLab, Bitbucket)",
		dokploy: true,
		portainer: "limited",
		section: "Deployment",
	},
	{ feature: "Auto-deploy on git push", dokploy: true, portainer: "limited" },
	{ feature: "Docker Compose support", dokploy: true, portainer: true },
	{
		feature: "Deploy from custom Docker images",
		dokploy: true,
		portainer: true,
	},
	{
		feature: "Nixpacks and Heroku Buildpack support",
		dokploy: true,
		portainer: false,
	},
	{
		feature: "Preview deployments for GitHub pull requests",
		dokploy: true,
		portainer: false,
	},
	{
		feature: "One-click open source templates",
		dokploy: true,
		portainer: true,
	},
	// Networking & Domains
	{
		feature: "Built-in reverse proxy (Traefik)",
		dokploy: true,
		portainer: false,
		section: "Networking & Domains",
	},
	{
		feature: "Automatic SSL certificates via Let's Encrypt",
		dokploy: true,
		portainer: false,
	},
	{ feature: "Custom domain management", dokploy: true, portainer: false },
	// Infrastructure
	{
		feature: "Multi-server support",
		dokploy: true,
		portainer: true,
		section: "Infrastructure",
	},
	{ feature: "Docker Swarm clustering", dokploy: true, portainer: true },
	{ feature: "Kubernetes support", dokploy: false, portainer: true },
	// Configuration & Services
	{
		feature: "Real-time monitoring (CPU, RAM, disk)",
		dokploy: true,
		portainer: "limited",
		section: "Configuration & Services",
	},
	{ feature: "Metrics enabled by default", dokploy: true, portainer: false },
	{
		feature: "CPU and memory threshold alerts",
		dokploy: true,
		portainer: false,
	},
	{
		feature: "Application and container log viewer",
		dokploy: true,
		portainer: true,
	},
	// Teams & Access
	{
		feature: "Teams and multi-user support",
		dokploy: true,
		portainer: true,
		section: "Teams & Access",
	},
	{
		feature: "Role-based access control (RBAC)",
		dokploy: true,
		portainer: true,
	},
	{ feature: "Projects grouping", dokploy: true, portainer: false },
	{ feature: "API and CLI access", dokploy: true, portainer: true },
	{ feature: "AI-assisted deployments", dokploy: true, portainer: false },
	{ feature: "Free community edition", dokploy: true, portainer: true },
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Zap,
		title: "Deploy web services end-to-end, don't just manage containers",
		description:
			"Dokploy is a full deployment platform. Connect your git repos, and it handles the rest: building code, running it in containers, routing traffic through its built-in reverse proxy, and issuing SSL certificates automatically. Whether you're deploying web apps with Docker Compose files or spinning up databases on a cheap VPS, there's no bash script to maintain and no separate proxy to configure.",
		image: {
			src: "/images/dokploy-build-logs.webp",
			alt: "Dokploy deployment panel showing build and deployment logs",
		},
	},
	{
		icon: Globe,
		title: "Get built-in networking without extra tools",
		description:
			"Dokploy offers a built-in reverse proxy, managed domains, and automatic SSL certificate issuance. It ships with Traefik integrated, so assigning a domain to a service and getting a valid HTTPS certificate is a few clicks in the UI. You can also manage Traefik config directly via the file editor if you need more control.",
		image: {
			src: "/images/dokploy-domains.webp",
			alt: "Dokploy domains configuration with automatic HTTPS certificates",
		},
	},
	{
		icon: Bell,
		title: "Monitor, back up, and alert from one dashboard",
		description:
			"Dokploy has real-time CPU, memory, and disk metrics, CPU and memory threshold alerts, and scheduled S3-compatible database and volume backups built in. There's less to install, less to maintain, and less to go wrong. Troubleshooting is also simpler: logs, metrics, and alerts all live in the same UI.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
	{
		icon: Users,
		title: "Switch to a more flexible workflow as your project grows",
		description:
			"Dokploy's core platform is free and open source, so solo developers, startups, and teams can deploy without a paid plan. You can manage multi-server deployments, organize services into projects, control user permissions, schedule jobs, roll back releases, and deploy across multiple environments. Enterprise features such as SSO, SCIM, audit logs, and custom roles are available under a license when you need them. Whether you're a student running a side project or an agency managing client instances, the same tool scales with you.",
		image: {
			src: "/images/dokploy-projects-dashboard.webp",
			alt: "Dokploy projects dashboard with services grid and environment selector",
		},
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		portainer: "Git Generic (any URL with credentials)",
	},
	{
		category: "Build and deployment systems",
		dokploy:
			"Docker, Docker Compose, Nixpacks, Railpack, Heroku Buildpacks, Paketo Buildpacks, Static",
		portainer: "Docker, Docker Compose",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		portainer: "Slack, Microsoft Teams, Email (SMTP), Webhook",
	},
];

function DokployVsPortainerPage() {
	return (
		<>
			<PageHero
				title="Dokploy vs. Portainer"
				description="Both tools help you manage containers on your own server. But they solve very different problems—here's what that means for your setup."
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
								text: "For scaling teams that want to self-host web apps and databases with a polished UI, automated deployments from git repos, multi-server support, a built-in reverse proxy, and SSL.",
							},
							{
								name: "Portainer",
								text: "For enterprises that already run Kubernetes and want a GUI to manage containers, images, and stacks. A practical choice for ops-focused users who need visibility into existing infrastructure.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. Portainer at a glance"
				description="Read our comprehensive Dokploy vs. Portainer comparison before you make your decision."
			>
				<CompareTable
					names={["Dokploy", "Portainer"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.portainer],
						section: row.section,
					}))}
				/>
			</Section>
			<Section center title="Why you should go with Dokploy">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				title="Deploy AI tools in a secure environment"
				description="Create sandboxes with Dokploy that combine multitenancy, SSO, and audit logs in a single setup. Every deployment is logged, access is tied to your identity provider, workspaces are kept separate, and non-technical users can go from code to a running app without an engineer involved."
			>
				<WideShot
					src="/images/dokploy-audit-logs.webp"
					alt="Dokploy audit logs tracking every deployment and user action"
				/>
			</Section>
			<Section
				title="Dokploy integrates with the leading solutions"
				description="When it comes to a Dokploy vs. Portainer comparison, you want the container management solution that syncs with the tools in your workflow."
			>
				<SpecTable
					columns={["Category", "Dokploy", "Portainer"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.portainer,
					])}
				/>
			</Section>
			<Section
				title="Why Dokploy is perfect for teams of any size"
				description="Whether you're a startup founder deploying your first web app on a cheap VPS or a growing team managing multiple services across servers, Dokploy's flexible, polished platform makes self-hosting accessible to everyone—from beginners and non-technical users who've never touched a bash script to engineers who want full control over their config, containers, and workflow."
			/>
			<ComparisonStats />
			<CallToAction />
		</>
	);
}
