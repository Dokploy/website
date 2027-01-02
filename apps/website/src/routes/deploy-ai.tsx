import { CallToAction } from "@/components/CallToAction";
import { AgentPanel } from "@/components/landing/AgentPanel";
import { SandboxPanel } from "@/components/landing/SandboxPanel";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { HeroPanel } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { Split } from "@/components/page/Split";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Activity,
	Bot,
	Boxes,
	Cpu,
	FileSearch,
	FlaskConical,
	KeyRound,
	MousePointerClick,
	Network,
	Rocket,
	SlidersHorizontal,
	Sparkles,
	Terminal,
	Users,
} from "lucide-react";

const metadata: Metadata = {
	title: "Deploy AI Apps Securely with Dokploy",
	description:
		"Deploy AI-built apps with Dokploy. Connect AI agents via MCP, generate Compose stacks, analyze logs, and control access with Enterprise features.",
	alternates: {
		canonical: "https://dokploy.com/deploy-ai",
	},
	openGraph: {
		title: "Deploy AI Apps Securely with Dokploy",
		description:
			"Deploy AI-built apps with Dokploy. Connect AI agents via MCP, generate Compose stacks, analyze logs, and control access with Enterprise features.",
		images: "/og.png",
		type: "website",
	},
};

export const Route = createFileRoute("/deploy-ai")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DeployAIPage,
});

const inlineLinkClassName =
	"text-foreground underline-offset-4 hover:underline";

const coreFeatures = [
	{
		icon: Bot,
		title: "Connect AI agents directly to Dokploy",
		href: "https://docs.dokploy.com/docs/core/mcp",
		description:
			"Dokploy has a built-in MCP server. Paste its URL into Claude, Cursor or VS Code, sign in, and pick an organization: agents can deploy, check app status and manage services with your permissions, secrets redacted and every action in the audit log. They can't delete services or projects.",
	},
	{
		icon: Boxes,
		title: "Deploy any app, from any source",
		href: "/features/application-deployment-platform",
		description:
			"Deploy apps built with generative AI from Git, a Docker image, or Docker Compose. Once engineers configure infrastructure and permissions, approved team members can manage deployments.",
	},
	{
		icon: Activity,
		title: "Catch issues before they become problems",
		href: "/features/container-server-monitoring",
		description:
			"Monitor AI-built apps and inspect deployment logs. Configure rollbacks for supported releases, or connect an AI provider to help analyze errors.",
	},
	{
		icon: Sparkles,
		title: "Generate a stack with the AI assistant",
		href: "https://docs.dokploy.com/docs/core/ai",
		description:
			"Describe the service you need and Dokploy's AI assistant generates a Docker Compose configuration to review and edit before deployment. Connect your own AI model provider to start.",
	},
	{
		icon: FileSearch,
		title: "Let AI read the logs for you",
		href: "https://docs.dokploy.com/docs/core/ai#analyzing-deployment-and-runtime-logs",
		description:
			"Use AI-assisted log analysis to investigate deployment and runtime errors. Dokploy sends selected logs to your configured AI provider. Review what your services log before sharing it.",
	},
	{
		icon: Cpu,
		title: "Bring your own model",
		href: "https://docs.dokploy.com/docs/core/ai#managing-providers",
		description:
			"Connect OpenAI, Anthropic, Ollama, or another supported provider using your own key and model settings. Dokploy does not bundle an AI model or include API usage costs.",
	},
];

const sandboxFeatures = [
	{
		icon: Terminal,
		title: "Run code before deployment",
		description:
			"Execute AI-generated scripts, test dependencies, and inspect output in temporary Docker containers. Retrieve the files you need before the sandbox expires.",
	},
	{
		icon: SlidersHorizontal,
		title: "Control execution and access",
		description:
			"Set CPU and memory limits, inactivity timeouts, and network access. For stronger isolation when running untrusted code, configure gVisor on a separate execution server.",
	},
	{
		icon: Bot,
		title: "Connect agents with MCP",
		description:
			"AI agents can create sandboxes, execute commands, and manage files through MCP. When the application is ready for users, deploy it separately through Dokploy.",
	},
];

