import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Frame, INSET } from "./Frame";

type BandProps = {
	title: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
};

export function BandRow({
	title,
	description,
	actions,
	heading: Heading = "h3",
}: BandProps & { heading?: "h2" | "h3" }) {
	return (
		<div
			className={cn(
				"flex flex-col gap-6 border-t max-lg:items-center max-lg:text-center border-border bg-card/50 py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16",
				INSET,
			)}
		>
			<div className="max-w-2xl">
				<Heading className="text-balance text-xl font-medium leading-[1.25] tracking-[-0.025em] text-foreground sm:text-2xl">
					{title}
				</Heading>
				{description && (
					<p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted-foreground">
						{description}
					</p>
				)}
			</div>
			{actions && (
				<div className="flex flex-none flex-wrap justify-center gap-3">
					{actions}
				</div>
			)}
		</div>
	);
}

export function Band(props: BandProps) {
	return (
		<section className="border-t border-border bg-card/50">
			<Frame marks>
				<div className="-mt-px">
					<BandRow {...props} heading="h2" />
				</div>
			</Frame>
		</section>
	);
}
