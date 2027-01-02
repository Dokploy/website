import { CallToAction } from "@/components/CallToAction";
import { ComparisonStats } from "@/components/comparison-stats";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { MediaGrid, type MediaItem } from "@/components/page/MediaGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { CompareTable, SpecTable } from "@/components/page/Tables";
import { Versus } from "@/components/page/Versus";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Archive,
	Building2,
	Clock,
	Container as ContainerIcon,
	Gauge,
	ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

const metadata: Metadata = {
	title: "Dokploy vs. Railway: The Best Railway Alternative",
	description:
		"Compare Dokploy vs. Railway to find the best Railway alternative: flat server pricing, no per-seat fees, and full control over your own infrastructure.",
};

export const Route = createFileRoute("/dokploy-vs-railway")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DokployVsRailwayPage,
});

const featureComparisonRows: {
	feature: string;
	dokploy: boolean | string;
	railway: boolean | string;
}[] = [
	{
		feature: "Self-hostable on your own VPS or server",
		dokploy: true,
		railway: false,
	},
	{ feature: "Native Docker Compose support", dokploy: true, railway: false },
	{ feature: "Static site / build support", dokploy: true, railway: true },
	{
		feature: "Preview deployments for pull requests",
		dokploy: "GitHub pull requests",
		railway: "PR-based",
	},
	{ feature: "Scheduled jobs (cron)", dokploy: true, railway: true },
	{ feature: "Background workers", dokploy: true, railway: true },
	{
		feature: "Choice of any server region",
		dokploy: true,
		railway: "Within plan limits",
	},
	{
		feature: "Managed databases",
		dokploy: "One-click databases on your server with scheduled S3 backups",
		railway: "Native backups, PITR & opt-in HA clustering",
	},
	{ feature: "MCP server for AI agents", dokploy: true, railway: true },
	{ feature: "SSO & custom roles on Enterprise", dokploy: true, railway: true },
	{
		feature: "Predictable per-server pricing",
		dokploy: true,
		railway: false,
	},
];

const whyChooseItems: MediaItem[] = [
	{
		icon: Building2,
		title: "Own your infrastructure",
		description:
			"Deploy to any Linux server reachable by SSH—Hetzner, DigitalOcean, AWS, or your own hardware. Railway runs every workload on its own infrastructure, so you can't move your apps elsewhere.",
		image: {
			src: "/images/dokploy-remote-servers.webp",
			alt: "Dokploy remote servers showing connected VPS infrastructure",
		},
	},
	{
		icon: ContainerIcon,
		title: "Deploy your existing Docker Compose stacks",
		description:
			"Dokploy runs your Compose file as written, no rework needed. Railway can import a Compose file to scaffold services, but it doesn't run Compose natively, and not every configuration is supported.",
		image: {
			src: "/images/dokploy-compose-editor.webp",
			alt: "Dokploy Docker Compose editor with multi-service configuration",
		},
	},
	{
		icon: Archive,
		title: "Back up to storage you actually control",
		description:
			"Dokploy backs up any named Docker volume, not just databases, straight to S3-compatible storage you own. Railway's native backups are internal snapshots that stay on its infrastructure. To move them to your storage, you need to deploy a separate script.",
		image: {
			src: "/images/dokploy-create-backup.webp",
			alt: "Dokploy Create Backup modal for database and volume backups",
		},
	},
	{
		icon: Clock,
		title: "Run background workers and cron jobs without usage billing",
		description:
			"Scheduled jobs and background workers run on your server at no extra per-resource cost, alongside your applications and databases.",
		image: {
			src: "/images/dokploy-projects-dashboard.webp",
			alt: "Dokploy projects dashboard with applications, databases and workers",
		},
	},
	{
		icon: ShieldCheck,
		title: "Get Enterprise security on infrastructure you control",
		description:
			"Dokploy's Enterprise license adds SSO and custom roles to a self-hosted instance you run yourself, air-gapped setups included. Railway's equivalent Enterprise tier for these features only runs on its own managed cloud.",
		image: {
			src: "/images/dokploy-users.webp",
			alt: "Dokploy user management with custom roles and permissions",
		},
	},
	{
		icon: Gauge,
		title: "See your metrics with zero setup",
		description:
			"Dokploy includes CPU, RAM, and disk metrics for your applications, no extra tool required. Railway offers the same base metrics on all plans, but automated threshold alerts require upgrading to Pro.",
		image: {
			src: "/images/dokploy-monitoring-dashboard.webp",
			alt: "Dokploy monitoring dashboard showing CPU, memory and disk metrics",
		},
	},
];

