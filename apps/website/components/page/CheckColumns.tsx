import { cn } from "@/lib/utils";
import { AlertTriangle, Check } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { CardGrid, IconTile } from "./FeatureGrid";

export type CheckColumn = {
	icon?: ComponentType<{ className?: string }>;
	title: string;
	description?: ReactNode;
	points: readonly ReactNode[];
	highlight?: boolean;
	warn?: boolean;
};

export function CheckList({
	items,
	warn,
	className,
}: {
	items: readonly ReactNode[];
	warn?: boolean;
	className?: string;
}) {
	const Icon = warn ? AlertTriangle : Check;
	return (
		<ul className={cn("space-y-3", className)}>
			{items.map((item, i) => (
				<li
					key={i}
					className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
				>
					<Icon
						aria-hidden
						className={cn(
							"mt-1 size-4 flex-none",
							warn ? "text-amber-500/80" : "text-emerald-500",
						)}
					/>
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

export function CheckColumns({
	items,
	children,
}: {
	items: readonly CheckColumn[];
	children?: ReactNode;
}) {
	return (
		<CardGrid columns={2} fill>
			{items.map((item) => (
				<div
					key={item.title}
					className={cn(
						"surface rise group flex flex-col rounded-2xl p-5 sm:p-6 lg:p-8",
						item.highlight && "surface-raised",
					)}
				>
					{item.icon && (
						<IconTile className="mb-6">
							<item.icon />
						</IconTile>
					)}
					<h3 className="text-lg font-medium tracking-[-0.02em] text-foreground">
						{item.title}
					</h3>
					{item.description && (
						<p className="mt-2 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground">
							{item.description}
						</p>
					)}
					<CheckList items={item.points} warn={item.warn} className="mt-6" />
				</div>
			))}
			{children}
		</CardGrid>
	);
}
