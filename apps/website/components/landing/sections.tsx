"use client";

import { Action } from "@/components/page/Action";
import { CellGrid, PointGrid } from "@/components/page/FeatureGrid";
import { Frame, INSET } from "@/components/page/Frame";
import { Eyebrow, H2, Section } from "@/components/page/Section";
import { Split } from "@/components/page/Split";
import Link from "@/components/ui/link";
import { pauseOffscreen } from "@/lib/pause-offscreen";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import {
	Code2,
	MousePointer2,
	Plug,
	RotateCw,
	SquareTerminal,
} from "lucide-react";
import {
	type ComponentType,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { AgentPanel } from "./AgentPanel";
import { SandboxPanel } from "./SandboxPanel";
import { TemplateWall, templateLogo } from "./TemplateWall";
import { FrameworkLogos } from "./framework-logos";
import {
	CycleTabs,
	type Line,
	LinesPanel,
	Panel,
	PanelHeader,
	PanelTabs,
	useCycle,
} from "./panel";

function Chips({
	label,
	items,
}: {
	label: string;
	items: {
		label: string;
		href?: string;
		icon?: ComponentType<{ className?: string }>;
	}[];
}) {
	const chip =
		"inline-flex items-center gap-1.5 rounded-md border border-input px-2.5 py-1 text-foreground/85";
	return (
		<div className="flex flex-wrap items-center justify-center gap-2 text-[13px] text-muted-foreground lg:justify-start">
			{label}
			{items.map(({ label, href, icon: Icon }) =>
				href ? (
					<Link
						key={label}
						href={href}
						className={cn(
							chip,
							"transition-colors hover:border-ring hover:text-foreground",
						)}
					>
						{label}
					</Link>
				) : (
					<span key={label} className={chip}>
						{Icon && <Icon className="size-3.5" />}
						{label}
					</span>
				),
			)}
		</div>
	);
}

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
	const ref = useRef<HTMLDivElement>(null);
	const visible = useInView(ref);

	useEffect(() => {
		if (!visible) return;
		if (done) {
			const t = setTimeout(() => setStep(0), 5000);
			return () => clearTimeout(t);
		}
		const t = setTimeout(() => setStep((s) => s + 1), 650);
		return () => clearTimeout(t);
	}, [step, done, visible]);

	const restart = (m?: Method) => {
		if (m) setMethod(m);
		setStep(0);
	};

	return (
		<Panel ref={ref}>
			<div className="flex items-center justify-between gap-3 border-b border-border px-[18px] py-3.5">
				<span className="text-sm font-medium">Deployment · web</span>
				<span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
					<span
						className={cn(
							"size-1.5 rounded-full",
							done ? "bg-[#00c950]" : "lp-pulse bg-[#efb100]",
						)}
					/>
					{done ? "Done" : step === 0 ? "Queued" : "Building"}
				</span>
			</div>
			<div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:px-[18px]">
				<div
					role="group"
					aria-label="Build method"
					className="inline-flex rounded-lg border border-border p-[3px]"
				>
					{(["Nixpacks", "Dockerfile", "Buildpacks"] as Method[]).map((m) => (
						<button
							key={m}
							type="button"
							aria-pressed={m === method}
							onClick={() => restart(m)}
							className={cn(
								"h-7 rounded-md px-2.5 text-xs font-medium transition-colors",
								m === method
									? "bg-accent text-foreground"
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
					className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-input bg-input/30 px-3 text-[13px] font-medium transition-colors hover:border-ring hover:bg-accent"
				>
					<RotateCw className="size-3.5" />
					<span className="max-sm:sr-only">Redeploy</span>
				</button>
			</div>
			<div className="h-0.5 bg-accent">
				<div
					className={cn(
						"h-0.5 origin-left transition-transform duration-500",
						done ? "bg-green-400" : "bg-foreground",
					)}
					style={{ transform: `scaleX(${step / all.length})` }}
				/>
			</div>
			<div
				role="log"
				aria-live="polite"
				className="font-mono flex h-[262px] flex-col justify-end overflow-hidden px-[18px] py-4 text-xs leading-[1.9] text-muted-foreground"
			>
				{all.slice(0, step).map(([t, cls], k) => (
					<div key={`${method}-${t}`} className={cn("lp-logl truncate", cls)}>
						<span className="text-muted-foreground/70">{ts(k)}</span> {t}
					</div>
				))}
				{!done && (
					<div>
						<span className="lp-blink inline-block h-[13px] w-[7px] bg-muted-foreground align-[-2px]" />
					</div>
				)}
			</div>
		</Panel>
	);
}

export function BuildDeploySection() {
	return (
		<Split
			label="Build and deploy"
			title={
				<>
					Push code.
					<br />
					Get a running app.
				</>
			}
			description="Connect a repository and Dokploy builds it with Nixpacks, Heroku Buildpacks or your own Dockerfile — then routes traffic to it through Traefik."
			points={
				<>
					<FrameworkLogos />
					<Chips
						label="Alternative to"
						items={[
							{ label: "Heroku" },
							{ label: "Vercel", href: "/dokploy-vs-vercel" },
							{ label: "Render", href: "/dokploy-vs-render" },
						]}
					/>
				</>
			}
			footer={
				<PointGrid
					items={[
						["Any build method", "Nixpacks, Buildpacks or Dockerfile."],
						["Native Docker Compose", "Run multi-service stacks as one unit."],
						["Preview deployments", "A live URL for every pull request."],
						["Domains and SSL", "Certificates issued through Traefik."],
					]}
				/>
			}
		>
			<DeployCard />
		</Split>
	);
}

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

const TPL_SCENE_MS = 7500;

type Tpl = { id: string; name: string; logo: string; tag: string };

const TPL_SCENES: { query: string; host: string; items: Tpl[] }[] = [
	{
		query: "ai",
		host: "n8n.example.com",
		items: [
			{ id: "n8n", name: "n8n", logo: "n8n.webp", tag: "automation" },
			{
				id: "open-webui",
				name: "Open WebUI",
				logo: "open-webui.webp",
				tag: "chat",
			},
			{ id: "dify", name: "Dify", logo: "logo.svg", tag: "llm" },
			{ id: "flowise", name: "Flowise", logo: "flowise.webp", tag: "workflow" },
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
			{ id: "umami", name: "Umami", logo: "umami.webp", tag: "analytics" },
			{ id: "posthog", name: "PostHog", logo: "posthog.svg", tag: "product" },
			{
				id: "metabase",
				name: "Metabase",
				logo: "metabase.webp",
				tag: "dashboard",
			},
			{
				id: "formbricks",
				name: "Formbricks",
				logo: "formbricks.webp",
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
			{ id: "ghost", name: "Ghost", logo: "ghost.webp", tag: "cms" },
			{ id: "strapi", name: "Strapi", logo: "strapi.svg", tag: "headless" },
			{ id: "directus", name: "Directus", logo: "directus.webp", tag: "cms" },
			{ id: "outline", name: "Outline", logo: "outline.webp", tag: "docs" },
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

function useElapsed(resetKey: number, max: number) {
	const [ms, setMs] = useState(0);
	useEffect(() => {
		let elapsed = 0;
		setMs(0);
		const iv = setInterval(() => {
			elapsed += 100;
			setMs(elapsed);
			if (elapsed >= max) clearInterval(iv);
		}, 100);
		return () => clearInterval(iv);
	}, [resetKey, max]);
	return ms;
}

function TemplatesPanel() {
	const cycle = useCycle(TPL_SCENES.length, TPL_SCENE_MS);
	const scene = TPL_SCENES[cycle.active];
	const t = useElapsed(cycle.cycle, 5000);
	const typed = scene.query.slice(0, Math.floor(t / 110));
	const shown = typed.length === scene.query.length;
	const phase = t < 2600 ? "idle" : t < 4600 ? "deploying" : "live";
	const first = scene.items[0];

	return (
		<Panel {...cycle.hover}>
			<div className="flex items-center gap-3 border-b border-border px-[18px] py-3">
				<span className="text-sm font-medium">Templates</span>
				<div className="flex h-8 flex-1 items-center gap-2 rounded-lg bg-field px-3 font-mono text-[12.5px] shadow-[inset_0_0_0_1px_hsl(var(--input))]">
					<span className="text-muted-foreground/70">⌕</span>
					<span className="text-foreground">{typed}</span>
					{!shown && (
						<span className="lp-blink inline-block h-[13px] w-[6px] bg-muted-foreground" />
					)}
					<span className="ml-auto text-muted-foreground/70">701</span>
				</div>
			</div>
			<PanelTabs
				label="Template categories"
				items={TPL_SCENES.map((s) => s.query)}
				cycle={cycle}
			/>
			<div className="grid min-h-[236px] grid-cols-2 gap-px bg-border sm:grid-cols-3">
				{scene.items.map((tpl, i) => {
					const isFirst = i === 0;
					return (
						<div
							key={`${scene.query}-${tpl.id}`}
							className={cn(
								"flex items-center gap-3 bg-card p-3.5 transition-opacity duration-300",
								shown ? "lp-fu opacity-100" : "opacity-0",
								isFirst && phase !== "idle" && "bg-accent",
							)}
							style={{ animationDelay: `${i * 50}ms` }}
						>
							<img
								src={templateLogo(tpl.id, tpl.logo)}
								alt=""
								width={32}
								height={32}
								loading="lazy"
								decoding="async"
								className="size-8 flex-none rounded-md bg-white/[0.03] object-contain p-1 shadow-[inset_0_0_0_1px_hsl(var(--input))]"
							/>
							<div className="min-w-0 flex-1">
								<div className="truncate text-[13px] font-medium">
									{tpl.name}
								</div>
								<div
									className={cn(
										"truncate text-xs text-muted-foreground",
										isFirst && "sm:hidden",
									)}
								>
									{tpl.tag}
								</div>
							</div>
							{isFirst && (
								<span
									className={cn(
										"flex-none rounded-md px-2 py-1 text-[11px] font-medium transition-colors max-sm:hidden",
										phase === "idle"
											? "text-muted-foreground shadow-[inset_0_0_0_1px_hsl(var(--input))]"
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
			<div className="flex min-h-[46px] items-center gap-2.5 border-t border-border px-[18px] font-mono text-[12.5px]">
				{phase === "idle" && (
					<span className="text-muted-foreground">
						Pick a template to deploy it to your server.
					</span>
				)}
				{phase === "deploying" && (
					<span key="d" className="lp-logl flex w-full items-center gap-2.5">
						<span className="text-[var(--a)]">→</span>
						<span className="flex-none text-foreground/85">
							Deploying {first.name}
						</span>
						<span className="ml-auto truncate text-muted-foreground">
							pulling images · creating volumes
						</span>
					</span>
				)}
				{phase === "live" && (
					<span key="l" className="lp-logl flex w-full items-center gap-2.5">
						<span className="text-green-400">✓</span>
						<span className="flex-none text-foreground">
							{first.name} is live
						</span>
						<span className="ml-auto truncate text-foreground underline underline-offset-[3px]">
							https://{scene.host}
						</span>
					</span>
				)}
			</div>
		</Panel>
	);
}

export function TemplatesSection() {
	return (
		<Section
			id="templates"
			center
			label="Templates"
			title={
				<>
					700+ open source apps.
					<br />
					One click away.
				</>
			}
			description="Deploy tools like n8n, Supabase, Plausible or Open WebUI from the built-in template catalog. Each template is plain Docker Compose — read it, change it, own it."
			action={
				<Action href="/templates" variant="outline">
					Browse all templates
				</Action>
			}
		>
			<div className="relative px-5 pb-10 sm:px-6 sm:py-14">
				<TemplateWall />
				<div className="relative mx-auto max-w-2xl">
					<TemplatesPanel />
				</div>
			</div>
			<PointGrid
				items={[
					["Ready to run", "Domains, volumes and env vars set up."],
					["Yours to edit", "Every template is a Docker Compose file."],
					["Databases included", "PostgreSQL, MySQL, MongoDB, Redis and more."],
					["Open source catalog", "Contribute your own on GitHub."],
				]}
			/>
		</Section>
	);
}

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */

type Integration = {
	key: string;
	title: string;
	text: string;
	install: string;
	repo: string;
	file: string;
	code: string;
};

const INTEGRATIONS: Integration[] = [
	{
		key: "terraform",
		title: "Terraform",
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
		title: "Pulumi",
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
		title: "TypeScript SDK",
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
		title: "CLI",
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
		title: "MCP server",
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
		return <span className="text-muted-foreground/70">{line}</span>;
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
						<span key={k} className="text-[var(--a)]">
							{p}
						</span>
					);
				return <span key={k}>{p}</span>;
			})}
		</>
	);
}

export function IntegrationsSection() {
	const cycle = useCycle(INTEGRATIONS.length, 7000);
	const it = INTEGRATIONS[cycle.active];
	return (
		<Section
			id="integrations"
			center
			label="Integrations"
			title={
				<>
					Dokploy as code.
					<br />
					In the tools you use.
				</>
			}
			description="Everything in the dashboard is an API. Drive it from Terraform, Pulumi, TypeScript, your terminal or an AI agent — official and open source."
			action={
				<Action href="https://github.com/Dokploy" variant="outline">
					View on GitHub
				</Action>
			}
		>
			<div className="grid border-t border-border" {...cycle.hover}>
				<div className="min-w-0 border-border lg:order-last lg:border-t">
					<CycleTabs
						label="Integrations"
						items={INTEGRATIONS}
						cycle={cycle}
						className="lg:grid-cols-5"
					/>
				</div>
				<div className="stage min-w-0 border-t border-border px-5 py-8 sm:px-6 sm:py-12 lg:border-t-0 lg:py-20">
					<Panel className="mx-auto max-w-3xl">
						<div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 font-mono text-xs sm:px-6">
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
							className="lp-fu min-h-[420px] flex-1 overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.7] text-foreground/85 sm:px-6"
						>
							{it.code.split("\n").map((l, i) => (
								<div key={i} className="flex">
									<span className="w-8 flex-none select-none text-ring">
										{i + 1}
									</span>
									<span className="whitespace-pre">
										<CodeLine line={l} />
									</span>
								</div>
							))}
						</pre>
						<div className="flex items-center gap-2.5 border-t border-border px-5 py-3.5 font-mono text-xs sm:px-6">
							<span className="text-[var(--a)]">$</span>
							<span className="truncate text-foreground/85">{it.install}</span>
						</div>
					</Panel>
				</div>
			</div>
		</Section>
	);
}

/* ------------------------------------------------------------------ */
/* Monitor and observe                                                 */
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
		<div className="flex flex-col bg-background p-5 sm:p-6 lg:p-8">
			<div className="flex items-start justify-between gap-3">
				<div>
					<div className="flex items-center gap-2.5 text-[13px] text-foreground">
						{label}
						<span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
							<span className="lp-pulse size-1.5 rounded-full bg-[#00c950]" />
							Live
						</span>
					</div>
					<div className="mt-1 font-mono text-xs text-muted-foreground">
						{service}
					</div>
				</div>
				<div className="text-right">
					<div className="text-lg font-medium tabular-nums leading-none text-foreground">
						{value}
					</div>
					<div className="mt-1.5 font-mono text-xs text-muted-foreground">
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
							<stop offset="0" stopColor="var(--a)" stopOpacity=".28" />
							<stop offset="1" stopColor="var(--a)" stopOpacity="0" />
						</linearGradient>
					</defs>
					{ticks.map((t) => (
						<line
							key={t}
							x1="0"
							x2={W}
							y1={y(t)}
							y2={y(t)}
							stroke="hsl(var(--border))"
							strokeDasharray="2 4"
							vectorEffect="non-scaling-stroke"
						/>
					))}
					<path d={`${d} L${W} ${H} L0 ${H} Z`} fill={`url(#${gid})`} />
					<path
						d={d}
						fill="none"
						stroke="var(--a)"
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
						background: "var(--a)",
						boxShadow:
							"0 0 0 4px color-mix(in srgb, var(--a) 25%, transparent)",
					}}
				/>
				{ticks.map((t) => (
					<span
						key={t}
						className="font-mono absolute right-0 -translate-y-1/2 text-[10px] text-muted-foreground/70"
						style={{ top: `${(y(t) / H) * 120}px` }}
					>
						{tickLabel(t)}
					</span>
				))}
			</div>
			<div className="font-mono mt-2 flex justify-between pr-9 text-[10px] text-muted-foreground/70">
				<span>60s</span>
				<span>30s</span>
				<span>now</span>
			</div>
		</div>
	);
}

const ALERTS: [string, string][] = [
	["web · deployment succeeded in 41s", "#00c950"],
	["postgres · backup completed", "#00c950"],
	["api · CPU above 80% for 5m", "#fb923c"],
	["store.acme.com · certificate renewed", "#00c950"],
	["worker · deployment started", "#efb100"],
	["api · build failed (exit code 1)", "#ff6467"],
	["redis · memory back under 75%", "#00c950"],
	["prod-eu-1 · disk usage at 85%", "#fb923c"],
];

export function MonitorSection() {
	const [metrics, setMetrics] = useState(seedMetrics);
	const [alertIdx, setAlertIdx] = useState(0);
	const ref = useRef<HTMLDivElement>(null);
	const visible = useInView(ref);

	useEffect(() => {
		if (!visible) return;
		const tick = setInterval(
			() => setMetrics((m) => step(m, Math.random)),
			1000,
		);
		const al = setInterval(() => setAlertIdx((i) => i + 1), 4000);
		return () => {
			clearInterval(tick);
			clearInterval(al);
		};
	}, [visible]);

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
		<Section
			label="Monitor and observe"
			title="See what every container is doing."
			description="Real-time CPU, memory and network for each service, live logs, and alerts when something needs you."
		>
			<div ref={ref}>
				<CellGrid>
					<MetricChart
						label="CPU"
						service="api-7f9c4"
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
						gid="lp-mem"
						values={metrics.mem}
						max={768}
						ticks={[256, 512]}
						tickLabel={(v) => `${v}M`}
						value={`${Math.round(memNow)} MB`}
						sub={`of 1 GB · ${Math.round((memNow / MEM_LIMIT) * 100)}%`}
					/>
					<div className="flex flex-col gap-2.5 bg-background p-5 sm:col-span-2 sm:p-6 lg:col-span-1 lg:max-xl:p-5 xl:p-8">
						<div className="mb-1 flex justify-between text-[13px] text-muted-foreground">
							<span className="text-foreground">Alerts</span>
							<span>Slack · Discord · Email</span>
						</div>
						{alerts.map(({ a, when, k }) => (
							<div
								key={`${alertIdx}-${k}`}
								className={cn(
									"flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2.5 text-[13px] max-[380px]:gap-2 max-[380px]:px-2 max-[380px]:text-xs lg:max-xl:gap-2 lg:max-xl:px-2 lg:max-xl:text-xs",
									k === 0 && "lp-logl",
								)}
							>
								<span
									className="size-2 flex-none rounded-full"
									style={{ background: a[1] }}
								/>
								<span className="min-w-0 flex-1 truncate">{a[0]}</span>
								<span className="font-mono text-[11px] text-muted-foreground">
									{when}
								</span>
							</div>
						))}
					</div>
				</CellGrid>
			</div>
		</Section>
	);
}

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

type SecurityItem = {
	key: string;
	title: string;
	text: string;
	badge?: string;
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
		badge: "Enterprise",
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
		badge: "Enterprise",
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

const fmtTime = (s: number) =>
	[Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
		.map((n) => String(n).padStart(2, "0"))
		.join(":");

const AUDIT_ROWS = 8;

function AuditPanel() {
	const [rows, setRows] = useState(() =>
		AUDIT_POOL.slice(0, AUDIT_ROWS).map((r, i) => ({
			id: AUDIT_ROWS - 1 - i,
			t: 6 * 3600 + 2 * 60 + 40 - i * 97,
			r,
		})),
	);
	const ref = useRef<HTMLDivElement>(null);
	const visible = useInView(ref);

	useEffect(() => {
		if (!visible) return;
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
	}, [visible]);

	return (
		<div
			ref={ref}
			className="overflow-hidden font-mono text-xs text-muted-foreground"
		>
			{rows.map(({ id, t, r }, i) => (
				<div
					key={id}
					className={cn(
						"grid grid-cols-[64px_52px_minmax(0,1fr)_auto] gap-3 border-t border-border px-[18px] max-sm:grid-cols-[52px_44px_minmax(0,1fr)_auto] max-sm:gap-2 max-sm:px-3.5 max-sm:text-[11px] py-2.5 first:border-t-0",
						i === 0 && "lp-logl bg-accent",
					)}
				>
					<span className="text-muted-foreground/70">{fmtTime(t)}</span>
					<span className="text-foreground">{r[0]}</span>
					<span className={cn("truncate", i === 0 && "text-foreground")}>
						{r[1]}
					</span>
					<span className="truncate text-right">{r[2]}</span>
				</div>
			))}
		</div>
	);
}

export function SecuritySection() {
	const cycle = useCycle(SECURITY.length, 5500);
	const item = SECURITY[cycle.active];

	return (
		<Section
			id="security"
			label="Security"
			title={
				<>
					Your infrastructure.
					<br />
					Your data. Your rules.
				</>
			}
			description="Dokploy runs where you decide — your servers, your cloud or your data center — with the access controls your security team expects."
			action={
				<Action href="/contact" variant="outline">
					Talk to Sales
				</Action>
			}
		>
			<div
				className="grid border-t border-border lg:grid-cols-2"
				{...cycle.hover}
			>
				<CycleTabs
					label="Security features"
					items={SECURITY}
					cycle={cycle}
					className="lg:grid-cols-2"
				/>
				<div className="stage flex min-w-0 items-center border-t border-border p-5 sm:p-6 lg:order-first lg:border-r lg:border-t-0 lg:p-8">
					<Panel className="min-h-[370px] w-full max-[380px]:min-h-[440px]">
						<PanelHeader
							title={item.panel.title}
							badge={item.panel.badge}
							live={item.key === "audit"}
						/>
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
					</Panel>
				</div>
			</div>
		</Section>
	);
}

/* ------------------------------------------------------------------ */
/* Agents and sandboxes                                                */
/* ------------------------------------------------------------------ */

function Story({
	id,
	label,
	title,
	description,
	extra,
	points,
	className,
	children,
}: {
	id: string;
	label: string;
	title: ReactNode;
	description: string;
	extra: ReactNode;
	points: [title: string, text: string][];
	className?: string;
	children: ReactNode;
}) {
	return (
		<article
			id={id}
			className={cn(
				"grid min-w-0 scroll-mt-14 border-border lg:row-span-3 lg:grid-rows-subgrid",
				className,
			)}
		>
			<div
				className={cn(
					"rise flex flex-col items-center gap-5 pb-10 pt-20 text-center sm:pt-28 lg:items-start lg:text-left",
					INSET,
				)}
			>
				<Eyebrow>{label}</Eyebrow>
				<h2 className={H2}>{title}</h2>
				<p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
					{description}
				</p>
				<div className="mt-auto pt-2">{extra}</div>
			</div>
			<div className={cn("flex min-w-0 pb-12 sm:pb-16", INSET)}>{children}</div>
			<PointGrid columns={2} items={points} />
		</article>
	);
}

export function AgentsSection() {
	return (
		<section ref={pauseOffscreen} className="border-t border-border">
			<Frame marks className="grid lg:grid-cols-2">
				<Story
					id="agents"
					label="Agents"
					title={
						<>
							Let your agents
							<br />
							ship to production.
						</>
					}
					description="Dokploy has a built-in MCP server. Connect any MCP client with OAuth and agents can create environments, deploy, read logs and manage domains, with your permissions and the same audit trail as your team."
					extra={
						<Chips
							label="Works with"
							items={[
								{ icon: SquareTerminal, label: "Claude Code" },
								{ icon: MousePointer2, label: "Cursor" },
								{ icon: Code2, label: "VS Code" },
								{ icon: Plug, label: "Any MCP client" },
							]}
						/>
					}
					points={[
						["Built-in MCP server", "One URL. Sign in, no API key to paste."],
						[
							"Scoped access",
							"One organization, your permissions, secrets redacted.",
						],
						["Every action logged", "Audit logs show what an agent changed."],
						["AI-built apps", "Deploy what your tools generate."],
					]}
				>
					<AgentPanel />
				</Story>
				<Story
					id="sandboxes"
					className="border-t lg:border-l lg:border-t-0"
					label="Sandboxes"
					title={
						<>
							Run untrusted code.
							<br />
							Throw it away.
						</>
					}
					description="Short-lived, isolated containers for AI agents, code interpreters and automations. Create one through the API, run commands, read and write files — it removes itself when you're done."
					extra={
						<Action
							href="https://docs.dokploy.com/docs/core/sandboxes"
							variant="outline"
						>
							Read the sandbox docs
						</Action>
					}
					points={[
						[
							"Isolated by default",
							"No network access, CPU and memory limits.",
						],
						["Expire on their own", "Inactivity timeout and a 24h hard limit."],
						["11 templates", "Python, Node.js, Go, Rust, Bun and more."],
						["Any server", "Run on Dokploy or a remote server."],
					]}
				>
					<SandboxPanel />
				</Story>
			</Frame>
		</section>
	);
}
