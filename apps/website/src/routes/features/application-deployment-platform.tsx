import { CallToAction } from "@/components/CallToAction";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Action } from "@/components/page/Action";
import { BandRow } from "@/components/page/Band";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { InstallCommand } from "@/components/page/InstallCommand";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { Split } from "@/components/page/Split";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bot,
	Clock,
	Cloud,
	CloudCog,
	Code2,
	CopyPlus,
	Eye,
	FileCode,
	FileDiff,
	FolderInput,
	GitPullRequest,
	Hammer,
	HeartPulse,
	History,
	KeyRound,
	Layers,
	LayoutDashboard,
	Network,
	RotateCcw,
	Server,
	Shield,
	SlidersHorizontal,
	Sparkles,
	Tag,
	Users,
	Webhook,
	Workflow,
	Wrench,
} from "lucide-react";

const metadata: Metadata = {
	title: "Application Deployment Platform & Tool",
	description:
		"Dokploy is the open-source application deployment platform that takes your apps from Git push to live URL. One deployment tool for builds, previews, and rollbacks.",
};

export const Route = createFileRoute(
	"/features/application-deployment-platform",
)({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ApplicationDeploymentPlatformPage,
});

const professionalFeatures = [
	{
		icon: Code2,
		title: "Support for multiple languages",
		description:
			"Deploy apps written in Node, PHP, Python, Go, Ruby, and more. Dokploy does not restrict programming languages.",
	},
	{
		icon: Layers,
		title: "Deploy any app with any stack",
		description:
			"Dokploy supports single services, multi-service apps, and static sites. Deploy from Git, a container registry, Docker Compose, or a zip upload.",
	},
	{
		icon: Wrench,
		title: "Your build, your way",
		description:
			"Choose Nixpacks, Railpack, Heroku or Paketo Buildpacks, a Dockerfile, or a static build. Switch strategies per application without reworking your pipeline.",
	},
	{
		icon: Hammer,
		title: "Dedicated build servers",
		description:
			"Run builds on a separate build server and push the image to your registry, so production servers keep their resources for running apps.",
	},
	{
		icon: KeyRound,
		title: "Secrets from your vault",
		description:
			"Reference secrets from HashiCorp Vault, Infisical, AWS Secrets Manager, AWS Parameter Store, Doppler, Azure Key Vault, Scaleway, or Phase. They are resolved at deploy time.",
	},
	{
		icon: Network,
		title: "Networks and DNS in one place",
		description:
			"Create and attach Docker networks per service, and manage DNS records for Cloudflare, Route 53, Porkbun, Infomaniak, and OVH from the dashboard.",
	},
];

const automationFeatures = [
	{
		icon: Webhook,
		title: "Use webhooks to auto-deploy",
		description:
			"Trigger deployments automatically on every git push from GitHub, GitLab, Bitbucket, or Gitea.",
	},
	{
		icon: Eye,
		title: "Test changes before they go live",
		description:
			"Spin up isolated preview environments to test applications before they reach production.",
	},
	{
		icon: FolderInput,
		title: "Set up automated watch paths",
		description:
			"Monitor directories or files for changes and trigger actions when they're modified.",
	},
	{
		icon: Tag,
		title: "Deploy on push or on tag",
		description:
			"Choose whether a branch push or a new Git tag triggers the deployment, so releases ship only when you cut them.",
	},
	{
		icon: FileDiff,
		title: "Patch files at build time",
		description:
			"Apply file patches on top of the repository during the build, without forking or committing changes upstream.",
	},
	{
		icon: Sparkles,
		title: "Built-in AI assistant",
		description:
			"Describe what you need and generate a Docker Compose stack to deploy, or analyze build and runtime logs. Bring your own AI provider key.",
	},
];

const deploymentOptions = [
	{
		icon: Server,
		title: "On-Premise Deployment",
		points: [
			"Complete data sovereignty",
			"Maximum security control",
			"Compliance with strict regulations",
			"No external dependencies",
		],
	},
	{
		icon: Cloud,
		title: "Cloud Deployment",
		points: [
			"Rapid scaling capabilities",
			"Reduced infrastructure overhead",
			"Global availability",
			"Managed infrastructure",
		],
	},
];

