import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { InstallLine } from "@/components/page/InstallCommand";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bot,
	Cloud,
	Cpu,
	KeyRound,
	LifeBuoy,
	Lock,
	ScrollText,
	Server,
	Settings2,
	Shield,
	Unlock,
	Wallet,
} from "lucide-react";

const metadata: Metadata = {
	title: "The Self-Hosted PaaS Built for Developers",
	description:
		"Start using Dokploy, the free, open source PaaS that enables developers to deploy apps and databases on their own infrastructure.",
	alternates: {
		canonical: "https://dokploy.com/self-hosted-paas",
	},
};

export const Route = createFileRoute("/self-hosted-paas")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: SelfHostedPaasPage,
});

const controlFeatures = [
	{
		icon: Wallet,
		title: "Save on infrastructure costs",
		description:
			"Run Dokploy on any VPS or bare metal server you already own. No per-seat fees, no per-deployment charges—just your underlying infrastructure costs.",
	},
	{
		icon: Unlock,
		title: "Eliminate vendor lock-in",
		description:
			"Your apps, your servers, your data. A self-hosted PaaS gives you full control over where workloads run and makes it straightforward to migrate if your needs change.",
	},
	{
		icon: Lock,
		title: "Keep sensitive data on your own servers",
		description:
			"For teams with compliance requirements or strict data residency rules, self-hosting means your code and databases never leave your own infrastructure.",
	},
	{
		icon: Settings2,
		title: "Customize to your exact requirements",
		description:
			"SSH access, custom Docker images, environment variables, resource limits, and container orchestration settings—all configurable without waiting on a cloud provider.",
	},
	{
		icon: Bot,
		title: "Run your AI tools in-house",
		description:
			"Your AI tools run on your own server, so code, prompts, and outputs never leave your infrastructure. Create sandboxes where your team can deploy vibe-coded tools safely.",
	},
	{
		icon: Cpu,
		title: "Choose and switch your AI models",
		description:
			"You can run any open source model you want and swap it out without changing your stack, avoiding being tied to a single AI provider's pricing or availability.",
	},
];

const enterpriseFeatures = [
	{
		icon: KeyRound,
		title: "SSO / SAML",
		description:
			"Integrate with enterprise identity providers like Okta and Microsoft Entra ID over OIDC or SAML, with SCIM provisioning, for centralized, secure access control across your organization.",
	},
	{
		icon: ScrollText,
		title: "Audit Logs",
		description:
			"Comprehensive tracking of all system activities—deployments, config changes, and access events—for compliance and accountability.",
	},
	{
		icon: Shield,
		title: "Fine-Grained RBAC",
		description:
			"Granular role-based access controls with custom roles, so the right people have the right permissions at every level.",
	},
	{
		icon: LifeBuoy,
		title: "Priority Support and SLAs",
		description:
			"Dedicated support with guaranteed response times and service level agreements, so mission-critical deployments stay running.",
	},
];

const setupSteps = [
	{
		title: "Provision a server",
		description:
			"Spin up any Linux VPS from a cloud provider of your choice, or use hardware you already own. Dokploy has minimal overhead and runs comfortably on modest specs.",
	},
	{
		title: "Run one install command",
		description:
			"Install Dokploy with a single command. The installer sets up Docker if it is missing and handles the rest.",
	},
	{
		title: "Open the web UI",
		description:
			"Once installed, open the Dokploy web UI in your browser, create your admin account, and you're in. No complex cluster setup, no Kubernetes complexity.",
	},
	{
		title: "Connect your code and deploy",
		description:
			"Connect a Git repo or container registry, configure your environment variables, add a database, attach a domain, and deploy. The whole process takes minutes.",
	},
];

const selfHostedBullets = [
	"Free to install and run, with no platform fees",
	"Full control over the underlying infrastructure",
	"SSH access and unrestricted server management",
	"Fits air-gapped, on-premise, or hybrid environments",
	"Deploy on any cloud provider or your own hardware",
];

const cloudBullets = [
	"Managed uptime for the control plane",
	"Automatic updates—always on the latest version",
	"Direct email, chat, and priority support",
	"Rapid setup with no server provisioning required",
	"Plans from $4.50/mo per server",
];

