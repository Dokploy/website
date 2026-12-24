import { FRAMEWORKS } from "./framework-icons";

const SHOWN = [
	"Next.js",
	"React",
	"Vue",
	"Nuxt",
	"Svelte",
	"Astro",
	"Angular",
	"Node.js",
	"Bun",
	"Python",
	"Django",
	"Laravel",
	"Ruby on Rails",
	"Go",
	"Rust",
	"Spring",
	".NET",
	"Elixir",
];

export function FrameworkLogos() {
	const items = FRAMEWORKS.filter((fw) => SHOWN.includes(fw.name));
	return (
		<div className="mt-3 flex flex-col gap-2.5">
			<span className="text-[13px] text-muted-foreground">
				Any language or framework
			</span>
			<ul
				className="flex flex-wrap gap-1.5"
				aria-label="Examples of frameworks you can deploy"
			>
				{items.map((fw) => (
					<li
						key={fw.name}
						title={fw.name}
						style={{ "--brand": fw.color } as React.CSSProperties}
						className="flex size-9 items-center justify-center border border-white/10 text-neutral-400 transition-colors hover:border-[color-mix(in_srgb,var(--brand)_45%,transparent)] hover:text-[var(--brand)]"
					>
						<svg
							role="img"
							aria-label={fw.name}
							viewBox="0 0 24 24"
							className="size-4 fill-current"
						>
							<path d={fw.path} />
						</svg>
					</li>
				))}
			</ul>
		</div>
	);
}