const platformFeatures = [
	{
		icon: Workflow,
		title: "Automate deployments with CI/CD",
		description:
			"Build and publish applications in any continuous integration, continuous delivery (or continuous deployment) pipeline.",
	},
	{
		icon: FileCode,
		title: "Consistent configuration",
		description:
			"Share variables at the project and environment level, duplicate environments, and export a project to import it into another Dokploy instance.",
	},
	{
		icon: RotateCcw,
		title: "Rollback capabilities built in",
		description:
			"Enable rollbacks to keep previous release images in your registry, so teams recover quickly when new features impact production.",
	},
	{
		icon: LayoutDashboard,
		title: "Single dashboard with analytics",
		description:
			"Manage deployment tools, environments, infrastructure, and analytics from a single dashboard as you scale.",
	},
	{
		icon: CloudCog,
		title: "Simplify infrastructure management",
		description:
			"Manage your servers and cloud resources across cloud providers from one place.",
	},
	{
		icon: Clock,
		title: "Automation beyond deployments",
		description:
			"Run cron jobs to automate recurring tasks for apps, services, and data workflows.",
	},
];

const deploymentSteps = [
	{
		title: "Set up Dokploy",
		description: (
			<>
				<p>
					Run one command to install Dokploy on your VPS, or create a Dokploy
					Cloud account and skip server maintenance entirely.
				</p>
				<InstallCommand compact className="mt-4" />
			</>
		),
	},
	{
		title: "Connect a server",
		description:
			"A self-hosted install is ready to deploy to straight away, and you can add remote servers over SSH. On the Dokploy Cloud platform, connect the server you want to deploy to in a few clicks.",
	},
	{
		title: "Create a project and add your application",
		description:
			"Point it at a Git repository, a Docker image, or a Docker Compose file, then choose the branch you want to ship from.",
	},
	{
		title: "Configure the build",
		description:
			"Pick Nixpacks, Railpack, Buildpacks, a Dockerfile, or a static build, add your environment variables, and generate a domain with automatic HTTPS.",
	},
	{
		title: "Deploy and monitor",
		description:
			"Click deploy and watch the logs in real time. Turn on auto-deploy to ship on every push, and roll back if a release misbehaves.",
	},
];

const environmentFeatures = [
	{
		icon: Layers,
		title: "Multiple environments per project",
		description:
			"Every project starts with a production environment. Add staging and development environments to keep work separated without duplicating projects.",
	},
	{
		icon: GitPullRequest,
		title: "Preview environments",
		description:
			"Open a pull request on GitHub and test it in an isolated preview deployment before changes reach your users.",
	},
	{
		icon: SlidersHorizontal,
		title: "Environment-specific configurations",
		description:
			"Set different variables for different environments, with shared project-level variables so you never repeat yourself.",
	},
	{
		icon: CopyPlus,
		title: "Clone environments in one click",
		description:
			"Duplicate an existing environment, services included, to spin up a staging setup that mirrors production.",
	},
	{
		icon: HeartPulse,
		title: "Zero-downtime releases",
		description:
			"Configure health checks so a new version is confirmed ready before traffic switches over, and users never see a broken deploy.",
	},
	{
		icon: History,
		title: "Recover in seconds",
		description:
			"Turn on rollbacks to keep previous releases on hand and recover when a code change misbehaves in production.",
	},
];

const aiDeploymentFeatures = [
	{
		icon: Users,
		title: "Anyone can deploy",
		description:
			"Once Dokploy is set up, non-technical users can take code from an AI tool to a running app without engineering support.",
	},
	{
		icon: Layers,
		title: "Isolated team environments",
		description:
			"Multitenancy keeps every team's projects and data separate. AI experimentation stays contained.",
	},
	{
		icon: Bot,
		title: "AI agents via MCP",
		description:
			"Dokploy's built-in MCP server lets AI agents trigger deployments, query app state, and manage services. Paste one URL and sign in, no custom integration or API key.",
	},
	{
		icon: Shield,
		title: "Built-in governance",
		description:
			"SSO, audit logs, role-based access, and rollbacks. Speed from AI tools doesn't have to come at the cost of control.",
	},
];

