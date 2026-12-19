"use client";

import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import NumberTicker from "@/components/ui/number-ticker";
import { useEffect, useState } from "react";

const statsValues = {
	githubStars: 38000,
	dockerDownloads: 16000000,
	contributors: 200,
	sponsors: 50,
};

export function ComparisonStats() {
	const [githubStars, setGithubStars] = useState(statsValues.githubStars);
	const [dockerDownloads, setDockerDownloads] = useState(
		statsValues.dockerDownloads,
	);
	const [contributors, setContributors] = useState(statsValues.contributors);

	useEffect(() => {
		const fetchStats = async () => {
			const [starsRes, dockerRes, contribRes] = await Promise.allSettled([
				fetch("/api/github-stars?owner=dokploy&repo=dokploy"),
				fetch("/api/docker-stats"),
				fetch("/api/github-contributors"),
			]);

			if (starsRes.status === "fulfilled" && starsRes.value.ok) {
				const data = await starsRes.value.json();
				setGithubStars(data.stargazers_count);
			}

			if (dockerRes.status === "fulfilled" && dockerRes.value.ok) {
				const data = await dockerRes.value.json();
				setDockerDownloads(data.pull_count);
			}

			if (contribRes.status === "fulfilled" && contribRes.value.ok) {
				const data = await contribRes.value.json();
				setContributors(data.contributors_count);
			}
		};

		fetchStats();
	}, []);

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
			value: statsValues.sponsors,
			description: "Supporting the project",
		},
	];

	return (
		<section className="border-b border-border py-24 sm:py-32">
			<Container>
				<SectionHeading
					title="Thousands have chosen Dokploy"
					description="Just a few numbers to show we're not completely making this up. Turns out, Dokploy has actually helped a few people – who knew?"
				/>

				<div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
					{stats.map((stat) => (
						<div
							key={stat.label}
							className="flex flex-col bg-background p-6 transition-colors hover:bg-card"
						>
							<p className="app-label">{stat.label}</p>
							<p className="mt-6 whitespace-nowrap text-3xl font-semibold tabular-nums tracking-[-0.04em] text-foreground">
								<NumberTicker value={stat.value} />+
							</p>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{stat.description}
							</p>
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
