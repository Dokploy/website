"use client";

import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Eyebrow } from "../landing/primitives";
import {
	APP_SIZES,
	type AppSize,
	type CalculatorInput,
	HETZNER_SOURCE,
	PRICES_CHECKED,
	PROVIDERS,
	memoryNeeded,
	serverFor,
} from "./cost-calculator-data";

const money = (value: number) =>
	value >= 1000
		? `$${Math.round(value).toLocaleString("en-US")}`
		: `$${value.toFixed(value % 1 === 0 ? 0 : 2)}`;

function Stepper({
	label,
	hint,
	value,
	max,
	onChange,
}: {
	label: string;
	hint: string;
	value: number;
	max: number;
	onChange: (value: number) => void;
}) {
	const btn =
		"grid size-8 place-items-center border border-[#333] text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground disabled:pointer-events-none disabled:opacity-40";
	return (
		<div className="flex items-center justify-between gap-4 border-b border-[#1a1a1a] py-3.5">
			<div className="flex flex-col">
				<span className="text-[15px] text-foreground">{label}</span>
				<span className="text-xs text-muted-foreground">{hint}</span>
			</div>
			<div className="flex items-center gap-2">
				<button
					type="button"
					className={btn}
					aria-label={`Fewer ${label.toLowerCase()}`}
					disabled={value <= 0}
					onClick={() => onChange(value - 1)}
				>
					<Minus className="size-3.5" />
				</button>
				<output
					aria-live="polite"
					className="w-8 text-center font-mono text-sm tabular-nums text-foreground"
				>
					{value}
				</output>
				<button
					type="button"
					className={btn}
					aria-label={`More ${label.toLowerCase()}`}
					disabled={value >= max}
					onClick={() => onChange(value + 1)}
				>
					<Plus className="size-3.5" />
				</button>
			</div>
		</div>
	);
}

