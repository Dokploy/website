"use client";

import { cn } from "@/lib/utils";
import { Tab } from "@headlessui/react";
import { CycleBar, useActiveTabInView, useCycle } from "./landing/panel";
import { Section } from "./page/Section";
import { WideShot } from "./page/Shot";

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
	const cycle = useCycle(features.length, 5500);
	const list = useActiveTabInView(cycle.active);
	const next = features[(cycle.active + 1) % features.length];

	return (
		<Section
			id="features"
			ariaLabel="Dokploy features"
			center
			label="Dashboard"
			title="Comprehensive Control of Your Digital Ecosystem"
			description="Simplify your project and data management, ensure robust monitoring, and secure your backups—all without the fuss over minute details."
		>
			<Tab.Group
				as="div"
				selectedIndex={cycle.active}
				onChange={cycle.pick}
				{...cycle.hover}
			>
				<Tab.List
					ref={list}
					className="relative flex overflow-x-auto border-t border-border [scrollbar-width:none]"
				>
					{features.map((feature) => (
						<Tab
							key={feature.title}
							className={({ selected }) =>
								cn(
									"relative flex-auto whitespace-nowrap border-r border-border px-5 py-4 text-sm font-medium outline-none transition-colors last:border-r-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
									selected
										? "bg-card text-foreground"
										: "text-muted-foreground hover:bg-card/60 hover:text-foreground",
								)
							}
						>
							{({ selected }) => (
								<>
									{feature.title}
									{selected && <CycleBar {...cycle} />}
								</>
							)}
						</Tab>
					))}
				</Tab.List>
				<Tab.Panels className="relative border-t border-border">
					{features.map((feature) => (
						<Tab.Panel key={feature.title} className="outline-none">
							<div className="mx-auto grid max-w-2xl px-5 py-10 text-center sm:py-14">
								{features.map((item) => (
									<div
										key={item.title}
										className={cn(
											"flex flex-col items-center gap-3 [grid-area:1/1]",
											item !== feature && "invisible",
										)}
									>
										<h3 className="text-xl font-medium tracking-[-0.025em] text-foreground">
											{item.title}
										</h3>
										<p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
											{item.description}
										</p>
									</div>
								))}
							</div>
							<WideShot src={feature.image} alt={feature.title} crop />
						</Tab.Panel>
					))}
					<img
						src={next.image}
						alt=""
						loading="lazy"
						decoding="async"
						className="pointer-events-none absolute bottom-0 left-0 size-px opacity-0"
					/>
				</Tab.Panels>
			</Tab.Group>
		</Section>
	);
}
