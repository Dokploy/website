import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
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
	ShieldCheck,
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
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<section className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="mx-auto max-w-4xl text-center">
						<h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
							Empower your employees to deploy AI
						</h1>
						<p className="mt-6 text-balance text-lg text-muted-foreground">
							Your teams are building with AI. Dokploy gives approved employees
							a simpler way to deploy AI-built apps on infrastructure your
							engineers configure, with access controls and monitoring in place.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
							<Button asChild>
								<Link href="/contact" aria-label="Contact Dokploy sales">
									Contact sales
								</Link>
							</Button>
							<Button variant="outline" asChild>
								<Link
									href="https://docs.dokploy.com/docs/core"
									aria-label="View Dokploy documentation"
									className="text-foreground"
								>
									View documentation
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* Everything you need to start deploying AI today */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Everything you need to start deploying AI today
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Take apps from AI coding tools to a live URL with Dokploy. Connect
							AI agents, deploy from Git or containers, test in a sandbox, and
							use an external AI model for Compose generation or log analysis.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{coreFeatures.map((feature) => (
							<div
								key={feature.title}
								className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									<Link href={feature.href} className={inlineLinkClassName}>
										{feature.title}
									</Link>
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Test AI-generated code in sandboxes */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Test AI-generated code in sandboxes
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Run AI-generated code and test dependencies in temporary Docker
							containers before you deploy an application. Use Dokploy Sandboxes
							alongside your deployment workflows to test without putting your
							main codebase at risk.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{sandboxFeatures.map((feature) => (
							<div
								key={feature.title}
								className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
					<div className="mt-12 flex justify-center">
						<Button asChild>
							<Link href="/sandbox-software">Explore Dokploy Sandboxes</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Built for teams that need guardrails, not gatekeepers */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Built for teams that need guardrails, not gatekeepers
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							AI-generated code moves fast. Dokploy Enterprise adds{" "}
							<Link
								href="https://docs.dokploy.com/docs/core/enterprise/custom-roles"
								className={inlineLinkClassName}
							>
								custom roles
							</Link>
							, SSO, audit logs, and application authentication to help your
							organization control deployment access and operations.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
						{guardrailFeatures.map((feature) => (
							<div
								key={feature.title}
								className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</div>
						))}
					</div>
					<div className="mt-12 flex justify-center">
						<Button asChild>
							<Link href="/enterprise">Discover Dokploy Enterprise</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Test freely. Ship confidently. */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Test freely. Ship confidently.
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Test code, manage deployment workflows, and give approved
							employees the tools to ship AI-built apps. Set permissions and
							review changes before applications reach production.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<FlaskConical className="size-4" />
							</div>
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Test with safeguards
							</h3>
							<ul className="mt-4 space-y-3 text-sm text-muted-foreground">
								{testFreelyPoints.map((point) => (
									<li key={point} className="flex gap-3">
										<ShieldCheck className="mt-0.5 size-4 flex-shrink-0 text-emerald-500" />
										<span>{point}</span>
									</li>
								))}
							</ul>
						</div>
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<Rocket className="size-4" />
							</div>
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Empower your team
							</h3>
							<ul className="mt-4 space-y-3 text-sm text-muted-foreground">
								{empowerTeamPoints.map((point) => (
									<li key={point} className="flex gap-3">
										<ShieldCheck className="mt-0.5 size-4 flex-shrink-0 text-emerald-500" />
										<span>{point}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</Container>
			</section>

			{/* OpenClaw */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-3xl text-center">
						<div className="mx-auto mb-6 flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground">
							<Sparkles className="size-5" />
						</div>
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Get started with OpenClaw in one click
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							OpenClaw is an open-source AI assistant for messaging and
							automation that you can self-host using a{" "}
							<Link href="/templates/openclaw" className={inlineLinkClassName}>
								Dokploy template
							</Link>
							. Configure the AI providers, credentials, and access settings for
							your use case. Requests to connected external AI models may leave
							your infrastructure.
						</p>
						<div className="mt-10">
							<Button variant="outline" asChild>
								<Link href="/templates/openclaw">
									View the OpenClaw template
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* Dokploy Cloud CTA */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Unlock Your Deployment Potential with Dokploy Cloud
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy Cloud manages the deployment control plane while your apps
							run on connected servers. Deploy and manage Docker services
							through the dashboard, with Traefik routing and managed updates
							for the Dokploy instance.
						</p>
						<div className="mt-10">
							<Button asChild>
								<Link
									href="https://app.dokploy.com/register"
									target="_blank"
									rel="noopener noreferrer"
								>
									Create an account
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
