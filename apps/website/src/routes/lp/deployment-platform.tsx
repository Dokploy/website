import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { Split } from "@/components/page/Split";
import { SpecTable } from "@/components/page/Tables";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	AlertTriangle,
	Bot,
	Boxes,
	CheckCircle2,
	Clock,
	Code2,
	Eye,
	FileCog,
	FlaskConical,
	GitBranch,
	Hammer,
	History,
	Layers,
	LayoutDashboard,
	Unlock,
	Webhook,
	Workflow,
	XCircle,
} from "lucide-react";

const metadata: Metadata = {
	title: "Application & Software Deployment Platform",
	description:
		"Dokploy's flexible, powerful application and software deployment platform enables self-hosting and secure AI app deployment, with Docker Compose support.",
	alternates: {
		canonical: "https://dokploy.com/lp/deployment-platform",
	},
	robots: {
		index: false,
		follow: false,
	},
};

export const Route = createFileRoute("/lp/deployment-platform")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: DeploymentPlatformLandingPage,
});

const professionalFeatures = [
	{
		icon: Code2,
		title: "Support for multiple languages",
		description:
			"Deploy apps written in Node, PHP, Python, Go, Ruby, and more. Dokploy does not restrict programming languages.",
	},
	{
		icon: Boxes,
		title: "Deploy any app with any stack",
		description:
			"Dokploy supports single services and multi-service apps. Deploy from Git, a container registry, or Docker Compose.",
	},
	{
		icon: Unlock,
		title: "Eliminate vendor lock-in",
		description:
			"Your apps, your servers, your data. A self-hosted PaaS gives you full control over where workloads run.",
	},
	{
		icon: Hammer,
		title: "Your build, your way",
		description:
			"Choose Nixpacks, Railpack, Heroku or Paketo Buildpacks, a Dockerfile, or a static build. Switch strategies per application without reworking your pipeline.",
	},
	{
		icon: GitBranch,
		title: "Ship from GitHub, Bitbucket, and more",
		description:
			"Connect your repo and deploy on push with webhooks. Control exactly what changes trigger a release, including monorepos.",
	},
	{
		icon: Bot,
		title: "Run your AI tools in-house",
		description:
			"Your tools run on your own server, so code, prompts, and outputs never leave your infrastructure. Create sandboxes where your team can deploy safely.",
	},
];

const comparisonRows = [
	{
		point: "Docker Compose",
		values: [
			{ status: "yes", text: "Native Compose support" },
			{ status: "yes", text: "Native Compose support" },
			{ status: "warn", text: "Dockerfile-first deploys" },
			{ status: "no", text: "No Docker deploys" },
			{ status: "warn", text: "Local Compose only" },
		],
	},
	{
		point: "Self-hosted option",
		values: [
			{ status: "yes", text: "Self-hosted VPS option" },
			{ status: "yes", text: "Self-hosted server option" },
			{ status: "yes", text: "Self-hosted PaaS option" },
			{ status: "no", text: "Managed cloud only" },
			{ status: "no", text: "Managed dyno platform" },
		],
	},
	{
		point: "Persistent storage",
		values: [
			{ status: "yes", text: "Built-in volume backups" },
			{ status: "warn", text: "Manual volume migration" },
			{ status: "warn", text: "Storage plugin needed" },
			{ status: "warn", text: "External Blob storage" },
			{ status: "no", text: "Ephemeral dyno filesystem" },
		],
	},
	{
		point: "Multi-server control",
		values: [
			{ status: "yes", text: "Remote server deploys" },
			{ status: "warn", text: "High availability needs setup" },
			{ status: "no", text: "Single-server design" },
			{ status: "warn", text: "Frontend global platform" },
			{ status: "warn", text: "Dyno scaling only" },
		],
	},
];

const competitors = ["Dokploy", "Coolify", "Dokku", "Vercel", "Heroku"];

const statusIcon = {
	yes: <CheckCircle2 className="mt-0.5 size-4 flex-none text-emerald-500" />,
	warn: <AlertTriangle className="mt-0.5 size-4 flex-none text-amber-500/80" />,
	no: <XCircle className="mt-0.5 size-4 flex-none text-red-500/80" />,
} as const;

const automationFeatures = [
	{
		icon: Webhook,
		title: "Use webhooks to auto-deploy",
		description:
			"Trigger deployments automatically on every git push from GitHub, GitLab, Bitbucket, or Gitea.",
	},
	{
		icon: FlaskConical,
		title: "Test changes before they go live",
		description:
			"Preview and test GitHub pull requests in isolated environments before production.",
	},
	{
		icon: Eye,
		title: "Set up automated watch paths",
		description:
			"Monitor directories or files for changes and trigger actions when they're modified.",
	},
];

