import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { CellGrid, FeatureGrid, IconTile } from "@/components/page/FeatureGrid";
import { INSET } from "@/components/page/Frame";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { type Metadata, buildHead } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bell,
	Cloud,
	Cpu,
	Database,
	HardDrive,
	LayoutDashboard,
	MemoryStick,
	Network,
	Server,
	Settings,
	Share2,
	Shield,
} from "lucide-react";

const metadata: Metadata = {
	title: "Server & Container Monitoring: CPU, Memory, Network",
	description:
		"Keep systems running with server and container monitoring: real-time network monitoring, memory monitoring, and CPU monitoring, as well as alerts.",
};

export const Route = createFileRoute("/features/container-server-monitoring")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ContainerServerMonitoringPage,
});

const monitoringFeatures = [
	{
		icon: Cpu,
		title: "CPU monitoring",
		description:
			"Spot CPU saturation early so you can scale, tune, or fix hot paths before performance drops.",
	},
	{
		icon: MemoryStick,
		title: "Memory monitoring",
		description:
			"Prevent out-of-memory crashes by watching RAM pressure and acting before the system starts killing processes.",
	},
	{
		icon: HardDrive,
		title: "Disk space monitoring",
		description:
			"Avoid failed writes and broken deployments by watching disk usage on the dashboard before your used storage space hits 100%.",
	},
	{
		icon: Network,
		title: "Network monitoring",
		description:
			"See bandwidth congestion or unexpected traffic spikes on live charts so you can act before slowdowns impact your services.",
	},
];

const alertFeatures = [
	{
		icon: Bell,
		title: "Threshold-based alerts",
		description:
			"Set the CPU or memory usage percentage limit that you want to trigger an alert.",
	},
	{
		icon: LayoutDashboard,
		title: "Notifications on your platforms",
		description:
			"Receive alerts on Slack, Discord, Telegram, Microsoft Teams, Mattermost, Lark, email, Gotify, ntfy, Pushover, or a custom webhook.",
	},
	{
		icon: Settings,
		title: "Easy alert management",
		description: "Disable alerts by just setting your limits to zero.",
	},
];

const configFeatures = [
	{
		icon: Settings,
		title: "Set your refresh rates",
		description:
			"Determine how frequently server and container metrics are collected—the default is every 20 seconds.",
	},
	{
		icon: Database,
		title: "Manage how long data is stored",
		description:
			"Decide on your retention period and an automated cron job will clean old metrics. Choose which port the Dokploy metrics server listens on—the default is 4500.",
	},
	{
		icon: Server,
		title: "Include or exclude specific services",
		description:
			"Choose the services you want to monitor, whether that's all services, specific compose services, applications, or something else.",
	},
	{
		icon: Shield,
		title: "Secure your data with a token",
		description:
			"Secure metrics access with an authentication token. Use the auto-generated metrics token or generate a new one.",
	},
	{
		icon: Share2,
		title: "Export logs and metrics",
		description:
			"Ship container logs and metrics to Loki, Datadog, Better Stack, Elasticsearch, Splunk, AWS CloudWatch, Prometheus, New Relic, or InfluxDB.",
	},
	{
		icon: HardDrive,
		title: "Docker disk usage and health",
		description:
			"See what images, containers, volumes, and build cache take up on each server, prune the build cache, and review Docker health diagnostics.",
	},
];

const relatedFeatures = [
	{
		icon: Server,
		title: "Application Deployment",
		description:
			"Deploy applications with zero downtime to any server you control.",
		href: "/features/application-deployment-platform",
	},
	{
		icon: Database,
		title: "Database Management",
		description:
			"Provision, manage, and back up databases without leaving Dokploy.",
		href: "/features/database-management-tool",
	},
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Control who can access monitoring dashboards and alerts with role-based access control.",
		href: "/features/role-based-access-control",
	},
];

