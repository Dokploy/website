import type { LinkItemType } from "fumadocs-ui/layouts/shared";
import { Github } from "lucide-react";
import { useEffect, useState } from "react";

const REPO = "dokploy/dokploy";
const STARS_CACHE_KEY = "dokploy-docs:gh-stars";
const STARS_TTL = 1000 * 60 * 60 * 6;

function formatStars(count: number) {
	if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
	return String(count);
}

/** GitHub "Star" pill from the website header, count fetched client side and cached. */
export function GithubStars({ className }: { className?: string }) {
	const [stars, setStars] = useState<string | null>(null);

	useEffect(() => {
		try {
			const cached = JSON.parse(
				localStorage.getItem(STARS_CACHE_KEY) ?? "null",
			);
			if (cached && Date.now() - cached.at < STARS_TTL) {
				setStars(cached.value);
				return;
			}
		} catch {}
		const controller = new AbortController();
		fetch(`https://api.github.com/repos/${REPO}`, { signal: controller.signal })
			.then((res) => (res.ok ? res.json() : null))
			.then((data: { stargazers_count?: number } | null) => {
				if (typeof data?.stargazers_count !== "number") return;
				const value = formatStars(data.stargazers_count);
				setStars(value);
				localStorage.setItem(
					STARS_CACHE_KEY,
					JSON.stringify({ value, at: Date.now() }),
				);
			})
			.catch(() => {});
		return () => controller.abort();
	}, []);

	return (
		<a
			href={`https://github.com/${REPO}`}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={
				stars
					? `Star Dokploy on GitHub, ${stars} stars`
					: "Star Dokploy on GitHub"
			}
			className={`inline-flex h-8 items-center gap-2 rounded-md border border-fd-border px-2.5 text-[13px] text-fd-foreground transition-colors hover:bg-fd-accent ${className ?? ""}`}
		>
			<Github className="size-3.5" aria-hidden />
			<span>Star</span>
			{stars && (
				<span className="border-s border-fd-border ps-2 font-mono text-xs text-fd-muted-foreground tabular-nums">
					{stars}
				</span>
			)}
		</a>
	);
}

function DiscordIcon() {
	return (
		<svg aria-hidden="true" className="size-4 fill-current" viewBox="0 0 24 24">
			<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
		</svg>
	);
}

/**
 * Header / mobile-menu links, mirroring the website header: website sections as
 * text links, community as icons, Sign In / Sign Up on the right.
 */
export const navLinks: LinkItemType[] = [
	{ text: "Website", url: "https://dokploy.com", external: true },
	{ text: "Pricing", url: "https://dokploy.com/pricing", external: true },
	{ text: "Templates", url: "https://dokploy.com/templates", external: true },
	{ text: "Blog", url: "https://dokploy.com/blog", external: true },
	{
		type: "icon",
		text: "Discord",
		label: "Join Dokploy on Discord",
		url: "https://discord.gg/2tBnJ3jDJc",
		external: true,
		icon: <DiscordIcon />,
	},
	{
		type: "icon",
		on: "menu",
		text: "GitHub",
		label: "Dokploy on GitHub",
		url: "https://github.com/dokploy/dokploy",
		external: true,
		icon: <Github />,
	},
	{
		type: "custom",
		on: "nav",
		children: <GithubStars className="max-xl:hidden" />,
	},
	{
		type: "custom",
		on: "nav",
		children: (
			<a
				href="https://app.dokploy.com/register"
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex h-8 items-center whitespace-nowrap rounded-md bg-fd-primary px-3 text-[13px] font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
			>
				Sign Up
			</a>
		),
	},
	{
		text: "Sign In",
		on: "menu",
		url: "https://app.dokploy.com/",
		external: true,
	},
	{
		text: "Sign Up",
		on: "menu",
		url: "https://app.dokploy.com/register",
		external: true,
	},
];
