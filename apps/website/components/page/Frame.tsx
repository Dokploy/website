import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Waves } from "./Waves";

export const INSET = "px-5 sm:px-6 lg:px-8";

function Marks() {
	return (
		<>
			<span aria-hidden className="frame-mark -left-[4.5px]" />
			<span aria-hidden className="frame-mark -right-[4.5px]" />
		</>
	);
}

export function FrameLines() {
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 mx-auto w-full max-w-7xl max-sm:hidden sm:px-6 lg:px-8"
		>
			<div className="relative h-full">
				<Marks />
				<span className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-foreground/[0.09] from-50% to-transparent to-80%" />
				<span className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-foreground/[0.09] from-50% to-transparent to-80%" />
			</div>
		</div>
	);
}

export function Frame({
	children,
	className,
	marks,
}: {
	children?: ReactNode;
	className?: string;
	marks?: boolean;
}) {
	return (
		<div className="mx-auto w-full max-w-7xl sm:px-6 lg:px-8">
			<div
				className={cn(
					"relative border-foreground/[0.09] sm:border-x",
					className,
				)}
			>
				{marks && <Marks />}
				{children}
			</div>
		</div>
	);
}

export function HeroWaves({ className }: { className?: string }) {
	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute inset-x-0 -top-[57px] overflow-hidden [mask-image:linear-gradient(#000_45%,transparent)]",
				className,
			)}
		>
			<div className="hero-light absolute inset-0" />
			<Waves className="inset-0 size-full" />
		</div>
	);
}

export function PageShell({ children }: { children: ReactNode }) {
	return (
		<div className="relative">
			<HeroWaves className="h-[460px] opacity-60" />
			<Frame>{children}</Frame>
		</div>
	);
}
