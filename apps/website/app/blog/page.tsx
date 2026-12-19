import { SITE_URL, getPosts, getTags } from "@/lib/ghost";
import type { Post } from "@/lib/ghost";
import { RssIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BlogPostCard } from "./components/BlogPostCard";
import { SearchAndFilter } from "./components/SearchAndFilter";

interface Tag {
	id: string;
	name: string;
	slug: string;
}

export const metadata: Metadata = {
	title: "Blog",
	description: "Latest news, updates, and articles from Dokploy",
	alternates: {
		canonical: `${SITE_URL}/blog`,
	},
	openGraph: {
		url: `${SITE_URL}/blog`,
	},
};

export default async function BlogPage({
	searchParams,
}: {
	searchParams: { [key: string]: string | string[] | undefined };
}) {
	const searchParams2 = await searchParams;
	const posts = await getPosts();
	const tags = (await getTags()) as Tag[];
	const search =
		typeof searchParams2.search === "string" ? searchParams2.search : "";
	const selectedTag =
		typeof searchParams2.tag === "string" ? searchParams2.tag : "";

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
		<div className="mx-auto max-w-5xl px-4 py-24 sm:py-32">
			<div className="mb-10 flex items-end justify-between gap-6">
				<div>
					<p className="app-label mb-3">BLOG</p>
					<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl">
						Dokploy Latest News & Updates
					</h1>
				</div>
				<Link
					href="/rss.xml"
					className="flex size-9 flex-none items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-input hover:text-foreground"
				>
					<RssIcon className="size-4" />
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
				<div className="flex min-h-[20vh] items-center justify-center rounded-xl border border-dashed border-border py-12 text-center">
					<p className="text-sm text-muted-foreground">
						{search || selectedTag
							? "No posts found matching your criteria"
							: "No posts available"}
					</p>
				</div>
			) : (
				<div className="space-y-3">
					{filteredPosts.map((post: Post) => (
						<BlogPostCard key={post.id} post={post} />
					))}
				</div>
			)}
		</div>
	);
}