export function CostCalculator() {
	const [input, setInput] = useState<CalculatorInput>({
		apps: 4,
		workers: 1,
		databases: 2,
		redis: 1,
		size: "small",
	});
	const set = <K extends keyof CalculatorInput>(
		key: K,
		value: CalculatorInput[K],
	) => setInput((prev) => ({ ...prev, [key]: value }));

	const memoryGb = useMemo(() => memoryNeeded(input), [input]);
	const server = useMemo(() => serverFor(input), [input]);
	const others = useMemo(
		() =>
			PROVIDERS.map((p) => ({ ...p, monthly: p.estimate(input) })).sort(
				(a, b) => a.monthly - b.monthly,
			),
		[input],
	);
	const empty =
		input.apps + input.workers + input.databases + input.redis === 0;

	return (
		<div className="mt-12 flex flex-col gap-8 border-t border-border pt-16">
			<div className="flex max-w-2xl flex-col gap-4">
				<Eyebrow label="Cost calculator" accent="#fafafa" />
				<h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
					Unlimited apps, one server
				</h2>
				<p className="text-muted-foreground">
					Dokploy is open source and free to self-host. Install it on a server
					from any provider and run as many apps, workers and databases as fit
					on it. Platforms like Render, Railway and Heroku bill each one
					separately.
				</p>
			</div>

			<div className="grid border border-border lg:grid-cols-[1fr_1.15fr]">
				{/* Inputs */}
				<div className="flex flex-col gap-6 border-border p-6 max-lg:border-b sm:p-8 lg:border-r">
					<div className="flex flex-col">
						<Stepper
							label="Web apps"
							hint="APIs, frontends, sites"
							value={input.apps}
							max={40}
							onChange={(v) => set("apps", v)}
						/>
						<Stepper
							label="Background workers"
							hint="Queues, cron jobs, bots"
							value={input.workers}
							max={20}
							onChange={(v) => set("workers", v)}
						/>
						<Stepper
							label="PostgreSQL databases"
							hint="Small databases, ~1 GB RAM each"
							value={input.databases}
							max={10}
							onChange={(v) => set("databases", v)}
						/>
						<Stepper
							label="Redis instances"
							hint="Cache or queues"
							value={input.redis}
							max={10}
							onChange={(v) => set("redis", v)}
						/>
					</div>

					<fieldset className="flex flex-col gap-3">
						<legend className="mb-3 text-[15px] text-foreground">
							Size of each app and worker
						</legend>
						<div className="grid grid-cols-3 gap-2">
							{(Object.keys(APP_SIZES) as AppSize[]).map((size) => (
								<label
									key={size}
									className={cn(
										"flex cursor-pointer flex-col gap-0.5 border px-3 py-2.5 text-left transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white/40",
										input.size === size
											? "border-foreground bg-white/[0.04]"
											: "border-[#333] hover:border-white/25",
									)}
								>
									<input
										type="radio"
										name="app-size"
										value={size}
										checked={input.size === size}
										onChange={() => set("size", size)}
										className="sr-only"
									/>
									<span className="text-sm text-foreground">
										{APP_SIZES[size].label}
									</span>
									<span className="font-mono text-xs text-muted-foreground">
										{APP_SIZES[size].memory}
									</span>
								</label>
							))}
						</div>
					</fieldset>
				</div>

				{/* Results */}
				<div className="flex flex-col gap-6 p-6 sm:p-8">
					<div className="flex flex-col gap-3 border border-foreground/80 bg-white/[0.03] p-5">
						<div className="flex items-baseline justify-between gap-4">
							<span className="flex flex-col">
								<span className="text-[15px] font-medium text-foreground">
									Dokploy, self-hosted
								</span>
								<span className="text-xs text-muted-foreground">
									Open source, unlimited services
								</span>
							</span>
							<span className="text-3xl font-medium tracking-[-0.03em] text-foreground">
								$0
								<span className="text-sm font-normal text-muted-foreground">
									{" "}
									+ your server
								</span>
							</span>
						</div>
						<p className="text-sm text-muted-foreground">
							{empty
								? "Add something to deploy."
								: server
									? `Everything above needs about ${memoryGb} GB of RAM, including Dokploy and room for builds. For example, a Hetzner ${server.name} (${server.cpus} vCPU, ${server.memoryGb} GB RAM) lists at €${server.eur.toFixed(2)} a month excl. VAT, and any provider works.`
									: `Everything above needs about ${memoryGb} GB of RAM. Spread it across several servers: Dokploy manages all of them from one dashboard.`}
						</p>
					</div>

					<ul className="flex flex-col">
						{others.map((p) => (
							<li
								key={p.name}
								className="flex items-baseline justify-between gap-4 border-b border-[#1a1a1a] py-3"
							>
								<span className="flex flex-col">
									<span className="text-[15px] text-foreground">{p.name}</span>
									<span className="text-xs text-muted-foreground">
										{p.basis}
									</span>
								</span>
								<span className="font-mono text-base tabular-nums text-neutral-300">
									{empty ? "—" : money(p.monthly)}
								</span>
							</li>
						))}
					</ul>

					<p className="text-xs leading-relaxed text-muted-foreground">
						Estimates from public list prices checked {PRICES_CHECKED}:{" "}
						{PROVIDERS.map((p, i) => (
							<span key={p.name}>
								<a
									href={p.source}
									target="_blank"
									rel="noopener noreferrer"
									className="underline underline-offset-2 hover:text-foreground"
								>
									{p.name}
								</a>
								{i < PROVIDERS.length - 1 ? ", " : ". "}
							</span>
						))}
						Server example from Hetzner's{" "}
						<a
							href={HETZNER_SOURCE}
							target="_blank"
							rel="noopener noreferrer"
							className="underline underline-offset-2 hover:text-foreground"
						>
							EU price list
						</a>
						. Bandwidth, storage and team seats are not included, and real
						memory use depends on your apps. Vercel is left out: it has no
						always-on workers and its Postgres comes from partners.
					</p>
				</div>
			</div>
		</div>
	);
}
