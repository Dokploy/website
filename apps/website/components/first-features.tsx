"use client";
import {
	IconActivity,
	IconChartDots,
	IconCloud,
	IconDatabase,
	IconEaseInOut,
	IconGitPullRequest,
	IconKey,
	IconNetwork,
	IconRocket,
	IconTemplate,
	IconTerminal,
	IconTerminal2,
	IconUsers,
	IconWorld,
} from "@tabler/icons-react";
import { Layers, Lock, UnlockIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function FirstFeaturesSection() {
	const features = [
		{
			title: "Flexible Application Deployment",
			description:
				"Deploy any application using Nixpacks, Railpack, Heroku or Paketo Buildpacks, static builds, or your custom Dockerfile.",
			icon: <IconRocket />,
		},
		{
			title: "Native Docker Compose Support",
			description:
				"Deploy complex applications natively with full Docker Compose integration for seamless orchestration.",
			icon: <Layers />,
		},
		{
			title: "Multi-server Support",
			description:
				"Effortlessly deploy your applications on remote servers, with zero configuration hassle.",
			icon: <IconCloud />,
		},
		{
			title: "Advanced User Management",
			description:
				"Control user access with built-in roles and per-member permissions, keeping your deployments secure and organized.",
			icon: <IconUsers />,
		},
		{
			title: "Database Management with Backups",
			description:
				"Deploy MySQL, PostgreSQL, MongoDB, MariaDB, Redis, and libSQL, with scheduled backups to S3-compatible storage.",
			icon: <IconDatabase />,
		},
		{
			title: "API & CLI Access",
			description:
				"Need custom functionality? Dokploy offers complete API and CLI access to fit your needs.",
			icon: <IconTerminal />,
		},
		{
			title: "Docker Swarm Clusters",
			description:
				"Scale your deployments seamlessly with built-in Docker Swarm support for robust, multi-node applications.",
			icon: <IconNetwork />,
		},
		{
			title: "Open Source Templates",
			description:
				"Get started quickly with pre-configured templates for popular tools like Supabase, Cal.com, and PocketBase.",
			icon: <IconTemplate />,
		},
		{
			title: "No Vendor Lock-In",
			description:
				"Experience complete freedom to modify, scale, and customize Dokploy to suit your specific needs.",
			icon: <UnlockIcon />,
		},
		{
			title: "Real-time Monitoring & Alerts",
			description:
				"Monitor CPU, memory, disk, and network usage in real-time, and get notified when CPU or memory cross your thresholds.",
			icon: <IconActivity />,
		},
		{
			title: "AI-assisted deployments",
			description:
				"Connect AI tools to Dokploy via MCP, or deploy AI-built apps in a governed sandbox with SSO and multitenancy.",
			icon: <IconTerminal2 />,
		},
		{
			title: "Self-hosted & Open Source",
			description:
				"Built for developers seeking control and flexibility, with self-hosting and open-source deployment.",
			icon: <IconEaseInOut />,
		},
		{
			title: "Preview Deployments & Rollbacks",
			description:
				"Spin up a preview environment for every GitHub pull request and roll back to a previous release when you need to.",
			icon: <IconGitPullRequest />,
		},
		{
			title: "Secrets & Vault Providers",
			description:
				"Keep environment variables encrypted at rest and pull secrets from HashiCorp Vault, Infisical, AWS, Doppler, and more.",
			icon: <IconKey />,
		},
		{
			title: "Logs & Metrics Export",
			description:
				"Ship container logs and metrics to Datadog, Loki, Better Stack, Elasticsearch, and other observability platforms.",
			icon: <IconChartDots />,
		},
		{
			title: "Networks & DNS Management",
			description:
				"Create and attach Docker networks per service, and manage DNS records for Cloudflare, Route53, and other providers.",
			icon: <IconWorld />,
		},
	];
	return (
		<section className="relative px-4 py-24 sm:py-32">
			<SectionHeading
				title="Powerful Deployment Tailored to You"
				description="Unlock seamless multi-server deployments, advanced user control, and flexible database management—all with Dokploy’s developer-focused features."
			/>
			<div className="relative z-10 mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{features.map((feature) => (
					<Feature key={feature.title} {...feature} />
				))}
			</div>
		</section>
	);
}

const Feature = ({
	title,
	description,
	icon,
}: {
	title: string;
	description: string;
	icon: React.ReactNode;
}) => {
	return (
		<div className="group/feature relative flex flex-col bg-background p-6 transition-colors duration-200 hover:bg-card">
			<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover/feature:border-input group-hover/feature:text-foreground [&_svg]:size-4">
				{icon}
			</div>
			<h3 className="mb-1.5 text-[15px] font-medium tracking-[-0.01em] text-foreground">
				{title}
			</h3>
			<p className="text-sm leading-relaxed text-muted-foreground">
				{description}
			</p>
		</div>
	);
};
