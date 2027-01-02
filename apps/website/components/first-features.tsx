"use client";

import { cn } from "@/lib/utils";
import {
	Activity,
	Bot,
	Boxes,
	Database,
	GitPullRequest,
	HardDrive,
	KeyRound,
	Layers,
	LayoutGrid,
	LockOpen,
	Network,
	Rocket,
	ScrollText,
	Server,
	SquareTerminal,
	Users,
} from "lucide-react";
import { type ComponentType, useState } from "react";
import { FeatureGrid } from "./page/FeatureGrid";
import { Section } from "./page/Section";

const FILTERS = ["All", "Deploy", "Scale", "Operate", "Security"] as const;
type Filter = (typeof FILTERS)[number];

const features: {
	category: Exclude<Filter, "All">;
	icon: ComponentType<{ className?: string }>;
	title: string;
	description: string;
}[] = [
	{
		category: "Deploy",
		icon: Rocket,
		title: "Flexible Application Deployment",
		description:
			"Deploy any application using Nixpacks, Railpack, Heroku or Paketo Buildpacks, static builds, or your custom Dockerfile.",
	},
	{
		category: "Deploy",
		icon: Layers,
		title: "Native Docker Compose Support",
		description:
			"Deploy complex applications natively with full Docker Compose integration for seamless orchestration.",
	},
	{
		category: "Scale",
		icon: Server,
		title: "Multi-server Support",
		description:
			"Effortlessly deploy your applications on remote servers, with zero configuration hassle.",
	},
	{
		category: "Security",
		icon: Users,
		title: "Advanced User Management",
		description:
			"Control user access with built-in roles and per-member permissions, keeping your deployments secure and organized.",
	},
	{
		category: "Operate",
		icon: Database,
		title: "Database Management with Backups",
		description:
			"Deploy MySQL, PostgreSQL, MongoDB, MariaDB, Redis, and libSQL, with scheduled backups to S3-compatible storage.",
	},
	{
		category: "Deploy",
		icon: SquareTerminal,
		title: "API & CLI Access",
		description:
			"Need custom functionality? Dokploy offers complete API and CLI access to fit your needs.",
	},
	{
		category: "Scale",
		icon: Boxes,
		title: "Docker Swarm Clusters",
		description:
			"Scale your deployments seamlessly with built-in Docker Swarm support for robust, multi-node applications.",
	},
	{
		category: "Deploy",
		icon: LayoutGrid,
		title: "Open Source Templates",
		description:
			"Get started quickly with pre-configured templates for popular tools like Supabase, Cal.com, and PocketBase.",
	},
	{
		category: "Security",
		icon: LockOpen,
		title: "No Vendor Lock-In",
		description:
			"Experience complete freedom to modify, scale, and customize Dokploy to suit your specific needs.",
	},
	{
		category: "Operate",
		icon: Activity,
		title: "Real-time Monitoring & Alerts",
		description:
			"Monitor CPU, memory, disk, and network usage in real-time, and get notified when CPU or memory cross your thresholds.",
	},
	{
		category: "Deploy",
		icon: Bot,
		title: "AI-assisted deployments",
		description:
			"Connect AI tools to the built-in MCP server with a single URL, or deploy AI-built apps in a governed sandbox with SSO and multitenancy.",
	},
	{
		category: "Security",
		icon: HardDrive,
		title: "Self-hosted & Open Source",
		description:
			"Built for developers seeking control and flexibility, with self-hosting and open-source deployment.",
	},
	{
		category: "Deploy",
		icon: GitPullRequest,
		title: "Preview Deployments & Rollbacks",
		description:
			"Spin up a preview environment for every GitHub pull request and roll back to a previous release when you need to.",
	},
	{
		category: "Security",
		icon: KeyRound,
		title: "Secrets & Vault Providers",
		description:
			"Keep environment variables encrypted at rest and pull secrets from HashiCorp Vault, Infisical, AWS, Doppler, and more.",
	},
	{
		category: "Operate",
		icon: ScrollText,
		title: "Logs & Metrics Export",
		description:
			"Ship container logs and metrics to Datadog, Loki, Better Stack, Elasticsearch, and other observability platforms.",
	},
	{
		category: "Scale",
		icon: Network,
		title: "Networks & DNS Management",
		description:
			"Create and attach Docker networks per service, and manage DNS records for Cloudflare, Route53, and other providers.",
	},
];

export function FirstFeaturesSection() {
	const [filter, setFilter] = useState<Filter>("Deploy");
	const items = features
		.filter((f) => filter === "All" || f.category === filter)
		.map(({ category, ...feature }) => ({
			...feature,
			badge: filter === "All" ? category : undefined,
		}));

	return (
		<Section
			centerOnMobile
			label="Platform"
			title="Powerful Deployment Tailored to You"
			description="Unlock seamless multi-server deployments, advanced user control, and flexible database management—all with Dokploy’s developer-focused features."
			action={
				<div
					role="group"
					aria-label="Feature category"
					className="flex gap-1 rounded-lg border border-border bg-card p-[3px] max-sm:w-[calc(100vw-2.5rem)] max-sm:gap-0"
				>
					{FILTERS.map((c) => (
						<button
							key={c}
							type="button"
							aria-pressed={filter === c}
							onClick={() => setFilter(c)}
							className={cn(
								"h-8 rounded-md border px-3 text-[13px] max-sm:flex-auto max-sm:px-0 font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
								filter === c
									? "border-border bg-background text-foreground"
									: "border-transparent text-muted-foreground hover:text-foreground",
							)}
						>
							{c}
						</button>
					))}
				</div>
			}
		>
			<FeatureGrid cards items={items} />
		</Section>
	);
}
