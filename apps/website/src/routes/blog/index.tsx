import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { SearchAndFilter } from "@/components/blog/SearchAndFilter";
import { BoundedGrid, EmptyGrid } from "@/components/page/BoundedGrid";
import { PageShell } from "@/components/page/Frame";
import { SectionHeader } from "@/components/page/Section";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, SITE_URL, buildHead } from "@/lib/seo";
import { type PostSummary as Post, fetchBlogIndex } from "@/lib/server-fns";
import { createFileRoute } from "@tanstack/react-router";
import { RssIcon } from "lucide-react";

const metadata: Metadata = {
	title: "Blog",
	description: "Latest news, updates, and articles from Dokploy",
	alternates: {
		canonical: `${SITE_URL}/blog`,
	},
	openGraph: {
		url: `${SITE_URL}/blog`,
	},
};

export const Route = createFileRoute("/blog/")({
	validateSearch: (search: Record<string, unknown>) => ({
		search: typeof search.search === "string" ? search.search : undefined,
		tag: typeof search.tag === "string" ? search.tag : undefined,
	}),
	loader: () => fetchBlogIndex(),
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: BlogPage,
});

function BlogPage() {
	const { posts, tags } = Route.useLoaderData();
	const { search = "", tag: selectedTag = "" } = Route.useSearch();

	const filteredPosts = posts.filter((post) => {
		const matchesSearch =
			search === "" ||
			post.title.toLowerCase().includes(search.toLowerCase()) ||
			post.excerpt.toLowerCase().includes(search.toLowerCase());

		const matchesTag =
			selectedTag === "" || post.tags?.some((tag) => tag.slug === selectedTag);

		return matchesSearch && matchesTag;
	});

	const filtering = Boolean(search || selectedTag);
	const rest = filtering ? filteredPosts : filteredPosts.slice(1);

	return (
		<PageShell>
			<SectionHeader
				heading="h1"
				label="Blog"
				title="Dokploy Latest News & Updates"
				action={
					<Button asChild variant="outline">
						<Link href="/rss.xml" aria-label="RSS feed">
							<RssIcon className="size-4" />
							RSS
						</Link>
					</Button>
				}
			/>
			<SearchAndFilter
				tags={tags}
				initialSearch={search}
				initialTag={selectedTag}
				searchPlaceholder="Search posts..."
				allTagsText="All Tags"
			/>
			{filteredPosts.length === 0 ? (
				<EmptyGrid>
					{filtering
						? "No posts found matching your criteria"
						: "No posts available"}
				</EmptyGrid>
			) : (
				<>
					{!filtering && <BlogPostCard post={filteredPosts[0]} featured />}
					{rest.length > 0 && (
						<BoundedGrid key={`${search}-${selectedTag}`} noun="posts">
							{rest.map((post: Post) => (
								<BlogPostCard key={post.id} post={post} />
							))}
						</BoundedGrid>
					)}
				</>
			)}
		</PageShell>
	);
}
