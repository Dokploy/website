import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Frame, HeroWaves, INSET } from "./Frame";
import { Eyebrow } from "./Section";

export function HeroPanel({ children }: { children: ReactNode }) {
	return (
		<div className="stage border-t border-border px-5 py-8 sm:px-6 sm:py-12 lg:py-16">
			<div className="mx-auto max-w-2xl text-left">{children}</div>
		</div>
	);
}

export function PageHero({
	label,
	title,
	description,
	actions,
	children,
	footer,
}: {
	label?: ReactNode;
	title: ReactNode;
	description?: ReactNode;
	actions?: ReactNode;
	children?: ReactNode;
	footer?: ReactNode;
}) {
	return (
		<section className="relative overflow-x-clip">
			<div className="relative">
				<HeroWaves className="bottom-0" />
				<Frame>
					<div
						className={cn(
							"relative mx-auto flex max-w-5xl flex-col items-center pb-16 pt-24 text-center sm:pb-24 sm:pt-36",
							INSET,
						)}
					>
						{label && (
							<div className="mb-6">
								{typeof label === "string" ? <Eyebrow>{label}</Eyebrow> : label}
							</div>
						)}
						<h1 className="headline text-balance text-[40px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[60px] lg:text-[72px]">
							{title}
						</h1>
						{description && (
							<div className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
								{description}
							</div>
						)}
						{actions && (
							<div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
								{actions}
							</div>
						)}
						{children}
					</div>
				</Frame>
			</div>
			{footer && <Frame>{footer}</Frame>}
		</section>
	);
}
