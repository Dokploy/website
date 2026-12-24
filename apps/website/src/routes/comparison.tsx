import { CallToAction } from "@/components/CallToAction";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { Activity, ArrowRight, Gauge, GitBranch, Users } from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Other PaaS: Comparison Pages",
	description:
		'How does Dokploy compare to other application deployment, database management, and PaaS solutions? Learn on our "Dokploy vs." alternative comparison pages.',
};

export const Route = createFileRoute("/comparison")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ComparisonPage,
});

const competitors = [
	{
		name: "Coolify",
		href: "/dokploy-vs-coolify",
		description:
			"See how Dokploy's polished UI, monitoring, and automation compare to Coolify's indie-dev approach.",
	},
	{
		name: "Portainer",
		href: "/dokploy-vs-portainer",
		description:
			"Compare Dokploy's full deployment platform against Portainer's container management focus.",
	},
	{
		name: "CapRover",
		href: "/dokploy-vs-caprover",
		description:
			"Discover why teams choose Dokploy over CapRover for monitoring, backups, and team collaboration.",
	},
	{
		name: "Dokku",
		href: "/dokploy-vs-dokku",
		description:
			"See how Dokploy's visual dashboard and built-in tooling compare to Dokku's CLI-first workflow.",
	},
	{
		name: "Render",
		href: "/dokploy-vs-render",
		description:
			"Compare Dokploy's self-hosted infrastructure ownership to Render's fully managed, per-service PaaS.",
	},
	{
		name: "Railway",
		href: "/dokploy-vs-railway",
		description:
			"See how Dokploy's flat per-server pricing and native Docker Compose support compare to Railway's usage-based managed platform.",
	},
	{
		name: "Vercel",
		href: "/dokploy-vs-vercel",
		description:
			"See how Dokploy's Docker-native, full-stack deployment compares to Vercel's serverless, frontend-first platform.",
	},
	{
		name: "Easypanel",
		href: "/dokploy-vs-easypanel",
		description:
			"See why Dokploy is the best Easypanel alternative for teams that need flexible deployment and the ability to scale.",
	},
];

const whyDokploy = [
	{
		icon: GitBranch,
		title: "Deploy straight from your repo",
		description:
			"Dokploy is built for actual application deployment, not just container management. You connect your repo, push code, and Dokploy handles builds, containers, routing, and SSL without the extra scripts or side tools you end up stitching together elsewhere.",
	},
	{
		icon: Activity,
		title: "Monitor and back up by default",
		description:
			"Dokploy gives you real-time metrics, CPU and memory threshold alerts, and scheduled S3-compatible backups in the same product. That means less setup, fewer moving parts, and a much shorter path from learning that something's wrong to fixing the problem.",
	},
	{
		icon: Users,
		title: "Scale across teams and servers",
		description:
			"Dokploy fits the way teams actually work once a project stops being a solo side build. With multi-user support, RBAC, project grouping, and multi-server deployments, it gives you room to grow without forcing a platform switch later.",
	},
	{
		icon: Gauge,
		title: "Move faster in a polished UI",
		description:
			"Dokploy keeps the workflow clean, responsive, and predictable, which has a big impact when you're deploying often. It also combines lightweight resource usage with a more refined interface, so you get less friction in the day-to-day and less overhead on the server side.",
	},
];

function ComparisonPage() {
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
							Dokploy vs.
						</h1>
						<p className="mt-6 text-pretty text-lg text-muted-foreground">
							Read our comparison pages to discover why so many people are
							choosing Dokploy.
						</p>

						<Button size="lg" className="mt-10" asChild>
							<Link
								href="https://app.dokploy.com/register"
								target="_blank"
								rel="noopener noreferrer"
							>
								Get started
							</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Competitor comparison cards */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
						{competitors.map((competitor) => (
							<Link
								key={competitor.name}
								href={competitor.href}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="flex items-center justify-between">
									<h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
										Dokploy vs. {competitor.name}
									</h2>
									<ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-foreground" />
								</div>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{competitor.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* Why Dokploy is the best PaaS solution */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Why Dokploy is the best PaaS solution for scaling teams
						</h2>
					</div>

					<div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
						{whyDokploy.map((item) => (
							<div
								key={item.title}
								className="group bg-background p-8 transition-colors hover:bg-card"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<item.icon className="size-4" />
								</div>
								<h3 className="mb-2 text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{item.title}
								</h3>
								<p className="text-sm leading-relaxed text-muted-foreground">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Final CTA */}
			<CallToAction />
		</div>
	);
}
