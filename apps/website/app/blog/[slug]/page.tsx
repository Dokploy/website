import { SITE_URL, getPost, getPostCanonicalUrl, getPosts } from "@/lib/ghost";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type React from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkToc from "remark-toc";
import type { BundledLanguage } from "shiki/bundle/web";
import TurndownService from "turndown";
// @ts-ignore
import * as turndownPluginGfm from "turndown-plugin-gfm";
import { BlogPostCard } from "../components/BlogPostCard";
import { CodeBlock } from "./components/CodeBlock";
import { H1, H2, H3 } from "./components/Headings";
import { TableOfContents } from "./components/TableOfContents";
import { ZoomableImage } from "./components/ZoomableImage";

type Props = {
	params: { slug: string };
};

export async function generateMetadata(
	{ params }: Props,
	parent: ResolvingMetadata,
): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPost(slug);

	if (!post) {
		return {
			title: "Post Not Found",
		};
	}

	const ogUrl = new URL(
		"/api/og",
		process.env.NODE_ENV === "production" ? SITE_URL : "http://localhost:3001",
	);
	ogUrl.searchParams.set("slug", slug);

	const canonicalUrl = getPostCanonicalUrl(post);

	return {
		title: post.title,
		description: post.custom_excerpt || post.excerpt,
		alternates: {
			canonical: canonicalUrl,
		},
		openGraph: {
			title: post.title,
			description: post.custom_excerpt || post.excerpt,
			type: "article",
			url: canonicalUrl,
			images: [
				{
					url: ogUrl.toString(),
					width: 1200,
					height: 630,
					alt: post.title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: post.title,
			description: post.custom_excerpt || post.excerpt,
			images: [ogUrl.toString()],
		},
	};
}

export default async function BlogPostPage({ params }: Props) {
	const { slug } = await params;
	const post = await getPost(slug);
	const allPosts = await getPosts();

	const relatedPosts = allPosts.filter((p) => p.id !== post?.id).slice(0, 3);

	if (!post) {
		notFound();
	}

	const cleanHtml = (html: string) => {
		if (typeof window !== "undefined") {
			const parser = new DOMParser();
			const doc = parser.parseFromString(html, "text/html");
			const scripts = doc.querySelectorAll(
				'script[type="application/ld+json"], script',
			);
			for (const script of scripts) script.remove();
			const unwantedElements = doc.querySelectorAll("style, meta, link");
			for (const el of unwantedElements) el.remove();
			return doc.body.innerHTML;
		}
		return html
			.replace(
				/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi,
				"",
			)
			.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
			.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
			.replace(/<meta[^>]*>/gi, "")
			.replace(/<link[^>]*>/gi, "");
	};

	const turndownService = new TurndownService({
		headingStyle: "atx",
		codeBlockStyle: "fenced",
	});
	const gfm = turndownPluginGfm.gfm;
	const tables = turndownPluginGfm.tables;
	const strikethrough = turndownPluginGfm.strikethrough;
	turndownService.use([tables, strikethrough, gfm]);

	// Some posts have code pasted as paragraphs: <p>```lang</p><p><code>…</code></p>…<p>```</p>.
	// Turn those runs into a real <pre><code> block so they render as code.
	const fixPastedCodeFences = (html: string) =>
		html.replace(
			/<p>```([\w-]*)<\/p>([\s\S]*?)<p>```<\/p>/g,
			(_, lang: string, body: string) => {
				const lines = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) =>
					m[1]
						.replace(/<\/?code>/g, "")
						.replace(/<br\s*\/?>/g, "\n")
						.replace(/&nbsp;/g, " "),
				);
				return `<pre><code class="language-${lang || "text"}">${lines.join("\n")}</code></pre>`;
			},
		);

	const cleanedHtml = fixPastedCodeFences(cleanHtml(post.html));
	const markdown = turndownService.turndown(cleanedHtml);

	const formattedDate = new Date(post.published_at).toLocaleDateString("en", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	const components: Partial<Components> = {
		h1: H1,
		h2: H2,
		h3: H3,
		p: ({ node, children, ...props }) => (
			<p className="mb-6 text-[17px] leading-[1.8] text-neutral-300" {...props}>
				{children}
			</p>
		),
		a: ({ node, href, ...props }) => (
			<a
				href={href}
				className="text-foreground underline decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-foreground"
				target="_blank"
				rel="noopener noreferrer"
				{...props}
			/>
		),
		ul: ({ node, ...props }) => (
			<ul
				className="mb-6 list-disc space-y-2 pl-5 text-neutral-300 marker:text-neutral-600"
				{...props}
			/>
		),
		ol: ({ node, ...props }) => (
			<ol
				className="mb-6 list-decimal space-y-2 pl-5 text-neutral-300 marker:font-mono marker:text-sm marker:text-neutral-500"
				{...props}
			/>
		),
		li: ({ node, ...props }) => (
			<li className="pl-1.5 text-[17px] leading-[1.75]" {...props} />
		),
		blockquote: ({ node, ...props }) => (
			<blockquote
				className="my-8 border-l-2 border-white/40 bg-[#0a0a0a] py-4 pl-5 pr-5 text-[17px] text-neutral-200 [&_p]:mb-0"
				{...props}
			/>
		),
		table: ({ node, ...props }) => (
			<div className="my-8 w-full overflow-x-auto border border-border">
				<table className="w-full border-collapse" {...props} />
			</div>
		),
		thead: ({ node, ...props }) => (
			<thead
				className="border-b border-border bg-[#0a0a0a] font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground"
				{...props}
			/>
		),
		tbody: ({ node, ...props }) => (
			<tbody className="divide-y divide-border" {...props} />
		),
		tr: ({ node, ...props }) => (
			<tr className="transition-colors hover:bg-[#0a0a0a]" {...props} />
		),
		th: ({ node, ...props }) => (
			<th className="px-4 py-3 text-left font-medium" {...props} />
		),
		td: ({ node, ...props }) => (
			<td
				className="px-4 py-3 align-top text-sm leading-relaxed text-neutral-300"
				{...props}
			/>
		),
		img: ({ node, src, alt }) => (
			<ZoomableImage
				src={typeof src === "string" ? src : ""}
				alt={alt || ""}
				className="mx-auto my-8 h-auto w-full border border-border"
			/>
		),
		code: ({
			className,
			children,
			inline,
		}: {
			className?: string;
			children?: React.ReactNode;
			inline?: boolean;
		}) => {
			if (inline || !className || !/language-(\w+)/.test(className)) {
				return (
					<code className="border border-[#262626] bg-[#0a0a0a] px-1.5 py-0.5 font-mono text-[13px] text-foreground">
						{children}
					</code>
				);
			}
			const match = /language-(\w+)/.exec(className);
			return (
				<CodeBlock
					lang={match ? (match[1] as BundledLanguage) : "ts"}
					code={children?.toString() || ""}
				/>
			);
		},
	};

	const author = post.primary_author;
	const authorName = author?.name || "Unknown Author";

	return (
		<div className="relative">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[560px]"
			/>
			<article className="relative mx-auto w-full max-w-[1200px] px-4 pb-24 sm:px-8 sm:pb-32">
				<nav className="flex items-center gap-2 pt-12 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground sm:pt-16">
					<Link
						href="/blog"
						className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
					>
						<span className="transition-transform group-hover:-translate-x-0.5">
							←
						</span>
						Blog
					</Link>
					{post.primary_tag && (
						<>
							<span className="text-neutral-700">/</span>
							<Link
								href={`/blog/tag/${post.primary_tag.slug}`}
								className="text-neutral-300 transition-colors hover:text-foreground"
							>
								{post.primary_tag.name}
							</Link>
						</>
					)}
				</nav>

				<div className="mt-10 grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
					<div className="min-w-0">
						<header className="flex flex-col gap-6 border-b border-border pb-10">
							<div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
								<time dateTime={post.published_at}>{formattedDate}</time>
								<span className="text-neutral-700">·</span>
								<span>{post.reading_time} min read</span>
							</div>
							<h1 className="text-balance text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-foreground sm:text-[46px]">
								{post.title}
							</h1>
							{post.custom_excerpt && (
								<p className="text-lg leading-relaxed text-muted-foreground">
									{post.custom_excerpt}
								</p>
							)}
							<div className="flex items-center gap-3 text-sm">
								{author?.profile_image && (
									<img
										src={author.profile_image}
										alt=""
										className="size-9 rounded-full object-cover shadow-[0_0_0_1px_#262626]"
									/>
								)}
								{author?.twitter ? (
									<a
										href={`https://twitter.com/${author.twitter}`}
										target="_blank"
										rel="noopener noreferrer"
										className="font-medium text-foreground transition-colors hover:text-muted-foreground"
									>
										{authorName}
									</a>
								) : (
									<span className="font-medium text-foreground">
										{authorName}
									</span>
								)}
							</div>
						</header>

						{post.feature_image && (
							<div className="my-10 aspect-[16/9] overflow-hidden border border-border bg-[#0a0a0a]">
								<ZoomableImage
									src={post.feature_image}
									alt={post.title}
									className="size-full object-cover"
								/>
							</div>
						)}

						<div className="prose prose-invert prose-lg mt-10 max-w-none">
							<ReactMarkdown
								remarkPlugins={[
									remarkGfm,
									[remarkToc, { tight: true, maxDepth: 3 }],
								]}
								rehypePlugins={[rehypeRaw]}
								components={components}
							>
								{markdown}
							</ReactMarkdown>
						</div>

						<footer className="mt-16 flex flex-col gap-6 border-t border-border pt-8">
							{post.tags && post.tags.length > 0 && (
								<div className="flex flex-wrap items-center gap-2">
									<span className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
										Tags
									</span>
									{post.tags.map((tag) => (
										<Link
											key={tag.id}
											href={`/blog/tag/${tag.slug}`}
											className="border border-[#262626] px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-[#3a3a3a] hover:text-foreground"
										>
											{tag.name}
										</Link>
									))}
								</div>
							)}
							<div className="flex items-center gap-4 border border-border bg-[#0a0a0a] p-5">
								{author?.profile_image && (
									<img
										src={author.profile_image}
										alt=""
										className="size-12 rounded-full object-cover shadow-[0_0_0_1px_#262626]"
									/>
								)}
								<div className="flex min-w-0 flex-col gap-1">
									<span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
										Written by
									</span>
									<span className="font-medium text-foreground">
										{authorName}
									</span>
									{author?.bio && (
										<span className="text-sm text-muted-foreground">
											{author.bio}
										</span>
									)}
								</div>
							</div>
						</footer>
					</div>

					<aside className="hidden lg:block">
						<div className="sticky top-24 flex max-h-[calc(100vh-8rem)] flex-col gap-8 overflow-y-auto pb-4 [scrollbar-width:none]">
							<TableOfContents />
							<Link
								href="/blog"
								className="border-t border-border pt-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
							>
								← All posts
							</Link>
						</div>
					</aside>
				</div>

				{relatedPosts.length > 0 && (
					<div className="mt-24 flex flex-col gap-8">
						<div className="flex items-end justify-between gap-4">
							<h2 className="text-2xl font-medium tracking-[-0.035em] text-foreground sm:text-3xl">
								Related Posts
							</h2>
							<Link
								href="/blog"
								className="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>
								All posts →
							</Link>
						</div>
						<div className="grid gap-px border border-border bg-border md:grid-cols-3">
							{relatedPosts.map((relatedPost) => (
								<BlogPostCard key={relatedPost.id} post={relatedPost} />
							))}
							{Array.from(
								{ length: (3 - (relatedPosts.length % 3)) % 3 },
								(_, i) => (
									<div
										key={`filler-${i}`}
										className="hidden bg-background md:block"
									/>
								),
							)}
						</div>
					</div>
				)}
			</article>
		</div>
	);
}