const whenToUse = {
	dokploy: [
		"You're running three or more always-on apps and want a flat server rate instead of metered billing.",
		"You want full control over your servers, operating system, and region.",
		"You need native Docker Compose support for multi-service apps.",
		"You want the option to run Enterprise security features like SSO and audit logs on your own infrastructure.",
		"Your costs shouldn't grow just because you add teammates.",
	],
	railway: [
		"You're spinning up a hobby project or prototype and don't want to provision a server.",
		"You want a CLI-first, git-push workflow with zero infrastructure setup.",
		"Your usage is low enough that pay-as-you-go pricing beats the cost of a VPS.",
		"You don't want to own or maintain any servers at all.",
		"You want built-in private networking and replicas without configuring them yourself.",
	],
};

const pricingRows = [
	{
		label: "Entry price",
		dokploy:
			"Managed servers from $19.99/month, or $4.50/month per server you bring (Hobby); self-hosting is free",
		railway: "$5/month (Hobby) + usage",
	},
	{
		label: "Production tier",
		dokploy: "$15/month (Startup, 3 servers)",
		railway: "$20/month per seat (Pro) + usage",
	},
	{
		label: "Per-seat cost",
		dokploy: "None—priced per server",
		railway: "$20/month per team member",
	},
	{
		label: "Resource usage",
		dokploy: "Your server's capacity",
		railway: "$10/GB RAM/month, $20/vCPU/month",
	},
	{
		label: "Bandwidth",
		dokploy: "Your server's allowance",
		railway: "$0.05/GB egress",
	},
	{
		label: "Free tier",
		dokploy: "Self-hosted edition is free indefinitely",
		railway: "30-day trial credit, not an ongoing production tier",
	},
];

const integrationRows = [
	{
		category: "Git providers",
		dokploy: "GitHub, GitLab, Bitbucket, Gitea, Git Generic",
		railway: "GitHub, CLI",
	},
	{
		category: "Notifications and communication",
		dokploy:
			"Slack, Telegram, Discord, Microsoft Teams, Mattermost, Lark, Email (SMTP), Resend, Gotify, Ntfy, Pushover, Webhook",
		railway: "Primarily webhooks and email",
	},
];

function InlineCode({ children }: { children: ReactNode }) {
	return (
		<code className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-xs text-foreground">
			{children}
		</code>
	);
}

