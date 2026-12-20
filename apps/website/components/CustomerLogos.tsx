import Image from "@/components/ui/image";
import clsx from "clsx";

const logos = [
	{
		name: "VNG Corporation",
		src: "/customers/vng.webp",
		width: 893,
		height: 360,
		size: "sm:max-h-[53px] sm:max-w-[97px]",
	},
	{
		name: "Kameda Medical Center",
		src: "/customers/kameda.webp",
		width: 706,
		height: 360,
		size: "sm:max-h-[67px] sm:max-w-[175px]",
	},
	{
		name: "iFood",
		src: "/customers/ifood.webp",
		width: 681,
		height: 360,
		size: "sm:max-h-[55px] sm:max-w-[115px]",
	},
	{
		name: "American Credit Acceptance",
		src: "/customers/american.webp",
		width: 250,
		height: 103,
		size: "sm:max-h-[64px] sm:max-w-[184px]",
	},
	{
		name: "Opella Health",
		src: "/customers/opella.webp",
		width: 601,
		height: 166,
		size: "sm:max-h-[52px] sm:max-w-[145px]",
	},
	{
		name: "Goodwill Industries",
		src: "/customers/goodwill.webp",
		width: 506,
		height: 221,
		size: "max-h-[55px] max-w-[140px] sm:max-h-[64px] sm:max-w-[170px]",
		item: "min-w-[142px] sm:min-w-[170px]",
	},
	{
		name: "Bandwidth",
		src: "/customers/bandwidth.webp",
		width: 757,
		height: 160,
		size: "sm:max-h-[48px] sm:max-w-[197px]",
	},
	{
		name: "Group-IB",
		src: "/customers/groupib.webp",
		width: 1200,
		height: 235,
		size: "sm:max-h-[48px] sm:max-w-[193px]",
	},
	{
		name: "CreatorIQ",
		src: "/customers/creatoriq.webp",
		width: 675,
		height: 146,
		size: "sm:max-h-[51px] sm:max-w-[181px]",
	},
	{
		name: "Nihon Kohden",
		src: "/customers/nihon.webp",
		width: 678,
		height: 88,
		size: "sm:max-h-[55px] sm:max-w-[190px]",
	},
];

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
					className={clsx(
						"flex h-[67px] min-w-[105px] max-w-[230px] shrink-0 items-center justify-center opacity-60 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 sm:h-[76px] sm:min-w-[130px]",
						logo.item,
					)}
				>
					<Image
						src={logo.src}
						alt={duplicate ? "" : logo.name}
						width={logo.width}
						height={logo.height}
						sizes="200px"
						className={clsx(
							"block h-auto max-h-[41px] w-auto max-w-[154px] object-contain",
							logo.size,
						)}
					/>
				</li>
			))}
		</ul>
	);
}

export function CustomerLogos({ className }: { className?: string }) {
	return (
		<section
			aria-label="Trusted by teams"
			className={clsx(
				"relative w-full overflow-hidden border-y border-border bg-background py-8 sm:py-10",
				className,
			)}
		>
			<div className="mx-auto max-w-[1440px]">
				<p className="mx-auto mb-5 max-w-[360px] px-[18px] text-center text-[13px] leading-normal text-muted-foreground sm:mb-7 sm:max-w-none sm:text-sm">
					Trusted by{" "}
					<strong className="font-medium text-foreground">1,500+ teams</strong>,
					from solo devs to global enterprises.
				</p>
				<div className="group relative flex w-full overflow-hidden [--duration:47s] [--gap:43px] [gap:var(--gap)] motion-reduce:overflow-x-auto sm:[--duration:54s] sm:[--gap:74px]">
					<LogoGroup />
					<LogoGroup duplicate />
					<div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[clamp(38px,7vw,125px)] bg-gradient-to-r from-background to-transparent motion-reduce:hidden" />
					<div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[clamp(38px,7vw,125px)] bg-gradient-to-l from-background to-transparent motion-reduce:hidden" />
				</div>
			</div>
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
			<ul className="grid grid-cols-2 border-l border-t border-[#1a1a1a] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
				{logos.slice(0, limit).map((logo) => (
					<li
						key={logo.name}
						className="flex h-16 items-center justify-center border-b border-r border-[#1a1a1a] px-4 opacity-60 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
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
	);
}
