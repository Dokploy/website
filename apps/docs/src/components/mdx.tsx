import { Callout } from "fumadocs-ui/components/callout";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import {
	type ComponentProps,
	type ReactElement,
	type ReactNode,
	isValidElement,
} from "react";
import { ComparisonTable } from "./comparison-table";
import { IntegrationHero } from "./integration-hero";
import { Video, VideoGrid } from "./videos";

const LANGUAGE_LABELS: Record<string, string> = {
	sh: "bash",
	shellscript: "bash",
	yml: "yaml",
	jsonc: "json",
	ts: "typescript",
	js: "javascript",
	docker: "dockerfile",
	plaintext: "text",
	txt: "text",
};

const SHELL_LANGUAGES = new Set(["bash", "shell", "zsh", "cmd", "powershell"]);

/** Language of a highlighted block, from the `language-*` class Shiki adds to `<code>`. */
function getLanguage(children: ReactNode): string | undefined {
	if (!isValidElement(children)) return undefined;
	const { className } = (children as ReactElement<{ className?: string }>)
		.props;
	const match = className?.match(/language-([\w-]+)/);
	if (!match) return undefined;
	return LANGUAGE_LABELS[match[1]] ?? match[1];
}

function TerminalIcon() {
	return (
		<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path
				d="M3 4.5 6.5 8 3 11.5M8.5 11.5H13"
				stroke="currentColor"
				strokeWidth="1.4"
				strokeLinecap="square"
			/>
		</svg>
	);
}

function FileIcon() {
	return (
		<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path
				d="M4 2.5h5l3 3v8H4zM9 2.5v3h3"
				stroke="currentColor"
				strokeWidth="1.2"
			/>
		</svg>
	);
}

/** Code block with a header bar (file name or language + copy), like the website blog. */
function DocsCodeBlock({
	title,
	children,
	...props
}: ComponentProps<"pre"> & { title?: string }) {
	const language = getLanguage(children);
	const isShell = language !== undefined && SHELL_LANGUAGES.has(language);

	return (
		<CodeBlock
			{...props}
			data-docs-code=""
			data-language={language}
			data-title={title ? "" : undefined}
			title={title ?? language ?? "code"}
			icon={
				<span className="docs-code-icon">
					{isShell ? <TerminalIcon /> : <FileIcon />}
				</span>
			}
		>
			<Pre>{children}</Pre>
		</CodeBlock>
	);
}

/** Scrollable, hairline-bordered table with a mono header row. */
function Table(props: ComponentProps<"table">) {
	return (
		<div className="docs-table">
			<table {...props} />
		</div>
	);
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
	return {
		...defaultMdxComponents,
		ImageZoom,
		Callout,
		Tab,
		Tabs,
		ComparisonTable,
		IntegrationHero,
		Video,
		VideoGrid,
		pre: DocsCodeBlock,
		table: Table,
		...components,
		p: ({ children }) => <p className="text-fd-muted-foreground">{children}</p>,
		li: ({ children, id }) => (
			<li {...{ id }} className="text-fd-muted-foreground">
				{children}
			</li>
		),
	};
}

export const useMDXComponents = getMDXComponents;
