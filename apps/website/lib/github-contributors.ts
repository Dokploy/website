export type Contributor = {
	id: number;
	login: string;
	avatar_url: string;
	html_url: string;
	contributions: number;
};

type ContributorData = {
	contributors: Contributor[];
	totalCount: number;
};

type GitHubContributor = Contributor & { type: string };

const CACHE_DURATION = 30 * 60 * 1000;
let cached: { data: ContributorData; expiresAt: number } | undefined;
let pending: Promise<ContributorData> | undefined;

async function fetchContributors(): Promise<ContributorData> {
	const contributors = new Map<number, Contributor>();
	const signal = AbortSignal.timeout(8000);

	for (let page = 1; ; page++) {
		const response = await fetch(
			`https://api.github.com/repos/dokploy/dokploy/contributors?per_page=100&anon=false&page=${page}`,
			{
				headers: {
					Accept: "application/vnd.github+json",
					"User-Agent": "Dokploy-Website",
				},
				signal,
			},
		);
		if (!response.ok) {
			throw new Error(`GitHub contributors returned HTTP ${response.status}`);
		}
		if (response.status === 204) break;

		const entries: GitHubContributor[] = await response.json();
		for (const {
			type,
			id,
			login,
			avatar_url,
			html_url,
			contributions: count,
		} of entries) {
			if (type === "Bot" || !login) continue;
			contributors.set(id, {
				id,
				login,
				avatar_url,
				html_url,
				contributions: count,
			});
		}

		if (!response.headers.get("link")?.includes('rel="next"')) break;
	}

	return {
		contributors: [...contributors.values()]
			.sort((a, b) => b.contributions - a.contributions)
			.slice(0, 100),
		totalCount: contributors.size,
	};
}

export async function getGitHubContributors(): Promise<ContributorData> {
	if (cached && Date.now() < cached.expiresAt) return cached.data;

	pending ??= fetchContributors()
		.then((data) => {
			cached = { data, expiresAt: Date.now() + CACHE_DURATION };
			return data;
		})
		.catch((error) => {
			if (!cached) throw error;
			console.error("Could not refresh GitHub contributors:", error);
			cached.expiresAt = Date.now() + 60 * 1000;
			return cached.data;
		})
		.finally(() => {
			pending = undefined;
		});

	return pending;
}
