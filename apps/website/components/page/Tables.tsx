import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { Fragment, type ReactNode } from "react";

export type CompareValue = boolean | string;

export type CompareRow = {
	feature: ReactNode;
	values: CompareValue[];
	section?: string;
};

function Value({ value }: { value: CompareValue }) {
	if (typeof value === "string")
		return (
			<span
				className={cn(
					"inline-block text-sm leading-snug first-letter:uppercase",
					value.toLowerCase() === "limited"
						? "text-amber-500/90"
						: "text-muted-foreground",
				)}
			>
				{value}
			</span>
		);
	return value ? (
		<>
			<Check aria-hidden className="mx-auto size-4 text-emerald-500" />
			<span className="sr-only">Yes</span>
		</>
	) : (
		<>
			<X aria-hidden className="mx-auto size-4 text-muted-foreground/50" />
			<span className="sr-only">No</span>
		</>
	);
}

export function CompareTable({
	names,
	rows,
	note,
}: {
	names: [string, string];
	rows: CompareRow[];
	note?: ReactNode;
}) {
	return (
		<div className="stage border-t border-border px-3 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
			<div className="bezel mx-auto max-w-5xl">
				<div className="surface rounded-xl">
					<div className="relative">
						<span
							aria-hidden
							className={cn(
								"surface surface-raised absolute -top-4 left-[44%] right-[28%] rounded-xl shadow-[0_16px_48px_-8px_rgb(0_0_0/0.9)] sm:left-1/2 sm:right-1/4",
								note ? "bottom-0 rounded-b-none" : "-bottom-4",
							)}
						/>
						<table className="relative w-full table-fixed border-collapse">
							<colgroup>
								<col className="w-[44%] sm:w-1/2" />
								<col />
								<col />
							</colgroup>
							<thead>
								<tr className="text-left text-sm text-foreground">
									<th className="px-5 py-4 font-medium text-muted-foreground sm:px-6 lg:px-8">
										Feature
									</th>
									{names.map((name, i) => (
										<th
											key={name}
											className={cn(
												"px-2 py-4 text-center font-medium sm:px-4",
												i > 0 && "text-muted-foreground",
											)}
										>
											{name}
										</th>
									))}
								</tr>
							</thead>
							<tbody>
								{rows.map((row, i) => (
									<Fragment key={i}>
										{row.section && (
											<tr className="border-t border-border">
												<th
													colSpan={3}
													scope="colgroup"
													className="px-5 pb-2.5 pt-7 text-left text-[13px] font-medium text-muted-foreground sm:px-6 lg:px-8"
												>
													{row.section}
												</th>
											</tr>
										)}
										<tr className="group border-t border-border">
											<td className="px-5 py-3.5 text-sm leading-snug text-foreground transition-colors group-hover:bg-white/[0.03] sm:px-6 lg:px-8">
												{row.feature}
											</td>
											{row.values.map((value, col) => (
												<td
													key={col}
													className="px-2 py-3.5 text-center transition-colors group-hover:bg-white/[0.03] sm:px-4"
												>
													<Value value={value} />
												</td>
											))}
										</tr>
									</Fragment>
								))}
							</tbody>
						</table>
					</div>
					{note && (
						<p className="relative border-t border-border px-5 py-5 text-pretty text-[13px] leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
							{note}
						</p>
					)}
				</div>
			</div>
		</div>
	);
}

export function SpecTable({
	columns,
	rows,
	note,
}: {
	columns: string[];
	rows: ReactNode[][];
	note?: ReactNode;
}) {
	return (
		<div className="border-t border-border">
			<table className="w-full table-fixed border-collapse max-md:block">
				<thead className="max-md:sr-only">
					<tr className="text-left text-sm">
						{columns.map((column, i) => (
							<th
								key={column}
								className={cn(
									"px-5 py-4 font-medium sm:px-6",
									i === 0
										? "w-1/4 text-muted-foreground lg:px-8"
										: "border-l border-border",
									i === 1 ? "bg-card text-foreground" : "text-muted-foreground",
								)}
							>
								{column}
							</th>
						))}
					</tr>
				</thead>
				<tbody className="max-md:block">
					{rows.map((row, r) => (
						<tr
							key={r}
							className="border-t border-border align-top max-md:flex max-md:flex-col max-md:gap-3 max-md:px-5 max-md:py-5 max-md:first:border-t-0 sm:max-md:px-6"
						>
							{row.map((cell, i) => (
								<td
									key={columns[i]}
									data-label={columns[i]}
									className={cn(
										"text-sm leading-relaxed md:px-6 md:py-4",
										i === 0
											? "font-medium text-foreground lg:px-8"
											: "text-muted-foreground md:border-l md:border-border",
										i === 1 && "md:bg-card",
										i > 0 &&
											columns.length > 2 &&
											"max-md:before:mb-0.5 max-md:before:block max-md:before:text-[13px] max-md:before:text-foreground/80 max-md:before:content-[attr(data-label)]",
									)}
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
			{note && (
				<p className="border-t border-border px-5 py-5 text-pretty text-[13px] leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
					{note}
				</p>
			)}
		</div>
	);
}
