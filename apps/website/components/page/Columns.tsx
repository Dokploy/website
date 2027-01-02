import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { INSET } from "./Frame";

export function Columns({
	aside,
	asideClassName,
	children,
	wide,
}: {
	aside: ReactNode;
	asideClassName?: string;
	children: ReactNode;
	wide?: boolean;
}) {
	return (
		<div
			className={cn(
				"grid gap-10 py-16 sm:py-24 lg:gap-16",
				wide ? "lg:grid-cols-3" : "lg:grid-cols-2",
				INSET,
			)}
		>
			<div
				className={cn(
					"flex min-w-0 flex-col items-center gap-5 text-center lg:items-start lg:text-left lg:sticky lg:top-24 lg:self-start",
					asideClassName,
				)}
			>
				{aside}
			</div>
			<div className={cn("min-w-0", wide && "lg:col-span-2")}>{children}</div>
		</div>
	);
}
