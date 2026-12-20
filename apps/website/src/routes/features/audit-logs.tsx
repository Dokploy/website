import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	AlertCircle,
	Building2,
	CalendarRange,
	FileCheck,
	FileDown,
	KeyRound,
	Paintbrush,
	ScrollText,
	Search,
	Shield,
} from "lucide-react";

const metadata: Metadata = {
	title: "Audit Logs for Enterprise Compliance",
	description:
		"Track every action across your Dokploy organization. Audit logs give enterprise teams the visibility they need for security and compliance.",
};

export const Route = createFileRoute("/features/audit-logs")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: AuditLogsPage,
});

const coreFeatures = [
	{
		icon: Building2,
		title: "Track actions across your whole organization",
		description:
			"Audit logs capture authentication events, user management changes, deployment activity, infrastructure updates, environment variable changes, backup configuration, and more. If it happened in Dokploy, it\u2019s recorded.",
	},
	{
		icon: AlertCircle,
		title: "Investigate issues quickly",
		description:
			"Each log entry includes a timestamp, the user who performed the action, the action type, the resource affected, and the user\u2019s role in Dokploy at the time. When something goes wrong, you have everything you need to trace it back to its source.",
	},
	{
		icon: Search,
		title: "Filter down to exactly what you need",
		description:
			"Search and filter audit logs by user, resource name, action type, resource type, or date range so you can find the specific event you\u2019re looking for without scrolling through unrelated activity.",
	},
	{
		icon: FileCheck,
		title: "Meet compliance requirements with confidence",
		description:
			"Audit logs give you documented evidence of access control and change management, making it straightforward to satisfy requirements for SOC 2, GDPR, and internal security policies.",
	},
	{
		icon: FileDown,
		title: "Export logs for auditors",
		description:
			"Export the filtered audit log as CSV or JSON to share with auditors or load into your own reporting and SIEM tools.",
	},
	{
		icon: CalendarRange,
		title: "Review a specific time window",
		description:
			"Narrow the log to a date range to reconstruct what happened during an incident or to cover an audit period.",
	},
];

const relatedFeatures = [
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Control who can perform the actions your audit logs record, with fine-grained permissions across projects and services.",
		href: "/features/role-based-access-control",
	},
	{
		icon: KeyRound,
		title: "SSO",
		description:
			"Centralize authentication with your existing identity provider for secure, seamless access across your organization.",
		href: "/features/single-sign-on",
	},
	{
		icon: Paintbrush,
		title: "White labeling",
		description:
			"Present Dokploy as your own product, with custom branding for your clients or organization.",
		href: "/features/white-labeling",
	},
];

function AuditLogsPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Full visibility into every action taken
						</h1>
						<p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
							Know exactly who did what, and when, across your entire Dokploy
							organization.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
							<Button size="lg" asChild>
								<Link href="/contact">Contact sales</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-background/60 backdrop-blur-md"
								asChild
							>
								<Link
									href="https://docs.dokploy.com/docs/core"
									target="_blank"
									rel="noopener noreferrer"
								>
									View documentation
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* A complete record of every change */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							A complete record of every change
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Every create, update, delete, deployment, and configuration change
							is logged&mdash;giving you a reliable trail for security,
							compliance, and debugging.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{coreFeatures.map((feature) => (
							<div
								key={feature.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Powerful features for growing teams */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Powerful features for growing teams
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy scales with your team, with features and plans for when
							you&apos;re ready to take the next step.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
						{relatedFeatures.map((feature) => (
							<Link
								key={feature.title}
								href={feature.href}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* CTA */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Ready to take control?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Talk to us about audit logs and the rest of Dokploy&apos;s
							higher-tier features.
						</p>
						<div className="mt-10">
							<Button size="lg" asChild>
								<Link href="/contact">Schedule a call</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