const migrationSteps: { title: string; description: ReactNode }[] = [
	{
		title: "Export your environment variables from Railway.",
		description: (
			<>
				Run the following command to output your variables in{" "}
				<InlineCode>KEY=VALUE</InlineCode> format, ready to save as a{" "}
				<InlineCode>.env</InlineCode> file:{" "}
				<InlineCode>railway variables --kv</InlineCode>.
			</>
		),
	},
	{
		title: "Connect your repository in Dokploy.",
		description:
			"Create a new Application (or Compose project for multi-service apps) and point it at the same GitHub, GitLab, Bitbucket, or Gitea repository you used on Railway.",
	},
	{
		title: "Import your environment variables.",
		description: (
			<>
				Paste the contents of your <InlineCode>.env</InlineCode> file into the
				Environment tab of your application and save.
			</>
		),
	},
	{
		title: "Provision your database and migrate the data.",
		description: (
			<>
				Create a matching database in Dokploy—PostgreSQL, MySQL, MariaDB,
				MongoDB, Redis, or libSQL—then pull your connection string from Railway:{" "}
				<InlineCode>
					railway variables -s db --kv | grep DATABASE_PUBLIC_URL
				</InlineCode>{" "}
				and use <InlineCode>pg_dump</InlineCode>/
				<InlineCode>pg_restore</InlineCode> (or{" "}
				<InlineCode>mongodump</InlineCode>/<InlineCode>mongorestore</InlineCode>
				) to move the data across.
			</>
		),
	},
	{
		title: "Deploy and verify.",
		description: (
			<>
				Trigger a deployment and check it on Dokploy's generated{" "}
				<InlineCode>sslip.io</InlineCode> domain before touching DNS.
			</>
		),
	},
	{
		title: "Cut over your domain.",
		description:
			"Add your custom domain in Dokploy's Domains tab and update your DNS once you've confirmed everything works.",
	},
];

const faqs = [
	{
		question: "Is Dokploy a good Railway alternative?",
		answer:
			"Yes, if you want control over your own servers and predictable, flat pricing instead of usage-based billing. Dokploy gives you the same Git-push deployment experience as Railway, plus native Docker Compose support, on infrastructure you choose and own.",
	},
	{
		question: "Does Railway have a free tier?",
		answer:
			"Railway does not have a free tier. Its free option is a one-time 30-day trial with $5 of credit, not an ongoing production-ready free tier. Once the trial ends, you're moved to a paid plan or a heavily limited allowance. Dokploy's self-hosted edition is free indefinitely, with only your server costs to cover.",
	},
	{
		question: "Can I run Docker Compose on Railway?",
		answer:
			"Railway can import a Compose file to scaffold individual services on its canvas, but it doesn't run Compose natively. Some configurations aren't supported, and multi-volume setups often need manual adjustment. Dokploy deploys your existing Compose file directly, as written.",
	},
	{
		question: "Does Dokploy support background workers and cron jobs?",
		answer:
			"Yes. Dokploy runs scheduled jobs and background workers on your server at no extra charge, alongside your applications and databases.",
	},
	{
		question: "Is Dokploy cheaper than Railway?",
		answer:
			"For most workloads, yes. Dokploy Cloud starts at $4.50/month per server with unlimited apps and databases included, or you can self-host for free. Railway charges a plan fee plus usage-based rates for compute, storage, and egress, so costs grow with resource use and team size.",
	},
	{
		question: "Can I self-host Dokploy on my own AWS or DigitalOcean account?",
		answer:
			"Yes. Dokploy connects to any Linux server that is reachable via SSH—including AWS, DigitalOcean, Hetzner, or your own hardware—so you can choose your provider and region freely.",
	},
	{
		question: "What happens if I outgrow a single Dokploy server?",
		answer:
			"You can add remote servers over SSH for isolation, or join servers to a Docker Swarm cluster to run replicas of the same app across machines for high availability. Both scale beyond a single server without switching platforms.",
	},
	{
		question: "Does Dokploy support monorepos?",
		answer:
			"Yes. Create one application per package and set its build path to the right subdirectory, then use watch paths so each application only redeploys when its own files change. You can also deploy the whole repository as a Docker Compose stack, where each service's build context points to a different subdirectory.",
	},
];

