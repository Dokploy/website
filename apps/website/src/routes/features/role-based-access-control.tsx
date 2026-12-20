import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	FolderLock,
	KeyRound,
	Paintbrush,
	ScrollText,
	Server,
	Shield,
	SlidersHorizontal,
	UserCog,
	UserPlus,
	Users,
} from "lucide-react";

const metadata: Metadata = {
	title: "Role-Based Access Control for Teams",
	description:
		"Control who can access what across your Dokploy projects. Fine-grained RBAC keeps your infrastructure secure as your team scales.",
};

export const Route = createFileRoute("/features/role-based-access-control")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: RoleBasedAccessControlPage,
});

const coreFeatures = [
	{
		icon: Users,
		title: "Set organization-wide roles",
		description:
			"Assign owners, admins, and members across your organization, with each role scoping what that user can access and action within Dokploy.",
	},
	{
		icon: FolderLock,
		title: "Grant project-level access",
		description:
			"Go beyond top-level roles and give individual users access to specific projects, services, or environments\u2014keeping sensitive deployments off-limits to those who don\u2019t need them.",
	},
	{
		icon: SlidersHorizontal,
		title: "Manage permissions for every workflow",
		description:
			"Enable or restrict actions at a granular level: creating projects, deploying services, accessing Docker, managing SSH keys, running the CLI, and more. Build a permission set that reflects how your team actually works.",
	},
	{
		icon: UserPlus,
		title: "Scale access as your team grows",
		description:
			"As you add engineers, contractors, stakeholders, and third parties, RBAC makes it straightforward to onboard them with the right level of access from day one\u2014and to update or revoke permissions as roles change.",
	},
	{
		icon: UserCog,
		title: "Build custom roles on Enterprise",
		description:
			"Enterprise adds custom roles built from individual permissions on deployments, environment variables, domains, backups, schedules, servers, the server terminal, registries, certificates, notifications, audit logs, and more.",
	},
	{
		icon: Server,
		title: "Assign servers and Git providers per member",
		description:
			"On Enterprise, choose which servers and Git providers each member can use, so teams only deploy to the infrastructure and repositories meant for them.",
	},
];

const relatedFeatures = [
	{
		icon: KeyRound,
		title: "SSO",
		description:
			"Centralize authentication with your existing identity provider for secure, seamless access across your organization.",
		href: "/features/single-sign-on",
	},
	{
		icon: ScrollText,
		title: "Audit logs",
		description:
			"Keep a full record of every action taken across your Dokploy environment for compliance and accountability.",
		href: "/features/audit-logs",
	},
	{
		icon: Paintbrush,
		title: "White labeling",
		description:
			"Present Dokploy as your own product, with custom branding for your clients or organization.",
		href: "/features/white-labeling",
	},
];

function RoleBasedAccessControlPage() {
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
							Secure access at every level
						</h1>
						<p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
							Give every team member the right permissions in your application
							deployment solution with fine-grained role-based access
							control&mdash;no more, no less.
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

			{/* Control without compromise */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Control without compromise
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							RBAC in Dokploy lets you define exactly what each person on your
							team can see, create, control, and manage.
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
							Ready to take your business to the next level?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Talk to us about fine-grained RBAC and the rest of Dokploy&apos;s
							higher-tier feature set.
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
