import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bell,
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

function ContainerServerMonitoringPage() {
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
							Real-Time Container Monitoring and Alerts
						</h1>
						<p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
							Monitor your server, CPU, memory, and network usage in real-time
							across all your deployments for full visibility.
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

			{/* Ensure continuous operation */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Ensure continuous operation with monitoring
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Prevent disruption by setting up a monitoring dashboard and custom
							alerts.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{monitoringFeatures.map((feature) => (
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

			{/* Configure alerts */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Configure alerts so you never miss an issue
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Set thresholds, receive notifications where you work, and stay in
							control of your infrastructure at all times.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
						{alertFeatures.map((feature) => (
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

			{/* No setup required */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Set up server monitoring in a few clicks
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Use Dokploy&apos;s container monitoring dashboard once you&apos;ve
							set up your server and enabled monitoring on it.
						</p>
					</div>
					<div className="mx-auto mt-12 max-w-xl rounded-xl border border-border bg-card p-8 text-center">
						<p className="rounded-lg border border-border bg-background px-3.5 py-2.5 font-mono text-[13px] text-foreground">
							Remote servers → Select your server → Setup Server → Monitoring
						</p>
						<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
							Save the monitoring settings and metrics start flowing.
						</p>
					</div>
				</Container>
			</section>

			{/* Deployment options */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Host Dokploy where your business needs it
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Choose a deployment option that suits your business&mdash;on your
							infrastructure or ours.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
						<div className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								On-Premise Deployment
							</h3>
							<ul className="mt-4 space-y-2 text-sm text-muted-foreground">
								<li>Complete data sovereignty</li>
								<li>Maximum security control</li>
								<li>Compliance with strict regulations</li>
								<li>No external dependencies</li>
							</ul>
						</div>
						<div className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Cloud Deployment
							</h3>
							<ul className="mt-4 space-y-2 text-sm text-muted-foreground">
								<li>Rapid scaling capabilities</li>
								<li>Reduced infrastructure overhead</li>
								<li>Global availability</li>
								<li>Managed infrastructure</li>
							</ul>
						</div>
					</div>
				</Container>
			</section>

			{/* Configuration options */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Multiple configuration options
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Set up your Dokploy dashboard to suit your needs with different
							configuration options.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{configFeatures.map((feature) => (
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

			{/* FAQs */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Container and server monitoring FAQs
						</h2>
					</div>
					<div className="mx-auto mt-14 max-w-3xl space-y-4">
						{faqs.map((faq) => (
							<div
								key={faq.question}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{faq.question}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{faq.answer}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Related Features */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Container and Server monitoring tool
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Take advantage of Dokploy&apos;s comprehensive container and
							server monitoring software alongside the rest of the platform.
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
							Ready to keep your systems running?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Get real-time visibility into your servers and containers with
							Dokploy&apos;s built-in monitoring.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
							<Button asChild>
								<Link href="/contact">Contact sales</Link>
							</Button>
							<Button variant="outline" asChild>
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
		</div>
	);
}
