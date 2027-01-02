import { cn } from "@/lib/utils";
import { Panel, PanelHeader } from "./panel";

export type AgentStep = {
	mark: string;
	text: string;
	meta?: string;
	ok?: boolean;
};

const DEPLOY_STEPS: AgentStep[] = [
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

export function AgentPanel({
	prompt = "Deploy the feat/payments branch of api to staging and show me the logs.",
	steps = DEPLOY_STEPS,
	reply = "Deployed. The build passed and the health check returns 200. No errors in the last 5 minutes of logs.",
}: {
	prompt?: string;
	steps?: AgentStep[];
	reply?: string;
}) {
	return (
		<Panel>
			<PanelHeader title="Agent session" badge="Connected · mcp" live />
			<div className="flex flex-col gap-4 p-5">
				<div className="max-w-[85%] self-end rounded-xl bg-accent px-3.5 py-3 text-sm leading-normal text-foreground shadow-[inset_0_0_0_1px_hsl(var(--input))]">
					{prompt}
				</div>
				<div className="flex flex-col gap-[9px] font-mono text-[12.5px] leading-normal">
					{steps.map((s, i) => (
						<div
							key={s.text}
							className="lp-ag flex flex-wrap items-baseline gap-x-2.5"
							style={{ animationName: `lp-ag${i}` }}
						>
							<span
								className={cn(
									s.ok
										? "text-green-400"
										: s.mark === "·"
											? "text-muted-foreground/70"
											: "text-[var(--a)]",
								)}
							>
								{s.mark}
							</span>
							<span
								className={cn(
									s.mark === "·"
										? "text-muted-foreground"
										: s.ok
											? "text-foreground"
											: "text-foreground/85",
								)}
							>
								{s.text}
							</span>
							{s.meta && (
								<span
									className={cn(
										s.ok
											? "text-foreground underline underline-offset-[3px]"
											: "text-muted-foreground",
									)}
								>
									{s.meta}
								</span>
							)}
						</div>
					))}
				</div>
				<div
					className="lp-ag border-t border-dashed border-input pt-4 text-sm leading-relaxed text-foreground/85"
					style={{ animationName: "lp-ag6" }}
				>
					{reply}
				</div>
			</div>
		</Panel>
	);
}