const platformFeatures = [
	{
		icon: Workflow,
		title: "Automate deployments with CI/CD",
		description:
			"Build and publish your applications in any continuous integration, continuous delivery pipeline.",
	},
	{
		icon: FileCog,
		title: "Consistent configuration",
		description:
			"Share variables at the project and environment level, duplicate environments, and export a project to import it into another Dokploy instance.",
	},
	{
		icon: History,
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
		icon: Layers,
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

const faqs = [
	{
		question: "Can I deploy Docker Compose apps with Dokploy?",
		answer: (
			<>
				<p>
					Yes. Dokploy supports deploying applications with Docker Compose,
					which is ideal when your implementation spans multiple services, data
					stores, and supporting tools.
				</p>
				<p className="mt-3">
					You can deploy a Compose stack as part of your deployment workflows,
					keep configuration in your Compose file, and manage environments
					without increasing complexity as you scale.
				</p>
			</>
		),
	},
	{
		question: "Which Git providers can I deploy from?",
		answer: (
			<>
				<p>
					Dokploy integrates seamlessly with popular version control systems and
					workflows, including GitHub and other git providers such as GitLab,
					Gitea, Bitbucket, and other Atlassian tools.
				</p>
				<p className="mt-3">
					You can connect repos from these version control systems, automate
					deployments on code changes, and align deployment workflows with CI/CD
					practices.
				</p>
				<p className="mt-3">
					If your team already uses GitHub Actions or Atlassian tools, Dokploy
					fits into that process without forcing a new way of working.
				</p>
			</>
		),
	},
	{
		question: "Can I deploy from a Docker registry?",
		answer: (
			<>
				<p>
					Yes. You can deploy a Docker image directly from a registry, which is
					useful when you already build artifacts elsewhere or want tighter
					control over technologies and build tooling.
				</p>
				<p className="mt-3">
					This approach supports consistent deployments across environments and
					production, especially when combined with automation and rollback
					capabilities for safer releases.
				</p>
			</>
		),
	},
	{
		question: "How do preview deployments work in Dokploy?",
		answer: (
			<>
				<p>
					Preview deployments create environments for testing code changes
					before they reach production environments. When a pull request is
					opened or updated on GitHub, Dokploy builds a preview deployment so
					developers can validate functionality, reliability, and security in an
					isolated environment.
				</p>
				<p className="mt-3">
					This setup supports multiple environments, speeds up testing for new
					features, and helps teams reduce errors before customers and users see
					changes in production.
				</p>
			</>
		),
	},
	{
		question: "What is a deployment platform?",
		answer: (
			<>
				<p>
					A deployment platform helps developers and teams deploy apps and
					services through a repeatable deployment process.
				</p>
				<p className="mt-3">
					It brings software deployment tools and deployment workflows into one
					place so you can manage setup, configuration, build, deployment, and
					infrastructure management from a single dashboard.
				</p>
				<p className="mt-3">
					The goal is speed and reliability: automate routine steps, reduce
					errors from manual work, and keep production environments secure as
					applications evolve and ship new features.
				</p>
			</>
		),
	},
	{
		question:
			"What's the difference between a deployment platform and a software deployment platform?",
		answer: (
			<>
				<p>In practice, they overlap.</p>
				<p className="mt-3">
					A deployment platform often focuses on the mechanics of deployment
					tools and infrastructure, while a software deployment platform
					emphasizes end-to-end software delivery, including CI/CD, continuous
					integration, and continuous delivery.
				</p>
				<p className="mt-3">
					A software deployment platform typically ties deployment workflows to
					version control systems, configuration files, and multiple
					environments, so teams can maintain consistency from development to
					production, with rollback capabilities when issues arise.
				</p>
			</>
		),
	},
];

function DeploymentPlatformLandingPage() {
	return (
		<>
			<PageHero
				title="The Ultimate Application Deployment Platform"
				description="Deploy any type of application, including AI, with our straightforward solution. Benefit from multiple build types, Docker Compose support, and our native Git integration."
				actions={
					<>
						<Action href="/contact">Contact Sales</Action>
						<Action href="https://app.dokploy.com/register" variant="outline">
							Get Started
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/images/dokploy-provider-settings.webp"
						alt="Dokploy application settings with the connected Git repository and autodeploy"
					/>
				}
			/>
			<Section
				title="Professional features for every developer"
				description="Take advantage of flexible features that empower everyone, no matter your build strategy or the size of your team."
			>
				<FeatureGrid cards items={professionalFeatures} />
			</Section>
			<Section
				title="Dokploy vs. the competition"
				description="Learn why so many development teams are choosing Dokploy."
			>
				<SpecTable
					columns={["Comparison point", ...competitors]}
					rows={comparisonRows.map((row) => [
						row.point,
						...row.values.map((value) => (
							<span key={value.text} className="flex items-start gap-2">
								{statusIcon[value.status as keyof typeof statusIcon]}
								<span>{value.text}</span>
							</span>
						)),
					])}
				/>
			</Section>
			<Section
				title="Automate deployments and test changes"
				description="Keep application deployments hands-off, while still staying in control of what ships and when."
			>
				<FeatureGrid items={automationFeatures} />
			</Section>
			<Split
				title="Hundreds of templates to get started"
				description="Deploy popular open-source apps in one click with Dokploy Templates, a ready-to-run library of pre-configured apps you can deploy fast, without rebuilding the same stack from scratch."
				action={
					<Action href="https://templates.dokploy.com">Browse templates</Action>
				}
				image={{ src: "/templates.webp", alt: "Dokploy template catalog" }}
			/>
			<Section
				title="Everything you need in a deployment platform"
				description="Dokploy is the software deployment platform for shipping anything from a single service to a full multi-container stack."
			>
				<FeatureGrid cards items={platformFeatures} />
			</Section>
			<FaqSection title="Application deployment FAQs" items={faqs} />
			<CallToAction />
		</>
	);
}
