import { CallToAction } from "@/components/CallToAction";
import { AgentPanel, type AgentStep } from "@/components/landing/AgentPanel";
import { SandboxPanel } from "@/components/landing/SandboxPanel";
import { Action } from "@/components/page/Action";
import { CheckList } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { HeroPanel } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Split } from "@/components/page/Split";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bot,
	Box,
	Code,
	Cpu,
	FileCode,
	FlaskConical,
	Layers,
	Network,
	Server,
	ShieldCheck,
	Terminal,
	Timer,
	Workflow,
} from "lucide-react";
import { Fragment, type ReactNode } from "react";

const SANDBOX_DOCS_URL = "https://docs.dokploy.com/docs/core/sandboxes";

const metadata: Metadata = {
	title: "Sandbox Software for AI Agents and Code Execution",
	description:
		"Run AI-generated code and scripts in isolated Docker sandboxes. Control resources, network access, and execution through Dokploy's API and MCP server.",
	alternates: {
		canonical: "https://dokploy.com/sandbox-software",
	},
	openGraph: {
		title: "Sandbox Software for AI Agents and Code Execution | Dokploy",
		description:
			"Run AI-generated code and scripts in isolated Docker sandboxes. Control resources, network access, and execution through Dokploy's API and MCP server.",
		images: "/og.png",
		type: "website",
	},
};

export const Route = createFileRoute("/sandbox-software")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: SandboxSoftwarePage,
});

const useCases = [
	{
		icon: Bot,
		title: "AI agent code execution",
		description:
			"Let AI agents execute code they generate in temporary Docker containers, without accessing your application networks. Run scripts, inspect their output, and remove the sandbox when the task is complete.",
	},
	{
		icon: FlaskConical,
		title: "Test scripts and dependencies",
		description:
			"Try new packages, commands, and scripts without installing anything on your server. Test new code, identify bugs, and inspect results in a disposable sandbox environment.",
	},
	{
		icon: FileCode,
		title: "Run user-submitted code",
		description:
			"Execute user-submitted scripts in resource-limited containers for code interpreters and software testing. Restrict network access, and use gVisor for stronger isolation when running untrusted code.",
	},
	{
		icon: Workflow,
		title: "Run one-off automations",
		description:
			"Execute automated scripts and background tasks in temporary environments with the dependencies they need. Set resource limits and control network access. Dokploy will clean up the container when it is no longer active.",
	},
];

const workflowSteps = [
	{
		icon: Box,
		title: "Create your sandbox",
		description:
			"Select a server, choose a built-in runtime or custom Docker image, and configure the hardware resources your code can use. Dokploy creates a separate container with your chosen settings.",
	},
	{
		icon: Terminal,
		title: "Run code and manage files",
		description:
			"Execute commands from the built-in console or through the API. Write files into the sandbox, read the output, and retrieve results without needing direct access to the host.",
	},
	{
		icon: Timer,
		title: "Clean up automatically",
		description:
			"Set an inactivity timeout to remove sandboxes that are no longer being used. Sandboxes default to a five-minute inactivity timeout and have a maximum lifetime of 24 hours. Files and processes are lost when the sandbox stops.",
	},
];

const controlFeatures = [
	{
		icon: Layers,
		title: "Choose your preferred runtime",
		href: `${SANDBOX_DOCS_URL}#templates`,
		description:
			"Start with built-in templates for Python, Node.js, Go, Rust, Java, and other languages, or use your own Docker image. Each sandbox comes with a working directory and runs commands as a non-root user.",
	},
	{
		icon: Cpu,
		title: "Set CPU and memory limits",
		href: "https://docs.dokploy.com/docs/core/monitoring",
		description:
			"Control how much CPU and memory each sandbox can use, with process limits and swap disabled. Set an inactivity timeout so temporary containers don't keep consuming resources when they're no longer needed.",
	},
	{
		icon: Network,
		title: "Control network access",
		href: "https://docs.dokploy.com/docs/core/networks",
		description:
			"Run sandboxes with network access disabled by default, or enable internet access if your code needs it. Each sandbox gets a dedicated network and can't connect directly to other sandboxes or your application networks.",
	},
	{
		icon: Code,
		title: "Execute commands through the API",
		href: "https://docs.dokploy.com/docs/api",
		description:
			"Create sandboxes, execute commands, and read or write files using the Dokploy API. Retrieve command output and exit codes programmatically, or stream output as commands run.",
	},
	{
		icon: Server,
		title: "Run sandboxes on your infrastructure",
		href: "https://docs.dokploy.com/docs/core/remote-servers",
		description:
			"Run sandboxes on the Dokploy server or a connected remote server, depending on your setup. Dokploy Cloud requires a connected remote server for sandboxes. For untrusted code, use a server separate from your applications.",
	},
	{
		icon: ShieldCheck,
		title: "Strengthen sandbox isolation",
		href: `${SANDBOX_DOCS_URL}#using-gvisor`,
		description:
			"Dokploy drops Linux capabilities, restricts privilege escalation, and runs commands as a non-root user. Standard Docker sandboxes share the host operating system kernel; install gVisor for stronger isolation of untrusted code.",
	},
];