const guardrailFeatures = [
	{
		icon: Users,
		title: "Separate every team's environment",
		description:
			"Use organizations, projects, and environments to organize AI-built apps. Assign roles and permissions so teams only access or deploy the resources they are authorized to manage, without running a separate Dokploy instance for every team.",
	},
	{
		icon: MousePointerClick,
		title: "Let approved employees deploy apps",
		description:
			"Give approved team members a simple interface to manage applications once engineers have configured the servers, deployment settings, and permissions. Users can ship internal tools without needing a command line for every change.",
	},
	{
		icon: Network,
		title: "Control access to deployed apps",
		description:
			"With Dokploy Enterprise, protect supported application domains with SSO and Traefik forward authentication. Use an OIDC identity provider to control who can sign in, and assign custom domains to deployed apps.",
	},
	{
		icon: KeyRound,
		title: "Sign in with your existing identity provider",
		description:
			"Dokploy Enterprise supports SSO through Okta, Microsoft Entra ID, and Auth0. Configure SCIM provisioning to sync access as users join or leave.",
	},
];

const testFreelyPoints = [
	"Test AI-generated code in temporary sandboxes before deployment",
	"Keep sandbox networks apart from application networks",
	"Review deployment actions in Enterprise audit logs",
	"Configure rollbacks for supported app releases",
	"Test changes in previews before they go live",
];

const empowerTeamPoints = [
	"Let approved teams deploy apps from AI-generated code",
	"Have engineers configure infrastructure and permissions",
	"Assign app domains and access controls",
	"Use Enterprise SSO and roles to manage access",
	"Promote internal demos to production when ready",
];

function DeployAIPage() {
	return (
		<>
			<PageHero
				title="Empower your employees to deploy AI"
				description="Your teams are building with AI. Dokploy gives approved employees a simpler way to deploy AI-built apps on infrastructure your engineers configure, with access controls and monitoring in place."
				actions={
					<>
						<Action href="/contact" label="Contact Dokploy sales">
							Contact sales
						</Action>
						<Action
							href="https://docs.dokploy.com/docs/core"
							label="View Dokploy documentation"
							variant="outline"
						>
							View documentation
						</Action>
					</>
				}
				footer={
					<HeroPanel>
						<AgentPanel />
					</HeroPanel>
				}
			/>
			<Section
				title="Everything you need to start deploying AI today"
				description="Take apps from AI coding tools to a live URL with Dokploy. Connect AI agents, deploy from Git or containers, test in a sandbox, and use an external AI model for Compose generation or log analysis."
			>
				<FeatureGrid cards items={coreFeatures} />
			</Section>
			<Split
				title="Test AI-generated code in sandboxes"
				description="Run AI-generated code and test dependencies in temporary Docker containers before you deploy an application. Use Dokploy Sandboxes alongside your deployment workflows to test without putting your main codebase at risk."
				action={
					<Action href="/sandbox-software">Explore Dokploy Sandboxes</Action>
				}
				footer={<FeatureGrid items={sandboxFeatures} />}
			>
				<SandboxPanel />
			</Split>
			<Section
				title="Built for teams that need guardrails, not gatekeepers"
				description={
					<p>
						AI-generated code moves fast. Dokploy Enterprise adds{" "}
						<Link
							href="https://docs.dokploy.com/docs/core/enterprise/custom-roles"
							className="text-foreground underline underline-offset-4"
						>
							custom roles
						</Link>
						, SSO, audit logs, and application authentication to help your
						organization control deployment access and operations.
					</p>
				}
				action={<Action href="/enterprise">Discover Dokploy Enterprise</Action>}
			>
				<FeatureGrid items={guardrailFeatures} columns={2} />
			</Section>
			<Section
				center
				title="Test freely. Ship confidently."
				description="Test code, manage deployment workflows, and give approved employees the tools to ship AI-built apps. Set permissions and review changes before applications reach production."
			>
				<CheckColumns
					items={[
						{
							icon: FlaskConical,
							title: "Test with safeguards",
							points: testFreelyPoints,
						},
						{
							icon: Rocket,
							title: "Empower your team",
							points: empowerTeamPoints,
						},
					]}
				/>
			</Section>
			<Section
				title="Get started with OpenClaw in one click"
				description={
					<p>
						OpenClaw is an open-source AI assistant for messaging and automation
						that you can self-host using a{" "}
						<Link
							href="/templates/openclaw"
							className="text-foreground underline underline-offset-4"
						>
							Dokploy template
						</Link>
						. Configure the AI providers, credentials, and access settings for
						your use case. Requests to connected external AI models may leave
						your infrastructure.
					</p>
				}
				action={
					<Action href="/templates/openclaw" variant="outline">
						View the OpenClaw template
					</Action>
				}
			/>
			<CallToAction
				title="Unlock Your Deployment Potential with Dokploy Cloud"
				description="Dokploy Cloud manages the deployment control plane while your apps run on connected servers. Deploy and manage Docker services through the dashboard, with Traefik routing and managed updates for the Dokploy instance."
			/>
		</>
	);
}
