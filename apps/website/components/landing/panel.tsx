"use client";

import { cn } from "@/lib/utils";
import {
	type FocusEvent,
	type ReactNode,
	type Ref,
	useEffect,
	useRef,
	useState,
} from "react";

export function useCycle(count: number, ms: number) {
	const [active, setActive] = useState(0);
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	const [picked, setPicked] = useState(false);
	const [cycle, setCycle] = useState(0);

	return {
		active,
		paused: hovered || focused || picked,
		cycle,
		ms,
		next: () => {
			setActive((a) => (a + 1) % count);
			setCycle((c) => c + 1);
		},
		pick: (i: number) => {
			setActive(i);
			setPicked(true);
			setCycle((c) => c + 1);
		},
		hover: {
			onMouseEnter: () => setHovered(true),
			onMouseLeave: () => setHovered(false),
			onFocus: (e: FocusEvent<HTMLElement>) =>
				setFocused(e.target.matches(":focus-visible")),
			onBlur: () => setFocused(false),
		},
	};
}

export type Cycle = ReturnType<typeof useCycle>;

export function CycleBar({ cycle, ms, paused, next }: Cycle) {
	return (
		<span
			aria-hidden
			key={cycle}
			onAnimationEnd={next}
			className="lp-progress absolute inset-x-0 top-0 h-px origin-left bg-[var(--a)]"
			style={{
				animationDuration: `${ms}ms`,
				animationPlayState: paused ? "paused" : undefined,
			}}
		/>
	);
}

export function Panel({
	children,
	className,
	...props
}: {
	children: ReactNode;
	className?: string;
	ref?: Ref<HTMLDivElement>;
} & Partial<Cycle["hover"]>) {
	return (
		<div className={cn("bezel flex w-full flex-col", className)} {...props}>
			<div className="surface flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl">
				{children}
			</div>
		</div>
	);
}

export function PanelHeader({
	title,
	badge,
	live,
}: {
	title: ReactNode;
	badge: string;
	live?: boolean;
}) {
	return (
		<div className="flex items-center justify-between gap-3 border-b border-border px-[18px] py-3.5">
			<span className="truncate text-sm font-medium">{title}</span>
			<span className="inline-flex flex-none items-center gap-1.5 text-xs text-muted-foreground">
				<span
					className={cn(
						"size-1.5 rounded-full",
						live ? "lp-pulse bg-[#00c950]" : "bg-[var(--a)]",
					)}
				/>
				{badge}
			</span>
		</div>
	);
}

export function PanelTabs({
	label,
	items,
	cycle,
	children,
}: {
	label: string;
	items: string[];
	cycle: Cycle;
	children?: ReactNode;
}) {
	return (
		<div
			role="tablist"
			aria-label={label}
			className="flex gap-1.5 border-b border-border px-[18px] py-2.5 font-mono text-xs"
		>
			{items.map((item, i) => {
				const on = i === cycle.active;
				return (
					<button
						key={item}
						type="button"
						role="tab"
						aria-selected={on}
						onClick={() => cycle.pick(i)}
						className={cn(
							"relative overflow-hidden rounded-md px-2.5 py-1 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
							on
								? "bg-accent text-foreground shadow-[inset_0_0_0_1px_hsl(var(--input))]"
								: "text-muted-foreground hover:text-foreground/85",
						)}
					>
						{item}
						{on && <CycleBar {...cycle} />}
					</button>
				);
			})}
			{children}
		</div>
	);
}

export function useActiveTabInView(active: number) {
	const list = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const tab = list.current?.children[active] as HTMLElement | undefined;
		list.current?.scrollTo({
			left: (tab?.offsetLeft ?? 0) - 20,
			behavior: "smooth",
		});
	}, [active]);

	return list;
}

export function CycleTabs({
	label,
	items,
	cycle,
	className,
}: {
	label: string;
	items: { title: string; text: string; badge?: string }[];
	cycle: Cycle;
	className?: string;
}) {
	const list = useActiveTabInView(cycle.active);

	return (
		<div className="min-w-0 overflow-hidden">
			<div
				ref={list}
				role="tablist"
				aria-label={label}
				className={cn(
					"relative flex overflow-x-auto [scrollbar-width:none] max-lg:border-b max-lg:border-border lg:-mb-px lg:-mr-px lg:grid lg:h-[calc(100%+1px)] lg:overflow-visible",
					className,
				)}
			>
				{items.map((item, i) => {
					const on = i === cycle.active;
					return (
						<button
							key={item.title}
							type="button"
							role="tab"
							aria-selected={on}
							onClick={() => cycle.pick(i)}
							className={cn(
								"relative flex flex-none flex-col items-start gap-1.5 whitespace-nowrap border-r border-border px-5 py-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:whitespace-normal lg:border-b lg:p-6",
								on ? "bg-card" : "hover:bg-card/60",
							)}
						>
							<span
								className={cn(
									"flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] transition-colors",
									on ? "text-foreground" : "text-muted-foreground",
								)}
							>
								{item.title}
								{item.badge && (
									<span className="rounded-full border border-border px-2 py-px text-[11px] font-normal tracking-normal text-muted-foreground max-lg:hidden">
										{item.badge}
									</span>
								)}
							</span>
							<span className="text-pretty text-sm leading-normal text-muted-foreground max-lg:hidden">
								{item.text}
							</span>
							{on && <CycleBar {...cycle} />}
						</button>
					);
				})}
			</div>
			<p className="min-h-[74px] px-5 py-4 text-sm leading-normal text-muted-foreground max-lg:text-balance max-lg:text-center sm:min-h-0 sm:px-6 lg:hidden">
				{items[cycle.active].text}
			</p>
		</div>
	);
}

type Mark = "$" | "·" | "→" | "✓" | "✗";
export type Line = { mark: Mark; text: string; meta?: string };

const MARKS: Record<Mark, string> = {
	$: "text-muted-foreground",
	"·": "text-muted-foreground/70",
	"→": "text-[var(--a)]",
	"✓": "text-green-400",
	"✗": "text-muted-foreground/70",
};

export function LinesPanel({ lines }: { lines: Line[] }) {
	const [step, setStep] = useState(0);
	useEffect(() => {
		if (step >= lines.length) return;
		const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 250 : 520);
		return () => clearTimeout(t);
	}, [step, lines.length]);
	return (
		<div className="flex flex-col gap-2.5 p-[18px] font-mono text-[12.5px]">
			{lines.slice(0, step).map((l) => (
				<div key={l.text + (l.meta ?? "")} className="lp-logl flex gap-2.5">
					<span className={cn("w-3 flex-none", MARKS[l.mark])}>{l.mark}</span>
					<span className="flex min-w-0 flex-1 flex-wrap justify-between gap-x-3">
						<span
							className={cn(
								"min-w-0",
								l.mark === "$" || l.mark === "✓"
									? "text-foreground"
									: l.mark === "✗"
										? "text-muted-foreground/70 line-through"
										: "text-foreground/85",
							)}
						>
							{l.text}
						</span>
						{l.meta && (
							<span className="min-w-0 text-muted-foreground">{l.meta}</span>
						)}
					</span>
				</div>
			))}
			{step < lines.length && (
				<span className="lp-blink inline-block h-[13px] w-[7px] bg-muted-foreground" />
			)}
		</div>
	);
}
