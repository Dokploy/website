"use client";

import { useEffect, useState } from "react";

const DEFAULTS = {
	githubStars: 38000,
	dockerDownloads: 16000000,
	contributors: 200,
	sponsors: 50,
};

const SOURCES = [
	[
		"githubStars",
		"/api/github-stars?owner=dokploy&repo=dokploy",
		"stargazers_count",
	],
	["dockerDownloads", "/api/docker-stats", "pull_count"],
	["contributors", "/api/github-contributors", "contributors_count"],
] as const;

export function useProjectStats() {
	const [stats, setStats] = useState(DEFAULTS);

	useEffect(() => {
		const controller = new AbortController();
		for (const [key, url, field] of SOURCES) {
			fetch(url, { signal: controller.signal })
				.then((res) => (res.ok ? res.json() : null))
				.then((data) => {
					const value = data?.[field];
					if (typeof value === "number" && value > 0)
						setStats((current) => ({ ...current, [key]: value }));
				})
				.catch(() => {});
		}
		return () => controller.abort();
	}, []);

	return stats;
}
