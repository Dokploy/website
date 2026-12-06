import { getGitHubContributors } from "@/lib/github-contributors";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		return NextResponse.json(await getGitHubContributors(), {
			headers: {
				"Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
			},
		});
	} catch (error) {
		console.error("Error fetching GitHub contributors:", error);
		return NextResponse.json(
			{ error: "Failed to fetch contributor stats" },
			{ status: 500 },
		);
	}
}
