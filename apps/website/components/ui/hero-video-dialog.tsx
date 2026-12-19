"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play, XIcon } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type AnimationStyle =
	| "from-bottom"
	| "from-center"
	| "from-top"
	| "from-left"
	| "from-right"
	| "fade"
	| "top-in-bottom-out"
	| "left-in-right-out";

interface HeroVideoProps {
	animationStyle?: AnimationStyle;
	videoSrc: string;
	thumbnailSrc?: string;
	thumbnailAlt?: string;
	/** "button" renders a compact trigger instead of a thumbnail. */
	variant?: "thumbnail" | "button";
	className?: string;
}

const animationVariants = {
	"from-bottom": {
		initial: { y: "100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "100%", opacity: 0 },
	},
	"from-center": {
		initial: { scale: 0.5, opacity: 0 },
		animate: { scale: 1, opacity: 1 },
		exit: { scale: 0.5, opacity: 0 },
	},
	"from-top": {
		initial: { y: "-100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "-100%", opacity: 0 },
	},
	"from-left": {
		initial: { x: "-100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "-100%", opacity: 0 },
	},
	"from-right": {
		initial: { x: "100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "100%", opacity: 0 },
	},
	fade: {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
	},
	"top-in-bottom-out": {
		initial: { y: "-100%", opacity: 0 },
		animate: { y: 0, opacity: 1 },
		exit: { y: "100%", opacity: 0 },
	},
	"left-in-right-out": {
		initial: { x: "-100%", opacity: 0 },
		animate: { x: 0, opacity: 1 },
		exit: { x: "100%", opacity: 0 },
	},
};

export default function HeroVideoDialog({
	animationStyle = "from-center",
	videoSrc,
	thumbnailSrc,
	thumbnailAlt = "Video thumbnail",
	variant = "thumbnail",
	className,
}: HeroVideoProps) {
	const [isVideoOpen, setIsVideoOpen] = useState(false);
	const selectedAnimation = animationVariants[animationStyle];

	return (
		<div className={cn("relative", className)}>
			{variant === "button" ? (
				<button
					type="button"
					onClick={() => setIsVideoOpen(true)}
					className="group ml-auto flex h-6 sm:ml-0 items-center gap-1.5 whitespace-nowrap border border-border bg-background pl-1 pr-2 text-[11px] font-medium text-muted-foreground transition-colors hover:border-input hover:text-foreground"
				>
					<span className="flex size-4 items-center justify-center rounded-full bg-foreground">
						<Play className="ml-px size-2 fill-background text-background" />
					</span>
					Watch the demo
				</button>
			) : (
				<div
					className="group relative cursor-pointer"
					onClick={() => setIsVideoOpen(true)}
				>
					<img
						src={thumbnailSrc}
						alt={thumbnailAlt}
						width={1920}
						height={1080}
						className="w-full transition-all duration-300 ease-out group-hover:brightness-[0.7]"
					/>
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/60 py-2 pl-2 pr-4 text-sm font-medium text-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-200 ease-out group-hover:scale-[1.04] group-hover:bg-black/75">
							<div
								className={
									"flex size-7 items-center justify-center rounded-full bg-white"
								}
							>
								<Play
									className="ml-0.5 size-3.5 fill-black text-black"
									style={{
										filter:
											"drop-shadow(0 4px 3px rgb(0 0 0 / 0.07)) drop-shadow(0 2px 2px rgb(0 0 0 / 0.06))",
									}}
								/>
							</div>
							Watch the demo
						</div>
					</div>
				</div>
			)}
			<AnimatePresence>
				{isVideoOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						onClick={() => setIsVideoOpen(false)}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
					>
						<motion.div
							{...selectedAnimation}
							transition={{
								type: "spring",
								damping: 30,
								stiffness: 300,
							}}
							className="relative mx-4 aspect-video w-full max-w-4xl md:mx-0"
						>
							<motion.button className="absolute -top-12 right-0 rounded-md border border-border bg-card p-1.5 text-muted-foreground transition-colors hover:text-foreground">
								<XIcon className="size-4" />
							</motion.button>
							<div className="relative isolate z-[1] size-full overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]">
								{/* biome-ignore lint/a11y/useIframeTitle: <explanation> */}
								<iframe
									src={videoSrc}
									className="size-full"
									allowFullScreen
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								/>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
