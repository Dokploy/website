import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { externalProps } from "./Action";
import { INSET } from "./Frame";

export type Feature = {
	icon?: ComponentType<{ className?: string }>;
	title: string;
	description: ReactNode;
	href?: string;
	badge?: string;
	note?: string;
	link?: { href: string; label: string };
};

const COLUMNS = {
	2: "sm:grid-cols-2",
	3: "sm:grid-cols-2 lg:grid-cols-3",
	4: "sm:grid-cols-2 lg:grid-cols-4",
};

const FILL = {
	2: "sm:[&>*:last-child:nth-child(odd)]:col-span-2",
	3: "sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(3n+1)]:col-span-3 lg:[&>*:last-child:nth-child(3n+2)]:col-span-2",
	4: "sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2",
};

export function CellGrid({
	columns = 3,
	fill,
	className,
	children,
	as: Tag = "div",
}: {
	columns?: keyof typeof COLUMNS;
	fill?: boolean;
	className?: string;
	children: ReactNode;
	as?: "div" | "ol" | "ul";
}) {
	return (
		<div className="dot-fill overflow-hidden border-t border-border">
			<Tag
				className={cn(
					"-mb-px -mr-px grid grid-cols-1 [&>*]:border-b [&>*]:border-r [&>*]:border-border",
					COLUMNS[columns],
					fill && FILL[columns],
					className,
				)}
			>
				{children}
			</Tag>
		</div>
	);
}

export function CardGrid({
	columns = 3,
	fill,
	className,
	children,
	as: Tag = "div",
}: Parameters<typeof CellGrid>[0]) {
	return (
		<Tag
			className={cn(
				"grid grid-cols-1 gap-3 pb-16 sm:pb-24",
				INSET,
				COLUMNS[columns],
				fill && FILL[columns],
				className,
			)}
		>
			{children}
		</Tag>
	);
}

export function IconTile({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<span
			className={cn(
				"surface flex size-10 flex-none items-center justify-center rounded-[10px] text-sm font-medium tabular-nums text-foreground/80 transition-colors group-hover:text-foreground [&_svg]:size-[18px]",
				className,
			)}
		>
			{children}
		</span>
	);
}

export function FeatureGrid({
	items,
	columns = 3,
	numbered,
	cards,
	heading: Heading = "h3",
}: {
	items: readonly Feature[];
	columns?: keyof typeof COLUMNS;
	numbered?: boolean;
	cards?: boolean;
	heading?: "h2" | "h3" | "h4";
}) {
	const Cell = numbered ? "li" : "div";
	const Grid = cards ? CardGrid : CellGrid;
	return (
		<Grid fill columns={columns} as={numbered ? "ol" : "div"}>
			{items.map((item, i) => (
				<Cell
					key={item.title}
					className={cn(
						"relative flex flex-col p-5 sm:p-6",
						cards
							? "surface rise rounded-2xl"
							: "group bg-background transition-colors hover:bg-card lg:p-8",
					)}
				>
					{(numbered || item.icon) && (
						<IconTile className="mb-6">
							{numbered ? i + 1 : item.icon && <item.icon />}
						</IconTile>
					)}
					{item.badge && (
						<span className="absolute right-5 top-5 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs text-muted-foreground sm:right-6 sm:top-6 lg:right-8 lg:top-8">
							{item.badge}
						</span>
					)}
					<Heading className="text-[17px] font-medium leading-7 tracking-[-0.015em] text-foreground">
						{item.href ? (
							<Link
								href={item.href}
								{...externalProps(item.href)}
								className={cn(
									"outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring",
									cards && "after:rounded-2xl",
								)}
							>
								{item.title}
							</Link>
						) : (
							item.title
						)}
					</Heading>
					<div className="mt-2 max-w-prose text-pretty text-[15px] leading-relaxed text-muted-foreground first-letter:uppercase">
						{item.description}
					</div>
					{item.link && (
						<Link
							href={item.link.href}
							{...externalProps(item.link.href)}
							className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline"
						>
							{item.link.label}
							<ArrowUpRight className="size-3.5" />
						</Link>
					)}
					{item.note && (
						<p className="mt-auto pt-6 font-mono text-xs leading-relaxed text-muted-foreground/80">
							{item.note}
						</p>
					)}
					{item.href && (
						<ArrowUpRight
							aria-hidden
							className="absolute right-5 top-5 size-4 text-muted-foreground/50 transition-colors group-hover:text-foreground sm:right-6 sm:top-6 lg:right-8 lg:top-8"
						/>
					)}
				</Cell>
			))}
		</Grid>
	);
}

export function PointGrid({
	items,
	columns = 4,
}: {
	items: readonly [title: string, text: string][];
	columns?: 2 | 4;
}) {
	return (
		<CellGrid columns={columns} className="grid-cols-2">
			{items.map(([title, text]) => (
				<div key={title} className="bg-background p-5 sm:p-6 lg:px-8">
					<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
						{title}
					</h3>
					<p className="mt-1.5 text-pretty text-sm leading-normal text-muted-foreground">
						{text}
					</p>
				</div>
			))}
		</CellGrid>
	);
}