function DokployVsRailwayPage() {
	return (
		<>
			<PageHero
				label="Railway alternative"
				title="Dokploy vs. Railway"
				description="Choose Dokploy as your Railway alternative and take control of your servers, setup, and infrastructure bill."
				actions={
					<>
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
					</>
				}
				footer={
					<Versus
						items={[
							{
								name: "Dokploy",
								text: "Dokploy gives you PaaS-level simplicity on infrastructure you own. Deploy apps, Docker Compose stacks, databases, and background workers on your preferred VPS or cloud server, with predictable pricing and no vendor lock-in.",
							},
							{
								name: "Railway",
								text: "Railway is a fully managed platform that deploys straight from GitHub or the CLI, handling servers, scaling, and networking for you. It's a strong pick for teams that would rather not think about infrastructure at all, billed by the second for the compute you use.",
							},
						]}
					/>
				}
			/>
			<Section
				center
				title="Dokploy vs. Railway at a glance"
				description="Both platforms simplify deploying apps and databases from Git, but they give you different levels of control. Read our comprehensive Railway vs. Dokploy features comparison before you decide."
			>
				<CompareTable
					names={["Dokploy", "Railway"]}
					rows={featureComparisonRows.map((row) => ({
						feature: row.feature,
						values: [row.dokploy, row.railway],
					}))}
				/>
			</Section>
			<Section center title="Why Dokploy is the best Railway alternative">
				<MediaGrid items={whyChooseItems} />
			</Section>
			<Section
				center
				title="When to use Dokploy vs. Railway"
				description="The right choice depends on how much infrastructure you want to own, not which platform is objectively better."
			>
				<CheckColumns
					items={[
						{
							title: "Choose Dokploy if:",
							points: whenToUse.dokploy,
							highlight: true,
						},
						{ title: "Choose Railway if:", points: whenToUse.railway },
					]}
				/>
			</Section>
			<Section
				title="Pricing comparison: platform fees vs. usage-based billing"
				description={
					<>
						<p>
							Dokploy charges for the platform, not your workload. You cover
							your server costs, often through a VPS provider. One Dokploy
							server covers unlimited apps, databases, and deployments for a
							fixed monthly cost. Railway bundles infrastructure and platform
							into one usage-based bill, metering CPU, RAM, storage, and egress
							by the second, so usage increases the bill.
						</p>
						<p>
							Team size is also a factor. Dokploy Cloud is priced per connected
							server, not per person, while Railway's Pro plan charges $20 per
							team member per month on top of usage.
						</p>
					</>
				}
			>
				<SpecTable
					columns={["", "Dokploy Cloud", "Railway"]}
					rows={pricingRows.map((row) => [row.label, row.dokploy, row.railway])}
				/>
			</Section>
			<Section
				title="Static sites and multi-region deployment"
				description="Dokploy and Railway take different approaches here, and this is one area where it makes sense to consider Railway's managed model."
			>
				<Versus
					items={[
						{
							name: "Dokploy",
							text: "Deploy static builds on any server, in any region you choose—US East, US West, EU, or wherever your provider has capacity. There's no built-in CDN, so for edge caching you'd add a service like Cloudflare in front yourself.",
						},
						{
							name: "Railway",
							text: "Railway includes a global CDN with edge caching for static assets and HTML on every plan, at no extra cost, plus multi-region placement within plan limits. Dokploy has no built-in equivalent, as traffic routes through Traefik on your own server, in whichever region you chose.",
						},
					]}
				/>
			</Section>
			<Section
				title="Dokploy integrates with the leading solutions"
				description="Both platforms connect to the tools you already use, but Dokploy supports a wider range of Git providers and notification channels out of the box."
			>
				<SpecTable
					columns={["Category", "Dokploy", "Railway"]}
					rows={integrationRows.map((row) => [
						row.category,
						row.dokploy,
						row.railway,
					])}
				/>
			</Section>
			<Section
				title="Migrating from Railway to Dokploy"
				description="Moving a production app across platforms sounds daunting, but you can complete the whole process in six steps, with no downtime if you deploy to Dokploy first and verify before cutting over."
			>
				<FeatureGrid cards items={migrationSteps} numbered />
			</Section>
			<ComparisonStats />
			<FaqSection title="Frequently asked questions" items={faqs} />
			<CallToAction />
		</>
	);
}
