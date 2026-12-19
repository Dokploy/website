"use client";

import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { CheckIcon, CopyIcon } from "lucide-react";
import { type JSX, useLayoutEffect, useState } from "react";
import * as react from "react";
import * as jsxRuntime from "react/jsx-runtime";
// Full shiki bundle (languages are still lazy-loaded): the blog's
// shiki/bundle/web build lacks toml and other infra languages
import { type BundledLanguage, codeToHast } from "shiki";

async function highlight(code: string, lang: string) {
	const out = await codeToHast(code, {
		lang: lang as BundledLanguage,
		theme: "houston",
	}).catch(() => codeToHast(code, { lang: "txt", theme: "houston" }));
	return toJsxRuntime(out, {
		Fragment: react.Fragment,
		jsx: jsxRuntime.jsx,
		jsxs: jsxRuntime.jsxs,
	}) as JSX.Element;
}

export function TrafficLights() {
	return (
		<div className="flex shrink-0 items-center gap-1.5">
			<span className="size-2.5 rounded-full bg-border" />
			<span className="size-2.5 rounded-full bg-border" />
			<span className="size-2.5 rounded-full bg-border" />
		</div>
	);
}

export function EditorCopyButton({ text }: { text: string }) {
	const [isCopied, setIsCopied] = useState(false);

	const copy = async () => {
		await navigator.clipboard.writeText(text);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	return (
		<button
			type="button"
			onClick={copy}
			className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
			aria-label="Copy code"
		>
			{isCopied ? (
				<CheckIcon className="size-3.5 text-emerald-500" />
			) : (
				<CopyIcon className="size-3.5" />
			)}
		</button>
	);
}

function CodeArea({ code, lang }: { code: string; lang: string }) {
	const [nodes, setNodes] = useState<JSX.Element | undefined>(undefined);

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
			<div className="animate-pulse space-y-2.5 p-4">
				<div className="h-3.5 w-3/4 rounded bg-muted" />
				<div className="h-3.5 w-1/2 rounded bg-muted" />
				<div className="h-3.5 w-2/3 rounded bg-muted" />
				<div className="h-3.5 w-2/5 rounded bg-muted" />
			</div>
		);
	}

	return (
		<div className="code-editor max-h-[32rem] overflow-auto px-4">{nodes}</div>
	);
}

interface TemplateCodeBlockProps {
	code: string;
	lang: string;
	fileName?: string;
	// Render only the code area, for embedding inside an editor window shell
	bare?: boolean;
}

export function TemplateCodeBlock({
	code,
	lang,
	fileName,
	bare,
}: TemplateCodeBlockProps) {
	if (bare) {
		return <CodeArea code={code} lang={lang} />;
	}

	return (
		<div className="my-6 overflow-hidden rounded-xl border border-border bg-card">
			<div className="flex h-10 items-center gap-3 border-b border-border px-4">
				<TrafficLights />
				<span className="font-mono text-xs text-muted-foreground">
					{fileName ?? lang}
				</span>
				<div className="ml-auto">
					<EditorCopyButton text={code} />
				</div>
			</div>
			<CodeArea code={code} lang={lang} />
		</div>
	);
}
