import { pauseOffscreen } from "@/lib/pause-offscreen";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Frame, INSET } from "./Frame";
import { Eyebrow, H2 } from "./Section";
import { Shot, type ShotImage } from "./Shot";

export function Split({
	id,
	label,
	title,
	description,
	action,
	points,
	image,
	children,
	reverse,
	footer,
	centerOnMobile,
}: {
	id?: string;
	label?: string;
	title: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	points?: ReactNode;
	image?: ShotImage;
	children?: ReactNode;
	reverse?: boolean;
	footer?: ReactNode;
	centerOnMobile?: boolean;
}) {
	return (
		<section
			ref={pauseOffscreen}
			id={id}
			className="scroll-mt-14 border-t border-border"
		>
			<Frame marks>
				<div className="grid lg:grid-cols-2">
					<div
						className={cn(
							"rise flex flex-col items-start justify-center gap-5 pb-12 pt-20 sm:pb-16 sm:pt-28 lg:py-28",
							INSET,
							centerOnMobile && "max-lg:items-center max-lg:text-center",
							reverse && "lg:order-2",
						)}
					>
						{label && <Eyebrow>{label}</Eyebrow>}
						<h2 className={cn(H2, "max-w-xl")}>{title}</h2>
						{description && (
							<div className="max-w-xl space-y-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
								{typeof description === "string" ? (
									<p>{description}</p>
								) : (
									description
								)}
							</div>
						)}
						{points}
						{action && (
							<div className="mt-2 flex flex-wrap gap-3">{action}</div>
						)}
					</div>
					<div
						className={cn(
							"stage min-w-0 overflow-hidden border-t border-border lg:border-t-0",
							reverse ? "lg:border-r" : "lg:border-l",
							!image && "flex items-center p-5 sm:p-6 lg:p-8",
							image && "pt-5 sm:pt-6 lg:pt-8",
							image &&
								(reverse ? "pr-5 sm:pr-6 lg:pr-8" : "pl-5 sm:pl-6 lg:pl-8"),
						)}
					>
						{image ? (
							<Shot
								{...image}
								className={cn(
									"aspect-[16/10] border-t border-white/10 lg:aspect-auto lg:h-full lg:min-h-[440px]",
									reverse ? "rounded-tr-xl border-r" : "rounded-tl-xl border-l",
								)}
							/>
						) : (
							<div className="w-full min-w-0">{children}</div>
						)}
					</div>
				</div>
				{footer}
			</Frame>
		</section>
	);
}
