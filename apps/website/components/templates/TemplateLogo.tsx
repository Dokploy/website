"use client";

import { type Template, getTemplateLogoUrl } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export function TemplateLogo({
	template,
	large,
}: {
	template: Template;
	large?: boolean;
}) {
	const ref = useRef<HTMLImageElement>(null);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		const img = ref.current;
		if (img?.complete && img.naturalWidth === 0) {
			img.decode().catch(() => setFailed(true));
		}
	}, []);

	const box = cn(
		"shrink-0 border border-border bg-card",
		large ? "size-16 rounded-xl p-2 text-xl" : "size-10 rounded-lg p-1 text-sm",
	);

	if (failed) {
		return (
			<span
				aria-hidden
				className={cn(
					box,
					"flex items-center justify-center font-medium text-muted-foreground",
				)}
			>
				{template.name.charAt(0).toUpperCase()}
			</span>
		);
	}

	return (
		<img
			ref={ref}
			src={getTemplateLogoUrl(template)}
			alt={`${template.name} logo`}
			width={large ? 64 : 40}
			height={large ? 64 : 40}
			loading={large ? "eager" : "lazy"}
			decoding="async"
			onError={() => setFailed(true)}
			className={cn(box, "object-contain")}
		/>
	);
}
