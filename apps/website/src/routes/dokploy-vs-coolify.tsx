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
	Bell,
	Bot,
	Check,
	Cpu,
	LayoutDashboard,
	Plug,
	X,
	Zap,
} from "lucide-react";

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

const whyChooseItems = [
	{
		icon: Zap,
		title: "Benefit from a fast, reliable setup",
		description:
			"Use a single command to deploy with Dokploy, which works seamlessly across firewalls, Tailscale, and secure environments. Launch applications faster with Dokploy's optimized build system.",
	},
	{
		icon: Cpu,
		title: "Do more with less",
		description:
			"Keep your VPS fast and responsive with Dokploy's lightweight architecture, which uses minimal CPU and memory, even while idle. Automate builds, alerts, and scaling events effortlessly.",
	},
	{
		icon: Plug,
		title: "Integrate with your favorite platforms",
		description:
			"Connect Dokploy to GitHub, GitLab, Bitbucket, and Gitea. Dokploy supports Docker, Compose, Nixpacks, Railpack, and Heroku and Paketo Buildpacks, pulls secrets from providers like HashiCorp Vault, Infisical, and Doppler, and lets you automate everything through the API, CLI, and MCP server.",
	},
	{
		icon: LayoutDashboard,
		title: "Experience an intuitive, polished UX",
		description:
			"Enjoy a clean, consistent UI, powered by Next.js and TypeScript. Dokploy is the modern deployment dashboard, optimized for productivity and clarity, with smooth navigation and predictable save behavior.",
	},
	{
		icon: Bell,
		title: "Know what's happening before it's a problem",
		description:
			"Built-in metrics, CPU and memory threshold alerts, and volume backups make Dokploy ideal for serious deployments. Monitor CPU, memory, and disk usage, export logs and metrics to tools like Loki and Datadog, roll back to a previous release, and keep data safe with S3-compatible backups.",
	},
	{
		icon: Bot,
		title: "Deploy apps built with AI tools",
		description:
			"Provide your team with a governed environment to ship AI-built apps, including sandboxed environments, enterprise security, and a path from AI-generated code to a live URL.",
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
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Dokploy vs. Coolify
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							If you're looking for a self-hosted, open deployment solution that
							lets you run applications on your own VPS or hardware, Dokploy and
							Coolify are the two leading options. But which should you choose?
						</p>

						<div className="mt-12 grid gap-4 sm:grid-cols-2">
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Dokploy
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For a polished, intuitive, open deployment solution with
									powerful automation, AI, monitoring and integration features –
									designed for developers who want control without complexity –
									choose Dokploy.
								</p>
							</div>
							<div className="rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-input">
								<h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
									Coolify
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									For an open source deployment tool that's geared toward indie
									devs and OSS hobbyists, with an accessible, less polished
									approach that suits individuals over businesses, choose
									Coolify.
								</p>
							</div>
						</div>

						<Button size="lg" className="mt-10" asChild>
							<Link
								href="https://app.dokploy.com/register"
								target="_blank"
								rel="noopener noreferrer"
							>
								Register now
							</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Dokploy vs Coolify at a glance */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Dokploy vs. Coolify at a glance
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Read our comprehensive Coolify vs. Dokploy features comparison
							before you make your decision.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Feature</th>
									<th className="px-4 py-3 text-center font-medium">Dokploy</th>
									<th className="px-4 py-3 text-center font-medium">Coolify</th>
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
											{row.coolify === true ? (
												<Check className="mx-auto size-4 text-emerald-500" />
											) : row.coolify === "limited" ? (
												<span className="rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-amber-500/90">
													Limited
												</span>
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
												src="/images/dokploy-build-logs.webp"
												alt="Dokploy deployment panel showing build and deployment logs"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 1 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-monitoring-dashboard.webp"
												alt="Dokploy monitoring dashboard showing CPU, memory and disk metrics"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 2 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-provider-settings.webp"
												alt="Dokploy deploy settings with GitHub, GitLab, Bitbucket and other providers"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 3 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-projects-dashboard.webp"
												alt="Dokploy projects dashboard with services grid and environment selector"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 4 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-backups.webp"
												alt="Dokploy scheduled database backups with S3 destination"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : index === 5 ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
											<Image
												src="/images/dokploy-audit-logs.webp"
												alt="Dokploy audit logs tracking deployments in governed environments"
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : (
										<div className="aspect-video rounded-xl border border-border bg-card" />
									)}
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
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto rounded-xl border border-border">
						<table className="w-full border-collapse">
							<thead>
								<tr className="bg-card text-[13px] text-muted-foreground">
									<th className="px-4 py-3 text-left font-medium">Category</th>
									<th className="px-4 py-3 text-left font-medium">Dokploy</th>
									<th className="px-4 py-3 text-left font-medium">Coolify</th>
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
											{row.coolify}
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
							Empower every team, from solo developers to enterprise engineering
							squads, with a deployment platform built for collaboration and
							control. Dokploy's organizational and project structuring features
							make it simple for you to manage users, permissions, and
							environments, while its automation and monitoring tools scale
							seamlessly as your team grows. Whether you're running one app or
							hundreds, Dokploy adapts to your needs without adding complexity.
						</p>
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
