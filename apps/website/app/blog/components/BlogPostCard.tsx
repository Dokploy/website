"use client";

import type { Post } from "@/lib/ghost";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface BlogPostCardProps {
	post: Post;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
	const router = useRouter();
	const formattedDate = new Date(post.published_at).toLocaleDateString("en", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	const handleTwitterClick = (e: React.MouseEvent) => {
		if (post.primary_author?.twitter) {
			router.push(`https://twitter.com/${post.primary_author.twitter}`);
		}
		e.preventDefault();
		e.stopPropagation();
	};

	return (
		<Link
			href={`/blog/${post.slug}`}
			className="group block rounded-xl border border-border bg-card p-4 transition-colors hover:border-input"
		>
			<article className="flex items-center gap-6 max-sm:flex-col">
				<div className="relative mx-auto flex shrink-0 items-center justify-center">
					<img
						src={post.feature_image || "/og.png"}
						alt={post.feature_image ? post.title : "Default Image"}
						className="mx-auto h-32 w-64 self-center rounded-md border border-border object-cover object-center sm:h-24 sm:w-36"
					/>
				</div>
				<div className="flex w-full min-w-0 flex-col">
					<h2 className="text-[17px] font-medium tracking-[-0.015em] text-foreground">
						{post.title}
					</h2>
					<p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
						{post.custom_excerpt || post.excerpt}
					</p>
					<div className="mt-4 flex flex-wrap items-center text-[13px] text-muted-foreground">
						<div className="flex items-center">
							{post.primary_author?.profile_image && (
								<div className="relative mr-2 size-5 overflow-hidden rounded-full border border-border">
									{post.primary_author.twitter ? (
										<button
											className="block cursor-pointer transition-opacity hover:opacity-90"
											onClick={handleTwitterClick}
											type="button"
										>
											<img
												src={post.primary_author.profile_image}
												alt={post.primary_author.name}
												className="object-cover"
											/>
										</button>
									) : (
										<img
											src={post.primary_author.profile_image}
											alt={post.primary_author.name}
											className="object-cover"
										/>
									)}
								</div>
							)}
							{post.primary_author?.twitter ? (
								<button
									className="transition-colors hover:text-foreground"
									onClick={handleTwitterClick}
									type="button"
								>
									{post.primary_author.name || "Unknown Author"}
								</button>
							) : (
								<span>{post.primary_author?.name || "Unknown Author"}</span>
							)}
						</div>
						<span className="mx-1.5">in</span>
						<span>{post.primary_tag?.name || "General"}</span>
						<span className="mx-2 text-muted-foreground/40">•</span>
						<span>{post.reading_time} min read</span>
						<span className="mx-2 text-muted-foreground/40">•</span>
						<span>{formattedDate}</span>
					</div>
				</div>
			</article>
		</Link>
	);
}
