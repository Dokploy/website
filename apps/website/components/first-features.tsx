"use client";
import clsx from "clsx";
import { useState } from "react";
import {
	LandingHeading,
	LandingSection,
	SectionBg,
} from "./landing/primitives";

const CATEGORY_COLORS = {
	Deploy: "#60a5fa",
	Scale: "#fb923c",
	Operate: "#f472b6",
	Security: "#818cf8",
} as const;
type Category = keyof typeof CATEGORY_COLORS;
const FILTERS = ["All", ...Object.keys(CATEGORY_COLORS)] as (
	| "All"
	| Category
)[];

export function FirstFeaturesSection() {
	const [filter, setFilter] = useState<"All" | Category>("Deploy");
	const features: { category: Category; title: string; description: string }[] =
		[
			{
				category: "Deploy",
				title: "Flexible Application Deployment",
				description:
					"Deploy any application using Nixpacks, Railpack, Heroku or Paketo Buildpacks, static builds, or your custom Dockerfile.",
			},
			{
				category: "Deploy",
				title: "Native Docker Compose Support",
				description:
					"Deploy complex applications natively with full Docker Compose integration for seamless orchestration.",
			},
			{
				category: "Scale",
				title: "Multi-server Support",
				description:
					"Effortlessly deploy your applications on remote servers, with zero configuration hassle.",
			},
			{
				category: "Security",
				title: "Advanced User Management",
				description:
					"Control user access with built-in roles and per-member permissions, keeping your deployments secure and organized.",
			},
			{
				category: "Operate",
				title: "Database Management with Backups",
				description:
					"Deploy MySQL, PostgreSQL, MongoDB, MariaDB, Redis, and libSQL, with scheduled backups to S3-compatible storage.",
			},
			{
				category: "Deploy",
				title: "API & CLI Access",
				description:
					"Need custom functionality? Dokploy offers complete API and CLI access to fit your needs.",
			},
			{
				category: "Scale",
				title: "Docker Swarm Clusters",
				description:
					"Scale your deployments seamlessly with built-in Docker Swarm support for robust, multi-node applications.",
			},
			{
				category: "Deploy",
				title: "Open Source Templates",
				description:
					"Get started quickly with pre-configured templates for popular tools like Supabase, Cal.com, and PocketBase.",
			},
			{
				category: "Security",
				title: "No Vendor Lock-In",
				description:
					"Experience complete freedom to modify, scale, and customize Dokploy to suit your specific needs.",
			},
			{
				category: "Operate",
				title: "Real-time Monitoring & Alerts",
				description:
					"Monitor CPU, memory, disk, and network usage in real-time, and get notified when CPU or memory cross your thresholds.",
			},
			{
				category: "Deploy",
				title: "AI-assisted deployments",
				description:
					"Connect AI tools to the built-in MCP server with a single URL, or deploy AI-built apps in a governed sandbox with SSO and multitenancy.",
			},
			{
				category: "Security",
				title: "Self-hosted & Open Source",
				description:
					"Built for developers seeking control and flexibility, with self-hosting and open-source deployment.",
			},
			{
				category: "Deploy",
				title: "Preview Deployments & Rollbacks",
				description:
					"Spin up a preview environment for every GitHub pull request and roll back to a previous release when you need to.",
			},
			{
				category: "Security",
				title: "Secrets & Vault Providers",
				description:
					"Keep environment variables encrypted at rest and pull secrets from HashiCorp Vault, Infisical, AWS, Doppler, and more.",
			},
			{
				category: "Operate",
				title: "Logs & Metrics Export",
				description:
					"Ship container logs and metrics to Datadog, Loki, Better Stack, Elasticsearch, and other observability platforms.",
			},
			{
				category: "Scale",
				title: "Networks & DNS Management",
				description:
					"Create and attach Docker networks per service, and manage DNS records for Cloudflare, Route53, and other providers.",
			},
		];
	const visible = features.filter(
		(f) => filter === "All" || f.category === filter,
	);
	const fillers = (3 - (visible.length % 3)) % 3;

	return (
		<LandingSection bg={<SectionBg pattern="grid" />}>
			<div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
				<LandingHeading
					index="08"
					label="Platform"
					accent="#fafafa"
					title="Powerful Deployment Tailored to You"
					description="Unlock seamless multi-server deployments, advanced user control, and flexible database management—all with Dokploy’s developer-focused features."
				/>
				<div
					role="group"
					aria-label="Feature category"
					className="flex flex-wrap gap-1.5"
				>
					{FILTERS.map((c) => (
						<button
							key={c}
							type="button"
							aria-pressed={filter === c}
							onClick={() => setFilter(c)}
							className={clsx(
								"inline-flex h-8 items-center gap-2 border px-3 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors",
								filter === c
									? "border-foreground bg-foreground text-background"
									: "border-[#262626] text-muted-foreground hover:border-[#404040] hover:text-foreground",
							)}
						>
							{c !== "All" && (
								<span
									aria-hidden
									className="size-1.5"
									style={{ background: CATEGORY_COLORS[c] }}
								/>
							)}
							{c}
						</button>
					))}
				</div>
			</div>
			<div className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
				{visible.map((feature) => (
					<div
						key={feature.title}
						className="lp-fu flex flex-col gap-2 bg-background p-6 transition-colors duration-200 hover:bg-[#0a0a0a]"
					>
						<div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
							<span
								aria-hidden
								className="size-1.5"
								style={{ background: CATEGORY_COLORS[feature.category] }}
							/>
							{feature.category}
						</div>
						<h3 className="text-base font-semibold tracking-[-0.01em] text-foreground">
							{feature.title}
						</h3>
						<p className="text-sm leading-relaxed text-muted-foreground">
							{feature.description}
						</p>
					</div>
				))}
				{Array.from({ length: fillers }, (_, i) => (
					<div
						key={`filler-${i}`}
						aria-hidden
						className="hidden bg-[#0a0a0a] lg:block"
					/>
				))}
			</div>
		</LandingSection>
	);
}
