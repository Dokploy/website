"use client";

import { Tab } from "@headlessui/react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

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
		<section
			id="features"
			aria-label="Dokploy features"
			className="relative overflow-hidden border-t border-border bg-background py-24 sm:py-32"
		>
			<div
				aria-hidden
				className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[480px] [mask-image:radial-gradient(ellipse_60%_80%_at_50%_0%,black,transparent)]"
			/>
			<div className="relative mx-auto max-w-6xl px-4">
				<SectionHeading
					title="Comprehensive Control of Your Digital Ecosystem"
					description="Simplify your project and data management, ensure robust monitoring, and secure your backups—all without the fuss over minute details."
				/>
				<Tab.Group as="div" className="mt-12 flex flex-col items-center">
					{({ selectedIndex }) => (
						<>
							<div className="-mx-4 flex max-w-[100vw] justify-start overflow-x-auto px-4 pb-1 sm:justify-center">
								<Tab.List className="flex gap-0.5 whitespace-nowrap rounded-lg border border-border bg-card p-1">
									{features.map((feature, featureIndex) => (
										<Tab
											key={feature.title}
											className={cn(
												"relative rounded-md px-3 py-1.5 text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
												selectedIndex === featureIndex
													? "text-foreground"
													: "text-muted-foreground hover:text-foreground",
											)}
										>
											{selectedIndex === featureIndex && (
												<motion.span
													layoutId="feature-tab"
													className="absolute inset-0 rounded-md border border-input bg-accent"
													transition={{
														type: "spring",
														bounce: 0.15,
														duration: 0.4,
													}}
												/>
											)}
											<span className="relative">{feature.title}</span>
										</Tab>
									))}
								</Tab.List>
							</div>
							<Tab.Panels className="mt-8 w-full">
								{features.map((feature) => (
									<Tab.Panel key={feature.title} className="outline-none">
										<p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted-foreground sm:text-base">
											{feature.description}
										</p>
										<motion.div
											initial={{ opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
											className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]"
										>
											<div className="flex h-10 items-center gap-3 border-b border-border px-3">
												<div className="flex gap-1.5" aria-hidden>
													<span className="size-2.5 rounded-full bg-border" />
													<span className="size-2.5 rounded-full bg-border" />
													<span className="size-2.5 rounded-full bg-border" />
												</div>
												<span className="text-xs text-muted-foreground">
													{feature.title}
												</span>
											</div>
											<img
												src={feature.image}
												alt={feature.title}
												className="block w-full"
											/>
										</motion.div>
									</Tab.Panel>
								))}
							</Tab.Panels>
						</>
					)}
				</Tab.Group>
			</div>
		</section>
	);
}
