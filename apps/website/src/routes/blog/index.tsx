import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { SearchAndFilter } from "@/components/blog/SearchAndFilter";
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
	head: () => buildHead(metadata),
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

	return (
		<div className="container mx-auto max-w-5xl px-4 py-12">
			<div className="mb-8 flex items-center justify-between">
				<div>
					<p className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
						BLOG
					</p>
					<h1 className="text-4xl font-bold">Dokploy Latest News & Updates</h1>
				</div>
				<Link
					href="/rss.xml"
					className="text-muted-foreground hover:text-foreground"
				>
					<RssIcon className="h-5 w-5" />
				</Link>
			</div>

			<SearchAndFilter
				tags={tags}
				initialSearch={search}
				initialTag={selectedTag}
				searchPlaceholder="Search posts..."
				allTagsText="All Tags"
			/>

			{filteredPosts.length === 0 ? (
				<div className="flex min-h-[20vh] items-center justify-center py-12 text-center">
					<p className="text-xl text-muted-foreground">
						{search || selectedTag
							? "No posts found matching your criteria"
							: "No posts available"}
					</p>
				</div>
			) : (
				<div className="space-y-8">
					{filteredPosts.map((post: Post) => (
						<BlogPostCard key={post.id} post={post} />
					))}
				</div>
			)}
		</div>
	);
}
