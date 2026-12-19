import { createFileRoute } from "@tanstack/react-router";

let cachedPulls: { count: number; timestamp: number } | null = null;
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

async function GET() {
	if (cachedPulls && Date.now() - cachedPulls.timestamp < CACHE_DURATION) {
		return Response.json(
			{ pull_count: cachedPulls.count },
			{
				headers: {
					"Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
				},
			},
		);
	}

	try {
		const response = await fetch(
			"https://hub.docker.com/v2/repositories/dokploy/dokploy/",
			{
				headers: {
					"User-Agent": "Dokploy-Website",
				},
			},
		);

		if (!response.ok) {
			return Response.json(
				{ error: "Failed to fetch Docker Hub data" },
				{ status: response.status },
			);
		}

		const data = await response.json();
		const pullCount = data.pull_count;

		cachedPulls = {
			count: pullCount,
			timestamp: Date.now(),
		};

		return Response.json(
			{ pull_count: pullCount },
			{
				headers: {
					"Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
				},
			},
		);
	} catch (error) {
		console.error("Error fetching Docker Hub stats:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}

export const Route = createFileRoute("/api/docker-stats")({
	server: {
		handlers: { GET: () => GET() },
	},
});
