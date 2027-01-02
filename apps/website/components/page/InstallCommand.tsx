"use client";

import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const INSTALL_COMMAND = "curl -sSL https://dokploy.com/install.sh | sh";

export function InstallCommand({
	compact,
	className,
}: {
	compact?: boolean;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(false), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	return (
		<div
			className={cn(
				"flex min-w-0 max-w-full items-center gap-1 rounded-lg border border-border bg-card py-1 pl-3 pr-1 font-mono tracking-tight",
				compact
					? "text-[clamp(10px,2.88vw,11px)] text-muted-foreground"
					: "w-full text-[clamp(10px,2.88vw,13px)] text-foreground/85 sm:w-auto sm:gap-3 sm:py-1.5 sm:pl-4 sm:pr-1.5 sm:tracking-normal",
				className,
			)}
		>
			{!compact && (
				<span
					aria-hidden
					className="hidden select-none text-muted-foreground sm:inline"
				>
					$
				</span>
			)}
			<code className="min-w-0 flex-1 truncate text-left">
				{INSTALL_COMMAND}
			</code>
			<button
				type="button"
				aria-label={copied ? "Copied" : "Copy install command"}
				className="flex size-7 flex-none items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				onClick={() =>
					navigator.clipboard
						.writeText(INSTALL_COMMAND)
						.then(() => setCopied(true))
						.catch(() => setCopied(false))
				}
			>
				{copied ? (
					<Check className="size-3.5" />
				) : (
					<Copy className="size-3.5" />
				)}
			</button>
		</div>
	);
}

export function InstallLine({ label }: { label: string }) {
	return (
		<div className="mt-10 flex max-w-full flex-col items-center gap-3">
			<p className="text-sm text-muted-foreground">{label}</p>
			<InstallCommand />
		</div>
	);
}
