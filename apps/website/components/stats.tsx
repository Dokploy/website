"use client";

import { ArrowUpRight, HandCoins, Users } from "lucide-react";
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
				description="Just a few numbers to show we're not completely making this up. Turns out, Dokploy has actually helped a few people—who knew?"
			/>
			<div className="mt-14 grid grid-cols-1 border border-border bg-[#0a0a0a] sm:grid-cols-2 lg:grid-cols-4">
				{getGrid({ githubStars, dockerDownloads, contributors }).map(
					(feature, i) => (
						<a
							key={feature.title}
							href={feature.href}
							target="_blank"
							rel="noopener noreferrer"
							className={`group relative flex flex-col p-6 transition-colors hover:bg-[#111] ${i > 0 ? "border-t border-border sm:border-t-0 " : ""}${i % 2 === 1 ? "sm:border-l " : ""}${i === 2 ? "sm:border-t lg:border-l lg:border-t-0 " : ""}${i === 3 ? "sm:border-t lg:border-t-0" : ""}`}
						>
							<div className="flex items-start justify-between">
								<span className="flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground [&_svg]:size-4 [&_svg]:fill-current [&_svg]:stroke-current">
									{feature.icon}
								</span>
								<ArrowUpRight className="size-4 text-muted-foreground/50 transition-colors group-hover:text-foreground" />
							</div>
							<p className="mt-6 whitespace-nowrap text-3xl font-medium tabular-nums tracking-[-0.045em] text-foreground xl:text-[34px]">
								<NumberTicker value={feature.value} />
								{feature.suffix}
							</p>
							<p className="mt-1 text-sm font-medium text-muted-foreground">
								{feature.title}
							</p>
						</a>
					),
				)}
			</div>
		</LandingSection>
	);
}

/** Rounds a count down for display: 39,133 → 39 + "k+", 17,498,860 → 17 + "M+". */
function compact(n: number): { value: number; suffix: string } {
	if (n >= 1_000_000) return { value: Math.floor(n / 1_000_000), suffix: "M+" };
	if (n >= 1_000) return { value: Math.floor(n / 1_000), suffix: "k+" };
	return { value: Math.floor(n / 10) * 10, suffix: "+" };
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
			title: "GitHub stars",
			href: "https://github.com/dokploy/dokploy",
			...compact(githubStars),
			icon: (
				<svg aria-hidden="true" viewBox="0 0 24 24">
					<path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
				</svg>
			),
		},
		{
			title: "Docker Hub downloads",
			href: "https://hub.docker.com/r/dokploy/dokploy",
			...compact(dockerDownloads),
			icon: (
				<svg aria-hidden="true" viewBox="0 0 640 512">
					<path d="M349.9 236.3h-66.1v-59.4h66.1v59.4zm0-204.3h-66.1v60.7h66.1V32zm78.2 144.8H362v59.4h66.1v-59.4zm-156.3-72.1h-66.1v60.1h66.1v-60.1zm78.1 0h-66.1v60.1h66.1v-60.1zm276.8 100c-14.4-9.7-47.6-13.2-73.1-8.4-3.3-24-16.7-44.9-41.1-63.7l-14-9.3-9.3 14c-18.4 27.8-23.4 73.6-3.7 103.8-8.7 4.7-25.8 11.1-48.4 10.7H2.4c-8.7 50.8 5.8 116.8 44 162.1 37.1 43.9 92.7 66.2 165.4 66.2 157.4 0 273.9-72.5 328.4-204.2 21.4.4 67.6.1 91.3-45.2 1.5-2.5 6.6-13.2 8.5-17.1l-13.3-8.9zm-511.1-27.9h-66v59.4h66.1v-59.4zm78.1 0h-66.1v59.4h66.1v-59.4zm78.1 0h-66.1v59.4h66.1v-59.4zm-78.1-72.1h-66.1v60.1h66.1v-60.1z" />
				</svg>
			),
		},
		{
			title: "Contributors",
			href: "https://github.com/dokploy/dokploy/graphs/contributors",
			...compact(contributors),
			icon: <Users className="!fill-none" />,
		},
		{
			title: "Sponsors",
			href: "https://github.com/sponsors/Siumauricio",
			...compact(defaultStats.sponsors),
			icon: <HandCoins className="!fill-none" />,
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
