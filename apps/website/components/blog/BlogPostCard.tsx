import Link from "@/components/ui/link";
import type { PostSummary as Post } from "@/lib/server-fns";

interface BlogPostCardProps {
	post: Post;
	featured?: boolean;
}

function Meta({ post }: { post: Post }) {
	return (
		<div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground">
			{post.primary_author?.profile_image && (
				<img
					src={post.primary_author.profile_image}
					alt=""
					className="size-5 rounded-full object-cover shadow-[0_0_0_1px_hsl(var(--input))]"
				/>
			)}
			<span className="text-foreground/85">
				{post.primary_author?.name || "Unknown Author"}
			</span>
			<span className="text-ring">·</span>
			<span>{post.dateShort}</span>
			<span className="text-ring">·</span>
			<span>{post.reading_time} min read</span>
		</div>
	);
}

export function BlogPostCard({ post, featured }: BlogPostCardProps) {
	const image = (
		<img
			src={post.feature_image || "/og.webp"}
			alt={post.feature_image ? post.title : ""}
			loading={featured ? "eager" : "lazy"}
			className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
		/>
	);
	const tag = (
		<span className="text-[13px] text-muted-foreground">
			{post.primary_tag?.name || "General"}
		</span>
	);

	if (featured) {
		return (
			<Link
				href={`/blog/${post.slug}`}
				className="group grid border-t border-border bg-background outline-none transition-colors hover:bg-card focus-visible:bg-card lg:grid-cols-2"
			>
				<div className="aspect-[16/9] overflow-hidden border-b border-border lg:aspect-auto lg:border-b-0 lg:border-r">
					{image}
				</div>
				<article className="flex flex-col justify-center gap-4 p-5 sm:p-6 lg:p-8">
					<div className="flex items-center gap-3">
						<span className="rounded-full bg-foreground px-2 py-0.5 text-xs font-medium text-background">
							Latest
						</span>
						{tag}
					</div>
					<h2 className="text-balance text-2xl font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-[32px]">
						{post.title}
					</h2>
					<p className="line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
						{post.custom_excerpt || post.excerpt}
					</p>
					<Meta post={post} />
					<span className="mt-2 inline-flex items-center gap-2 text-sm text-foreground/85 transition-colors group-hover:text-foreground">
						Read article
						<span className="transition-transform group-hover:translate-x-0.5">
							→
						</span>
					</span>
				</article>
			</Link>
		);
	}

	return (
		<Link
			href={`/blog/${post.slug}`}
			className="group flex flex-col bg-background outline-none transition-colors hover:bg-card focus-visible:bg-card"
		>
			<div className="aspect-[16/9] overflow-hidden border-b border-border">
				{image}
			</div>
			<article className="flex flex-1 flex-col gap-3 p-5 sm:p-6 lg:p-8">
				{tag}
				<h2 className="text-[17px] font-medium leading-snug tracking-[-0.015em] text-foreground">
					{post.title}
				</h2>
				<p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
					{post.custom_excerpt || post.excerpt}
				</p>
				<div className="mt-auto pt-2">
					<Meta post={post} />
				</div>
			</article>
		</Link>
	);
}
