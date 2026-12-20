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
	Bot,
	Check,
	Container as ContainerLucide,
	Gauge,
	HardDrive,
	Settings,
	X,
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

const whyChooseItems = [
	{
		icon: ContainerLucide,
		title: "Deploy apps with Docker, Compose, and Stack",
		description:
			"Dokploy supports Docker, Docker Compose, and Docker Stack, so your containers run exactly as they do locally—no rewriting for a serverless model. Vercel does not support deploying Docker images or running Docker containers.",
	},
	{
		icon: Settings,
		title: "Run services without runtime limits",
		description:
			"Dokploy runs apps as containers on servers you control, with no platform-imposed timeouts. Vercel Functions have duration, memory, and payload caps that rule out long-running processes, persistent connections, and media pipelines.",
	},
	{
		icon: HardDrive,
		title: "Keep persistent data on your own servers",
		description:
			"Dokploy supports persistent Docker volumes with scheduled S3 backups, making it a stronger fit for stateful apps, SQLite-backed tools, and self-hosted services that need durable local storage. Vercel's filesystem is read-only outside a small scratch space.",
	},
	{
		icon: Gauge,
		title: "Monitor and alert without extra tooling",
		description:
			"Get CPU, memory, and disk metrics out of the box, with CPU and memory threshold alerts built in. Vercel offers observability for function invocations and edge requests, but not server-level infrastructure metrics.",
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
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Dokploy vs. Vercel
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Learn why so many teams are choosing Dokploy as their application
							deployment tool over Vercel.
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For full-stack, Docker-native deployment on infrastructure you
									own—apps, databases, background workers, and Compose stacks on
									any server, with predictable per-server pricing—choose
									Dokploy.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Vercel
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For frontend and serverless-first teams that want a managed
									platform with a global edge network, zero-config framework
									support, and instant preview deployments—without managing
									infrastructure.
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

			{/* Dokploy vs Vercel at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. Vercel at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Vercel vs. Dokploy features comparison
							before you make your decision.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Feature</th>
									<th className="px-4 py-3 text-center font-medium">Dokploy</th>
									<th className="px-4 py-3 text-center font-medium">Vercel</th>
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
											{row.vercel ? (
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
												src="/images/dokploy-compose-editor.webp"
												alt="Dokploy Docker Compose editor with multi-service configuration"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 1 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-deployment-log.webp"
												alt="Dokploy application logs streaming from long-running services"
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
							Pricing comparison: per-server vs. per-seat and per-function
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy Cloud charges per server, not per seat or per function, so
							your platform cost stays flat as your team and app count grow.
							Vercel charges $20 per deploying team member per month, plus
							metered usage across bandwidth, function invocations, active CPU
							time, and edge requests. For backend-heavy or multi-developer
							teams, costs can accrue quickly.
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
									<th className="px-4 py-3 text-left font-medium">Vercel</th>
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
											{row.vercel}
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
									<th className="px-4 py-3 text-left font-medium">Vercel</th>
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
											{row.vercel}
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
