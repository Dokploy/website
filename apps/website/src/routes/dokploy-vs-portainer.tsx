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
import { Bell, Check, Globe, Users, X, Zap } from "lucide-react";
import { Fragment } from "react";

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

const whyChooseItems = [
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

function DokployVsPortainerPage() {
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
							Dokploy vs. Portainer
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Both tools help you manage containers on your own server. But they
							solve very different problems—here's what that means for your
							setup.
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For scaling teams that want to self-host web apps and
									databases with a polished UI, automated deployments from git
									repos, multi-server support, a built-in reverse proxy, and
									SSL.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Portainer
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For enterprises that already run Kubernetes and want a GUI to
									manage containers, images, and stacks. A practical choice for
									ops-focused users who need visibility into existing
									infrastructure.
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

			{/* Dokploy vs Portainer at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. Portainer at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Dokploy vs. Portainer comparison before you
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
										Portainer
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
												<FeatureCell value={row.portainer} />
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

			{/* Deploy AI tools in a secure environment */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-3xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Deploy AI tools in a secure environment
						</h2>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Create sandboxes with Dokploy that combine multitenancy, SSO, and
							audit logs in a single setup. Every deployment is logged, access
							is tied to your identity provider, workspaces are kept separate,
							and non-technical users can go from code to a running app without
							an engineer involved.
						</p>
					</div>
					<div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]">
						<Image
							src="/images/dokploy-audit-logs.webp"
							alt="Dokploy audit logs tracking every deployment and user action"
							width={1200}
							height={750}
							className="w-full object-cover"
							sizes="(max-width: 768px) 100vw, 1200px"
						/>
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
							When it comes to a Dokploy vs. Portainer comparison, you want the
							container management solution that syncs with the tools in your
							workflow.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Category</th>
									<th className="px-4 py-3 text-left font-medium">Dokploy</th>
									<th className="px-4 py-3 text-left font-medium">Portainer</th>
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
											{row.portainer}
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
							Whether you're a startup founder deploying your first web app on a
							cheap VPS or a growing team managing multiple services across
							servers, Dokploy's flexible, polished platform makes self-hosting
							accessible to everyone—from beginners and non-technical users
							who've never touched a bash script to engineers who want full
							control over their config, containers, and workflow.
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
