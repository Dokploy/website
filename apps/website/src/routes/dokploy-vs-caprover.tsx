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
import { Bell, Check, LayoutDashboard, Users, X, Zap } from "lucide-react";
import { Fragment } from "react";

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

const whyChooseItems = [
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

function DokployVsCapRoverPage() {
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
							Dokploy vs. CapRover
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Both platforms let you self-host applications on your own server.
							But they take very different approaches to deployment, monitoring,
							and team workflows—here's how they compare.
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For teams that want a modern, polished deployment platform
									with built-in monitoring, automated backups, multi-server
									support, and a clean UI designed for productivity—choose
									Dokploy.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									CapRover
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For solo developers who want a simple, Heroku-like PaaS with
									one-click apps and a straightforward captain dashboard that's
									easy to get started with—choose CapRover.
								</p>
							</div>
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

			{/* Dokploy vs CapRover at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. CapRover at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Dokploy vs. CapRover comparison before you
							make your decision.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Feature</th>
									<th className="px-4 py-3 text-center font-medium">Dokploy</th>
									<th className="px-4 py-3 text-center font-medium">
										CapRover
									</th>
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
												<FeatureCell value={row.caprover} />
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
							When it comes to a Dokploy vs. CapRover comparison, you want the
							deployment platform that syncs with the tools in your workflow.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Category</th>
									<th className="px-4 py-3 text-left font-medium">Dokploy</th>
									<th className="px-4 py-3 text-left font-medium">CapRover</th>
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
											{row.caprover}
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
							Whether you're outgrowing CapRover's single-user setup or planning
							a production deployment from the start, Dokploy gives you the team
							features, monitoring, and automation that CapRover leaves
							out—without sacrificing the simplicity of self-hosted deployments.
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
