import Link from "@/components/ui/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { externalProps } from "./Action";
import { IconTile } from "./FeatureGrid";
import { Shot, type ShotImage } from "./Shot";

export type MediaItem = {
	icon?: ComponentType<{ className?: string }>;
	title: string;
	description: ReactNode;
	image?: ShotImage;
	visual?: ReactNode;
	link?: { href: string; label: string };
};

function Media({ item, wide }: { item: MediaItem; wide?: boolean }) {
	if (item.visual)
		return (
			<div
				className={cn(
					"stage flex items-center border-b border-border p-5 sm:p-6 lg:p-8",
					wide ? "lg:border-b-0 lg:border-l" : "h-full",
				)}
			>
				<div className="w-full">{item.visual}</div>
			</div>
		);
	return (
		<div
			className={cn(
				"stage overflow-hidden border-b border-border pl-5 pt-5 sm:pl-6 sm:pt-6 lg:pl-8 lg:pt-8",
				wide ? "lg:border-b-0 lg:border-l" : "h-full",
			)}
		>
			{item.image && (
				<Shot
					{...item.image}
					className={cn(
						"rounded-tl-xl border-l border-t border-white/10",
						wide
							? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
							: "aspect-[16/9] lg:h-full lg:min-w-full",
					)}
				/>
			)}
		</div>
	);
}

export function MediaGrid({ items }: { items: readonly MediaItem[] }) {
	const odd = items.length % 2 === 1;
	return (
		<div className="overflow-hidden border-t border-border">
			<div className="-mb-px -mr-px grid lg:grid-cols-2">
				{items.map((item, i) => {
					const wide = odd && i === 0;
					return (
						<div
							key={item.title}
							className={cn(
								"flex min-w-0 flex-col border-b border-r border-border",
								wide
									? "lg:col-span-2 lg:grid lg:grid-cols-2"
									: "lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-0",
							)}
						>
							<div className={cn("min-w-0", wide && "lg:order-2 lg:grid")}>
								<Media item={item} wide={wide} />
							</div>
							<div
								className={cn(
									"flex flex-col p-5 sm:p-6 lg:p-8",
									wide && "lg:justify-center lg:py-16 lg:pr-16",
								)}
							>
								{item.icon && (
									<IconTile className="mb-5">
										<item.icon />
									</IconTile>
								)}
								<h3
									className={cn(
										"text-balance font-medium leading-snug tracking-[-0.02em] text-foreground",
										wide
											? "text-xl leading-snug sm:text-2xl"
											: "text-lg leading-snug",
									)}
								>
									{item.title}
								</h3>
								<p className="mt-2 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
									{item.description}
								</p>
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
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}
