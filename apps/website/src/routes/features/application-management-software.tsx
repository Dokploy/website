import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { CheckList } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { Split } from "@/components/page/Split";
import { type Metadata, buildHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import {
	Activity,
	BellRing,
	Clock,
	Cloud,
	Cpu,
	Eye,
	FileText,
	FolderTree,
	HardDrive,
	Lock,
	Network,
	RotateCcw,
	Server,
	Settings2,
	Share2,
	Terminal,
} from "lucide-react";

const metadata: Metadata = {
	title: "Application Management Software and Solutions",
	description:
		"Monitor, control, and maintain your business applications from a single dashboard with Dokploy's application management software.",
};

export const Route = createFileRoute(
	"/features/application-management-software",
)({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ApplicationManagementSoftwarePage,
});

const coreFeatures = [
	{
		icon: Activity,
		title: "Real-time monitoring",
		description:
			"Track CPU, memory, disk, and network usage for every application in your portfolio. Catch performance issues before they affect users and make informed decisions based on live data, not guesswork.",
	},
	{
		icon: FileText,
		title: "Centralized logs",
		description:
			"Access real-time logs from any running application directly in the dashboard. When something breaks, you know exactly where to look.",
	},
	{
		icon: RotateCcw,
		title: "Rollback in seconds",
		description:
			"Recover fast when a release goes wrong. Dokploy supports Docker Swarm automatic rollback when health checks fail, as well as registry-based rollback to any previous deployment version when a Docker registry is configured.",
	},
	{
		icon: Clock,
		title: "Full deployment history",
		description:
			"View the last ten deployments for any application. Connect incidents to specific releases and resolve them faster, without sifting through unrelated logs.",
	},
	{
		icon: Eye,
		title: "Preview deployments",
		description:
			"Test application changes in isolated environments before they reach production. When configured, GitHub pull requests to your target branch trigger isolated preview builds automatically, so your team can validate functionality before merging.",
	},
	{
		icon: Settings2,
		title: "Environment variable management",
		description:
			"Manage shared and service-level environment variables across every application. Reduce configuration drift and keep sensitive data out of your codebase.",
	},
	{
		icon: BellRing,
		title: "Notifications where your team works",
		description:
			"Get notified about deployments, build errors, backups, and server thresholds through Slack, Discord, Telegram, Microsoft Teams, Mattermost, Lark, email (SMTP or Resend), Gotify, ntfy, Pushover, or a custom webhook.",
	},
	{
		icon: FolderTree,
		title: "Docker dashboard and file explorer",
		description:
			"Inspect containers, images, volumes, networks, events, and disk usage from one page, and browse or edit files inside containers and volumes without opening a shell.",
	},
	{
		icon: Share2,
		title: "Logs and metrics export",
		description:
			"Ship container logs and metrics to Loki, Datadog, Better Stack, Elasticsearch, Splunk, AWS CloudWatch, Prometheus, New Relic, or InfluxDB.",
	},
];

const standardizationChecks = [
	"Consistent deployment workflows across all applications",
	"Shared and service-level environment variable management",
	"Rollback capabilities built into every release",
	"Deployment history tied to specific releases",
];

const applicationStatuses = [
	{ name: "App-api", status: "Running" },
	{ name: "App-frontend", status: "Running" },
	{ name: "App-worker", status: "Deploying" },
	{ name: "App-scheduler", status: "Running" },
	{ name: "App-admin", status: "Rolled back" },
];

const controlFeatures = [
	{
		icon: Cpu,
		title: "Resource controls",
		description:
			"Set CPU and memory limits per application to optimize performance and keep resource usage predictable as your application landscape grows.",
	},
	{
		icon: Network,
		title: "Cluster and scaling settings",
		description:
			"Configure replica counts and Docker Swarm settings to scale business applications across nodes without reworking your infrastructure.",
	},
	{
		icon: Terminal,
		title: "Custom run commands",
		description:
			"Execute shell commands directly inside any container for advanced management, debugging, or operational tasks that fall outside standard workflows.",
	},
	{
		icon: HardDrive,
		title: "Volume and storage management",
		description:
			"Set up persistent storage volumes so application data survives restarts and redeployments. Support for bind mounts, volume mounts, and file mounts is built in.",
	},
	{
		icon: Lock,
		title: "Access and security controls",
		description:
			"Add basic authentication to any application and configure port exposure with precision. Keep internal systems locked down while making the right surfaces accessible.",
	},
	{
		icon: Clock,
		title: "Scheduled jobs",
		description:
			"Run cron jobs to automate recurring tasks across your application portfolio, from data workflows to maintenance scripts, without adding external tooling.",
	},
];

const selfHostedItems = [
	"Full data sovereignty over sensitive data",
	"No third-party dependencies",
	"Fits hybrid environments and on-premise infrastructure",
	"Supports digital transformation at your pace",
];

const cloudItems = [
	"Managed infrastructure, zero maintenance overhead",
	"Rapid setup for new business units and teams",
	"Scale application usage without provisioning servers",
	"Ideal for cloud migration and modernization initiatives",
];

const faqs = [
	{
		question: "What is application performance management software?",
		answer:
			"Application performance management software helps IT teams monitor application health, track resource usage, and identify performance issues before they affect users. Key features typically include real-time monitoring of CPU, memory, disk, and network usage, alongside log access and alerting. Dokploy covers the operational side of application performance management: giving teams live usage data, deployment history, and rollback capabilities from a single dashboard, without requiring specialist expertise or separate tooling.",
	},
	{
		question: "What is the best application management software?",
		answer:
			"The best application management software depends on your business needs, team size, and technical expertise. Enterprise platforms often come with deep integration capabilities and reporting features, but they can require significant investment and a steeper learning curve. Dokploy is built for teams that want operational efficiency without that overhead. It covers the key processes of application management, including monitoring, rollbacks, environment configuration, and scheduled jobs, in a platform you can self-host or run in the cloud so that your IT team can run on your own infrastructure if they want. It\u2019s a strong fit for organizations that want to manage business applications with full control and without vendor lock-in.",
	},
	{
		question: "What is application lifecycle management software?",
		answer:
			"Application lifecycle management (ALM) software supports the full lifecycle of a software application, from requirements and development through deployment, ongoing maintenance, and eventual retirement. It connects strategic planning and business objectives with day-to-day operational execution. Dokploy focuses on the operational slice of that lifecycle\u2014standardizing how applications are deployed, monitored, rolled back, and maintained\u2014which is where most teams experience the most friction. For organizations going through digital transformation or modernization initiatives, having that operational foundation in place is what makes broader lifecycle management sustainable.",
	},
];

const aiSteps = [
	{
		title: "Set up in minutes",
		description:
			"Create a sandboxed environment on your own infrastructure with a single command. Configure access controls, connect your Git repo, and your team's ready to deploy.",
	},
	{
		title: "Deploy from any source",
		description:
			"Once Dokploy is set up, team members can take AI-coded apps from a Git repo, Docker image, or Compose file to a running environment without engineering support.",
	},
	{
		title: "Monitor and recover fast",
		description:
			"Real-time metrics, centralized logs, RBAC, and quick rollback give your team full visibility and control over every AI-built app, so you can catch problems early before they reach production.",
	},
];

function ApplicationManagementSoftwarePage() {
	return (
		<>
			<PageHero
				title="Application Management Software That Works"
				description="Monitor, control, and maintain your business applications from a single dashboard. Dokploy gives your IT team the visibility and tools to keep every application running at peak performance—without the complexity."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href="/contact" label="Contact Us" variant="outline">
							Contact Us
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/images/dokploy-projects-dashboard.webp"
						alt="Dokploy project canvas with every service, its status and resource usage"
					/>
				}
			/>
			<Section
				title="Visibility across every application as you scale"
				description="Bring your entire application landscape into one place with Dokploy. Get a clear view of application health, resource usage, and deployment history."
			/>
			<Section
				title="Everything your team needs in one platform"
				description="Improving visibility into your application portfolio is the first step toward better application management. Dokploy surfaces the signals your IT team needs, in real time, in one place."
			>
				<FeatureGrid cards items={coreFeatures} />
			</Section>
			<Split
				title="Standardize your management process"
				description={
					<>
						<p>
							Maintain consistent environments and standardized release
							processes to keep operational efficiency at peak levels. When
							every application is managed together, your IT team maintains
							shared standards instead of tribal knowledge.
						</p>
						<p>
							Dokploy gives teams a consistent application management system for
							deployments, environment configuration, and rollback workflows, so
							reliability doesn't depend on who happens to be on call.
						</p>
					</>
				}
				points={
					<CheckList items={standardizationChecks} className="text-left" />
				}
			>
				<div className="overflow-hidden rounded-xl border border-border bg-card">
					{applicationStatuses.map((app) => (
						<div
							key={app.name}
							className="flex items-center justify-between border-b border-border px-4 py-3.5 text-sm last:border-b-0 sm:px-5"
						>
							<span className="font-mono text-[13px] text-foreground">
								{app.name}
							</span>
							<span className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
								<span
									aria-hidden
									className={cn(
										"size-1.5 rounded-full",
										app.status === "Running"
											? "bg-emerald-500"
											: app.status === "Deploying"
												? "bg-amber-500"
												: "bg-orange-500",
									)}
								/>
								{app.status}
							</span>
						</div>
					))}
				</div>
			</Split>
			<Section
				title="Full control over your application portfolio"
				description="Manage business applications at the level your business goals require, from resource allocation and scaling to security controls and workflow automation."
			>
				<FeatureGrid items={controlFeatures} />
			</Section>
			<Section
				center
				title="Run Dokploy where your business needs it"
				description="Deploy Dokploy on your own infrastructure or ours. Both options give you the same application management capabilities, and you choose what fits your operational model and regulatory compliance requirements."
			>
				<CheckColumns
					items={[
						{ icon: Server, title: "Self-hosted", points: selfHostedItems },
						{ icon: Cloud, title: "Dokploy Cloud", points: cloudItems },
					]}
				/>
			</Section>
			<Section
				title="Deploy AI in a controlled environment"
				description="Use Dokploy to create sandbox environments separated from production infrastructure, where technical and non-technical employees can launch AI-coded apps safely."
			>
				<FeatureGrid items={aiSteps} numbered />
			</Section>
			<FaqSection title="Application management software FAQs" items={faqs} />
			<CallToAction
				title="Take control of your application landscape"
				description="Dokploy gives your IT team the application management software it needs to monitor, maintain, and scale business applications with confidence. Create your account and get started in minutes."
				actions={
					<Action href="https://app.dokploy.com">Create your account</Action>
				}
			/>
		</>
	);
}
