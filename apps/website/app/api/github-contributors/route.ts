import { getGitHubContributors } from "@/lib/github-contributors";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const { totalCount } = await getGitHubContributors();
		return NextResponse.json(
			{ contributors_count: totalCount },
			{
				headers: {
					"Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
				},
			},
		);
	} catch (error) {
		console.error("Error fetching GitHub contributors:", error);
		return NextResponse.json(
			{ error: "Failed to fetch contributors data" },
			{ status: 500 },
		);
	}
}
