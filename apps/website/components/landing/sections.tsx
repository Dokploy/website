"use client";

import Link from "@/components/ui/link";
import clsx from "clsx";
import {
	Code2,
	MousePointer2,
	Plug,
	RotateCw,
	SquareTerminal,
} from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { FrameworkLogos } from "./framework-logos";
import { Eyebrow, SectionBg } from "./primitives";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Split({
	id,
	accent,
	bg,
	reverse,
	text,
	visual,
}: {
	id?: string;
	accent: string;
	bg: ReactNode;
	reverse?: boolean;
	text: ReactNode;
	visual: ReactNode;
}) {
	return (
		<section
			id={id}
			className="relative overflow-hidden border-t border-border px-4 py-24 sm:px-8 sm:py-28"
			style={{ "--a": accent } as CSSProperties}
		>
			{bg}
			<div
				className={clsx(
					"relative z-[1] mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-2",
				)}
			>
				<div className={clsx("min-w-0", reverse && "lg:order-2")}>{text}</div>
				<div className={clsx("min-w-0", reverse && "lg:order-1")}>{visual}</div>
			</div>
		</section>
	);
}

function SplitText({
	index,
	label,
	accent,
	title,
	description,
	points,
	footer,
}: {
	index: string;
	label: string;
	accent: string;
	title: ReactNode;
	description: string;
	points: [string, string][];
	footer?: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-5">
			<Eyebrow index={index} label={label} accent={accent} />
			<h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]">
				{title}
			</h2>
			<p className="max-w-[480px] text-lg leading-relaxed text-muted-foreground">
				{description}
			</p>
			<div className="mt-3 grid grid-cols-2 gap-6">
				{points.map(([t, d]) => (
					<div key={t}>
						<div className="text-[15px] font-semibold text-foreground">{t}</div>
						<div className="mt-1 text-sm leading-normal text-muted-foreground">
							{d}
						</div>
					</div>
				))}
			</div>
			{footer}
		</div>
	);
}

function AlternativeTo({
	items,
}: {
	items: { label: string; href?: string }[];
}) {
	return (
		<div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground">
			Alternative to
			{items.map((item) =>
				item.href ? (
					<Link
						key={item.label}
						href={item.href}
						className="border border-white/10 px-2.5 py-1 text-neutral-300 transition-colors hover:border-white/25 hover:text-foreground"
					>
						{item.label}
					</Link>
				) : (
					<span
						key={item.label}
						className="border border-white/10 px-2.5 py-1 text-neutral-300"
					>
						{item.label}
					</span>
				),
			)}
		</div>
	);
}

const MONO = "font-mono";

/* ------------------------------------------------------------------ */
/* 01 Build and deploy                                                 */
/* ------------------------------------------------------------------ */

type Method = "Nixpacks" | "Dockerfile" | "Buildpacks";

function depLines(method: Method): [string, string?][] {
	const mid: Record<Method, string[]> = {
		Nixpacks: [
			"Detected Node.js — building with Nixpacks",
			"Installing dependencies",
			"Running build script",
		],
		Dockerfile: [
			"Building image from ./Dockerfile",
			"Step 4/9 : RUN pnpm install --frozen-lockfile",
			'Step 9/9 : CMD ["node", "server.js"]',
		],
		Buildpacks: [
			"Detecting buildpacks: heroku/nodejs",
			"Restoring cache layers",
			"Exporting image",
		],
	};
	return [
		["Cloning repository main@a1c9e3f"],
		...mid[method].map((t) => [t] as [string]),
		["Build completed in 41s"],
		["Starting 2 replicas on server-fsn-1"],
		["Health check passed"],
		["Live at https://app.example.com", "text-green-400"],
	];
}

