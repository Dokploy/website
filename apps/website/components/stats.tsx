"use client";

import { HandCoins, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useId } from "react";
import {
	LandingHeading,
	LandingSection,
	SectionBg,
} from "./landing/primitives";
import NumberTicker from "./ui/number-ticker";

const defaultStats = {
	githubStars: 38000,
	dockerDownloads: 16000000,
	contributors: 200,
	sponsors: 50,
};

export function StatsSection() {
	const [githubStars, setGithubStars] = useState(defaultStats.githubStars);
	const [dockerDownloads, setDockerDownloads] = useState(
		defaultStats.dockerDownloads,
	);
	const [contributors, setContributors] = useState(defaultStats.contributors);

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

	return (
		<LandingSection bg={<SectionBg pattern="diag" accent="#fb923c" />}>
			<LandingHeading
				index="10"
				label="Stats"
				accent="#fb923c"
				title="Stats You Didn't Ask For (But Secretly Love to See)"
				description="Just a few numbers to show we're not *completely* making this up. Turns out, Dokploy has actually helped a few people—who knew?"
			/>
			<div className="mt-14 grid grid-cols-1 border border-border bg-[#0a0a0a] sm:grid-cols-2 lg:grid-cols-4">
				{getGrid({ githubStars, dockerDownloads, contributors }).map(
					(feature, i) => (
						<div
							key={feature.title}
							className={`relative flex flex-col p-6 transition-colors hover:bg-[#111] ${i > 0 ? "border-t border-border sm:border-t-0 " : ""}${i % 2 === 1 ? "sm:border-l " : ""}${i === 2 ? "sm:border-t lg:border-l lg:border-t-0 " : ""}${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}
						>
							<span className="flex size-9 items-center justify-center border border-border text-muted-foreground [&_svg]:size-4 [&_svg]:fill-current [&_svg]:stroke-current">
								{feature.icon}
							</span>
							{feature.component}
							<p className="mt-1 text-sm font-medium text-foreground">
								{feature.title}
							</p>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{feature.description}
							</p>
						</div>
					),
				)}
			</div>
		</LandingSection>
	);
}

function getGrid({
	githubStars,
	dockerDownloads,
	contributors,
}: {
	githubStars: number;
	dockerDownloads: number;
	contributors: number;
}) {
	return [
		{
			title: "GitHub Stars",
			description: `With over ${(githubStars / 1000).toFixed(1)}k stars on GitHub, Dokploy is trusted by developers worldwide. Explore our repositories and join our community!`,
			icon: (
				<svg aria-hidden="true" className="h-6 w-6 fill-white">
					<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
				</svg>
			),
			component: (
				<p className="mt-6 whitespace-nowrap text-3xl font-medium tabular-nums xl:text-[34px] tracking-[-0.045em] text-foreground">
					<NumberTicker value={githubStars} />+
				</p>
			),
		},
		{
			title: "DockerHub Downloads",
			description: `Downloaded over ${Math.floor(dockerDownloads / 1000000)}M times, Dokploy has become a go-to solution for seamless deployments. Discover our presence on DockerHub.`,
			icon: (
				<svg
					stroke="currentColor"
					fill="currentColor"
					strokeWidth="0"
					viewBox="0 0 640 512"
					xmlns="http://www.w3.org/2000/svg"
					className="h-6 w-6 fill-white"
				>
					<path d="M349.9 236.3h-66.1v-59.4h66.1v59.4zm0-204.3h-66.1v60.7h66.1V32zm78.2 144.8H362v59.4h66.1v-59.4zm-156.3-72.1h-66.1v60.1h66.1v-60.1zm78.1 0h-66.1v60.1h66.1v-60.1zm276.8 100c-14.4-9.7-47.6-13.2-73.1-8.4-3.3-24-16.7-44.9-41.1-63.7l-14-9.3-9.3 14c-18.4 27.8-23.4 73.6-3.7 103.8-8.7 4.7-25.8 11.1-48.4 10.7H2.4c-8.7 50.8 5.8 116.8 44 162.1 37.1 43.9 92.7 66.2 165.4 66.2 157.4 0 273.9-72.5 328.4-204.2 21.4.4 67.6.1 91.3-45.2 1.5-2.5 6.6-13.2 8.5-17.1l-13.3-8.9zm-511.1-27.9h-66v59.4h66.1v-59.4zm78.1 0h-66.1v59.4h66.1v-59.4zm78.1 0h-66.1v59.4h66.1v-59.4zm-78.1-72.1h-66.1v60.1h66.1v-60.1z" />
				</svg>
			),
			component: (
				<p className="mt-6 whitespace-nowrap text-3xl font-medium tabular-nums xl:text-[34px] tracking-[-0.045em] text-foreground">
					<NumberTicker value={dockerDownloads} />+
				</p>
			),
		},
		{
			title: "Community Contributors",
			description: `Thanks to our growing base of over ${contributors} contributors, Dokploy continues to thrive, with valuable contributions from developers around the world.`,
			icon: <Users className="h-6 w-6 !fill-none" />,
			component: (
				<p className="mt-6 whitespace-nowrap text-3xl font-medium tabular-nums xl:text-[34px] tracking-[-0.045em] text-foreground">
					<NumberTicker value={contributors} />+
				</p>
			),
		},
		{
			title: "Sponsors",
			description: `More than ${defaultStats.sponsors} companies/individuals have sponsored Dokploy, ensuring a steady flow of support and resources. Join our community!`,
			icon: <HandCoins className="h-6 w-6 !fill-none" />,
			component: (
				<p className="mt-6 whitespace-nowrap text-3xl font-medium tabular-nums xl:text-[34px] tracking-[-0.045em] text-foreground">
					<NumberTicker value={defaultStats.sponsors} />+
				</p>
			),
		},
	];
}

// Seeded PRNG so the server and client render identical squares (no hydration
// mismatch) and generated pairs never repeat (unique React keys).
function generatePattern(seed: number) {
	let state = seed * 747796405 + 2891336453;
	const random = () => {
		state = (state * 1664525 + 1013904223) % 4294967296;
		return state / 4294967296;
	};
	const squares: number[][] = [];
	const used = new Set<string>();
	while (squares.length < 5) {
		const x = Math.floor(random() * 4) + 7;
		const y = Math.floor(random() * 6) + 1;
		if (!used.has(`${x}-${y}`)) {
			used.add(`${x}-${y}`);
			squares.push([x, y]);
		}
	}
	return squares;
}

export const Grid = ({
	pattern,
	size,
	seed = 1,
}: {
	pattern?: number[][];
	size?: number;
	seed?: number;
}) => {
	const p = pattern ?? generatePattern(seed);
	return (
		<div className="pointer-events-none absolute left-1/2 top-0  -ml-20 -mt-2 h-full w-full [mask-image:linear-gradient(white,transparent)]">
			<div className="absolute inset-0 bg-gradient-to-r  from-zinc-900/30 to-zinc-900/30 opacity-100 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
				<GridPattern
					width={size ?? 20}
					height={size ?? 20}
					x="-12"
					y="4"
					squares={p}
					className="absolute inset-0 h-full w-full  fill-white/10 stroke-white/10 mix-blend-overlay  "
				/>
			</div>
		</div>
	);
};

export function GridPattern({ width, height, x, y, squares, ...props }: any) {
	const patternId = useId();

	return (
		<svg aria-hidden="true" {...props}>
			<defs>
				<pattern
					id={patternId}
					width={width}
					height={height}
					patternUnits="userSpaceOnUse"
					x={x}
					y={y}
				>
					<path d={`M.5 ${height}V.5H${width}`} fill="none" />
				</pattern>
			</defs>
			<rect
				width="100%"
				height="100%"
				strokeWidth={0}
				fill={`url(#${patternId})`}
			/>
			{squares && (
				<svg x={x} y={y} className="overflow-visible">
					{squares.map(([x, y]: any, index: number) => (
						<rect
							strokeWidth="0"
							key={`${x}-${y}-${index}`}
							width={width + 1}
							height={height + 1}
							x={x * width}
							y={y * height}
						/>
					))}
				</svg>
			)}
		</svg>
	);
}
