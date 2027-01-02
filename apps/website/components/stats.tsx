"use client";

import { useProjectStats } from "@/lib/hooks/use-project-stats";
import { HandCoins, Users } from "lucide-react";
import { Section } from "./page/Section";
import NumberTicker from "./ui/number-ticker";

export function StatsSection() {
	const stats = useProjectStats();

	return (
		<Section
			center
			label="Stats"
			title="Stats You Didn't Ask For (But Secretly Love to See)"
			description="Just a few numbers to show we're not completely making this up. Turns out, Dokploy has actually helped a few people—who knew?"
		>
			<div className="grid grid-cols-2 gap-y-12 px-5 pb-20 sm:px-6 sm:pb-28 lg:grid-cols-4 lg:px-8">
				{getGrid(stats).map((item) => (
					<a
						key={item.title}
						href={item.href}
						target="_blank"
						rel="noopener noreferrer"
						className="group flex flex-col items-center border-input outline-none even:border-l focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:[&:not(:first-child)]:border-l"
					>
						<p className="whitespace-nowrap text-[44px] font-medium tabular-nums leading-none tracking-[-0.045em] text-foreground sm:text-6xl">
							<NumberTicker value={item.value} />
							{item.suffix}
						</p>
						<p className="mt-4 flex items-center gap-2 text-center text-sm text-muted-foreground transition-colors group-hover:text-foreground [&_svg]:size-4 [&_svg]:flex-none [&_svg]:fill-current max-sm:[&_svg]:hidden">
							{item.icon}
							{item.title}
						</p>
					</a>
				))}
			</div>
		</Section>
	);
}

function compact(n: number): { value: number; suffix: string } {
	if (n >= 1_000_000) return { value: Math.floor(n / 1_000_000), suffix: "M+" };
	if (n >= 1_000) return { value: Math.floor(n / 1_000), suffix: "k+" };
	return { value: Math.floor(n / 10) * 10, suffix: "+" };
}

function getGrid({
	githubStars,
	dockerDownloads,
	contributors,
	sponsors,
}: ReturnType<typeof useProjectStats>) {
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
			...compact(sponsors),
			icon: <HandCoins className="!fill-none" />,
		},
	];
}
