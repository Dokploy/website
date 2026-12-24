"use client";

import { CopyButton } from "@/components/ui/copy-button";
import { type JSX, useLayoutEffect, useState } from "react";
import type { BundledLanguage } from "shiki/bundle/web";
import { highlight } from "./shared";

interface CodeBlockProps {
	code: string;
	lang: BundledLanguage;
	initial?: JSX.Element;
}

export function CodeBlock({ code, lang, initial }: CodeBlockProps) {
	const [nodes, setNodes] = useState<JSX.Element | undefined>(initial);

	useLayoutEffect(() => {
		async function highlightCode() {
			try {
				const highlighted = await highlight(code, lang);
				setNodes(highlighted);
			} catch (error) {
				console.error("Error highlighting code:", error);
				setNodes(<pre>{code}</pre>);
			}
		}
		void highlightCode();
	}, [code, lang]);

	if (!nodes) {
		return (
			<div className="group relative my-6">
				<div className="animate-pulse overflow-auto border border-border bg-[#0a0a0a] p-4 font-mono text-[13px]">
					<div className="mb-2 h-4 w-3/4 rounded bg-muted" />
					<div className="h-4 w-1/2 rounded bg-muted" />
				</div>
			</div>
		);
	}

	return (
		<div className="group relative my-8 border border-border bg-[#0a0a0a]">
			<div className="flex h-10 items-center border-b border-[#1a1a1a] px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
				{lang === ("text" as BundledLanguage) ? "code" : lang}
			</div>
			<div className="absolute right-0 top-0 h-10 w-12 [&>button]:!right-2 [&>button]:!top-1 [&>button]:!rounded-none [&>button]:!border-[#262626]">
				<CopyButton text={code} />
			</div>
			<div className="overflow-auto p-4 font-mono text-[13px] leading-relaxed [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0">
				{nodes}
			</div>
		</div>
	);
}