const faqs = [
	{
		question: "Can I deploy Docker Compose apps with Dokploy?",
		answer:
			"Yes. Dokploy supports deploying applications with Docker Compose, which is ideal when your implementation spans multiple services, data stores, and supporting tools. You can deploy a Compose stack as part of your deployment workflows, keep configuration in your Compose file, and manage environments without increasing complexity as you scale.",
	},
	{
		question: "Which Git providers can I deploy from?",
		answer:
			"Dokploy integrates seamlessly with popular version control systems and workflows, including GitHub and other git providers such as GitLab, Gitea, and Atlassian tool Bitbucket. You can connect repos from these version control systems, automate deployments on code changes, and align deployment workflows with CI/CD practices. If your team already uses GitHub Actions or Atlassian, Dokploy fits into that process without forcing a new way of working.",
	},
	{
		question: "Can I deploy from a Docker registry?",
		answer:
			"Yes. You can deploy a Docker image directly from a registry, which is useful when you already build artifacts elsewhere or want tighter control over technologies and build tooling. This approach supports consistent deployments across environments and production, especially when combined with automation and rollback capabilities for safer releases.",
	},
	{
		question: "How do preview deployments work in Dokploy?",
		answer:
			"Preview deployments create environments for testing code changes before they reach production environments. When a pull request is opened or updated on GitHub, Dokploy builds a preview deployment so developers can validate functionality, reliability, and security in an isolated environment. This setup supports multiple environments, speeds up testing for new features, reduces the risk of deployment automation issues, and helps teams reduce errors before customers and users see changes in production.",
	},
	{
		question: "What is a deployment platform?",
		answer:
			"A deployment platform helps developers and teams deploy apps and services through a repeatable deployment process. It brings software deployment tools and deployment workflows into one place so you can manage setup, configuration, build, deployment, and infrastructure management from a single dashboard. The goal is speed and reliability: automate routine steps, reduce errors from manual work, and keep production environments secure as applications evolve and ship new features.",
	},
	{
		question:
			"What's the difference between a deployment platform and a software deployment platform?",
		answer:
			"In practice, they overlap. A deployment platform often focuses on the mechanics of deployment tools and infrastructure, while a software deployment platform emphasizes end-to-end software delivery, including CI/CD, continuous integration, and continuous delivery. A software deployment platform typically ties deployment workflows to version control systems, configuration files, and multiple environments, so teams can maintain consistency from development to production, with rollback capabilities when code changes introduce issues.",
	},
	{
		question: "Can I use Dokploy to deploy AI-generated apps?",
		answer:
			"Yes. Dokploy works with code from any source, including apps built or scaffolded by AI coding tools. You deploy using the same Git, Docker, and Compose workflows as any other application—there's no separate process for AI-generated code.",
	},
	{
		question: "What are examples of application deployment tools?",
		answer:
			"Common examples include Jenkins, an open-source automation server for builds and testing, GitHub Actions for CI/CD pipelines, Octopus Deploy for release management, and platforms like Dokploy that handle the full deployment process. The right choice depends on your deployment scenario. Pipeline tools automate individual steps, while a platform gives you one place to deploy applications, manage environments, and monitor everything you ship.",
	},
	{
		question: "Can I deploy applications for free?",
		answer:
			"Yes. Dokploy is open source and free to self-host, so the only cost is the server you run it on, with all the features you need to deploy and manage apps included. If you'd rather not manage the underlying infrastructure yourself when deploying software, Dokploy Cloud is a paid option that handles hosting, updates, and maintenance for you.",
	},
	{
		question: "Is Dokploy a CI/CD tool?",
		answer:
			"Dokploy handles the delivery side of CI/CD. It builds, deploys, and manages your applications, with webhooks that trigger automated deployments on every push. For continuous integration, it works alongside the testing tools you already use: run tests in GitHub Actions or another pipeline, publish a Docker image, and let Dokploy deploy it.",
	},
];

