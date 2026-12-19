import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

type Pattern = "dots" | "grid" | "diag" | "hl";

/**
 * Section background: the same moving scan lines as the home hero, under a
 * slowly drifting spotlight. `pattern` and `accent` are kept for call sites.
 */
export function SectionBg({
	reverse,
	beam,
}: {
	pattern?: Pattern;
	accent?: string;
	reverse?: boolean;
	beam?: boolean;
}) {
	return (
		<div aria-hidden className="pointer-events-none absolute inset-0 z-0">
			<div
				className={clsx("lp-lines absolute inset-0", reverse && "lp-lines-r")}
			/>
			{beam && <div className="lp-beam" />}
		</div>
	);
}

/** "01 — Label" mono eyebrow. */
export function Eyebrow({
	index,
	label,
	accent,
	className,
}: {
	index?: string;
	label: string;
	accent: string;
	className?: string;
}) {
	return (
		<div
			className={clsx(
				"flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground",
				className,
			)}
		>
			{index ? (
				<>
					<span style={{ color: accent }}>{index}</span>
					<span aria-hidden className="h-px w-4 bg-muted-foreground/50" />
				</>
			) : (
				<span aria-hidden className="size-1.5" style={{ background: accent }} />
			)}
			{label}
		</div>
	);
}

export function LandingHeading({
	index,
	label,
	accent,
	title,
	description,
	center,
	children,
}: {
	index?: string;
	label: string;
	accent: string;
	title: ReactNode;
	description?: ReactNode;
	center?: boolean;
	children?: ReactNode;
}) {
	return (
		<div
			className={clsx(
				"flex flex-col gap-5",
				center ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl",
			)}
		>
			<Eyebrow index={index} label={label} accent={accent} />
			<h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl">
				{title}
			</h2>
			{description && (
				<p className="text-pretty text-lg leading-relaxed text-muted-foreground">
					{description}
				</p>
			)}
			{children}
		</div>
	);
}

/** Bordered landing section with optional pattern. */
export function LandingSection({
	id,
	children,
	bg,
	className,
	ariaLabel,
}: {
	id?: string;
	children: ReactNode;
	bg?: ReactNode;
	className?: string;
	ariaLabel?: string;
}) {
	return (
		<section
			id={id}
			aria-label={ariaLabel}
			className={clsx(
				"relative overflow-hidden border-t border-border px-4 py-24 sm:px-8 sm:py-32",
				className,
			)}
		>
			{bg}
			<div className="relative z-[1] mx-auto max-w-[1200px]">{children}</div>
		</section>
	);
}
