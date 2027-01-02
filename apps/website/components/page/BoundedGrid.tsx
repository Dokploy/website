"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type ReactNode, useState } from "react";
import { CellGrid } from "./FeatureGrid";
import { INSET } from "./Frame";

export function BoundedGrid({
	children,
	noun,
	step = 30,
}: {
	children: ReactNode[];
	noun: string;
	step?: number;
}) {
	const [limit, setLimit] = useState(step);
	const total = children.length;
	return (
		<>
			<CellGrid>
				{children.slice(0, limit)}
				{total > limit && <div hidden>{children.slice(limit)}</div>}
			</CellGrid>
			{total > limit && (
				<div
					className={cn(
						"flex items-center justify-between gap-4 border-t border-border py-5",
						INSET,
					)}
				>
					<p className="text-sm text-muted-foreground">
						Showing {limit} of {total} {noun}
					</p>
					<Button variant="outline" onClick={() => setLimit(limit + step)}>
						Show more
					</Button>
				</div>
			)}
		</>
	);
}

export function EmptyGrid({ children }: { children: ReactNode }) {
	return (
		<div className="dot-fill border-t border-border px-5 py-24 text-center text-sm text-muted-foreground sm:py-32">
			{children}
		</div>
	);
}
