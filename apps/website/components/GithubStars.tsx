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
				<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
			</svg>
			<span className="text-foreground">Star</span>
			<span className="h-3.5 w-px bg-border" aria-hidden />
			<span className="font-medium tabular-nums">
				{isLoading ? "…" : starCount}
			</span>
		</Link>
	);
}

export default GithubStars;
