import { CallToAction } from "@/components/CallToAction";
import { Container } from "@/components/Container";
import { Testimonials } from "@/components/Testimonials";
import { ComparisonStats } from "@/components/comparison-stats";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { Button } from "@/components/ui/button";
import Image from "@/components/ui/image";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowLeft,
	ArrowRight,
	Bot,
	Box,
	Check,
	Cloud,
	Code2,
	GitPullRequest,
	Github,
	Hammer,
	LayoutTemplate,
	type LucideIcon,
	Network,
	Server,
	ShieldCheck,
	X,
} from "lucide-react";

const metadata: Metadata = {
	title: "Dokploy vs. Easypanel: Features & Pricing Compared",
	description:
		"Compare Dokploy vs. Easypanel on pricing, Docker Compose, MCP, multi-server deployments, backups, and enterprise security. Find the right fit.",
};

export const Route = createFileRoute("/dokploy-vs-easypanel")({
	head: () => buildHead(metadata),
	component: DokployVsEasypanelPage,
});

const featureComparisonRows: {
	feature: string;
	dokploy: boolean | string;
	easypanel: boolean | string;
}[] = [
	{ feature: "Open-source core platform", dokploy: true, easypanel: false },
	{
		feature: "Unlimited projects in the free self-hosted edition",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Managed Cloud control plane for your own servers",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Automatic control-plane updates through a managed option",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Manage independent remote servers from one web dashboard",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Multi-node Docker Swarm clustering",
		dokploy: true,
		easypanel: "Limited",
	},
	{
		feature:
			"Build on a dedicated server, then deploy the image to separate servers",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Built-in GitHub pull-request preview deployments",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Multiple organizations under one account",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Custom roles with fine-grained permissions",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Enterprise SSO with OIDC or SAML",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Automated SCIM user provisioning",
		dokploy: true,
		easypanel: false,
	},
	{
		feature: "Centralized user activity audit logs",
		dokploy: true,
		easypanel: false,
	},
	{ feature: "SSO for hosted applications", dokploy: true, easypanel: false },
	{ feature: "Start for free", dokploy: true, easypanel: true },
	{
		feature: "White-label server panel branding",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Project-level user access controls",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "One-command installation on your own VPS",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Automatic deployment after a Git push",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Native Docker Compose deployments",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Nixpacks, Railpack, Buildpacks, and Dockerfile builds",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "MCP integration to connect AI agents",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "One-click app templates library",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "PostgreSQL, MySQL, MongoDB, and Redis deployment",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Automated database and Docker volume backups",
		dokploy: true,
		easypanel: true,
	},
	{ feature: "API and CLI automation tools", dokploy: true, easypanel: true },
	{
		feature: "Real-time CPU, RAM, disk, and network monitoring",
		dokploy: true,
		easypanel: true,
	},
	{
		feature: "Free SSL certificates and reverse proxy routing",
		dokploy: true,
		easypanel: true,
	},
];

const keyFeatures: {
	icon: LucideIcon;
	title: string;
	description: string;
	link?: { href: string; label: string };
}[] = [
	{
		icon: Server,
		title: "Choose where to deploy",
		description:
			"Run a free self-hosted instance on your own VPS, or use Dokploy Cloud to manage the control plane while your apps and data stay on your servers. Use a provider such as Google Cloud, AWS, DigitalOcean, or Hetzner.",
	},
	{
		icon: Hammer,
		title: "Pick your build method",
		description:
			"Build each project from a Dockerfile, or let Nixpacks, Railpack, Heroku Buildpacks, or Paketo Buildpacks detect your stack. Deploy from Git or a registry, and use Docker Compose when your stack needs multiple connected services.",
	},
	{
		icon: Code2,
		title: "Deploy multiple languages",
		description:
			"Host Node.js, Python, PHP, Go, Ruby, and more. Build a web app, backend API, or worker as a Docker container, without having to change the programming language to fit the deployment platform.",
	},
	{
		icon: Bot,
		title: "Connect AI agents via MCP",
		description:
			"Use the Dokploy MCP server to let compatible AI tools inspect services and trigger deployments through the API. Apply permissions and protect API keys before giving an agent access to infrastructure.",
		link: { href: "/deploy-ai", label: "Learn more about AI deployment" },
	},
	{
		icon: Box,
		title: "Create sandbox environments",
		description:
			"Separate development and AI-built apps from production with isolated projects, environments, or servers. Add enterprise access controls when teams need governance around who can deploy and manage each app.",
		link: { href: "/sandbox-software", label: "Discover our sandbox software" },
	},
	{
		icon: LayoutTemplate,
		title: "Start from a template",
		description:
			"Browse the Dokploy templates library to deploy preconfigured tools, databases, and open-source apps. A template removes a lot of the manual setup, and the resulting service still runs on infrastructure you control.",
		link: { href: "/templates", label: "Browse Dokploy templates" },
	},
];