function ApplicationDeploymentPlatformPage() {
	return (
		<>
			<PageHero
				title="The Ultimate Application Deployment Platform"
				description="Deploy any type of application with our straightforward deployment tool. Benefit from multiple build types, Docker Compose support, and our native Git integration."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href="/contact" label="Contact Us" variant="outline">
							Contact Us
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/dashboard.webp"
						alt="Dokploy dashboard showing projects and deployed services"
					/>
				}
			/>
			<CustomerLogos />
			<Section
				title="Professional features for every developer"
				description="Take advantage of flexible features that empower everyone, no matter your build strategy or the size of your team."
			>
				<FeatureGrid cards items={professionalFeatures} />
			</Section>
			<Section
				title="Deploy the apps your teams are already building with AI"
				description="AI coding tools are changing how applications get written. Dokploy handles the deployment side, from AI-generated code to a live URL, powered by your existing workflows."
			>
				<FeatureGrid items={aiDeploymentFeatures} columns={4} />
				<BandRow
					title="Need a governed environment for AI tools?"
					description="See how Dokploy handles sandboxed deploys, non-technical users, and enterprise security for AI-built apps."
					actions={
						<Action href="/enterprise">Deploy AI tools with Dokploy</Action>
					}
				/>
			</Section>
			<Split
				title="Ship from GitHub, Bitbucket, and more"
				description="Connect a repo from any popular version control system and deploy on push with webhooks. We support GitHub, GitLab, Gitea, Bitbucket, Docker registries, and generic Git providers. Control exactly what changes trigger a release, including monorepos."
				image={{
					src: "/images/dokploy-provider-settings.webp",
					alt: "Dokploy application settings with the connected Git repository and autodeploy",
				}}
			/>
			<Section
				title="Automate deployments and test changes"
				description="Keep application deployments hands-off, while still staying in control of what ships and when."
			>
				<FeatureGrid items={automationFeatures} />
			</Section>
			<Section
				center
				title="Host Dokploy where your business needs it"
				description="Choose a deployment option that suits your business–on your infrastructure or ours. Dokploy runs on major Linux operating systems."
			>
				<CheckColumns items={deploymentOptions} />
			</Section>
			<Section
				title="Deploy your app in a few simple steps with Dokploy"
				description="Getting web applications from code to a live URL takes minutes, not days. Here are the 5 steps in the deployment process:"
			>
				<FeatureGrid items={deploymentSteps} numbered />
			</Section>
			<Split
				reverse
				title="Hundreds of templates to get started"
				description="Deploy popular open-source apps in one click with Dokploy Templates, a ready-to-run library of pre-configured apps you can deploy fast, without rebuilding the same stack from scratch."
				action={<Action href="/templates">Check out our templates</Action>}
				image={{
					src: "/templates.webp",
					alt: "Dokploy template library with ready to deploy open source apps",
				}}
			/>
			<Section
				title="Everything you need in a deployment platform"
				description="Dokploy is the software deployment platform for shipping anything from a single service to a full multi-container stack."
			>
				<FeatureGrid cards items={platformFeatures} />
			</Section>
			<Section
				title="What is an application deployment tool?"
				description="An application deployment tool automates the process of getting software from a code repository to a running service. Instead of copying files to servers and configuring everything by hand, teams push code and let the tool handle builds, releases, and the underlying infrastructure. Dokploy covers that whole workflow, from your version control system to monitoring and rollbacks, in one dashboard."
			/>
			<Section
				title="Deployment environments and strategies"
				description="Use deployment strategies that keep you shipping safely across the whole development lifecycle, from first commit to production environments."
			>
				<FeatureGrid items={environmentFeatures} />
			</Section>
			<FaqSection title="Application deployment FAQs" items={faqs} />
			<CallToAction />
		</>
	);
}