const faqs = [
	{
		question: "What is a self-hosted PaaS?",
		answer: (
			<>
				<p>
					A self-hosted PaaS is a platform as a service that you run on your own
					infrastructure rather than using a managed cloud service. It gives
					developers the same deployment experience—Git-based deploys,
					environment variable management, built-in Docker support, load
					balancing, and database management—but without handing control to a
					third-party cloud provider.
				</p>
				<p className="mt-3">
					Dokploy is an open source PaaS you can install on any server with a
					single command.
				</p>
			</>
		),
	},
	{
		question: "What is the best open source PaaS?",
		answer: (
			<>
				<p>
					The best open source PaaS depends on your team size, technical
					requirements, and how much infrastructure management you want to take
					on.
				</p>
				<p className="mt-3">
					Dokploy is a strong open source PaaS alternative to Heroku and similar
					hosted platforms. It supports application deployment, Docker Compose,
					MySQL and other databases, Heroku Buildpacks, multi-server management,
					and enterprise features like SSO and audit logs.
				</p>
				<p className="mt-3">
					It&apos;s free to self-host, actively maintained, and designed to keep
					ops overhead minimal.
				</p>
			</>
		),
	},
	{
		question: "Is Dokploy really free to self-host?",
		answer: (
			<p>
				Yes. The open source version of Dokploy is free to install and run on
				your own servers. You pay only for the infrastructure you provision,
				meaning no per-seat or per-deployment fees. Dokploy Cloud plans start at
				$4.50 per server per month if you prefer managed uptime.
			</p>
		),
	},
	{
		question: "What's the difference between Dokploy Cloud and self-hosted?",
		answer: (
			<p>
				The deployment engine is the same in both, and your applications always
				run on your own servers. With self-hosted, you manage the Dokploy
				instance itself, including updates and uptime. With Cloud, Dokploy
				manages the control plane for you, and every service is deployed to a
				remote server you connect. A few features are self-hosted only: white
				labeling, enforced SSO, the requests analytics view, and the settings
				for the Dokploy server itself. Cloud plans also have their own limits on
				users, organizations, and backups, listed on the pricing page.
			</p>
		),
	},
	{
		question: "Does Dokploy support multi-tenancy?",
		answer: (
			<p>
				Yes. Dokploy includes multi-tenancy support via organizations and
				projects, with role-based access controls that let you manage
				permissions across teams. Enterprise plans include fine-grained RBAC and
				custom roles for more complex access requirements.
			</p>
		),
	},
	{
		question: "What infrastructure does Dokploy support?",
		answer: (
			<p>
				Dokploy runs on any Linux server—a VPS from any cloud provider, bare
				metal, or even a Raspberry Pi for testing. It uses Docker Swarm for
				container orchestration and Traefik as a reverse proxy, so you get load
				balancing, SSL, and routing out of the box without managing those layers
				yourself.
			</p>
		),
	},
];

function SelfHostedPaasPage() {
	return (
		<>
			<PageHero
				title="The Self-Hosted PaaS Built for Developers"
				description="Dokploy is a free, open source PaaS that enables developers to deploy apps and databases on their own infrastructure. Full control, no vendor lock-in, and none of the Kubernetes complexity. Install it with a single command and start deploying in minutes."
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
						src="/images/dokploy-remote-servers.webp"
						alt="Dokploy dashboard listing the servers it manages"
					/>
				}
			>
				<InstallLine label="Deploy with one line of code" />
			</PageHero>
			<Section
				title="Full control over your platform"
				description="Self-hosting a PaaS solution means you decide where your infrastructure lives, how resources are allocated, and who has access—without paying for a managed service to make those decisions for you."
			>
				<FeatureGrid cards items={controlFeatures} />
			</Section>
			<Section
				title="Self-Hosted Enterprise PaaS"
				description="For organizations that need more than the open source version, Dokploy Enterprise adds the security, compliance, and support features that larger teams require, deployable on-premises or in your own cloud, with no external dependencies."
				action={
					<Action href="/enterprise">
						Learn more about Dokploy Enterprise
					</Action>
				}
			>
				<h3 className="border-t border-border bg-card/50 px-5 py-4 text-sm font-medium text-foreground sm:px-6 lg:px-8">
					What you get with Dokploy Enterprise
				</h3>
				<FeatureGrid items={enterpriseFeatures} columns={2} heading="h4" />
			</Section>
			<Section
				title="How to get set up with self-hosted Dokploy"
				description="Getting a self-hosted PaaS running doesn't have to be an infrastructure project. Dokploy is designed for minimal overhead, so you can go from a blank server to a running deployment platform in under ten minutes."
			>
				<FeatureGrid items={setupSteps} columns={4} numbered />
			</Section>
			<Section
				center
				title="Should you choose Cloud or Self-Hosted?"
				description="Both are great options. The core deployment features are the same in both; a few instance-level features, such as white labeling and enforced SSO, are self-hosted only. The choice comes down to how much you want to manage yourself."
			>
				<CheckColumns
					items={[
						{
							icon: Server,
							title: "Self-Hosted",
							description:
								"Choose Self-Hosted if you want zero cost beyond your server bills, full control over everything, or need to run Dokploy in an air-gapped or private network.",
							points: selfHostedBullets,
						},
						{
							icon: Cloud,
							title: "Dokploy Cloud",
							description:
								"Choose Cloud if you'd rather not maintain the Dokploy instance itself. Your apps still run on your own servers — Dokploy manages the control plane for you.",
							points: cloudBullets,
						},
					]}
				/>
			</Section>
			<Section
				title="One product, two ways to run the control plane"
				description="Dokploy's deployment engine is the same in both options. The main difference is where the control plane—the UI and its PostgreSQL database—runs."
			>
				<FeatureGrid
					columns={2}
					items={[
						{
							icon: Server,
							title: "Self-Hosted",
							description:
								"Everything runs on your server. Full control, zero external dependencies.",
						},
						{
							icon: Cloud,
							title: "Dokploy Cloud",
							description:
								"Your apps keep running independently even if the Cloud control plane is temporarily unavailable.",
						},
					]}
				/>
			</Section>
			<FaqSection title="Self-hosted PaaS FAQs" items={faqs} />
			<CallToAction
				title="Your own PaaS, up and running today"
				description="Dokploy is free to self-host and takes just a few commands to install. Create your account, follow the setup guide, and you'll have a fully functional open source PaaS running on your own infrastructure in minutes."
				actions={
					<Action href="https://app.dokploy.com/register">
						Create your account
					</Action>
				}
			/>
		</>
	);
}
