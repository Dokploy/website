import { SITE_URL, getPostsByTag, getTags } from "@/lib/ghost";
import type { Post } from "@/lib/ghost";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
	params: { tag: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { tag } = await params;
	const posts = await getPostsByTag(tag);

	if (!posts || posts.length === 0) {
		return {
			title: "Tag Not Found",
			description: "The requested tag could not be found",
		};
	}

	const tagName =
		posts[0].tags?.find((t: { slug: string }) => t.slug === tag)?.name || tag;

	return {
		title: `${tagName} Posts`,
		description: `Browse all posts tagged with ${tagName}`,
		alternates: {
			canonical: `${SITE_URL}/blog/tag/${tag}`,
		},
	};
}

export async function generateStaticParams() {
	const tags = await getTags();
	return tags.map((tag: { slug: string }) => ({ tag: tag.slug }));
}

export default async function TagPage({ params }: Props) {
	const { tag } = await params;
	const posts = await getPostsByTag(tag);

	if (!posts || posts.length === 0) {
		notFound();
	}

	const tagName =
		posts[0].tags?.find((t: { slug: string }) => t.slug === tag)?.name || tag;

	return (
		<div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
			<Link
				href="/blog"
				className="mb-8 inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="mr-2 size-4"
					viewBox="0 0 20 20"
					fill="currentColor"
				>
					<path
						fillRule="evenodd"
						d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
						clipRule="evenodd"
					/>
				</svg>
				Back to Blog
			</Link>

			<div className="mb-10">
				<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-muted-foreground sm:text-5xl">
					Posts tagged with <span className="text-foreground">"{tagName}"</span>
				</h1>
				<p className="mt-4 text-base text-muted-foreground">
					{posts.length} {posts.length === 1 ? "post" : "posts"} found
				</p>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{posts.map((post: Post) => (
					<BlogPostCard key={post.id} post={post} />
				))}
			</div>
		</div>
	);
}

function BlogPostCard({ post }: { post: Post }) {
	const formattedDate = new Date(post.published_at).toLocaleDateString("en", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	return (
		<Link href={`/blog/${post.slug}`} className="group block h-full">
			<div className="h-full overflow-hidden rounded-xl border border-border bg-card transition-colors group-hover:border-input">
				{post.feature_image && (
					<div className="relative h-48 w-full border-b border-border">
						<Image
							src={post.feature_image}
							alt={post.title}
							fill
							className="object-cover"
						/>
					</div>
				)}
				<div className="p-6">
					<h2 className="text-[17px] font-medium tracking-[-0.015em] text-foreground">
						{post.title}
					</h2>
					<p className="mt-1.5 text-[13px] text-muted-foreground">
						{formattedDate} • {post.reading_time} min read
					</p>
					<p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
						{post.custom_excerpt || post.excerpt}
					</p>
					<div className="mt-5 flex items-center">
						{post.primary_author?.profile_image && (
							<div className="relative mr-2.5 size-7 overflow-hidden rounded-full border border-border">
								<Image
									src={post.primary_author.profile_image}
									alt={post.primary_author.name}
									fill
									className="object-cover"
								/>
							</div>
						)}
						<div>
							<p className="text-sm font-medium text-foreground">
								{post.primary_author?.name || "Unknown Author"}
							</p>
						</div>
					</div>
				</div>
			</div>
		</Link>
	);
}