const mcpPoints = [
	"Create sandboxes with your preferred runtime and resource limits",
	"Execute commands and retrieve their output",
	"Read, write, and list files inside a sandbox",
	"Manage timeouts and stop sandboxes when tasks are complete",
];

const inlineLinkClassName =
	"text-foreground underline-offset-4 hover:underline";

const faqs: { question: string; answer: ReactNode[] }[] = [
	{
		question: "What is sandbox software?",
		answer: [
			"Sandbox software provides an isolated space to run programs and test code outside your application containers.",
			"Dokploy's Sandboxes feature uses temporary Docker containers rather than full virtual machines. Run AI-generated code or automations with resource limits, network controls, and a defined lifetime.",
		],
	},
	{
		question: "How do I create a sandbox in Dokploy?",
		answer: [
			"Open Sandboxes in the Dokploy dashboard, select your server, and click Create Sandbox. Choose a runtime template or custom Docker image, configure the CPU, memory, network access, and timeout, then create the sandbox. You can also create sandboxes programmatically using the API or MCP server.",
		],
	},
	{
		question: "Can AI agents run code in Dokploy Sandboxes?",
		answer: [
			"Yes. Dokploy's MCP server exposes sandbox operations to compatible AI agents, including creating containers, running commands, and managing files. Agents can execute generated code and inspect the results without connecting directly to your application networks.",
		],
	},
	{
		question: "How secure are Dokploy Sandboxes?",
		answer: [
			"Dokploy Sandboxes drop Linux capabilities, run commands as a non-root user, and enforce CPU, memory, and process limits. Network access is disabled by default.",
			<Fragment key="security-runtime">
				The default Docker runtime shares the host operating system kernel. For
				stronger isolation when running untrusted or potentially malicious code,
				configure gVisor. Grant sandbox{" "}
				<Link
					href={`${SANDBOX_DOCS_URL}#permissions`}
					className={inlineLinkClassName}
				>
					Create permission
				</Link>{" "}
				only to trusted users, since they can control container files and extend
				the sandbox&apos;s lifetime.
			</Fragment>,
		],
	},
	{
		question: "How long does a sandbox last?",
		answer: [
			"Sandboxes have a configurable inactivity timeout, which defaults to five minutes. Activity such as executing commands or writing files resets the timeout. Sandboxes also have a default maximum lifetime of 24 hours. When a sandbox stops, its files and processes are lost.",
		],
	},
	{
		question: "Can I deploy applications inside a sandbox?",
		answer: [
			"Dokploy Sandboxes are designed for temporary code execution, not application hosting. They don't support public domains, exposed ports, or persistent volumes. To deploy an application that users can access, use Dokploy's normal application deployment features instead.",
		],
	},
	{
		question: "What are the benefits of using sandbox software?",
		answer: [
			"Sandbox software reduces the risk of testing scripts directly in development or production environments. Developers can experiment with new code and inspect its behavior in a separate container.",
			"With Dokploy, test AI-generated code, debug errors, and run automated tasks in temporary Docker containers. Set CPU and memory limits, restrict network access, and remove inactive sandboxes automatically.",
		],
	},
	{
		question: "How do I use sandbox software?",
		answer: [
			"In Dokploy, open Sandboxes in the dashboard, select a server, and create a sandbox using a built-in runtime template or custom Docker image.",
			"Configure its CPU, memory, network access, and inactivity timeout, then execute commands through the built-in console. You can also use Dokploy's API or MCP server to create sandboxes, execute code, and manage files programmatically.",
		],
	},
];

