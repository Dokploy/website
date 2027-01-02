"use client";

import { Section } from "@/components/page/Section";
import NumberTicker from "@/components/ui/number-ticker";
import { useProjectStats } from "@/lib/hooks/use-project-stats";

export function ComparisonStats() {
	const { githubStars, dockerDownloads, contributors, sponsors } =
		useProjectStats();

	const stats = [
		{
			label: "GitHub Stars",
			value: githubStars,
			description: "Trusted by developers worldwide",
		},
		{
			label: "DockerHub Downloads",
			value: dockerDownloads,
			description: "Go-to solution for deployments",
		},
		{
			label: "Community Contributors",
			value: contributors,
			description: "Thriving open source community",
		},
		{
			label: "Sponsors",
			value: sponsors,
			description: "Supporting the project",
		},
	];

	return (
		<Section
			center
			title="Thousands have chosen Dokploy"
			description="Just a few numbers to show we're not completely making this up. Turns out, Dokploy has actually helped a few people – who knew?"
		>
			<div className="grid grid-cols-2 gap-y-12 px-5 pb-20 text-center sm:px-6 sm:pb-28 lg:grid-cols-4 lg:px-8">
				{stats.map((stat) => (
					<div
						key={stat.label}
						className="border-input px-3 even:border-l lg:[&:not(:first-child)]:border-l"
					>
						<p className="whitespace-nowrap text-[clamp(1.25rem,6vw,2.25rem)] font-medium tabular-nums leading-tight tracking-[-0.045em] text-foreground">
							<NumberTicker value={stat.value} />+
						</p>
						<p className="mt-4 text-sm font-medium text-foreground">
							{stat.label}
						</p>
						<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
							{stat.description}
						</p>
					</div>
				))}
			</div>
		</Section>
	);
}
