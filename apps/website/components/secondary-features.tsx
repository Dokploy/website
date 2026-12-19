"use client";

import { Tab } from "@headlessui/react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import {
	LandingHeading,
	LandingSection,
	SectionBg,
} from "./landing/primitives";

const features = [
	{
		title: "Applications & Databases",
		description:
			"Centralize control of your applications and databases for enhanced security and efficiency, simplifying access and management across your infrastructure.",
		image: "/dashboard.webp",
	},
	{
		title: "Docker Compose",
		description:
			"Native Docker Compose support so you can manage complex applications and services with ease.",
		image: "/compose.webp",
	},
	{
		title: "Multiserver",
		description:
			"Deploy applications to multiple servers without the extra effort.",
		image: "/remote.webp",
	},
	{
		title: "Logs",
		description:
			"Monitor and manage your applications' logs with ease, ensuring efficient troubleshooting and optimal performance.",
		image: "/logs.webp",
	},
	{
		title: "Monitoring",
		description:
			"Monitor your systems' performance and health in real time, ensuring continuous and uninterrupted operation.",
		image: "/primary/monitoring.webp",
	},
	{
		title: "Backups",
		description:
			"Implement automatic and secure backup solutions to protect your critical data and restore it quickly when necessary.",
		image: "/backups.webp",
	},
	{
		title: "Traefik",
		description:
			"Manage Traefik via File Editor to configure your own domain names, certificates, and more.",
		image: "/traefik.webp",
	},
	{
		title: "Templates",
		description: "Deploy open source templates with one click.",
		image: "/templates.webp",
	},
];

export function SecondaryFeaturesSections() {
	return (
		<LandingSection
			id="features"
			ariaLabel="Dokploy features"
			bg={<SectionBg pattern="dots" accent="#38bdf8" reverse />}
		>
			<LandingHeading
				index="09"
				label="Dashboard"
				accent="#38bdf8"
				title="Comprehensive Control of Your Digital Ecosystem"
				description="Simplify your project and data management, ensure robust monitoring, and secure your backups—all without the fuss over minute details."
			/>
			<Tab.Group as="div" className="mt-12">
				{({ selectedIndex }) => (
					<>
						<div className="-mx-4 overflow-x-auto px-4 pb-1">
							<Tab.List className="flex gap-1 whitespace-nowrap">
								{features.map((feature, featureIndex) => (
									<Tab
										key={feature.title}
										className={cn(
											"border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] outline-none transition-colors focus-visible:ring-1 focus-visible:ring-ring",
											selectedIndex === featureIndex
												? "border-foreground bg-foreground text-background"
												: "border-transparent text-muted-foreground hover:text-foreground",
										)}
									>
										{feature.title}
									</Tab>
								))}
							</Tab.List>
						</div>
						<Tab.Panels className="mt-6">
							{features.map((feature, featureIndex) => (
								<Tab.Panel
									key={feature.title}
									className="border border-border bg-[#0a0a0a] outline-none"
								>
									<div className="flex h-11 items-center gap-3 border-b border-border px-4 text-[13px]">
										<div className="flex gap-1.5" aria-hidden>
											<span className="size-2.5 rounded-full bg-neutral-800" />
											<span className="size-2.5 rounded-full bg-neutral-800" />
											<span className="size-2.5 rounded-full bg-neutral-800" />
										</div>
										<span className="text-muted-foreground">Dokploy</span>
										<span className="text-neutral-600">/</span>
										<span className="border border-border bg-background px-2 py-0.5 font-medium text-foreground">
											{feature.title}
										</span>
										<span className="ml-auto font-mono text-xs text-muted-foreground">
											{String(featureIndex + 1).padStart(2, "0")} /{" "}
											{String(features.length).padStart(2, "0")}
										</span>
									</div>
									<div className="grid lg:grid-cols-[1fr_300px]">
										<motion.img
											key={feature.image}
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											transition={{ duration: 0.4 }}
											src={feature.image}
											alt={feature.title}
											className="block w-full border-border lg:border-r"
										/>
										<motion.div
											initial={{ opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
											className="flex flex-col gap-3 border-t border-border p-6 lg:border-t-0"
										>
											<div className="font-mono text-xs uppercase tracking-[0.1em] text-[#38bdf8]">
												{String(featureIndex + 1).padStart(2, "0")}
											</div>
											<div className="text-xl font-semibold tracking-[-0.02em] text-foreground">
												{feature.title}
											</div>
											<p className="text-sm leading-relaxed text-muted-foreground">
												{feature.description}
											</p>
										</motion.div>
									</div>
								</Tab.Panel>
							))}
						</Tab.Panels>
					</>
				)}
			</Tab.Group>
		</LandingSection>
	);
}
