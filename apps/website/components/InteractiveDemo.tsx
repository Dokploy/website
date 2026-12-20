"use client";

import { cn } from "@/lib/utils";
import {
	ArrowLeft,
	ArrowRight,
	Check,
	Copy,
	Play,
	RotateCcw,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from "./ui/dialog";

// Screenshots of the real Dokploy UI (demo data) in /public/demo. Hotspots are
// the clickable element's box, in percent of the screenshot.
type Step = {
	title: string;
	text: string;
	hotspot: { x: number; y: number; w: number; h: number };
};

const STEPS: Step[] = [
	{
		title: "Create a project",
		text: "A project groups the apps, databases and environments of one product. Start with Create Project.",
		hotspot: { x: 80.19, y: 16.54, w: 9.47, h: 4.44 },
	},
	{
		title: "Add a service",
		text: "Add an application from Git, a database, a Docker Compose stack or a one-click template.",
		hotspot: { x: 83.06, y: 17.11, w: 14.5, h: 3.11 },
	},
	{
		title: "Connect your repository",
		text: "Use GitHub, GitLab, Bitbucket, Gitea or any Git URL. With Autodeploy on, every push to the branch deploys.",
		hotspot: { x: 41.16, y: 42.44, w: 46.77, h: 6.89 },
	},
	{
		title: "Choose how to build",
		text: "Nixpacks detects your stack. You can also use Railpack, a Dockerfile, Heroku or Paketo buildpacks, or a static build.",
		hotspot: { x: 42.48, y: 44.5, w: 18, h: 4.44 },
	},
	{
		title: "Deploy",
		text: "One click builds and starts the app. Every deployment keeps its logs and commit, so you can see what changed.",
		hotspot: { x: 87.54, y: 9, w: 5.08, h: 3.56 },
	},
	{
		title: "Add a domain with HTTPS",
		text: "Point a domain at your server and Dokploy gets a Let's Encrypt certificate for it.",
		hotspot: { x: 42.54, y: 42.67, w: 44.02, h: 6.89 },
	},
	{
		title: "Back up your database",
		text: "Schedule database backups to any S3-compatible storage and restore them in one click.",
		hotspot: { x: 91.12, y: 24.17, w: 6.82, h: 3.11 },
	},
	{
		title: "Watch your servers",
		text: "CPU, memory, disk and network for every server, local or remote, in one dashboard.",
		hotspot: { x: 18.29, y: 52.3, w: 39.13, h: 26.44 },
	},
];

const INSTALL_COMMAND = "curl -sSL https://dokploy.com/install.sh | sh";
const VIDEO_URL = "https://www.youtube.com/watch?v=x2s_Y5ON-ms";
const image = (i: number) => `/demo/step-${i + 1}.webp`;

function DemoTour() {
	// STEPS.length is the closing screen
	const [index, setIndex] = useState(0);
	const [copied, setCopied] = useState(false);
	const done = index === STEPS.length;
	const step = STEPS[Math.min(index, STEPS.length - 1)];

	const next = useCallback(
		() => setIndex((i) => Math.min(i + 1, STEPS.length)),
		[],
	);
	const back = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "ArrowRight") next();
			if (e.key === "ArrowLeft") back();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [next, back]);

	// Warm the next screenshot so the click feels instant.
	useEffect(() => {
		if (index + 1 < STEPS.length) new Image().src = image(index + 1);
	}, [index]);

	return (
		<div className="flex flex-col">
			<div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
				<img
					key={index}
					src={image(Math.min(index, STEPS.length - 1))}
					alt={`Dokploy: ${step.title}`}
					width={1600}
					height={900}
					className={cn(
						"absolute inset-0 size-full object-cover animate-in fade-in-0 duration-300",
						done && "scale-[1.02] opacity-30 blur-[2px]",
					)}
				/>

				{!done && (
					<button
						type="button"
						onClick={next}
						aria-label={`Next: ${STEPS[index + 1]?.title ?? "finish"}`}
						className="group absolute rounded-md outline-none"
						style={{
							left: `${step.hotspot.x}%`,
							top: `${step.hotspot.y}%`,
							width: `${step.hotspot.w}%`,
							height: `${step.hotspot.h}%`,
						}}
					>
						<span className="absolute -inset-1 rounded-md border-2 border-sky-400 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)] transition-colors group-hover:border-sky-300 group-focus-visible:border-white" />
						<span className="absolute -inset-1 animate-pulse rounded-md shadow-[0_0_0_4px_rgba(56,189,248,0.35),0_0_24px_4px_rgba(56,189,248,0.45)] [animation-duration:1.4s]" />
					</button>
				)}

				{done && (
					<div className="absolute inset-0 flex items-center justify-center p-4">
						<div className="flex w-full max-w-md flex-col items-center gap-4 border border-border bg-background/95 p-6 text-center shadow-2xl sm:p-8">
							<span className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
								That's the whole flow
							</span>
							<p className="text-2xl font-medium tracking-[-0.03em] text-foreground">
								Deploy yours in minutes
							</p>
							<a
								href="https://app.dokploy.com/register"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-foreground px-5 text-sm font-semibold text-background transition-colors hover:bg-neutral-300"
							>
								Get started with Dokploy Cloud
								<ArrowRight className="size-4" />
							</a>
							<div className="flex w-full items-center gap-2 rounded-lg border border-border bg-card py-1.5 pl-3 pr-1.5 text-left font-mono text-xs text-neutral-300">
								<code className="flex-1 truncate">{INSTALL_COMMAND}</code>
								<button
									type="button"
									aria-label="Copy install command"
									onClick={() =>
										navigator.clipboard
											.writeText(INSTALL_COMMAND)
											.then(() => setCopied(true))
											.catch(() => setCopied(false))
									}
									className="grid size-7 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground"
								>
									{copied ? (
										<Check className="size-3.5" />
									) : (
										<Copy className="size-3.5" />
									)}
								</button>
							</div>
							<span className="text-xs text-muted-foreground">
								or self-host it for free on your own server
							</span>
						</div>
					</div>
				)}
			</div>

			<div className="flex flex-col gap-4 border-t border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div className="min-w-0" aria-live="polite">
					{done ? (
						<>
							<DialogTitle className="text-[15px] font-medium text-foreground">
								Ready to try it?
							</DialogTitle>
							<DialogDescription className="text-sm text-muted-foreground">
								Prefer a video?{" "}
								<a
									href={VIDEO_URL}
									target="_blank"
									rel="noopener noreferrer"
									className="underline underline-offset-2 hover:text-foreground"
								>
									Watch it on YouTube
								</a>
								.
							</DialogDescription>
						</>
					) : (
						<>
							<DialogTitle className="flex items-center gap-2 text-[15px] font-medium text-foreground">
								<span className="font-mono text-xs text-sky-400">
									{index + 1}/{STEPS.length}
								</span>
								{step.title}
							</DialogTitle>
							<DialogDescription className="mt-0.5 text-sm text-muted-foreground">
								{step.text}{" "}
								<span className="text-neutral-500 max-sm:hidden">
									Click the highlighted area to continue.
								</span>
							</DialogDescription>
						</>
					)}
				</div>
				<div className="flex shrink-0 items-center gap-2">
					<div className="mr-2 flex gap-1" aria-hidden>
						{STEPS.map((s, i) => (
							<span
								key={s.title}
								className={cn(
									"h-1 w-4 rounded-full transition-colors",
									i <= index ? "bg-sky-400" : "bg-neutral-800",
								)}
							/>
						))}
					</div>
					<button
						type="button"
						onClick={back}
						disabled={index === 0}
						aria-label="Previous step"
						className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
					>
						<ArrowLeft className="size-4" />
					</button>
					{done ? (
						<button
							type="button"
							onClick={() => setIndex(0)}
							className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm text-foreground hover:bg-neutral-900"
						>
							<RotateCcw className="size-3.5" />
							Restart
						</button>
					) : (
						<button
							type="button"
							onClick={next}
							className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3.5 text-sm font-medium text-background transition-colors hover:bg-neutral-300"
						>
							{index === STEPS.length - 1 ? "Finish" : "Next"}
							<ArrowRight className="size-3.5" />
						</button>
					)}
				</div>
			</div>
		</div>
	);
}

export function InteractiveDemo() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					type="button"
					className="group ml-auto flex h-6 items-center gap-1.5 whitespace-nowrap border border-border bg-background pl-1 pr-2 text-[11px] font-medium text-muted-foreground transition-colors hover:border-input hover:text-foreground sm:ml-0"
				>
					<span className="flex size-4 items-center justify-center rounded-full bg-foreground">
						<Play className="ml-px size-2 fill-background text-background" />
					</span>
					Try the demo
				</button>
			</DialogTrigger>
			<DialogContent className="max-w-[min(1200px,calc(100vw-2rem))] gap-0 overflow-hidden rounded-xl border-border bg-background p-0 sm:rounded-xl [&>button:last-child]:right-3 [&>button:last-child]:top-3 [&>button:last-child]:z-10 [&>button:last-child]:rounded-md [&>button:last-child]:bg-black/70 [&>button:last-child]:p-1.5">
				<DemoTour />
			</DialogContent>
		</Dialog>
	);
}
