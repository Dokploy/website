import { Check, Minus, X } from "lucide-react";
import { Fragment } from "react";

/** `true` = supported, `false` = not supported, a string = partial support (shown as a note). */
export type Support = boolean | string;

export type ComparisonRow = {
	feature: string;
	/** Optional docs link for the Dokploy side of the row. */
	href?: string;
	/** Marks a row Dokploy offers and none of the others do. */
	unique?: boolean;
	values: Support[];
};

export type ComparisonGroup = {
	title: string;
	rows: ComparisonRow[];
};

type ComparisonTableProps = {
	/** Column headers; the first one is Dokploy and is highlighted. */
	products: string[];
	groups: ComparisonGroup[];
};

function Cell({ value, highlight }: { value: Support; highlight: boolean }) {
	if (value === true)
		return (
			<span className="inline-flex items-center justify-center">
				<Check
					aria-label="Yes"
					className={
						highlight ? "size-4 text-emerald-400" : "size-4 text-emerald-500/80"
					}
					strokeWidth={2.5}
				/>
			</span>
		);
	if (value === false)
		return (
			<span className="inline-flex items-center justify-center">
				<X
					aria-label="No"
					className="size-4 text-fd-muted-foreground/50"
					strokeWidth={2}
				/>
			</span>
		);
	return (
		<span className="inline-flex flex-col items-center gap-0.5">
			<Minus
				aria-label="Partial"
				className="size-4 text-amber-400/90"
				strokeWidth={2.5}
			/>
			<span className="text-[11px] leading-tight text-fd-muted-foreground">
				{value}
			</span>
		</span>
	);
}

/**
 * Grouped feature comparison: one column per product, Dokploy first and
 * highlighted. Rows marked `unique` get an "Only in Dokploy" tag.
 */
export function ComparisonTable({ products, groups }: ComparisonTableProps) {
	return (
		<div className="not-prose my-6 overflow-x-auto rounded-lg border border-fd-border">
			<table className="w-full min-w-[640px] border-collapse text-sm">
				<thead>
					<tr className="border-b border-fd-border bg-fd-card">
						<th className="px-4 py-3 text-left font-medium text-fd-muted-foreground">
							Feature
						</th>
						{products.map((product, i) => (
							<th
								key={product}
								className={
									i === 0
										? "w-28 bg-fd-foreground/[0.04] px-3 py-3 text-center font-semibold text-fd-foreground"
										: "w-28 px-3 py-3 text-center font-medium text-fd-muted-foreground"
								}
							>
								{product}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{groups.map((group) => (
						<Fragment key={group.title}>
							<tr className="border-b border-fd-border">
								<td
									colSpan={products.length + 1}
									className="bg-fd-card/60 px-4 pt-5 pb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-fd-muted-foreground"
								>
									{group.title}
								</td>
							</tr>
							{group.rows.map((row) => (
								<tr
									key={row.feature}
									className="border-b border-fd-border/60 last:border-b-0 hover:bg-fd-foreground/[0.02]"
								>
									<td className="px-4 py-2.5 text-fd-foreground">
										<span className="inline-flex flex-wrap items-center gap-2">
											{row.href ? (
												<a
													href={row.href}
													className="underline decoration-fd-border underline-offset-4 hover:decoration-fd-foreground"
												>
													{row.feature}
												</a>
											) : (
												row.feature
											)}
											{row.unique && (
												<span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-emerald-400">
													Only in Dokploy
												</span>
											)}
										</span>
									</td>
									{row.values.map((value, i) => (
										<td
											key={`${row.feature}-${products[i]}`}
											className={
												i === 0
													? "bg-fd-foreground/[0.04] px-3 py-2.5 text-center"
													: "px-3 py-2.5 text-center"
											}
										>
											<Cell value={value} highlight={i === 0} />
										</td>
									))}
								</tr>
							))}
						</Fragment>
					))}
				</tbody>
			</table>
		</div>
	);
}
