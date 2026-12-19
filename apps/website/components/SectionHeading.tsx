import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
	title,
	description,
	id,
	className,
}: {
	title: ReactNode;
	description?: ReactNode;
	id?: string;
	className?: string;
}) {
	return (
		<div className={clsx("mx-auto max-w-2xl text-center", className)}>
			<h2
				id={id}
				className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl"
			>
				{title}
			</h2>
			{description && (
				<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
					{description}
				</p>
			)}
		</div>
	);
}
