import { CallToAction } from "@/components/CallToAction";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Testimonials } from "@/components/Testimonials";
import { ComparisonStats } from "@/components/comparison-stats";
import { Button } from "@/components/ui/button";
import Image from "@/components/ui/image";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Check, Globe, Shield, Users, X, Zap } from "lucide-react";
import { Fragment } from "react";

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

const whyChooseItems = [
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

function FeatureCell({ value }: { value: FeatureValue }) {
	if (value === true)
		return <Check className="mx-auto size-4 text-emerald-500" />;
	if (value === "limited")
		return (
			<span className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-amber-500/90">
				Limited
			</span>
		);
	return <X className="mx-auto size-4 text-muted-foreground/60" />;
}

function DokployVsDokkuPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Dokploy vs. Dokku
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Both platforms let you self-host applications on your own server.
							But they take fundamentally different approaches—GUI-first vs.
							CLI-first—and that shapes everything about the experience.
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For teams that want a visual, full-featured deployment
									platform with a polished UI, built-in monitoring, database
									management, multi-server support, and team
									collaboration—choose Dokploy.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokku
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For experienced developers who prefer a CLI-driven,
									Heroku-like PaaS that's minimal and scriptable, with a plugin
									ecosystem for extending functionality—choose Dokku. Trade-offs
									include fewer enterprise features and integrations.
								</p>
							</div>
						</div>

						<div className="mt-16">
							<h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
								A Dokploy vs. Dokku comparison for growing teams
							</h2>
							<p className="mt-4 text-muted-foreground">
								Choose Dokploy if you want complete control over your
								infrastructure with a simpler way to manage apps, databases, and
								multiple servers.
							</p>
						</div>

						<Button size="lg" className="mt-10" asChild>
							<Link
								href="https://app.dokploy.com/register"
								target="_blank"
								rel="noopener noreferrer"
							>
								Get started with Dokploy
							</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Dokploy vs Dokku at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. Dokku at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Dokploy vs. Dokku comparison before you
							make your decision.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Feature</th>
									<th className="px-4 py-3 text-center font-medium">Dokploy</th>
									<th className="px-4 py-3 text-center font-medium">Dokku</th>
								</tr>
							</thead>
							<tbody>
								{featureComparisonRows.map((row) => (
									<Fragment key={row.feature}>
										{row.section && (
											<tr
												key={`section-${row.section}`}
												className="border-t border-border bg-card"
											>
												<td
													colSpan={3}
													className="app-label px-4 py-2 font-medium"
												>
													{row.section}
												</td>
											</tr>
										)}
										<tr
											key={row.feature}
											className="border-t border-border transition-colors hover:bg-card/60"
										>
											<td className="px-4 py-3 text-sm text-foreground">
												{row.feature}
											</td>
											<td className="px-4 py-3 text-center">
												<FeatureCell value={row.dokploy} />
											</td>
											<td className="px-4 py-3 text-center">
												<FeatureCell value={row.dokku} />
											</td>
										</tr>
									</Fragment>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* Why you should go with Dokploy */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Why you should go with Dokploy
						</h2>
					</div>

					<div className="mx-auto mt-16 max-w-6xl space-y-20">
						{whyChooseItems.map((item, index) => (
							<div
								key={item.title}
								className={`flex flex-col gap-8 md:flex-row md:items-center ${
									index % 2 === 1 ? "md:flex-row-reverse" : ""
								}`}
							>
								<div className="flex-1">
									<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
										<item.icon className="size-4" />
									</div>
									<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
										{item.title}
									</h3>
									<p className="mt-3 leading-relaxed text-muted-foreground">
										{item.description}
									</p>
								</div>
								<div className="flex-1">
									<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
										<Image
											src={item.image.src}
											alt={item.image.alt}
											fill
											className="object-cover object-top"
											sizes="(max-width: 768px) 100vw, 50vw"
										/>
									</div>
								</div>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Dokploy integrates with the leading solutions */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy integrates with the leading solutions
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							When it comes to a Dokploy vs. Dokku comparison, you want the
							self-hosted PaaS that syncs with the tools in your workflow.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Category</th>
									<th className="px-4 py-3 text-left font-medium">Dokploy</th>
									<th className="px-4 py-3 text-left font-medium">Dokku</th>
								</tr>
							</thead>
							<tbody>
								{integrationRows.map((row) => (
									<tr key={row.category} className="border-t border-border">
										<td className="px-4 py-3 text-sm font-medium text-foreground">
											{row.category}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.dokploy}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.dokku}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* Why Dokploy is perfect for teams */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Why Dokploy is perfect for teams of any size
						</h2>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Whether you've outgrown Dokku's CLI-only workflow or you're
							choosing your first self-hosted PaaS, Dokploy gives you the visual
							interface, team features, Docker Compose support, and built-in
							tooling that Dokku relies on plugins and shell scripts for—all in
							one cohesive platform.
						</p>
					</div>
				</Container>
			</section>

			{/* Stats */}
			<ComparisonStats />

			{/* Testimonials */}
			<Testimonials />

			{/* Final CTA */}
			<CallToAction />
		</div>
	);
}