const SANDBOX_STEPS: AgentStep[] = [
	{ mark: "→", text: "Creating sandbox", meta: "python" },
	{ mark: "·", text: "Running on an isolated network" },
	{ mark: "→", text: "Writing file", meta: "/home/user/main.py" },
	{ mark: "→", text: "Running command", meta: "python3 main.py" },
	{ mark: "→", text: "Reading output", meta: "stdout" },
	{ mark: "✓", text: "Finished in 38 ms", meta: "exit code 0", ok: true },
];

function SandboxSoftwarePage() {
	return (
		<>
			<PageHero
				title="Run AI code in isolated sandboxes"
				description="Give AI agents and team members a controlled sandbox environment to execute code, run commands, and work with files. Dokploy creates temporary Docker containers with CPU and memory limits and configurable network access."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href={SANDBOX_DOCS_URL} variant="outline">
							Read the Docs
						</Action>
					</>
				}
				footer={
					<HeroPanel>
						<SandboxPanel />
					</HeroPanel>
				}
			/>
			<Section
				title="Run and test code in a sandbox"
				description="From AI-generated scripts to automated tasks, Dokploy's sandbox software gives software developers an isolated environment for testing and debugging code. Run new code without installing dependencies on your server or connecting to your application networks."
			>
				<FeatureGrid items={useCases} columns={2} />
			</Section>
			<Section
				title="Create and manage sandboxes in minutes"
				description="Set up a temporary execution environment directly from the Dokploy dashboard, or create and control sandboxes programmatically through the API."
				action={
					<Action href={SANDBOX_DOCS_URL} variant="outline">
						Explore Dokploy Sandboxes
					</Action>
				}
			>
				<FeatureGrid cards items={workflowSteps} numbered />
			</Section>
			<Section
				title="Control every sandbox environment"
				description="Configure where your code runs, limit the hardware resources it can use, and manage sandbox operations and network settings through Dokploy's dashboard and API."
			>
				<FeatureGrid items={controlFeatures} />
			</Section>
			<Section
				title="From sandbox to deployment"
				description={
					<>
						<p>
							Sandboxes are designed for temporary code execution, not
							application hosting. They don't expose public ports, support
							domains, or retain files after they stop.
						</p>
						<p>
							Once you've tested your code, deploy your application separately
							using Dokploy's{" "}
							<Link
								href="/features/application-deployment-platform"
								className="text-foreground underline underline-offset-4"
							>
								application deployment
							</Link>{" "}
							features, including Docker images, buildpacks, and Git-based
							deployments.
						</p>
					</>
				}
				action={
					<Action href="/deploy-ai">Deploy AI applications with Dokploy</Action>
				}
			/>
			<Split
				title="Connect AI agents to sandboxes with MCP"
				description="The standalone Dokploy MCP server (@dokploy/mcp) lets AI coding agents create and manage sandboxes. Connect a supported MCP client using a Dokploy API key. The agent inherits the key owner's permissions, so restrict access to the operations it needs."
				points={<CheckList items={mcpPoints} className="text-left" />}
				action={
					<Action
						href="https://docs.dokploy.com/docs/core/mcp"
						variant="outline"
					>
						Explore the Dokploy MCP server
					</Action>
				}
			>
				<AgentPanel
					prompt="Run this Python script in a sandbox and show me the output."
					steps={SANDBOX_STEPS}
					reply="The script ran in an isolated container with no network access and printed [1, 1, 2, 3, 5, 8, 13, 21]."
				/>
				<p className="mt-5 text-center text-sm text-muted-foreground">
					Cursor, Copilot, Claude, and any MCP-compatible agent
				</p>
			</Split>
			<FaqSection
				title="Sandbox software FAQs"
				items={faqs}
				defaultOpen={faqs[0].question}
			/>
			<CallToAction
				title="Start running code in sandboxes"
				description="Give AI agents and automation tools a temporary environment to execute code, with configurable resource limits, network controls, and API access."
				actions={
					<>
						<Action href={SANDBOX_DOCS_URL}>Read the docs</Action>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
							variant="outline"
						>
							Get started
						</Action>
					</>
				}
			/>
		</>
	);
}
