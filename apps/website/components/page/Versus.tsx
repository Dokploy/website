import { cn } from "@/lib/utils";

export function Versus({
	items,
}: {
	items: [{ name: string; text: string }, { name: string; text: string }];
}) {
	return (
		<div className="grid border-t border-border md:grid-cols-2">
			{items.map((item, i) => (
				<div
					key={item.name}
					className={cn(
						"p-5 sm:p-6 lg:p-8",
						i === 0
							? "bg-card"
							: "border-t border-border bg-background md:border-l md:border-t-0",
					)}
				>
					<h3 className="text-lg font-medium tracking-[-0.02em] text-foreground">
						{item.name}
					</h3>
					<p className="mt-2 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
						{item.text}
					</p>
				</div>
			))}
		</div>
	);
}
