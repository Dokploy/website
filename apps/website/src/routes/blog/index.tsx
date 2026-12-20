import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { SearchAndFilter } from "@/components/blog/SearchAndFilter";
import { Eyebrow } from "@/components/landing/primitives";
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
		<div className="relative">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[560px]"
			/>
			<div className="relative mx-auto max-w-[1200px] px-4 py-20 sm:px-8 sm:py-24">
				<div className="mb-10 flex items-end justify-between gap-6">
					<div className="flex flex-col gap-5">
						<Eyebrow label="Blog" accent="#fafafa" />
						<h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl">
							Dokploy Latest News & Updates
						</h1>
					</div>
					<Link
						href="/rss.xml"
						aria-label="RSS feed"
						className="flex h-10 flex-none items-center gap-2 border border-[#333] px-3.5 text-sm text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground"
					>
						<RssIcon className="size-4" />
						<span className="hidden sm:inline">RSS</span>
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
					<div className="flex min-h-[20vh] items-center justify-center border border-dashed border-border py-12 text-center">
						<p className="text-sm text-muted-foreground">
							{search || selectedTag
								? "No posts found matching your criteria"
								: "No posts available"}
						</p>
					</div>
				) : (
					<div className="flex flex-col gap-8">
						{!filtering && <BlogPostCard post={filteredPosts[0]} featured />}
						{rest.length > 0 && (
							<div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
								{rest.map((post: Post) => (
									<BlogPostCard key={post.id} post={post} />
								))}
								{rest.length % 2 === 1 && (
									<div className="hidden bg-background sm:block lg:hidden" />
								)}
								{Array.from({ length: (3 - (rest.length % 3)) % 3 }, (_, i) => (
									<div
										key={`filler-${i}`}
										className="hidden bg-background lg:block"
									/>
								))}
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
