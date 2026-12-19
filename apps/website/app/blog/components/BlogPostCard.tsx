import type { Post } from "@/lib/ghost";
import clsx from "clsx";
import Link from "next/link";

interface BlogPostCardProps {
	post: Post;
	featured?: boolean;
}

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString("en", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});

function Meta({ post }: { post: Post }) {
	return (
		<div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground">
			{post.primary_author?.profile_image && (
				<img
					src={post.primary_author.profile_image}
					alt=""
					className="size-5 rounded-full object-cover shadow-[0_0_0_1px_#262626]"
				/>
			)}
			<span className="text-neutral-300">
				{post.primary_author?.name || "Unknown Author"}
			</span>
			<span className="text-neutral-700">·</span>
			<span>{formatDate(post.published_at)}</span>
			<span className="text-neutral-700">·</span>
			<span>{post.reading_time} min read</span>
		</div>
	);
}

export function BlogPostCard({ post, featured }: BlogPostCardProps) {
	const image = (
		<img
			src={post.feature_image || "/og.png"}
			alt={post.feature_image ? post.title : ""}
			loading={featured ? "eager" : "lazy"}
			className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
		/>
	);
	const tag = (
		<span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
			{post.primary_tag?.name || "General"}
		</span>
	);

	if (featured) {
		return (
			<Link
				href={`/blog/${post.slug}`}
				className="group grid overflow-hidden border border-border bg-[#0a0a0a] transition-colors hover:border-white/20 lg:grid-cols-[1.25fr_1fr]"
			>
				<div className="aspect-[16/9] overflow-hidden border-b border-border lg:aspect-auto lg:border-b-0 lg:border-r">
					{image}
				</div>
				<article className="flex flex-col justify-center gap-4 p-6 sm:p-10">
					<div className="flex items-center gap-3">
						<span className="bg-foreground px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-background">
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
					<span className="mt-2 inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors group-hover:text-foreground">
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
			className={clsx(
				"group flex flex-col bg-background transition-colors hover:bg-[#0a0a0a]",
			)}
		>
			<div className="aspect-[16/9] overflow-hidden border-b border-[#1a1a1a]">
				{image}
			</div>
			<article className="flex flex-1 flex-col gap-3 p-6">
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