const faqs = [
	{
		question: "What are the benefits of container monitoring?",
		answer:
			"Effective container monitoring gives you end-to-end visibility across multiple containers and containerized applications—something that's hard to achieve with conventional monitoring built for static hosts. It helps you correlate logs and metrics to spot abnormal container behavior, reduce error rates, and pinpoint root causes when container issues like restarts or a container shutdown event occur. Container monitoring also supports cost optimization by showing real resource consumption, improving resource allocation, and right-sizing resource limits to control monitoring costs and infrastructure spend.",
	},
	{
		question: "What is container monitoring software?",
		answer:
			"Container monitoring software automatically discovers running containers, collects container data from the container runtime and other data sources, and turns it into dashboards, alerts, and observability data. In cloud-native environments, it typically unifies collected metrics, log data, and sometimes traces into a single-pane view so you can monitor Docker containers and Kubernetes workloads side-by-side.",
	},
	{
		question: "How does container monitoring work?",
		answer:
			"Most container monitoring tools run an agent or exporter that can collect data from individual containers and nodes, capturing performance metrics like CPU usage, memory usage, network, and events such as container restarts. They ingest container logs and other telemetry, store it as historical data, and let you view data in charts and alerts while you correlate metrics and events across services.",
	},
	{
		question: "What is the best server monitoring software?",
		answer:
			"The best server monitoring software depends on what you need to monitor and whether you want open-source control or a managed SaaS. If you're using Dokploy, you get real-time server monitoring as part of your solution on all plans. Self-hosted installs show metrics for the Dokploy server out of the box, and remote servers need a one-time monitoring setup.",
	},
];

const setupPath = [
	"Remote servers",
	"Select your server",
	"Setup Server",
	"Monitoring",
];

const hostingOptions = [
	{
		icon: Server,
		title: "On-Premise Deployment",
		points: [
			"Complete data sovereignty",
			"Maximum security control",
			"Compliance with strict regulations",
			"No external dependencies",
		],
	},
	{
		icon: Cloud,
		title: "Cloud Deployment",
		points: [
			"Rapid scaling capabilities",
			"Reduced infrastructure overhead",
			"Global availability",
			"Managed infrastructure",
		],
	},
];

function ContainerServerMonitoringPage() {
	return (
		<>
			<PageHero
				title="Real-Time Container Monitoring and Alerts"
				description="Monitor your server, CPU, memory, and network usage in real-time across all your deployments for full visibility."
				actions={
					<>
						<Action href="/contact">Contact sales</Action>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						crop
						src="/images/dokploy-monitoring-dashboard.webp"
						alt="Dokploy monitoring dashboard with live CPU and memory charts"
					/>
				}
			/>
			<Section
				title="Ensure continuous operation with monitoring"
				description="Prevent disruption by setting up a monitoring dashboard and custom alerts."
			>
				<FeatureGrid cards items={monitoringFeatures} columns={4} />
			</Section>
			<Section
				title="Configure alerts so you never miss an issue"
				description="Set thresholds, receive notifications where you work, and stay in control of your infrastructure at all times."
			>
				<FeatureGrid items={alertFeatures} />
			</Section>
			<Section
				title="Set up server monitoring in a few clicks"
				description="Use Dokploy's container monitoring dashboard once you've set up your server and enabled monitoring on it."
			>
				<CellGrid columns={4} as="ol" className="grid-cols-2">
					{setupPath.map((step, i) => (
						<li
							key={step}
							className="flex items-center gap-2.5 bg-background px-3 py-5 text-sm font-medium text-foreground sm:gap-3 sm:p-6 lg:px-8"
						>
							<IconTile className="max-sm:size-8">{i + 1}</IconTile>
							{step}
						</li>
					))}
				</CellGrid>
				<p
					className={cn(
						"border-t border-border py-5 text-balance text-sm text-muted-foreground max-lg:text-center",
						INSET,
					)}
				>
					Save the monitoring settings and metrics start flowing.
				</p>
			</Section>
			<Section
				center
				title="Host Dokploy where your business needs it"
				description="Choose a deployment option that suits your business—on your infrastructure or ours."
			>
				<CheckColumns items={hostingOptions} />
			</Section>
			<Section
				title="Multiple configuration options"
				description="Set up your Dokploy dashboard to suit your needs with different configuration options."
			>
				<FeatureGrid items={configFeatures} />
			</Section>
			<Section
				title="Container and Server monitoring tool"
				description="Take advantage of Dokploy's comprehensive container and server monitoring software alongside the rest of the platform."
			>
				<FeatureGrid cards items={relatedFeatures} />
			</Section>
			<FaqSection title="Container and server monitoring FAQs" items={faqs} />
			<CallToAction
				title="Ready to keep your systems running?"
				description="Get real-time visibility into your servers and containers with Dokploy's built-in monitoring."
				actions={
					<>
						<Action href="/contact">Contact sales</Action>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
			/>
		</>
	);
}
