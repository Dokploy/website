import { pauseOffscreen } from "@/lib/pause-offscreen";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Frame, INSET } from "./Frame";

export const H1 =
	"headline text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl";

export const H2 =
	"headline text-balance text-3xl font-medium leading-[1.14] tracking-[-0.03em] sm:text-[44px]";

export function Eyebrow({ children }: { children: ReactNode }) {
	return (
		<p className="nodes mb-1 w-fit border border-foreground/[0.14] bg-background/70 px-3 py-0.5 text-[13px] font-medium leading-6 text-foreground/75">
			{children}
		</p>
	);
}

export function SectionHeader({
	label,
	title,
	description,
	action,
	className,
	center,
	centerOnMobile,
	heading: Heading = "h2",
}: {
	heading?: "h1" | "h2";
	center?: boolean;
	centerOnMobile?: boolean;
	label?: string;
	title: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	className?: string;
}) {
	const aside = description || action;
	const centered = center || !aside;
	return (
		<div
			className={cn(
				"rise pb-12 pt-20 sm:pb-16 sm:pt-28",
				centered
					? "flex flex-col items-center gap-5 text-center"
					: "grid gap-5 lg:grid-cols-2 lg:gap-16",
				centerOnMobile && "max-lg:justify-items-center max-lg:text-center",
				INSET,
				className,
			)}
		>
			<div
				className={cn(
					"flex flex-col gap-5",
					centered && "items-center",
					centerOnMobile && "max-lg:items-center",
				)}
			>
				{label && <Eyebrow>{label}</Eyebrow>}
				<Heading
					className={cn(
						Heading === "h1" ? H1 : H2,
						centered ? "max-w-3xl" : "max-w-xl",
					)}
				>
					{title}
				</Heading>
			</div>
			{aside && (
				<div
					className={cn(
						"flex max-w-xl flex-col gap-7",
						centered ? "items-center" : "items-start lg:justify-end lg:pb-1",
						centerOnMobile && "max-lg:items-center",
					)}
				>
					{description && (
						<div className="space-y-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
							{typeof description === "string" ? (
								<p>{description}</p>
							) : (
								description
							)}
						</div>
					)}
					{action && <div className="flex flex-wrap gap-3">{action}</div>}
				</div>
			)}
		</div>
	);
}

export function Section({
	id,
	label,
	title,
	description,
	action,
	children,
	center,
	centerOnMobile,
	ariaLabel,
}: {
	id?: string;
	center?: boolean;
	centerOnMobile?: boolean;
	label?: string;
	title?: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	children?: ReactNode;
	ariaLabel?: string;
}) {
	return (
		<section
			ref={pauseOffscreen}
			id={id}
			aria-label={ariaLabel}
			className="scroll-mt-14 border-t border-border"
		>
			<Frame marks>
				{title && (
					<SectionHeader
						label={label}
						title={title}
						description={description}
						action={action}
						center={center}
						centerOnMobile={centerOnMobile}
						className={children ? undefined : "pb-20 sm:pb-28"}
					/>
				)}
				{children}
			</Frame>
		</section>
	);
}
