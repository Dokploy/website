"use client";

import { useEffect, useState } from "react";
import {
	type Line,
	LinesPanel,
	Panel,
	PanelHeader,
	PanelTabs,
	useCycle,
} from "./panel";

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

export function SandboxPanel() {
	const cycle = useCycle(SANDBOX_RUNS.length, 6500);
	const run = SANDBOX_RUNS[cycle.active];
	return (
		<Panel {...cycle.hover}>
			<PanelHeader
				title={
					<>
						Sandbox · <span className="font-mono">agent-run-42</span>
					</>
				}
				badge="Running"
				live
			/>
			<PanelTabs
				label="Sandbox templates"
				items={SANDBOX_RUNS.map((r) => r.template)}
				cycle={cycle}
			>
				<span className="ml-auto self-center text-muted-foreground">
					+7 more
				</span>
			</PanelTabs>
			<div key={run.template} className="lp-fu min-h-[244px]">
				<LinesPanel lines={sandboxLines(run)} />
			</div>
			<div className="grid grid-cols-2 gap-px border-t border-border bg-border text-xs sm:grid-cols-4">
				{[
					["CPU", "1 vCPU"],
					["Memory", "512 MB"],
					["Network", "Isolated"],
					["Idle timeout", null],
				].map(([k, v]) => (
					<div key={k} className="bg-card px-[18px] py-3">
						<div className="text-muted-foreground">{k}</div>
						<div className="mt-1 font-mono text-foreground">
							{v ?? <IdleCountdown resetKey={cycle.cycle} />}
						</div>
					</div>
				))}
			</div>
		</Panel>
	);
}
