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
			}
		}
		void highlightCode();
	}, [code, lang]);

	if (!nodes) {
		return (
			<div className="group relative my-6">
				<div className="animate-pulse overflow-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px]">
					<div className="mb-2 h-4 w-3/4 rounded bg-muted" />
					<div className="h-4 w-1/2 rounded bg-muted" />
				</div>
			</div>
		);
	}

	return (
		<div className="group relative my-6">
			<CopyButton text={code} />
			<div className="overflow-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px] [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0">
				{nodes}
			</div>
		</div>
	);
}
