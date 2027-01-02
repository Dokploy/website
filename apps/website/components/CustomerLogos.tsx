import Image from "@/components/ui/image";
import { pauseOffscreen } from "@/lib/pause-offscreen";
import clsx from "clsx";
import type { CSSProperties } from "react";
import { Frame, INSET } from "./page/Frame";

const logos = [
	{
		name: "VNG Corporation",
		src: "/customers/vng.webp",
		width: 893,
		height: 360,
		maxDesktop: [97, 53],
	},
	{
		name: "Kameda Medical Center",
		src: "/customers/kameda.webp",
		width: 706,
		height: 360,
		maxDesktop: [175, 67],
	},
	{
		name: "iFood",
		src: "/customers/ifood.webp",
		width: 681,
		height: 360,
		maxDesktop: [115, 55],
	},
	{
		name: "American Credit Acceptance",
		src: "/customers/american.webp",
		width: 250,
		height: 103,
		maxDesktop: [184, 64],
	},
	{
		name: "Opella Health",
		src: "/customers/opella.webp",
		width: 601,
		height: 166,
		maxDesktop: [145, 52],
	},
	{
		name: "Goodwill Industries",
		src: "/customers/goodwill.webp",
		width: 506,
		height: 221,
		maxMobile: [140, 55],
		maxDesktop: [170, 64],
	},
	{
		name: "Bandwidth",
		src: "/customers/bandwidth.webp",
		width: 757,
		height: 160,
		maxDesktop: [197, 48],
	},
	{
		name: "Group-IB",
		src: "/customers/groupib.webp",
		width: 1200,
		height: 235,
		maxDesktop: [193, 48],
	},
	{
		name: "CreatorIQ",
		src: "/customers/creatoriq.webp",
		width: 675,
		height: 146,
		maxDesktop: [181, 51],
	},
	{
		name: "Nihon Kohden",
		src: "/customers/nihon.webp",
		width: 678,
		height: 88,
		maxDesktop: [190, 55],
	},
];

const MAX_MOBILE = [154, 41];

const fitWidth = (
	{ width, height }: { width: number; height: number },
	[maxWidth, maxHeight]: number[],
) => `${Math.round(Math.min(maxWidth, (maxHeight * width) / height))}px`;

function LogoGroup({ duplicate = false }: { duplicate?: boolean }) {
	return (
		<ul
			aria-hidden={duplicate || undefined}
			className={clsx(
				"flex shrink-0 animate-marquee items-center [gap:var(--gap)]",
				"group-hover:[animation-play-state:paused] motion-reduce:animate-none",
				duplicate && "motion-reduce:hidden",
			)}
		>
			{logos.map((logo) => (
				<li
					key={logo.name}
					style={
						{
							"--logo": fitWidth(logo, logo.maxMobile ?? MAX_MOBILE),
							"--logo-sm": fitWidth(logo, logo.maxDesktop),
						} as CSSProperties
					}
					className="flex h-[67px] w-[var(--logo)] shrink-0 items-center opacity-60 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0 sm:h-[76px] sm:w-[var(--logo-sm)]"
				>
					<Image
						src={logo.src}
						alt={duplicate ? "" : logo.name}
						width={logo.width}
						height={logo.height}
						loading="eager"
						className="block h-auto w-full"
					/>
				</li>
			))}
		</ul>
	);
}

export function CustomerLogos() {
	return (
		<section
			ref={pauseOffscreen}
			aria-label="Trusted by teams"
			className="border-t border-border bg-background"
		>
			<Frame marks className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
				<p
					className={clsx(
						"flex items-center justify-center border-border pt-6 text-center text-sm leading-relaxed text-muted-foreground lg:justify-start lg:border-r lg:py-6 lg:text-left",
						INSET,
					)}
				>
					<span className="text-balance lg:text-pretty">
						Trusted by{" "}
						<strong className="font-medium text-foreground">
							1,500+ teams
						</strong>
						, from solo devs to global enterprises.
					</span>
				</p>
				<div className="group relative flex min-w-0 overflow-hidden py-4 [--duration:47s] [--gap:56px] [gap:var(--gap)] motion-reduce:overflow-x-auto sm:py-5 sm:[--duration:54s] sm:[--gap:72px]">
					<LogoGroup />
					<LogoGroup duplicate />
					<div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent motion-reduce:hidden sm:w-20" />
					<div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent motion-reduce:hidden sm:w-20" />
				</div>
			</Frame>
		</section>
	);
}

/** Static grid of customer logos, for pages where a marquee is too loud. */
export function CustomerLogoGrid({
	className,
	limit = 8,
}: {
	className?: string;
	limit?: number;
}) {
	return (
		<div className={clsx("flex flex-col gap-4", className)}>
			<p className="text-sm text-muted-foreground">
				Trusted by{" "}
				<strong className="font-medium text-foreground">1,500+ teams</strong>,
				including
			</p>
			<div className="overflow-hidden rounded-xl border border-border">
				<ul className="-mb-px -mr-px grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
					{logos.slice(0, limit).map((logo) => (
						<li
							key={logo.name}
							className="flex h-16 items-center justify-center border-b border-r border-border px-4 opacity-60 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
						>
							<Image
								src={logo.src}
								alt={logo.name}
								width={logo.width}
								height={logo.height}
								sizes="160px"
								className="block h-auto max-h-6 w-auto max-w-[84px] object-contain sm:max-h-7"
							/>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
