import type React from "react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { H2, H3 } from "../../blog/[slug]/components/Headings";
import { TemplateCodeBlock } from "./TemplateCodeBlock";

const components: Partial<Components> = {
	h1: H2,
	h2: H2,
	h3: H3,
	p: ({ node, children, ...props }) => (
		<p
			className="mb-4 text-base leading-relaxed text-muted-foreground"
			{...props}
		>
			{children}
		</p>
	),
	a: ({ node, href, ...props }) => (
		<a
			href={href}
			className="text-foreground underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground"
			target="_blank"
			rel="noopener noreferrer"
			{...props}
		/>
	),
	ul: ({ node, ...props }) => (
		<ul
			className="mb-4 list-disc space-y-1 pl-6 text-muted-foreground"
			{...props}
		/>
	),
	ol: ({ node, ...props }) => (
		<ol
			className="mb-4 list-decimal space-y-1 pl-6 text-muted-foreground"
			{...props}
		/>
	),
	li: ({ node, ...props }) => (
		<li className="ml-2 text-base leading-relaxed" {...props} />
	),
	blockquote: ({ node, ...props }) => (
		<blockquote
			className="my-6 border-l-2 border-border py-1 pl-4 text-muted-foreground"
			{...props}
		/>
	),
	table: ({ node, ...props }) => (
		<div className="my-6 w-full overflow-x-auto rounded-xl border border-border">
			<table className="w-full border-collapse" {...props} />
		</div>
	),
	thead: ({ node, ...props }) => (
		<thead
			className="border-b border-border bg-card text-[13px] text-muted-foreground"
			{...props}
		/>
	),
	tbody: ({ node, ...props }) => (
		<tbody className="divide-y divide-border" {...props} />
	),
	tr: ({ node, ...props }) => (
		<tr className="transition-colors hover:bg-card/60" {...props} />
	),
	th: ({ node, ...props }) => (
		<th className="px-4 py-3 text-left font-medium" {...props} />
	),
	td: ({ node, ...props }) => (
		<td className="px-4 py-3 text-sm text-muted-foreground" {...props} />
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
				<code className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[13px] text-foreground">
					{children}
				</code>
			);
		}
		const match = /language-(\w+)/.exec(className);
		return (
			<TemplateCodeBlock
				lang={match ? match[1] : "ts"}
				code={children?.toString() || ""}
			/>
		);
	},
};

export function TemplateMarkdown({ content }: { content: string }) {
	return (
		<ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
			{content}
		</ReactMarkdown>
	);
}
