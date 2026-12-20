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
import {
	Archive,
	Bot,
	Building2,
	Check,
	Container as ContainerIcon,
	Gauge,
	X,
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

const whyChooseItems = [
	{
		icon: Building2,
		title: "Own your infrastructure",
		description:
			"Deploy to any VPS, cloud instance, or dedicated server reachable by SSH—Hetzner, DigitalOcean, AWS, or your own hardware. Render runs services on its own infrastructure; Dokploy puts you in control.",
	},
	{
		icon: ContainerIcon,
		title: "Keep your Docker Compose workflow",
		description:
			"Deploy multi-service applications directly from your existing Docker Compose or Docker Stack files. Render has no native Compose support, so teams lose the same architecture they use locally.",
	},
	{
		icon: Archive,
		title: "Back up volumes and databases reliably",
		description:
			"Schedule backups of any named Docker volume, not just managed databases, to S3-compatible storage. Render's persistent disks are tied to a single service instance with no native volume backup export.",
	},
	{
		icon: Gauge,
		title: "Monitor and alert without extra tooling",
		description:
			"Get CPU, memory, and disk metrics out of the box, with CPU and memory threshold alerts built in. Render has no native monitoring dashboard or automated alerting—you need a third-party solution.",
	},
	{
		icon: Bot,
		title: "Deploy AI-built apps in governed environments",
		description:
			"Give your team a governed sandbox to ship AI-assisted apps, complete with RBAC, audit logs, SSO, and a path from AI-generated code to a live URL.",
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
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Dokploy vs. Render
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Choose Dokploy and choose control over your servers, setup, and
							infrastructure bill.
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									Dokploy gives you PaaS-level simplicity on infrastructure you
									own. Deploy apps, Docker Compose stacks, databases, and
									background workers on any VPS or cloud server, with
									predictable pricing and no vendor lock-in.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Render
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									A hosted, fully managed PaaS, Render handles servers,
									networking, and scaling for you, with service types for web
									apps, background workers, cron jobs, and managed databases,
									all billed per service.
								</p>
							</div>
						</div>

						<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
						</div>
					</div>
				</Container>
			</section>

			{/* Dokploy vs Render at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. Render at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Render vs. Dokploy features comparison
							before you make your decision.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Feature</th>
									<th className="px-4 py-3 text-center font-medium">Dokploy</th>
									<th className="px-4 py-3 text-center font-medium">Render</th>
								</tr>
							</thead>
							<tbody>
								{featureComparisonRows.map((row) => (
									<tr
										key={row.feature}
										className="border-t border-border transition-colors hover:bg-card/60"
									>
										<td className="px-4 py-3 text-sm text-foreground">
											{row.feature}
										</td>
										<td className="px-4 py-3 text-center">
											{row.dokploy ? (
												<Check className="mx-auto size-4 text-emerald-500" />
											) : (
												<X className="mx-auto size-4 text-muted-foreground/60" />
											)}
										</td>
										<td className="px-4 py-3 text-center">
											{row.render ? (
												<Check className="mx-auto size-4 text-emerald-500" />
											) : (
												<X className="mx-auto size-4 text-muted-foreground/60" />
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* Why you should choose Dokploy */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Why you should choose Dokploy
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
									{index === 0 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-remote-servers.webp"
												alt="Dokploy remote servers showing connected VPS infrastructure"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 1 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-compose-editor.webp"
												alt="Dokploy Docker Compose editor with multi-service configuration"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 2 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-create-backup.webp"
												alt="Dokploy Create Backup modal for database and volume backups"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 3 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-monitoring-dashboard.webp"
												alt="Dokploy monitoring dashboard showing CPU, memory and disk metrics"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-audit-logs.webp"
												alt="Dokploy audit logs tracking deployments in governed environments"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									)}
								</div>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Pricing comparison */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Pricing comparison: platform fees vs. per-service compute
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy Cloud charges per server, not per service, so your
							platform cost stays flat as your app count grows. Render charges a
							workspace plan fee plus a separate compute for every service
							instance, with managed databases, storage, and bandwidth each
							billed on top.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium" />
									<th className="px-4 py-3 text-left font-medium">
										Dokploy Cloud
									</th>
									<th className="px-4 py-3 text-left font-medium">Render</th>
								</tr>
							</thead>
							<tbody>
								{pricingRows.map((row) => (
									<tr key={row.label} className="border-t border-border">
										<td className="px-4 py-3 text-sm font-medium text-foreground">
											{row.label}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.dokploy}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.render}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* Dokploy integrates with the leading solutions */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy integrates with the leading solutions
						</h2>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Category</th>
									<th className="px-4 py-3 text-left font-medium">Dokploy</th>
									<th className="px-4 py-3 text-left font-medium">Render</th>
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
											{row.render}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* Thousands have chosen Dokploy - Stats */}
			<ComparisonStats />

			{/* Testimonials */}
			<Testimonials />

			{/* Final CTA */}
			<CallToAction />
		</div>
	);
}
