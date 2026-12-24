"use client";

import { type ReactNode, useState } from "react";

type VideoProps = {
	/** YouTube video id, e.g. `ELkPcuO5ebo`. */
	id: string;
	title: string;
	channel: string;
	duration?: string;
	/** Language tag shown on the card, e.g. `ES`. Omit for English. */
	lang?: string;
};

/**
 * A YouTube video card that only loads the player when clicked, so a page with
 * many videos stays fast. Uses youtube-nocookie.com for the player.
 */
export function Video({ id, title, channel, duration, lang }: VideoProps) {
	const [playing, setPlaying] = useState(false);

	return (
		<div className="not-prose group flex flex-col overflow-hidden rounded-lg border border-fd-border bg-fd-card transition-colors hover:border-fd-foreground/20">
			<div className="relative aspect-video w-full overflow-hidden bg-black">
				{playing ? (
					<iframe
						className="absolute inset-0 h-full w-full"
						src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
						title={title}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
						referrerPolicy="strict-origin-when-cross-origin"
						allowFullScreen
					/>
				) : (
					<button
						type="button"
						onClick={() => setPlaying(true)}
						className="absolute inset-0 h-full w-full cursor-pointer"
						aria-label={`Play: ${title}`}
					>
						<img
							src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
							alt=""
							loading="lazy"
							decoding="async"
							className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
						/>
						<span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
						<span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 backdrop-blur transition group-hover:scale-110 group-hover:bg-black/80">
							<svg
								viewBox="0 0 24 24"
								className="ml-0.5 size-5 fill-white"
								aria-hidden="true"
							>
								<path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
							</svg>
						</span>
						{duration ? (
							<span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[11px] text-white">
								{duration}
							</span>
						) : null}
						{lang ? (
							<span className="absolute left-2 top-2 rounded border border-white/15 bg-black/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
								{lang}
							</span>
						) : null}
					</button>
				)}
			</div>
			<div className="flex flex-1 flex-col gap-1 p-3">
				<a
					href={`https://www.youtube.com/watch?v=${id}`}
					target="_blank"
					rel="noreferrer"
					className="line-clamp-2 text-sm font-medium leading-snug text-fd-foreground hover:underline"
				>
					{title}
				</a>
				<span className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">
					{channel}
				</span>
			</div>
		</div>
	);
}

/** Responsive grid for `<Video />` cards. */
export function VideoGrid({ children }: { children: ReactNode }) {
	return (
		<div className="not-prose my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
			{children}
		</div>
	);
}
