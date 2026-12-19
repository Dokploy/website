"use client";

import { useCopyButton } from "fumadocs-ui/utils/use-copy-button";
import { Check, Copy } from "lucide-react";

export function CopyMarkdownButton({ markdown }: { markdown: string }) {
	const [checked, onClick] = useCopyButton(() => {
		navigator.clipboard.writeText(markdown);
	});

	return (
		<button
			type="button"
			className="docs-page-action shrink-0"
			data-checked={checked || undefined}
			aria-live="polite"
			onClick={onClick}
		>
			{checked ? <Check aria-hidden /> : <Copy aria-hidden />}
			<span className="max-sm:sr-only">
				{checked ? "Copied" : "Copy as Markdown"}
			</span>
		</button>
	);
}
