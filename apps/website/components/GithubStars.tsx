"use client";

import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type GithubStarsProps = {
	className?: string;
	repoUrl?: string;
	label?: string;
	count?: string;
};

// Function to format star count (e.g., 26400 -> "26.4k")
function formatStarCount(count: number): string {
	if (count >= 1000000) {
		return `${(count / 1000000).toFixed(1)}M`;
	}
	if (count >= 1000) {
		return `${(count / 1000).toFixed(1)}k`;
	}
	return count.toString();
}

// Extract owner and repo from GitHub URL
function extractRepoInfo(url: string): { owner: string; repo: string } | null {
	try {
		const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
		if (match) {
			return { owner: match[1], repo: match[2].replace(/\.git$/, "") };
		}
	} catch (error) {
		console.error("Error extracting repo info:", error);
	}
	return null;
}

export function GithubStars({
	className,
	repoUrl = "https://github.com/dokploy/dokploy",
	label = "GitHub Stars",
	count: defaultCount = "26.4k",
}: GithubStarsProps) {
	const [starCount, setStarCount] = useState<string>(defaultCount);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchStarCount = async () => {
			const repoInfo = extractRepoInfo(repoUrl);
			if (!repoInfo) {
				setIsLoading(false);
				return;
			}

			try {
				const response = await fetch(
					`/api/github-stars?owner=${encodeURIComponent(repoInfo.owner)}&repo=${encodeURIComponent(repoInfo.repo)}`,
				);

				if (response.ok) {
					const data = await response.json();
					const formattedCount = formatStarCount(data.stargazers_count);
					setStarCount(formattedCount);
				}
			} catch (error) {
				console.error("Error fetching GitHub stars:", error);
				// Keep default count on error
			} finally {
				setIsLoading(false);
			}
		};

		fetchStarCount();
	}, [repoUrl]);

	return (
		<Link
			href={repoUrl}
			target="_blank"
			aria-label={`${label}: ${starCount}`}
			className={cn(
				"inline-flex h-8 items-center gap-2 rounded-md border border-border px-2.5 text-[13px] text-muted-foreground transition-colors hover:border-input hover:bg-accent hover:text-foreground",
				className,
			)}
		>
			<svg
				viewBox="0 0 24 24"
				aria-hidden="true"
				className="size-4 fill-current"
			>
				<path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
			</svg>
			<span className="text-foreground max-xl:hidden">Star</span>
			<span className="h-3.5 w-px bg-border max-xl:hidden" aria-hidden />
			<span className="font-medium tabular-nums">
				{isLoading ? "…" : starCount}
			</span>
		</Link>
	);
}

export default GithubStars;