const whyChooseItems: {
	icon: LucideIcon;
	title: string;
	description: string;
	image?: { src: string; alt: string };
	link?: { href: string; label: string; external?: boolean };
}[] = [
	{
		icon: Github,
		title: "Keep an open-source core",
		description:
			"Dokploy is free and open source at its core. You can review its code, self-host the software, contribute improvements, and rely on community support without paying for a license just to run more than three projects. Enterprise capabilities have separate commercial licensing.",
		image: {
			src: "/images/dokploy-github-repository.webp",
			alt: "Dokploy open-source repository on GitHub",
		},
		link: {
			href: "https://github.com/dokploy/dokploy",
			label: "Visit the Dokploy GitHub",
			external: true,
		},
	},
	{
		icon: Cloud,
		title: "Let Dokploy manage the panel",
		description:
			"With Dokploy Cloud, the Dokploy team manages the web dashboard, management database, updates, and orchestration layer. Your Docker containers and databases still run on servers you choose. It reduces panel maintenance without moving your application data to a proprietary hosting platform.",
	},
	{
		icon: Network,
		title: "Grow beyond one VPS",
		description:
			"Connect independent remote servers to a single deployment platform, or use Docker Swarm for multi-node applications. Organize projects across environments and providers instead of juggling separate panels as the team, server fleet, codebase, and deployments grow.",
		image: {
			src: "/images/dokploy-remote-servers.webp",
			alt: "Dokploy remote servers showing connected deploy and build servers",
		},
	},
	{
		icon: Hammer,
		title: "Keep builds off production",
		description:
			"Send application builds to a dedicated remote build server, push the resulting image to a registry, and deploy it to a separate runtime server. Heavy build jobs no longer need to compete with production apps for CPU, RAM, and disk resources. Build servers support applications only, not Docker Compose deployments.",
		image: {
			src: "/images/dokploy-build-logs.webp",
			alt: "Dokploy deployment log showing a completed application build",
		},
	},
	{
		icon: ShieldCheck,
		title: "Control enterprise access",
		description:
			"Use Enterprise SSO, SCIM provisioning, audit logs, and fine-grained RBAC to manage users, access, and accountability. Dokploy is a great fit for teams that need stronger controls over infrastructure, from multiple internal groups to customer projects.",
		image: {
			src: "/images/dokploy-users.webp",
			alt: "Dokploy user management with roles and invitations",
		},
		link: { href: "/enterprise", label: "Learn more about Enterprise" },
	},
	{
		icon: GitPullRequest,
		title: "Test changes before release",
		description:
			"Enable automatic GitHub pull-request preview deployments to review a change before merging. Pair preview environments with monitoring, deployment history, notifications, and S3-compatible backups to detect issues and recover without unnecessary manual work.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
];

const whenToUse = {
	dokploy: [
		"You want unlimited projects on a free, open-source self-hosted platform.",
		"You need to manage several servers or Docker Swarm deployments through one control plane.",
		"You want Dokploy Cloud to handle the management layer while keeping your own infrastructure.",
		"You want to build on a dedicated server and deploy to separate runtime servers, or need automatic GitHub pull-request previews.",
		"Your enterprise team expects SSO, SCIM, audit logs, and granular roles.",
	],
	easypanel: [
		"You want a free, straightforward self-hosted GUI.",
		"Your apps will run on one VPS with simple server management needs.",
		"You prefer Easypanel's familiar single-server setup.",
		"You are comfortable buying a per-server license for advanced monitoring, access control, or branding.",
		"You want a built-in browser IDE to edit application code and configure runtimes directly from the dashboard.",
	],
};

const pricingRows = [
	{
		label: "Free self-hosted software",
		dokploy: "Free open-source core; unlimited projects",
		easypanel: "Free; up to 3 projects, unlimited services",
	},
	{
		label: "Starting paid plan",
		dokploy: "Cloud Hobby: $4.50/server/month",
		easypanel: "Hobby: $10.99/server/month",
	},
	{
		label: "Growing team plan",
		dokploy: "Cloud Startup: $15/month, includes 3 servers",
		easypanel: "Growth: $16.99/server/month",
	},
	{
		label: "Business/Enterprise tier",
		dokploy: "Enterprise: custom quote",
		easypanel: "Business: $29.99/server/month",
	},
	{
		label: "Additional connected servers",
		dokploy: "Cloud: $4.50/server/month on listed plans",
		easypanel: "A separate license per Easypanel server",
	},
	{
		label: "Multi-user collaboration",
		dokploy: "Unlimited users on Cloud Startup",
		easypanel: "Included on Growth and Business",
	},
	{
		label: "Governance and security",
		dokploy: "Fine-grained RBAC, SSO, SCIM, audit logs on Enterprise",
		easypanel: "Project-level access control on Growth+",
	},
	{
		label: "Infrastructure costs",
		dokploy: "Your own VPS or cloud server is extra",
		easypanel: "Your own VPS or cloud server is extra",
	},
	{
		label: "Ongoing free plan limit",
		dokploy: "No project limit in self-hosted OSS",
		easypanel: "3 projects on Free",
	},
];

const integrationRows = [
	{
		category: "Git repositories",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, generic Git",
		easypanel: "GitHub and generic Git repositories",
	},
	{
		category: "Build systems",
		dokploy:
			"Dockerfile, Docker Compose, Nixpacks, Railpack, Heroku / Paketo Buildpacks",
		easypanel:
			"Dockerfile, Docker Compose, Nixpacks, Railpack, Cloud Native Buildpacks",
	},
	{
		category: "AI and automation",
		dokploy: "Official MCP package, REST API, CLI, webhooks",
		easypanel: "Built-in remote MCP endpoint, API, CLI, webhooks",
	},
	{
		category: "Routing and security",
		dokploy:
			"Traefik reverse proxy, SSL/TLS, custom domains, Cloudflare Tunnel",
		easypanel: "Traefik routing, SSL/TLS, custom domains, Cloudflare Tunnel",
	},
	{
		category: "Databases",
		dokploy: "MySQL, PostgreSQL, MongoDB, MariaDB, Redis",
		easypanel: "MySQL, PostgreSQL, MongoDB, MariaDB, Redis",
	},
	{
		category: "Notifications",
		dokploy: "Slack, Discord, Telegram, Lark, email, webhooks, and more",
		easypanel: "Notifications available on paid tiers",
	},
	{
		category: "Backups",
		dokploy:
			"Scheduled database and volume backups; S3-compatible destinations",
		easypanel:
			"Database backups on paid tiers; volume backups sync to external storage, with manual restore",
	},
];

const faqs = [
	{
		question:
			"What should I use between Easypanel and Dokploy to host headless browser workloads?",
		answer: [
			"Both can run headless browsers in Docker containers on a compatible server. Choose Dokploy when you need to spread browser services across servers, use a dedicated build server, or manage access for a larger team. Easypanel is practical for a smaller single-VPS setup.",
			"In either case, size CPU, RAM, disk, and shared memory for the browser workload; neither panel supplies browser capacity itself.",
		],
	},
	{
		question:
			"Which is better for running browser automation APIs, Easypanel or Dokploy?",
		answer: [
			"Both can host a containerized browser automation API with a public or private endpoint, custom domain, and SSL. Dokploy is a stronger fit when the API needs multiple deployment targets, Docker Swarm scaling, monitoring, and enterprise controls.",
			"Easypanel is a reasonable fit for a simpler API on one VPS. Throughput and reliability still depend on the browser service, concurrency limits, and server resources.",
		],
	},
	{
		question: "Is Dokploy free and open source?",
		answer: [
			"Yes. Dokploy has a free, open-source self-hosted core with no three-project limit. You pay your VPS provider for compute and storage. Dokploy Cloud and Enterprise features are paid options.",
		],
	},
	{
		question: "Is Easypanel free?",
		answer: [
			"Yes. Easypanel has a free self-hosted plan for up to three projects with unlimited services and deployments. Hobby, Growth, and Business are paid per-server licenses that add features such as advanced monitoring, access control, and white-labeling.",
		],
	},
	{
		question: "Can I connect AI agents to Dokploy and Easypanel through MCP?",
		answer: [
			"Yes. Dokploy provides an official MCP package that exposes its API to compatible clients. Easypanel includes a remote MCP server in its panel.",
			"Treat API keys as secrets and review agent permissions before allowing actions that affect live services.",
		],
	},
	{
		question: "Can I deploy a Python, PHP, or Node.js app on Dokploy?",
		answer: [
			"Yes. Dokploy supports applications written in Node.js, Python, PHP, Go, Ruby, and other languages that can be built or run in Docker containers. Choose a build method that suits your codebase.",
		],
	},
	{
		question: "Which is cheaper: Easypanel or Dokploy?",
		answer: [
			"For an unlimited-project self-hosted setup, Dokploy's open-source edition has no platform license fee. Easypanel Free has a three-project limit, while its Hobby plan costs $10.99 per server per month billed annually, or $14.99 billed monthly.",
			"Compare any paid plan with the cost of your actual VPS, backups, and bandwidth before deciding.",
		],
	},
	{
		question: "Can I move an Easypanel app to Dokploy?",
		answer: [
			"Usually, yes, but it is a manual migration rather than a one-click import. Recreate the app or Docker Compose stack in Dokploy, transfer environment variables and persistent data or database backups, test on a temporary domain, and then update DNS. Plan a maintenance window for stateful services when necessary.",
		],
	},
];

function ComparisonCell({ value }: { value: boolean | string }) {
	if (typeof value === "string") {
		return <span className="text-sm text-muted-foreground">{value}</span>;
	}
	return value ? (
		<Check className="mx-auto h-5 w-5 text-green-500" />
	) : (
		<X className="mx-auto h-5 w-5 text-muted-foreground/50" />
	);
}

function DiagramBox({ children }: { children: string }) {
	return (
		<li className="rounded-md border border-border/60 bg-black px-3 py-2 text-center text-xs text-white sm:text-sm">
			{children}
		</li>
	);
}

function CloudArchitectureDiagram() {
	return (
		<figure
			aria-label="Dokploy Cloud deploys to your servers, and a monitoring agent on your servers sends metrics back"
			className="grid gap-4 rounded-xl border border-border/50 bg-card p-4 sm:grid-cols-[1fr_auto_1fr] sm:p-6"
		>
			<div className="rounded-lg border border-primary/40 bg-primary/5 p-4">
				<p className="text-center font-semibold text-white">Dokploy Cloud</p>
				<p className="text-center text-xs text-muted-foreground">
					Managed by Dokploy
				</p>
				<ul className="mt-4 space-y-2">
					<DiagramBox>Dashboard (UI)</DiagramBox>
					<DiagramBox>PostgreSQL</DiagramBox>
					<DiagramBox>Redis</DiagramBox>
					<DiagramBox>Monitoring</DiagramBox>
				</ul>
			</div>
			<div className="flex items-center justify-center gap-10 text-xs text-muted-foreground sm:flex-col">
				<div className="flex flex-col items-center gap-1">
					<span>Deploy</span>
					<ArrowRight className="h-5 w-5 rotate-90 text-primary sm:rotate-0" />
				</div>
				<div className="flex flex-col items-center gap-1">
					<span>Metrics</span>
					<ArrowLeft className="h-5 w-5 rotate-90 text-primary sm:rotate-0" />
				</div>
			</div>
			<div className="rounded-lg border border-border bg-muted/20 p-4">
				<p className="text-center font-semibold text-white">Your servers</p>
				<p className="text-center text-xs text-muted-foreground">
					Any cloud provider
				</p>
				<ul className="mt-4 space-y-2">
					<DiagramBox>Your apps</DiagramBox>
					<DiagramBox>Your databases</DiagramBox>
					<DiagramBox>Your Compose stacks</DiagramBox>
					<DiagramBox>Traefik (proxy)</DiagramBox>
					<DiagramBox>Monitoring agent</DiagramBox>
				</ul>
			</div>
		</figure>
	);
}

function DokployVsEasypanelPage() {
	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border/30 bg-black py-20 sm:py-32">
				<AnimatedGridPattern
					numSquares={30}
					maxOpacity={0.1}
					height={40}
					width={40}
					duration={3}
					repeatDelay={1}
					className="[mask-image:radial-gradient(800px_circle_at_center,white,transparent)] absolute inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
				/>
				<Container className="relative z-10">
					<div className="mx-auto max-w-4xl text-center">
						<p className="text-sm font-semibold uppercase tracking-wider text-primary">
							Easypanel alternative
						</p>
						<h1 className="mt-4 font-display text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
							Dokploy vs. Easypanel
						</h1>
						<p className="mt-6 text-lg text-muted-foreground">
							Choose Dokploy as your open-source deployment platform. Dokploy
							makes it easy to deploy apps on your own servers, connect AI
							tools, and grow beyond a single VPS.
						</p>

						<div className="mt-16 grid gap-8 sm:grid-cols-2">
							<div className="rounded-xl border border-border/50 bg-card p-6 text-left">
								<h3 className="text-xl font-semibold text-white">Dokploy</h3>
								<p className="mt-3 text-sm text-muted-foreground">
									Free and open-source core, with the option to self-host or use
									Dokploy Cloud to manage the control plane. Deploy apps,
									databases, and Docker Compose stacks on infrastructure you
									choose, with room to grow into multi-server and enterprise
									operations.
								</p>
							</div>
							<div className="rounded-xl border border-border/50 bg-card p-6 text-left">
								<h3 className="text-xl font-semibold text-white">Easypanel</h3>
								<p className="mt-3 text-sm text-muted-foreground">
									A straightforward self-hosted server panel for deploying and
									managing apps on your own VPS. It offers a free plan for up to
									three projects, plus paid per-server licenses for unlimited
									projects, team access, advanced monitoring, cluster support,
									and white-labeling.
								</p>
							</div>
						</div>

						<div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
							<Button className="rounded-full" asChild>
								<Link
									href="https://app.dokploy.com/register"
									target="_blank"
									rel="noopener noreferrer"
								>
									Register now
								</Link>
							</Button>
							<Button variant="outline" className="rounded-full" asChild>
								<Link href="/contact">Talk to sales</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* Dokploy vs Easypanel at a glance */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							Dokploy vs. Easypanel at a glance
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Both platforms offer a web dashboard, Docker Compose deployments,
							automatic SSL certificates, and an MCP connection for AI agents.
							The biggest differences are licensing, the managed control plane,
							the limits on each plan, and how teams manage infrastructure at
							scale.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-5xl overflow-x-auto">
						<table className="w-full border-collapse">
							<thead>
								<tr className="border-b border-border">
									<th className="px-4 py-4 text-left font-semibold">Feature</th>
									<th className="px-4 py-4 text-center font-semibold">
										Dokploy
									</th>
									<th className="px-4 py-4 text-center font-semibold">
										Easypanel
									</th>
								</tr>
							</thead>
							<tbody>
								{featureComparisonRows.map((row) => (
									<tr
										key={row.feature}
										className="border-b border-border/50 hover:bg-muted/30"
									>
										<td className="px-4 py-3 text-sm">{row.feature}</td>
										<td className="px-4 py-3 text-center">
											<ComparisonCell value={row.dokploy} />
										</td>
										<td className="px-4 py-3 text-center">
											<ComparisonCell value={row.easypanel} />
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="mx-auto mt-6 max-w-5xl text-center text-sm text-muted-foreground">
						Enterprise SSO, custom roles, SCIM, audit logs, application SSO, and
						white-labeling require a Dokploy Enterprise plan. White-labeling is
						available on self-hosted Enterprise only.
					</p>
				</Container>
			</section>

			{/* Dokploy's key features */}
			<section className="border-b border-border/30 bg-black py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
							Dokploy's key features
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							From your first app to a multi-server stack, Dokploy gives
							developers familiar tools without locking infrastructure decisions
							into one panel.
						</p>
					</div>

					<div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{keyFeatures.map((item) => (
							<div
								key={item.title}
								className="flex flex-col rounded-xl border border-border/50 bg-card p-6"
							>
								<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
									<item.icon className="h-6 w-6" />
								</div>
								<h3 className="text-xl font-semibold text-white">
									{item.title}
								</h3>
								<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
									{item.description}
								</p>
								{item.link && (
									<Link
										href={item.link.href}
										className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary hover:underline"
									>
										{item.link.label}
										<ArrowRight className="h-4 w-4" />
									</Link>
								)}
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Why choose Dokploy */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							Why choose Dokploy
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Easypanel is a good fit for simple self-hosting. Dokploy adds
							flexibility for teams that want an open core, managed
							administration, AI sandboxing, and a clear path to more demanding
							deployments.
						</p>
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
									<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
										<item.icon className="h-6 w-6" />
									</div>
									<h3 className="text-xl font-semibold text-white">
										{item.title}
									</h3>
									<p className="mt-3 text-muted-foreground">
										{item.description}
									</p>
									{item.link && (
										<Link
											href={item.link.href}
											className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
											{...(item.link.external && {
												target: "_blank",
												rel: "noopener noreferrer",
											})}
										>
											{item.link.label}
											<ArrowRight className="h-4 w-4" />
										</Link>
									)}
								</div>
								<div className="flex-1">
									{item.image ? (
										<div className="relative aspect-video overflow-hidden rounded-xl border border-border/50">
											<Image
												src={item.image.src}
												alt={item.image.alt}
												fill
												className="object-cover object-top"
												sizes="(max-width: 768px) 100vw, 50vw"
											/>
										</div>
									) : (
										<CloudArchitectureDiagram />
									)}
								</div>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* When to use Dokploy vs Easypanel */}
			<section className="border-b border-border/30 bg-black py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
							When to use Dokploy vs. Easypanel
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Neither server panel is the right choice for every project. Choose
							one based on the scale of your infrastructure, the licensing
							model, and how much work you want to do to manage the platform
							itself.
						</p>
					</div>

					<div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2">
						{(
							[
								["Dokploy", whenToUse.dokploy],
								["Easypanel", whenToUse.easypanel],
							] as const
						).map(([name, reasons]) => (
							<div
								key={name}
								className="rounded-xl border border-border/50 bg-card p-6"
							>
								<h3 className="text-xl font-semibold">Choose {name} when…</h3>
								<ul className="mt-4 space-y-3">
									{reasons.map((reason) => (
										<li
											key={reason}
											className="flex gap-3 text-sm text-muted-foreground"
										>
											<Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
											<span>{reason}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Pricing comparison */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							Dokploy vs. Easypanel pricing
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Both platforms run applications on servers that you pay for
							separately. The difference is the software license: Dokploy offers
							unlimited free self-hosted projects plus optional managed Cloud
							plans, while Easypanel limits its free plan to three projects and
							charges per server for higher tiers. Neither fee includes your
							VPS, bandwidth, or storage bill.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto">
						<table className="w-full border-collapse">
							<thead>
								<tr className="border-b border-border">
									<th className="px-4 py-4 text-left font-semibold">
										Pricing factor
									</th>
									<th className="px-4 py-4 text-left font-semibold">Dokploy</th>
									<th className="px-4 py-4 text-left font-semibold">
										Easypanel
									</th>
								</tr>
							</thead>
							<tbody>
								{pricingRows.map((row) => (
									<tr key={row.label} className="border-b border-border/50">
										<td className="px-4 py-3 font-medium">{row.label}</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.dokploy}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.easypanel}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="mx-auto mt-6 max-w-4xl text-center text-sm text-muted-foreground">
						Prices are in USD per month and may change. Dokploy prices are for
						monthly billing, with a discount for yearly billing. Easypanel
						prices are billed annually, and monthly billing costs more. Dokploy
						Cloud manages the control plane, not the underlying compute. Check
						current plans on the{" "}
						<Link href="/pricing" className="text-primary hover:underline">
							Dokploy pricing
						</Link>{" "}
						and{" "}
						<Link
							href="https://easypanel.io/pricing"
							target="_blank"
							rel="nofollow noopener noreferrer"
							className="text-primary hover:underline"
						>
							Easypanel pricing
						</Link>{" "}
						pages.
					</p>
				</Container>
			</section>

			{/* Dokploy integrates with the leading solutions */}
			<section className="border-b border-border/30 bg-black py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
							Dokploy integrates with the leading solutions
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							Connect your existing code, build, notification, and
							infrastructure tools without rebuilding your workflow around the
							deployment platform.
						</p>
					</div>

					<div className="mx-auto mt-12 max-w-4xl overflow-x-auto">
						<table className="w-full border-collapse">
							<thead>
								<tr className="border-b border-border">
									<th className="px-4 py-4 text-left font-semibold">
										Category
									</th>
									<th className="px-4 py-4 text-left font-semibold">Dokploy</th>
									<th className="px-4 py-4 text-left font-semibold">
										Easypanel
									</th>
								</tr>
							</thead>
							<tbody>
								{integrationRows.map((row) => (
									<tr key={row.category} className="border-b border-border/50">
										<td className="px-4 py-3 font-medium">{row.category}</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.dokploy}
										</td>
										<td className="px-4 py-3 text-sm text-muted-foreground">
											{row.easypanel}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</Container>
			</section>

			{/* FAQs */}
			<section className="border-b border-border/30 py-20 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="font-display text-3xl tracking-tight sm:text-4xl">
							FAQs
						</h2>
					</div>
					<Accordion
						type="single"
						collapsible
						className="mx-auto mt-12 w-full max-w-3xl"
					>
						{faqs.map((faq, index) => (
							<AccordionItem value={`faq-${index}`} key={faq.question}>
								<AccordionTrigger className="text-left">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className="space-y-3">
									{faq.answer.map((paragraph) => (
										<p key={paragraph}>{paragraph}</p>
									))}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</Container>
			</section>

			{/* Thousands have chosen Dokploy - Stats */}
			<ComparisonStats />

			{/* Testimonials */}
			<Testimonials />

			{/* Final CTA */}
			<CallToAction
				title="Deploy on your terms with Dokploy"
				description="Run Dokploy free on your own VPS, or choose Dokploy Cloud when you want the management layer handled for you. Maintain control over applications, databases, domains, and the servers they run on."
				showContactSales
			/>
		</div>
	);
}
