import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { BoundedGrid } from "@/components/page/BoundedGrid";
import { PageShell } from "@/components/page/Frame";
import { SectionHeader } from "@/components/page/Section";
import Link from "@/components/ui/link";
import { SITE_URL, buildHead, notFoundHead } from "@/lib/seo";
import { type PostSummary as Post, fetchPostsByTag } from "@/lib/server-fns";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/blog/tag/$tag")({
	loader: async ({ params }) => {
		const posts = await fetchPostsByTag({ data: params.tag });
		if (!posts || posts.length === 0) throw notFound();
		return posts;
	},
	head: ({ loaderData: posts, params: { tag } }) => {
		if (!posts || posts.length === 0) return notFoundHead();

		const tagName =
			posts[0].tags?.find((t: { slug: string }) => t.slug === tag)?.name || tag;

		return buildHead({
			title: `${tagName} Posts`,
			description: `Browse all posts tagged with ${tagName}`,
			alternates: {
				canonical: `${SITE_URL}/blog/tag/${tag}`,
			},
		});
	},
	component: TagPage,
});

function TagPage() {
	const { tag } = Route.useParams();
	const posts = Route.useLoaderData();

	const tagName =
		posts[0].tags?.find((t: { slug: string }) => t.slug === tag)?.name || tag;

	return (
		<PageShell>
			<Link
				href="/blog"
				className="mx-5 mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:mx-6 lg:mx-8"
			>
				<ArrowLeft className="size-4" />
				Back to Blog
			</Link>
			<SectionHeader
				heading="h1"
				title={`Posts tagged with "${tagName}"`}
				description={`${posts.length} ${posts.length === 1 ? "post" : "posts"} found`}
				className="pt-8 sm:pt-10"
			/>
			<BoundedGrid noun="posts">
				{posts.map((post: Post) => (
					<BlogPostCard key={post.id} post={post} />
				))}
			</BoundedGrid>
		</PageShell>
	);
}