const SECS = [1, 3, 9, 41, 82, 84, 89, 90];
const ts = (k: number) => {
	const t = SECS[Math.min(k, SECS.length - 1)];
	return `12:${String(4 + Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

function DeployCard() {
	const [method, setMethod] = useState<Method>("Nixpacks");
	const [step, setStep] = useState(0);
	const all = depLines(method);
	const done = step >= all.length;

	useEffect(() => {
		if (done) {
			const t = setTimeout(() => setStep(0), 5000);
			return () => clearTimeout(t);
		}
		const t = setTimeout(() => setStep((s) => s + 1), 650);
		return () => clearTimeout(t);
	}, [step, done]);

	const restart = (m?: Method) => {
		if (m) setMethod(m);
		setStep(0);
	};

	return (
		<div className="overflow-hidden border border-border bg-[#0a0a0a]">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1a1a1a] py-3 pl-[18px] pr-3.5">
				<div className="flex items-center gap-3">
					<div className="text-sm font-semibold">Deployment · web</div>
					<span className="inline-flex items-center gap-1.5 px-2.5 py-[3px] text-xs font-medium text-foreground shadow-[inset_0_0_0_1px_#262626]">
						<span
							className={clsx(
								"size-1.5 rounded-full",
								done ? "bg-[#00c950]" : "lp-pulse bg-[#efb100]",
							)}
						/>
						{done ? "Done" : step === 0 ? "Queued" : "Building"}
					</span>
				</div>
				<div className="flex items-center gap-1.5">
					<div
						role="group"
						aria-label="Build method"
						className="inline-flex border border-border p-[3px]"
					>
						{(["Nixpacks", "Dockerfile", "Buildpacks"] as Method[]).map((m) => (
							<button
								key={m}
								type="button"
								aria-pressed={m === method}
								onClick={() => restart(m)}
								className={clsx(
									MONO,
									"h-7 px-2.5 text-[11px] tracking-[0.04em] transition-colors",
									m === method
										? "bg-foreground text-background"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								{m}
							</button>
						))}
					</div>
					<button
						type="button"
						onClick={() => restart()}
						className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#333] px-3 text-[13px] font-medium transition-colors hover:border-white/25 hover:bg-neutral-900"
					>
						<RotateCw className="size-3.5" />
						Redeploy
					</button>
				</div>
			</div>
			<div className="h-0.5 bg-[#111]">
				<div
					className={clsx(
						"h-0.5 transition-[width] duration-500",
						done ? "bg-green-400" : "bg-foreground",
					)}
					style={{ width: `${Math.round((step / all.length) * 100)}%` }}
				/>
			</div>
			<div
				role="log"
				aria-live="polite"
				className={clsx(
					MONO,
					"flex h-[262px] flex-col justify-end overflow-hidden px-[18px] py-4 text-xs leading-[1.9] text-muted-foreground",
				)}
			>
				{all.slice(0, step).map(([t, cls], k) => (
					<div key={`${method}-${t}`} className={clsx("lp-logl truncate", cls)}>
						<span className="text-neutral-600">{ts(k)}</span> {t}
					</div>
				))}
				{!done && (
					<div>
						<span className="lp-blink inline-block h-[13px] w-[7px] bg-muted-foreground align-[-2px]" />
					</div>
				)}
			</div>
		</div>
	);
}

export function BuildDeploySection() {
	const accent = "#60a5fa";
	return (
		<Split
			accent={accent}
			bg={<SectionBg pattern="dots" accent={accent} />}
			text={
				<SplitText
					index="01"
					label="Build and deploy"
					accent={accent}
					title={
						<>
							Push code.
							<br />
							Get a running app.
						</>
					}
					description="Connect a repository and Dokploy builds it with Nixpacks, Heroku Buildpacks or your own Dockerfile — then routes traffic to it through Traefik."
					points={[
						["Any build method", "Nixpacks, Buildpacks or Dockerfile."],
						["Native Docker Compose", "Run multi-service stacks as one unit."],
						["Preview deployments", "A live URL for every pull request."],
						["Domains and SSL", "Certificates issued through Traefik."],
					]}
					footer={
						<>
							<FrameworkLogos />
							<AlternativeTo
								items={[
									{ label: "Heroku" },
									{ label: "Vercel", href: "/dokploy-vs-vercel" },
									{ label: "Render", href: "/dokploy-vs-render" },
								]}
							/>
						</>
					}
				/>
			}
			visual={<DeployCard />}
		/>
	);
}

/* ------------------------------------------------------------------ */
/* Cycling tabs (shared by Databases, Sandboxes and Integrations)      */
/* ------------------------------------------------------------------ */

function useCycle(count: number, ms: number) {
	const [active, setActive] = useState(0);
	const [paused, setPaused] = useState(false);
	const [cycle, setCycle] = useState(0);
	useEffect(() => {
		if (paused) return;
		const t = setTimeout(() => {
			setActive((a) => (a + 1) % count);
			setCycle((c) => c + 1);
		}, ms);
		return () => clearTimeout(t);
	}, [paused, cycle, count, ms]);
	const pick = (i: number) => {
		setActive(i);
		setCycle((c) => c + 1);
	};
	return { active, paused, setPaused, cycle, pick };
}

function CycleBar({
	cycle,
	ms,
	paused,
	accent,
	className,
}: {
	cycle: number;
	ms: number;
	paused: boolean;
	accent: string;
	className?: string;
}) {
	return (
		<span
			aria-hidden
			key={cycle}
			className={clsx(
				"lp-progress absolute inset-x-0 h-px origin-left",
				className ?? "bottom-0",
			)}
			style={{
				background: accent,
				animationDuration: `${ms}ms`,
				animationPlayState: paused ? "paused" : "running",
			}}
		/>
	);
}

function PanelHeader({
	title,
	badge,
	live,
}: {
	title: ReactNode;
	badge: string;
	live?: boolean;
}) {
	return (
		<div className="flex items-center justify-between gap-3 border-b border-[#1a1a1a] px-[18px] py-3.5">
			<span className="truncate text-sm font-medium">{title}</span>
			<span
				className={clsx(
					MONO,
					"inline-flex flex-none items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-muted-foreground",
				)}
			>
				<span
					className={clsx("size-1.5 rounded-full", live && "lp-pulse")}
					style={{ background: live ? "#00c950" : "var(--a)" }}
				/>
				{badge}
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

const TPL_SCENE_MS = 7500;
const TPL_BASE = "https://templates.dokploy.com/blueprints";

type Tpl = { id: string; name: string; logo: string; tag: string };

const TPL_SCENES: { query: string; host: string; items: Tpl[] }[] = [
	{
		query: "ai",
		host: "n8n.example.com",
		items: [
			{ id: "n8n", name: "n8n", logo: "n8n.png", tag: "automation" },
			{
				id: "open-webui",
				name: "Open WebUI",
				logo: "open-webui.png",
				tag: "chat",
			},
			{ id: "dify", name: "Dify", logo: "logo.svg", tag: "llm" },
			{ id: "flowise", name: "Flowise", logo: "image.png", tag: "workflow" },
			{ id: "langflow", name: "Langflow", logo: "langflow.svg", tag: "ai" },
			{
				id: "windmill",
				name: "Windmill",
				logo: "windmill.svg",
				tag: "workflow",
			},
		],
	},
	{
		query: "analytics",
		host: "stats.example.com",
		items: [
			{
				id: "plausible",
				name: "Plausible",
				logo: "logo.svg",
				tag: "analytics",
			},
			{ id: "umami", name: "Umami", logo: "umami.png", tag: "analytics" },
			{ id: "posthog", name: "PostHog", logo: "posthog.svg", tag: "product" },
			{
				id: "metabase",
				name: "Metabase",
				logo: "metabase.png",
				tag: "dashboard",
			},
			{
				id: "formbricks",
				name: "Formbricks",
				logo: "formbricks.png",
				tag: "forms",
			},
			{
				id: "grafana",
				name: "Grafana",
				logo: "grafana.svg",
				tag: "monitoring",
			},
		],
	},
	{
		query: "cms",
		host: "blog.example.com",
		items: [
			{ id: "ghost", name: "Ghost", logo: "ghost.jpeg", tag: "cms" },
			{ id: "strapi", name: "Strapi", logo: "strapi.svg", tag: "headless" },
			{ id: "directus", name: "Directus", logo: "directus.jpg", tag: "cms" },
			{ id: "outline", name: "Outline", logo: "outline.png", tag: "docs" },
			{
				id: "supabase",
				name: "Supabase",
				logo: "supabase.svg",
				tag: "backend",
			},
			{
				id: "pocketbase",
				name: "PocketBase",
				logo: "logo.svg",
				tag: "backend",
			},
		],
	},
];

function useElapsed(resetKey: number, paused: boolean) {
	const [ms, setMs] = useState(0);
	useEffect(() => {
		setMs(0);
	}, [resetKey]);
	useEffect(() => {
		if (paused) return;
		const iv = setInterval(() => setMs((m) => m + 100), 100);
		return () => clearInterval(iv);
	}, [paused]);
	return ms;
}

export function TemplatesSection({ index }: { index: string }) {
	const accent = "#38bdf8";
	const { active, paused, setPaused, cycle, pick } = useCycle(
		TPL_SCENES.length,
		TPL_SCENE_MS,
	);
	const scene = TPL_SCENES[active];
	const t = useElapsed(cycle, paused);
	const typed = scene.query.slice(0, Math.floor(t / 110));
	const shown = typed.length === scene.query.length;
	const phase = t < 2600 ? "idle" : t < 4600 ? "deploying" : "live";
	const first = scene.items[0];

	return (
		<Split
			id="templates"
			accent={accent}
			bg={<SectionBg pattern="grid" accent={accent} reverse />}
			text={
				<SplitText
					index={index}
					label="Templates"
					accent={accent}
					title={
						<>
							700+ open source apps.
							<br />
							One click away.
						</>
					}
					description="Deploy tools like n8n, Supabase, Plausible or Open WebUI from the built-in template catalog. Each template is plain Docker Compose — read it, change it, own it."
					points={[
						["Ready to run", "Domains, volumes and env vars set up."],
						["Yours to edit", "Every template is a Docker Compose file."],
						[
							"Databases included",
							"PostgreSQL, MySQL, MongoDB, Redis and more.",
						],
						["Open source catalog", "Contribute your own on GitHub."],
					]}
					footer={
						<Link
							href="/templates"
							className="group mt-2 inline-flex w-fit items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-foreground"
						>
							Browse all templates
							<span className="transition-transform group-hover:translate-x-0.5">
								→
							</span>
						</Link>
					}
				/>
			}
			visual={
				<div
					className="flex flex-col border border-border bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(255,255,255,.06),0_40px_120px_-40px_rgba(56,189,248,.22)]"
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<div className="flex items-center gap-3 border-b border-[#1a1a1a] px-[18px] py-3">
						<span className="text-sm font-medium">Templates</span>
						<div
							className={clsx(
								MONO,
								"flex h-8 flex-1 items-center gap-2 bg-[#050505] px-3 text-[12.5px] shadow-[inset_0_0_0_1px_#262626]",
							)}
						>
							<span className="text-neutral-600">⌕</span>
							<span className="text-foreground">{typed}</span>
							{!shown && (
								<span className="lp-blink inline-block h-[13px] w-[6px] bg-muted-foreground" />
							)}
							<span className="ml-auto text-neutral-600">701</span>
						</div>
					</div>
					<div
						role="tablist"
						aria-label="Template categories"
						className={clsx(
							MONO,
							"flex gap-1.5 border-b border-[#1a1a1a] px-[18px] py-2.5 text-xs",
						)}
					>
						{TPL_SCENES.map((s, i) => {
							const on = i === active;
							return (
								<button
									key={s.query}
									type="button"
									role="tab"
									aria-selected={on}
									onClick={() => pick(i)}
									className={clsx(
										"relative overflow-hidden px-2.5 py-1 transition-colors",
										on
											? "bg-[#111] text-foreground shadow-[inset_0_0_0_1px_#333]"
											: "text-muted-foreground hover:text-neutral-300",
									)}
								>
									{s.query}
									{on && (
										<CycleBar
											cycle={cycle}
											ms={TPL_SCENE_MS}
											paused={paused}
											accent={accent}
										/>
									)}
								</button>
							);
						})}
					</div>
					<div className="grid min-h-[236px] grid-cols-2 gap-px bg-[#1a1a1a] sm:grid-cols-3">
						{scene.items.map((tpl, i) => {
							const isFirst = i === 0;
							return (
								<div
									key={`${scene.query}-${tpl.id}`}
									className={clsx(
										"flex items-center gap-3 bg-[#0a0a0a] p-3.5 transition-opacity duration-300",
										shown ? "lp-fu opacity-100" : "opacity-0",
										isFirst && phase !== "idle" && "bg-[#0f0f0f]",
									)}
									style={{ animationDelay: `${i * 50}ms` }}
								>
									<img
										src={`${TPL_BASE}/${tpl.id}/${tpl.logo}`}
										alt=""
										width={32}
										height={32}
										loading="lazy"
										decoding="async"
										className="size-8 flex-none bg-white/[0.03] object-contain p-1 shadow-[inset_0_0_0_1px_#262626]"
									/>
									<div className="min-w-0 flex-1">
										<div className="truncate text-[13px] font-medium">
											{tpl.name}
										</div>
										<div
											className={clsx(
												MONO,
												"truncate text-[11px] text-neutral-500",
											)}
										>
											{tpl.tag}
										</div>
									</div>
									{isFirst && (
										<span
											className={clsx(
												MONO,
												"flex-none px-2 py-1 text-[10px] uppercase tracking-[0.08em] transition-colors",
												phase === "idle"
													? "text-neutral-400 shadow-[inset_0_0_0_1px_#333]"
													: "bg-foreground text-background",
											)}
										>
											Deploy
										</span>
									)}
								</div>
							);
						})}
					</div>
					<div
						className={clsx(
							MONO,
							"flex min-h-[46px] items-center gap-2.5 border-t border-[#1a1a1a] px-[18px] text-[12.5px]",
						)}
					>
						{phase === "idle" && (
							<span className="text-neutral-500">
								Pick a template to deploy it to your server.
							</span>
						)}
						{phase === "deploying" && (
							<span
								key="d"
								className="lp-logl flex w-full items-center gap-2.5"
							>
								<span style={{ color: accent }}>→</span>
								<span className="text-neutral-300">Deploying {first.name}</span>
								<span className="ml-auto text-neutral-500">
									pulling images · creating volumes
								</span>
							</span>
						)}
						{phase === "live" && (
							<span
								key="l"
								className="lp-logl flex w-full items-center gap-2.5"
							>
								<span className="text-green-400">✓</span>
								<span className="text-foreground">{first.name} is live</span>
								<span className="ml-auto text-foreground underline underline-offset-[3px]">
									https://{scene.host}
								</span>
							</span>
						)}
					</div>
				</div>
			}
		/>
	);
}

/* ------------------------------------------------------------------ */
/* Sandboxes                                                           */
/* ------------------------------------------------------------------ */

const SB_CYCLE_MS = 6500;
const SB_IDLE = 300;

const SANDBOX_RUNS: {
	template: string;
	file: string;
	cmd: string;
	out: string;
	ms: string;
}[] = [
	{
		template: "python",
		file: "/home/user/main.py",
		cmd: "python3 main.py",
		out: "[1, 1, 2, 3, 5, 8, 13, 21]",
		ms: "38 ms",
	},
	{
		template: "node",
		file: "/home/user/index.js",
		cmd: "node index.js",
		out: "{ ok: true, rows: 128 }",
		ms: "61 ms",
	},
	{
		template: "go",
		file: "/home/user/main.go",
		cmd: "go run main.go",
		out: "hello from go1.24",
		ms: "1.4 s",
	},
	{
		template: "bun",
		file: "/home/user/index.ts",
		cmd: "bun run index.ts",
		out: "✓ 24 tests passed",
		ms: "212 ms",
	},
];

function sandboxLines(r: (typeof SANDBOX_RUNS)[number]): Line[] {
	return [
		{ mark: "$", text: "sandbox.create", meta: `template: "${r.template}"` },
		{ mark: "✓", text: "sb_k2f9x running", meta: "isolated network" },
		{ mark: "$", text: "sandbox.writeFile", meta: r.file },
		{ mark: "$", text: "sandbox.exec", meta: r.cmd },
		{ mark: "→", text: "stdout", meta: r.out },
		{ mark: "✓", text: "exitCode 0", meta: r.ms },
	];
}

function IdleCountdown({ resetKey }: { resetKey: number }) {
	const [left, setLeft] = useState(SB_IDLE);
	useEffect(() => {
		setLeft(SB_IDLE);
		const iv = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
		return () => clearInterval(iv);
	}, [resetKey]);
	return (
		<>
			{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
		</>
	);
}

export function SandboxesSection({ index }: { index: string }) {
	const accent = "#fb923c";
	const { active, paused, setPaused, cycle, pick } = useCycle(
		SANDBOX_RUNS.length,
		SB_CYCLE_MS,
	);
	const run = SANDBOX_RUNS[active];
	return (
		<Split
			id="sandboxes"
			reverse
			accent={accent}
			bg={<SectionBg pattern="dots" accent={accent} />}
			text={
				<SplitText
					index={index}
					label="Sandboxes"
					accent={accent}
					title={
						<>
							Run untrusted code.
							<br />
							Throw it away.
						</>
					}
					description="Short-lived, isolated containers for AI agents, code interpreters and automations. Create one through the API, run commands, read and write files — it removes itself when you're done."
					points={[
						[
							"Isolated by default",
							"No network access, CPU and memory limits.",
						],
						["Expire on their own", "Inactivity timeout and a 24h hard limit."],
						["11 templates", "Python, Node.js, Go, Rust, Bun and more."],
						["Any server", "Run on Dokploy or a remote server."],
					]}
					footer={
						<Link
							href="https://docs.dokploy.com/docs/core/sandboxes"
							target="_blank"
							className="group mt-2 inline-flex w-fit items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-foreground"
						>
							Read the sandbox docs
							<span className="transition-transform group-hover:translate-x-0.5">
								→
							</span>
						</Link>
					}
				/>
			}
			visual={
				<div
					className="flex flex-col border border-border bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(255,255,255,.06),0_40px_120px_-40px_rgba(251,146,60,.25)]"
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<PanelHeader
						title={
							<>
								Sandbox · <span className={MONO}>agent-run-42</span>
							</>
						}
						badge="Running"
						live
					/>
					<div
						role="tablist"
						aria-label="Sandbox templates"
						className={clsx(
							MONO,
							"flex gap-1.5 border-b border-[#1a1a1a] px-[18px] py-3 text-xs",
						)}
					>
						{SANDBOX_RUNS.map((r, i) => {
							const on = i === active;
							return (
								<button
									key={r.template}
									type="button"
									role="tab"
									aria-selected={on}
									onClick={() => pick(i)}
									className={clsx(
										"relative overflow-hidden px-2.5 py-1 transition-colors",
										on
											? "bg-[#111] text-foreground shadow-[inset_0_0_0_1px_#333]"
											: "text-muted-foreground hover:text-neutral-300",
									)}
								>
									{r.template}
									{on && (
										<CycleBar
											cycle={cycle}
											ms={SB_CYCLE_MS}
											paused={paused}
											accent={accent}
										/>
									)}
								</button>
							);
						})}
						<span className="ml-auto self-center text-muted-foreground">
							+7 more
						</span>
					</div>
					<div key={run.template} className="lp-fu min-h-[244px]">
						<LinesPanel lines={sandboxLines(run)} />
					</div>
					<div
						className={clsx(
							MONO,
							"grid grid-cols-2 gap-px border-t border-[#1a1a1a] bg-[#1a1a1a] text-xs sm:grid-cols-4",
						)}
					>
						{[
							["CPU", "1 vCPU"],
							["Memory", "512 MB"],
							["Network", "Isolated"],
							["Idle timeout", null],
						].map(([k, v]) => (
							<div key={k} className="bg-[#0a0a0a] px-[18px] py-3">
								<div className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
									{k}
								</div>
								<div className="mt-1 text-foreground">
									{v ?? <IdleCountdown resetKey={cycle} />}
								</div>
							</div>
						))}
					</div>
				</div>
			}
		/>
	);
}

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */

const INT_CYCLE_MS = 7000;

type Integration = {
	key: string;
	name: string;
	text: string;
	install: string;
	repo: string;
	file: string;
	code: string;
};

const INTEGRATIONS: Integration[] = [
	{
		key: "terraform",
		name: "Terraform",
		text: "Projects, apps, databases and domains as code. OpenTofu works too.",
		install: "terraform init",
		repo: "Dokploy/terraform-provider-dokploy",
		file: "main.tf",
		code: `resource "dokploy_project" "shop" {
  name = "shop"
}

resource "dokploy_postgres" "db" {
  name           = "shop-db"
  environment_id = dokploy_project.shop.default_environment_id
  docker_image   = "postgres:18.1"
}

resource "dokploy_domain" "web" {
  application_id = dokploy_application.web.id
  host           = "shop.example.com"
  https          = true
}`,
	},
	{
		key: "pulumi",
		name: "Pulumi",
		text: "The same resources in TypeScript, Python, Go or .NET.",
		install: "npm install @dokploy/pulumi",
		repo: "Dokploy/pulumi-dokploy",
		file: "index.ts",
		code: `import * as dokploy from "@dokploy/pulumi";

const shop = new dokploy.Project("shop", { name: "shop" });

const db = new dokploy.Postgres("db", {
  name: "shop-db",
  environmentId: shop.defaultEnvironmentId,
  dockerImage: "postgres:18.1",
});

const web = new dokploy.Application("web", {
  name: "shop-web",
  environmentId: shop.defaultEnvironmentId,
  env: { DATABASE_URL: db.internalConnectionUrl },
});`,
	},
	{
		key: "sdk",
		name: "TypeScript SDK",
		text: "Typed client for the full API, generated from the OpenAPI spec.",
		install: "npm install @dokploy/sdk",
		repo: "Dokploy/sdk",
		file: "deploy.ts",
		code: `import { client, projectCreate, applicationCreate } from "@dokploy/sdk";

client.setConfig({
  baseUrl: "https://dokploy.example.com/api",
  headers: { "x-api-key": process.env.DOKPLOY_KEY },
});

const { data: project } = await projectCreate({
  body: { name: "shop" },
});

await applicationCreate({
  body: { name: "shop-web", projectId: project.projectId },
});`,
	},
	{
		key: "cli",
		name: "CLI",
		text: "Every API action from your terminal or CI, with JSON output.",
		install: "npm install -g @dokploy/cli",
		repo: "Dokploy/cli",
		file: "terminal",
		code: `$ dokploy auth -u https://dokploy.example.com -t $DOKPLOY_KEY
✓ Authenticated

$ dokploy project all
shop        3 services   production
analytics   2 services   production

$ dokploy application deploy --applicationId app_9f2k
✓ Deployment queued

$ dokploy postgres create --name shop-db --environmentId env_41c`,
	},
	{
		key: "mcp",
		name: "MCP server",
		text: "Built into Dokploy. Paste the URL, sign in, pick an organization.",
		install:
			"claude mcp add --transport http dokploy https://dokploy.example.com/api/mcp",
		repo: "Dokploy/dokploy",
		file: ".mcp.json",
		code: `// Built-in (OAuth, no API key)
{
  "mcpServers": {
    "dokploy": { "url": "https://dokploy.example.com/api/mcp" }
  }
}

// Standalone package (API key)
{
  "mcpServers": {
    "dokploy": {
      "command": "npx",
      "args": ["-y", "@dokploy/mcp"],
      "env": { "DOKPLOY_URL": "https://dokploy.example.com" }
    }
  }
}`,
	},
];

const KEYWORDS = /^(resource|import|from|const|await|new|true|false|\$)$/;

function CodeLine({ line }: { line: string }) {
	if (/^\s*\/\//.test(line))
		return <span className="text-neutral-600">{line}</span>;
	if (line.startsWith("✓"))
		return <span className="text-green-400">{line}</span>;
	const parts = line.split(/("[^"]*"|\b[\w$]+\b|\$)/);
	return (
		<>
			{parts.map((p, i) => {
				if (!p) return null;
				const k = i;
				if (p.startsWith('"'))
					return (
						<span key={k} className="text-[#7dd3fc]">
							{p}
						</span>
					);
				if (KEYWORDS.test(p))
					return (
						<span key={k} style={{ color: "var(--a)" }}>
							{p}
						</span>
					);
				return <span key={k}>{p}</span>;
			})}
		</>
	);
}

export function IntegrationsSection({ index }: { index: string }) {
	const accent = "#f472b6";
	const { active, paused, setPaused, cycle, pick } = useCycle(
		INTEGRATIONS.length,
		INT_CYCLE_MS,
	);
	const it = INTEGRATIONS[active];
	const lines = it.code.split("\n");
	return (
		<section
			id="integrations"
			className="relative overflow-hidden border-t border-border px-4 py-24 sm:px-8 sm:py-28"
			style={{ "--a": accent } as CSSProperties}
		>
			<SectionBg pattern="grid" accent={accent} />
			<div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-12">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<div className="flex max-w-[640px] flex-col gap-5">
						<Eyebrow index={index} label="Integrations" accent={accent} />
						<h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]">
							Dokploy as code.
							<br />
							In the tools you use.
						</h2>
						<p className="text-lg leading-relaxed text-muted-foreground">
							Everything in the dashboard is an API. Drive it from Terraform,
							Pulumi, TypeScript, your terminal or an AI agent — official and
							open source.
						</p>
					</div>
					<Link
						href="https://github.com/Dokploy"
						target="_blank"
						className="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#333] px-4 text-sm font-medium transition-colors hover:border-white/25 hover:bg-neutral-900"
					>
						View on GitHub
						<span className="transition-transform group-hover:translate-x-0.5">
							→
						</span>
					</Link>
				</div>
				<div
					className="grid gap-4 lg:grid-cols-[1fr_1.5fr]"
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<div
						role="tablist"
						aria-label="Integrations"
						className="flex min-w-0 flex-col gap-px border border-border bg-border"
					>
						{INTEGRATIONS.map((s, i) => {
							const on = i === active;
							return (
								<button
									key={s.key}
									type="button"
									role="tab"
									aria-selected={on}
									onClick={() => pick(i)}
									className={clsx(
										"relative flex flex-1 flex-col gap-1.5 overflow-hidden px-6 py-5 text-left transition-colors",
										on ? "bg-[#0a0a0a]" : "bg-background hover:bg-[#070707]",
									)}
								>
									<span
										className={clsx(
											"text-[15px] font-medium transition-colors",
											on ? "text-foreground" : "text-neutral-400",
										)}
									>
										{s.name}
									</span>
									<span
										className={clsx(
											"text-sm leading-normal transition-colors",
											on ? "text-muted-foreground" : "text-neutral-600",
										)}
									>
										{s.text}
									</span>
									{on && (
										<CycleBar
											cycle={cycle}
											ms={INT_CYCLE_MS}
											paused={paused}
											accent={accent}
										/>
									)}
								</button>
							);
						})}
					</div>
					<div className="flex min-w-0 flex-col border border-border bg-[#0a0a0a]">
						<div
							className={clsx(
								MONO,
								"flex items-center justify-between gap-3 border-b border-[#1a1a1a] px-[18px] py-3 text-xs",
							)}
						>
							<span className="text-foreground">{it.file}</span>
							<Link
								href={`https://github.com/${it.repo}`}
								target="_blank"
								className="truncate text-muted-foreground transition-colors hover:text-foreground"
							>
								github.com/{it.repo} ↗
							</Link>
						</div>
						<pre
							key={it.key}
							className={clsx(
								MONO,
								"lp-fu min-h-[360px] flex-1 overflow-x-auto p-[18px] text-[12.5px] leading-[1.7] text-neutral-300",
							)}
						>
							{lines.map((l, i) => (
								<div key={i} className="flex">
									<span className="w-8 flex-none select-none text-neutral-700">
										{i + 1}
									</span>
									<span className="whitespace-pre">
										<CodeLine line={l} />
									</span>
								</div>
							))}
						</pre>
						<div
							className={clsx(
								MONO,
								"flex items-center gap-2.5 border-t border-[#1a1a1a] px-[18px] py-3 text-xs",
							)}
						>
							<span style={{ color: accent }}>$</span>
							<span className="truncate text-neutral-300">{it.install}</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */
/* 06 Monitor and observe                                              */
/* ------------------------------------------------------------------ */

const POINTS = 60;
const MEM_LIMIT = 1024; // MB

// Seeded PRNG so the first render matches on server and client.
function mulberry32(seed: number) {
	let a = seed;
	return () => {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

type Metrics = { cpu: number[]; mem: number[]; burst: number };

/** One step of a believable container: idle CPU with noise and decaying bursts,
 *  memory that creeps up and drops on garbage collection. */
function step(m: Metrics, rnd: () => number): Metrics {
	const lc = m.cpu[m.cpu.length - 1];
	const lm = m.mem[m.mem.length - 1];
	let burst = m.burst * 0.72;
	if (rnd() < 0.045) burst += 30 + rnd() * 30;
	const base = 18 + (lc - 18) * 0.35;
	const cpu = Math.max(3, Math.min(96, base + (rnd() - 0.5) * 7 + burst * 0.6));
	const mem =
		lm > 470 && rnd() < 0.35
			? 372 + rnd() * 18
			: Math.min(MEM_LIMIT * 0.9, lm + 0.6 + rnd() * 3.2 + burst * 0.04);
	return {
		cpu: [...m.cpu.slice(1), cpu],
		mem: [...m.mem.slice(1), mem],
		burst,
	};
}

function seedMetrics(): Metrics {
	const rnd = mulberry32(7);
	let m: Metrics = {
		cpu: Array(POINTS).fill(18),
		mem: Array(POINTS).fill(392),
		burst: 0,
	};
	for (let i = 0; i < POINTS; i++) m = step(m, rnd);
	return m;
}

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smoothPath(pts: [number, number][]) {
	let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
	for (let i = 0; i < pts.length - 1; i++) {
		const p0 = pts[i - 1] ?? pts[i];
		const p1 = pts[i];
		const p2 = pts[i + 1];
		const p3 = pts[i + 2] ?? p2;
		const c1x = p1[0] + (p2[0] - p0[0]) / 6;
		const c1y = p1[1] + (p2[1] - p0[1]) / 6;
		const c2x = p2[0] - (p3[0] - p1[0]) / 6;
		const c2y = p2[1] - (p3[1] - p1[1]) / 6;
		d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
	}
	return d;
}

const W = 300;
const H = 110;

function MetricChart({
	label,
	service,
	color,
	values,
	max,
	ticks,
	tickLabel,
	value,
	sub,
	gid,
}: {
	label: string;
	service: string;
	color: string;
	values: number[];
	max: number;
	ticks: number[];
	tickLabel: (v: number) => string;
	value: string;
	sub: string;
	gid: string;
}) {
	const y = (v: number) => H - (v / max) * H;
	const pts = values.map(
		(v, i) => [(i / (values.length - 1)) * W, y(v)] as [number, number],
	);
	const d = smoothPath(pts);
	const last = pts[pts.length - 1];
	return (
		<div className="lp-lift flex flex-col border border-border bg-[#0a0a0a] p-6">
			<div className="flex items-start justify-between gap-3">
				<div>
					<div className="flex items-center gap-2 text-[13px] text-muted-foreground">
						{label}
						<span
							className={clsx(
								MONO,
								"inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em] text-neutral-500",
							)}
						>
							<span
								className="lp-pulse size-1.5 rounded-full"
								style={{ background: color }}
							/>
							Live
						</span>
					</div>
					<div className={clsx(MONO, "mt-1 text-[11px] text-neutral-500")}>
						{service}
					</div>
				</div>
				<div className="text-right">
					<div className="text-lg font-semibold tabular-nums leading-none text-foreground">
						{value}
					</div>
					<div className={clsx(MONO, "mt-1.5 text-[11px] text-neutral-500")}>
						{sub}
					</div>
				</div>
			</div>
			<div className="relative mt-5 pr-9">
				<svg
					viewBox={`0 0 ${W} ${H}`}
					role="img"
					aria-label={`${label} of the ${service} container, updating live`}
					className="h-[120px] w-full overflow-visible"
					preserveAspectRatio="none"
				>
					<defs>
						<linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor={color} stopOpacity=".28" />
							<stop offset="1" stopColor={color} stopOpacity="0" />
						</linearGradient>
					</defs>
					{ticks.map((t) => (
						<line
							key={t}
							x1="0"
							x2={W}
							y1={y(t)}
							y2={y(t)}
							stroke="#1f1f1f"
							strokeDasharray="2 4"
							vectorEffect="non-scaling-stroke"
						/>
					))}
					<path d={`${d} L${W} ${H} L0 ${H} Z`} fill={`url(#${gid})`} />
					<path
						d={d}
						fill="none"
						stroke={color}
						strokeWidth="1.5"
						strokeLinejoin="round"
						vectorEffect="non-scaling-stroke"
					/>
				</svg>
				<span
					className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[top] duration-700"
					style={{
						left: `calc((100% - 2.25rem) * ${last[0] / W})`,
						top: `${(last[1] / H) * 120}px`,
						background: color,
						boxShadow: `0 0 0 4px color-mix(in srgb, ${color} 25%, transparent)`,
					}}
				/>
				{ticks.map((t) => (
					<span
						key={t}
						className={clsx(
							MONO,
							"absolute right-0 -translate-y-1/2 text-[10px] text-neutral-600",
						)}
						style={{ top: `${(y(t) / H) * 120}px` }}
					>
						{tickLabel(t)}
					</span>
				))}
			</div>
			<div
				className={clsx(
					MONO,
					"mt-2 flex justify-between pr-9 text-[10px] text-neutral-600",
				)}
			>
				<span>60s</span>
				<span>30s</span>
				<span>now</span>
			</div>
		</div>
	);
}

const ALERTS: [string, string][] = [
	["web · deployment succeeded in 41s", "#00c950"],
	["postgres · backup completed (182 MB)", "#00c950"],
	["api · CPU above 80% for 5m", "#fb923c"],
	["store.acme.com · certificate renewed", "#00c950"],
	["worker · deployment started", "#efb100"],
	["api · build failed (exit code 1)", "#ff6467"],
	["redis · memory back under 75%", "#00c950"],
	["prod-eu-1 · disk usage at 85%", "#fb923c"],
];

export function MonitorSection({ index }: { index: string }) {
	const accent = "#f472b6";
	const [metrics, setMetrics] = useState(seedMetrics);
	const [alertIdx, setAlertIdx] = useState(0);

	useEffect(() => {
		const tick = setInterval(
			() => setMetrics((m) => step(m, Math.random)),
			1000,
		);
		const al = setInterval(() => setAlertIdx((i) => i + 1), 4000);
		return () => {
			clearInterval(tick);
			clearInterval(al);
		};
	}, []);

	const cpuNow = metrics.cpu[metrics.cpu.length - 1];
	const cpuAvg = metrics.cpu.reduce((a, b) => a + b, 0) / metrics.cpu.length;
	const memNow = metrics.mem[metrics.mem.length - 1];

	const whenL = ["now", "2m", "9m"];
	const alerts = [0, 1, 2].map((k) => ({
		a: ALERTS[(alertIdx + ALERTS.length * 10 - k) % ALERTS.length],
		when: whenL[k],
		k,
	}));

	return (
		<section
			className="relative overflow-hidden border-t border-border px-4 py-24 sm:px-8 sm:py-28"
			style={{ "--a": accent } as CSSProperties}
		>
			<SectionBg pattern="diag" accent={accent} reverse />
			<div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-12">
				<div className="flex flex-col items-center gap-5 text-center">
					<Eyebrow index={index} label="Monitor and observe" accent={accent} />
					<h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]">
						See what every container is doing.
					</h2>
					<p className="max-w-[560px] text-lg leading-relaxed text-muted-foreground">
						Real-time CPU, memory and network for each service, live logs, and
						alerts when something needs you.
					</p>
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					<MetricChart
						label="CPU"
						service="api-7f9c4"
						color="#f472b6"
						gid="lp-cpu"
						values={metrics.cpu}
						max={100}
						ticks={[25, 50, 75]}
						tickLabel={(v) => `${v}%`}
						value={`${cpuNow.toFixed(1)}%`}
						sub={`avg ${cpuAvg.toFixed(1)}% · 2 vCPU`}
					/>
					<MetricChart
						label="Memory"
						service="api-7f9c4"
						color="#a78bfa"
						gid="lp-mem"
						values={metrics.mem}
						max={768}
						ticks={[256, 512]}
						tickLabel={(v) => `${v}M`}
						value={`${Math.round(memNow)} MB`}
						sub={`of 1 GB · ${Math.round((memNow / MEM_LIMIT) * 100)}%`}
					/>
					<div className="lp-lift flex flex-col gap-2.5 border border-border bg-[#0a0a0a] p-6 md:col-span-2 lg:col-span-1">
						<div className="flex justify-between text-[13px] text-muted-foreground">
							<span>Alerts</span>
							<span
								className={clsx(
									MONO,
									"text-[10px] uppercase tracking-[0.08em] text-neutral-500",
								)}
							>
								Slack · Discord · Email
							</span>
						</div>
						{alerts.map(({ a, when, k }) => (
							<div
								key={`${alertIdx}-${k}`}
								className={clsx(
									"flex items-center gap-2.5 bg-[#111] px-3 py-2.5 text-[13px]",
									k === 0 && "lp-logl shadow-[inset_2px_0_0_#fafafa]",
								)}
							>
								<span
									className="size-2 flex-none rounded-full"
									style={{ background: a[1] }}
								/>
								<span className="min-w-0 flex-1 truncate">{a[0]}</span>
								<span className={clsx(MONO, "text-[11px] text-neutral-500")}>
									{when}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */
/* 05 Security                                                         */
/* ------------------------------------------------------------------ */

type Mark = "$" | "·" | "→" | "✓" | "✗";
type Line = { mark: Mark; text: string; meta?: string };

type SecurityItem = {
	key: string;
	title: string;
	text: string;
	enterprise?: boolean;
	panel: { title: string; badge: string; lines?: Line[] };
};

const SECURITY: SecurityItem[] = [
	{
		key: "self-hosted",
		title: "Self-hosted by design",
		text: "Your apps and data stay on servers you control.",
		panel: {
			title: "Install · prod-eu-1",
			badge: "Your server",
			lines: [
				{ mark: "$", text: "curl -sSL https://dokploy.com/install.sh | sh" },
				{ mark: "·", text: "Installing Docker 27.3" },
				{ mark: "·", text: "Initializing Docker Swarm" },
				{ mark: "·", text: "Starting Traefik and PostgreSQL" },
				{
					mark: "✓",
					text: "Dokploy is running",
					meta: "http://192.168.1.2:3000",
				},
				{
					mark: "→",
					text: "Apps, databases and backups",
					meta: "stay on prod-eu-1",
				},
				{ mark: "→", text: "Outbound telemetry", meta: "none" },
			],
		},
	},
	{
		key: "open-source",
		title: "Open source",
		text: "Every line of code is public and auditable.",
		panel: {
			title: "github.com/Dokploy/dokploy",
			badge: "Public",
			lines: [
				{ mark: "$", text: "git clone https://github.com/Dokploy/dokploy" },
				{ mark: "·", text: "39k+ stars · 400+ contributors" },
				{ mark: "→", text: "Merged", meta: "feat: scheduled volume backups" },
				{
					mark: "→",
					text: "Merged",
					meta: "fix: traefik cert renewal on swarm",
				},
				{
					mark: "→",
					text: "Merged",
					meta: "feat: preview deployments for gitea",
				},
				{
					mark: "✓",
					text: "Security review",
					meta: "every commit is auditable",
				},
			],
		},
	},
	{
		key: "sso",
		title: "SSO/SAML and SCIM",
		text: "Sign in with Azure, Okta and more. Users synced automatically.",
		enterprise: true,
		panel: {
			title: "Identity · acme.okta.com",
			badge: "SAML 2.0",
			lines: [
				{ mark: "→", text: "alex@acme.dev", meta: "sign in with Okta" },
				{ mark: "·", text: "SAML assertion verified" },
				{ mark: "✓", text: "Session created", meta: "role Developer" },
				{ mark: "→", text: "SCIM user.provision", meta: "sarah@acme.dev" },
				{ mark: "✓", text: "Added to team", meta: "dev-team" },
				{ mark: "→", text: "SCIM user.deprovision", meta: "jordan@acme.dev" },
				{ mark: "✓", text: "Access revoked", meta: "in 2s" },
			],
		},
	},
	{
		key: "roles",
		title: "Roles and 2FA",
		text: "Admin and Developer roles, two-factor auth, fine-grained RBAC.",
		panel: {
			title: "Member · sarah@acme.dev",
			badge: "Developer",
			lines: [
				{ mark: "✓", text: "Create projects and services" },
				{ mark: "✓", text: "Deploy to", meta: "staging, production" },
				{ mark: "✓", text: "Access servers", meta: "prod-eu-1, prod-us-1" },
				{ mark: "✗", text: "Delete projects" },
				{ mark: "✗", text: "Manage billing and members" },
				{ mark: "→", text: "Two-factor code", meta: "• • • • • •" },
				{ mark: "✓", text: "2FA verified", meta: "TOTP" },
			],
		},
	},
	{
		key: "audit",
		title: "Audit logs",
		text: "A record of who changed what, and when.",
		enterprise: true,
		panel: { title: "Audit Logs", badge: "Live" },
	},
	{
		key: "ssl",
		title: "Automatic SSL",
		text: "Certificates issued and renewed through Traefik.",
		panel: {
			title: "Certificates · store.acme.com",
			badge: "Let's Encrypt",
			lines: [
				{ mark: "→", text: "Domain added", meta: "store.acme.com" },
				{ mark: "·", text: "Requesting certificate from Let's Encrypt" },
				{ mark: "·", text: "HTTP-01 challenge served by Traefik" },
				{ mark: "✓", text: "Challenge passed" },
				{ mark: "✓", text: "Certificate issued", meta: "expires in 90 days" },
				{ mark: "→", text: "Auto-renew", meta: "30 days before expiry" },
				{ mark: "✓", text: "https://store.acme.com", meta: "secure" },
			],
		},
	},
];

const AUDIT_POOL: [string, string, string][] = [
	["greg", "domain.create", "app.example.com"],
	["alex", "deployment.create", "web"],
	["ana", "env.update", "api"],
	["scim", "user.provision", "dev-team"],
	["sso", "session.login", "okta"],
	["ana", "backup.restore", "postgres"],
	["alex", "role.update", "developer"],
	["greg", "server.create", "prod-eu-1"],
	["agent", "deployment.rollback", "api"],
	["ana", "backup.create", "postgres"],
];

const CYCLE_MS = 5500;
const fmtTime = (s: number) =>
	[Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
		.map((n) => String(n).padStart(2, "0"))
		.join(":");

function markClass(mark: Mark) {
	switch (mark) {
		case "$":
			return "text-neutral-500";
		case "✓":
			return "text-green-400";
		case "✗":
			return "text-neutral-600";
		case "→":
			return "text-[var(--a)]";
		default:
			return "text-neutral-600";
	}
}

function LinesPanel({ lines }: { lines: Line[] }) {
	const [step, setStep] = useState(0);
	useEffect(() => {
		if (step >= lines.length) return;
		const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 250 : 520);
		return () => clearTimeout(t);
	}, [step, lines.length]);
	return (
		<div className={clsx(MONO, "flex flex-col gap-2.5 p-[18px] text-[12.5px]")}>
			{lines.slice(0, step).map((l) => (
				<div key={l.text + (l.meta ?? "")} className="lp-logl flex gap-2.5">
					<span className={clsx("w-3 flex-none", markClass(l.mark))}>
						{l.mark}
					</span>
					<span
						className={clsx(
							"min-w-0",
							l.mark === "$" || l.mark === "✓"
								? "text-foreground"
								: l.mark === "✗"
									? "text-neutral-600 line-through"
									: "text-neutral-300",
						)}
					>
						{l.text}
					</span>
					{l.meta && (
						<span className="ml-auto truncate pl-3 text-right text-neutral-500">
							{l.meta}
						</span>
					)}
				</div>
			))}
			{step < lines.length && (
				<span className="lp-blink inline-block h-[13px] w-[7px] bg-muted-foreground" />
			)}
		</div>
	);
}

const AUDIT_ROWS = 8;

function AuditPanel() {
	const [rows, setRows] = useState(() =>
		AUDIT_POOL.slice(0, AUDIT_ROWS).map((r, i) => ({
			id: AUDIT_ROWS - 1 - i,
			t: 6 * 3600 + 2 * 60 + 40 - i * 97,
			r,
		})),
	);
	useEffect(() => {
		const iv = setInterval(() => {
			setRows((prev) => {
				const id = prev[0].id + 1;
				const next = {
					id,
					t: prev[0].t + 9 + (id % 5) * 7,
					r: AUDIT_POOL[id % AUDIT_POOL.length],
				};
				return [next, ...prev.slice(0, AUDIT_ROWS - 1)];
			});
		}, 1400);
		return () => clearInterval(iv);
	}, []);
	return (
		<div
			className={clsx(MONO, "overflow-hidden text-xs text-muted-foreground")}
		>
			{rows.map(({ id, t, r }, i) => (
				<div
					key={id}
					className={clsx(
						"grid grid-cols-[64px_52px_minmax(0,1fr)_auto] gap-3 border-t border-[#1a1a1a] px-[18px] py-2.5 first:border-t-0",
						i === 0 && "lp-logl bg-[#111]",
					)}
				>
					<span className="text-neutral-600">{fmtTime(t)}</span>
					<span className="text-foreground">{r[0]}</span>
					<span className={clsx("truncate", i === 0 && "text-foreground")}>
						{r[1]}
					</span>
					<span className="truncate text-right">{r[2]}</span>
				</div>
			))}
		</div>
	);
}

export function SecuritySection({ index }: { index: string }) {
	const accent = "#818cf8";
	const [active, setActive] = useState(0);
	const [paused, setPaused] = useState(false);
	const [cycle, setCycle] = useState(0);

	useEffect(() => {
		if (paused) return;
		const t = setTimeout(() => {
			setActive((a) => (a + 1) % SECURITY.length);
			setCycle((c) => c + 1);
		}, CYCLE_MS);
		return () => clearTimeout(t);
	}, [paused, cycle]);

	const pick = (i: number) => {
		setActive(i);
		setCycle((c) => c + 1);
	};
	const item = SECURITY[active];

	return (
		<section
			id="security"
			className="relative overflow-hidden border-t border-border px-4 py-24 sm:px-8 sm:py-28"
			style={{ "--a": accent } as CSSProperties}
		>
			<SectionBg pattern="hl" accent={accent} />
			<div className="relative z-[1] mx-auto flex max-w-[1200px] flex-col gap-12">
				<div className="flex flex-wrap items-end justify-between gap-6">
					<div className="flex max-w-[640px] flex-col gap-5">
						<Eyebrow index={index} label="Security" accent={accent} />
						<h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[52px]">
							Your infrastructure.
							<br />
							Your data. Your rules.
						</h2>
						<p className="text-lg leading-relaxed text-muted-foreground">
							Dokploy runs where you decide — your servers, your cloud or your
							data center — with the access controls your security team expects.
						</p>
					</div>
					<Link
						href="/contact"
						className="group inline-flex h-10 items-center gap-2 rounded-lg border border-[#333] px-4 text-sm font-medium transition-colors hover:border-white/25 hover:bg-neutral-900"
					>
						Talk to Sales
						<span className="transition-transform group-hover:translate-x-0.5">
							→
						</span>
					</Link>
				</div>
				<div
					className="grid gap-4 lg:grid-cols-[1fr_1.4fr]"
					onMouseEnter={() => setPaused(true)}
					onMouseLeave={() => setPaused(false)}
				>
					<div className="flex min-h-[380px] min-w-0 flex-col border border-border bg-[#0a0a0a]">
						<div className="flex items-center justify-between gap-3 border-b border-[#1a1a1a] px-[18px] py-3.5">
							<span className="truncate text-sm font-medium">
								{item.panel.title}
							</span>
							<span
								className={clsx(
									MONO,
									"inline-flex flex-none items-center gap-1.5 text-[11px] uppercase tracking-[0.08em] text-muted-foreground",
								)}
							>
								<span
									className={clsx(
										"size-1.5 rounded-full",
										item.key === "audit" ? "lp-pulse bg-[#00c950]" : "",
									)}
									style={
										item.key === "audit" ? undefined : { background: accent }
									}
								/>
								{item.panel.badge}
							</span>
						</div>
						<div
							key={item.key}
							className="lp-fu min-h-0 flex-1 overflow-hidden"
						>
							{item.key === "audit" ? (
								<AuditPanel />
							) : (
								<LinesPanel lines={item.panel.lines ?? []} />
							)}
						</div>
					</div>
					<div
						role="tablist"
						aria-label="Security features"
						className="grid min-w-0 gap-px border border-border bg-border sm:grid-cols-2"
					>
						{SECURITY.map((s, i) => {
							const on = i === active;
							return (
								<button
									key={s.key}
									type="button"
									role="tab"
									aria-selected={on}
									onClick={() => pick(i)}
									className={clsx(
										"relative flex flex-col gap-2 overflow-hidden p-7 text-left transition-colors",
										on ? "bg-[#0a0a0a]" : "bg-background hover:bg-[#070707]",
									)}
								>
									<span
										className={clsx(
											"text-[15px] font-medium transition-colors",
											on ? "text-foreground" : "text-neutral-400",
										)}
									>
										{s.title}
										{s.enterprise && (
											<span
												className={clsx(
													MONO,
													"ml-2 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.08em] text-muted-foreground shadow-[inset_0_0_0_1px_#333]",
												)}
											>
												Enterprise
											</span>
										)}
									</span>
									<span
										className={clsx(
											"text-sm leading-normal transition-colors",
											on ? "text-muted-foreground" : "text-neutral-600",
										)}
									>
										{s.text}
									</span>
									{on && (
										<span
											aria-hidden
											key={cycle}
											className="lp-progress absolute inset-x-0 bottom-0 h-px origin-left"
											style={{
												background: accent,
												animationDuration: `${CYCLE_MS}ms`,
												animationPlayState: paused ? "paused" : "running",
											}}
										/>
									)}
								</button>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}

/* ------------------------------------------------------------------ */
/* 08 Agents                                                           */
/* ------------------------------------------------------------------ */

const AGENT_STEPS: {
	mark: string;
	text: string;
	meta?: string;
	ok?: boolean;
}[] = [
	{
		mark: "→",
		text: "Creating preview environment",
		meta: "staging-feat-payments",
	},
	{ mark: "→", text: "Deploying api", meta: "feat/payments" },
	{ mark: "·", text: "Build completed in 41s" },
	{ mark: "→", text: "Running health check", meta: "200 OK" },
	{ mark: "→", text: "Reading logs", meta: "api · last 5 min" },
	{ mark: "✓", text: "Live at", meta: "pr-214.staging.example.com", ok: true },
];

export function AgentsSection({ index }: { index: string }) {
	const accent = "#a78bfa";
	return (
		<Split
			id="agents"
			reverse
			accent={accent}
			bg={<SectionBg pattern="diag" accent={accent} />}
			text={
				<SplitText
					index={index}
					label="Agents"
					accent={accent}
					title={
						<>
							Let your agents
							<br />
							ship to production.
						</>
					}
					description="Dokploy has a built-in MCP server. Connect any MCP client with OAuth and agents can create environments, deploy, read logs and manage domains, with your permissions and the same audit trail as your team."
					points={[
						["Built-in MCP server", "One URL. Sign in, no API key to paste."],
						[
							"Scoped access",
							"One organization, your permissions, secrets redacted.",
						],,
						["Every action logged", "Audit logs show what an agent changed."],
						["AI-built apps", "Deploy what your tools generate."],
					]}
					footer={
						<div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground">
							Works with
							{[
								{ icon: <SquareTerminal />, label: "Claude Code" },
								{ icon: <MousePointer2 />, label: "Cursor" },
								{ icon: <Code2 />, label: "VS Code" },
								{ icon: <Plug />, label: "Any MCP client" },
							].map((c) => (
								<span
									key={c.label}
									className="inline-flex items-center gap-1.5 px-2.5 py-[5px] text-neutral-300 shadow-[inset_0_0_0_1px_#262626] [&_svg]:size-3.5"
								>
									{c.icon}
									{c.label}
								</span>
							))}
						</div>
					}
				/>
			}
			visual={
				<div className="border border-border bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(255,255,255,.06),0_40px_120px_-40px_rgba(255,255,255,.18)]">
					<div
						className={clsx(
							MONO,
							"flex items-center justify-between border-b border-[#1a1a1a] px-4 py-3 text-[11px] uppercase tracking-[0.08em] text-muted-foreground",
						)}
					>
						<span>Agent session</span>
						<span className="inline-flex items-center gap-1.5">
							<span
								className="lp-pulse size-1.5 rounded-full"
								style={{ background: "var(--a)" }}
							/>
							Connected · mcp
						</span>
					</div>
					<div className="flex flex-col gap-4 p-5">
						<div className="max-w-[85%] self-end bg-[#111] px-3.5 py-3 text-sm leading-normal text-foreground shadow-[inset_0_0_0_1px_#262626]">
							Deploy the feat/payments branch of api to staging and show me the
							logs.
						</div>
						<div
							className={clsx(
								MONO,
								"flex flex-col gap-[9px] text-[12.5px] leading-normal",
							)}
						>
							{AGENT_STEPS.map((s, i) => (
								<div
									key={s.text}
									className="lp-ag flex flex-wrap items-baseline gap-x-2.5"
									style={{ animationName: `lp-ag${i}` }}
								>
									<span
										style={{
											color: s.ok
												? "#4ade80"
												: s.mark === "·"
													? "#737373"
													: "var(--a)",
										}}
									>
										{s.mark}
									</span>
									<span
										className={
											s.mark === "·"
												? "text-neutral-500"
												: s.ok
													? "text-foreground"
													: "text-neutral-300"
										}
									>
										{s.text}
									</span>
									{s.meta && (
										<span
											className={
												s.ok
													? "text-foreground underline underline-offset-[3px]"
													: "text-neutral-500"
											}
										>
											{s.meta}
										</span>
									)}
								</div>
							))}
						</div>
						<div
							className="lp-ag border-t border-dashed border-[#262626] pt-1 text-sm leading-relaxed text-neutral-300"
							style={{ animationName: "lp-ag6" }}
						>
							Deployed. The build passed and the health check returns 200. No
							errors in the last 5 minutes of logs.
						</div>
					</div>
				</div>
			}
		/>
	);
}
