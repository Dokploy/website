import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	Bot,
	CheckCircle2,
	Cloud,
	Cpu,
	GitBranch,
	KeyRound,
	LifeBuoy,
	Lock,
	MonitorSmartphone,
	ScrollText,
	Server,
	ServerCog,
	Settings2,
	Shield,
	TerminalSquare,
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
		number: "01",
		icon: ServerCog,
		title: "Provision a server",
		description:
			"Spin up any Linux VPS from a cloud provider of your choice, or use hardware you already own. Dokploy has minimal overhead and runs comfortably on modest specs.",
	},
	{
		number: "02",
		icon: TerminalSquare,
		title: "Run one install command",
		description:
			"Install Dokploy with a single command. The installer sets up Docker if it is missing and handles the rest.",
	},
	{
		number: "03",
		icon: MonitorSmartphone,
		title: "Open the web UI",
		description:
			"Once installed, open the Dokploy web UI in your browser, create your admin account, and you're in. No complex cluster setup, no Kubernetes complexity.",
	},
	{
		number: "04",
		icon: GitBranch,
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

const INSTALL_COMMAND = "curl -sSL https://dokploy.com/install.sh | sh";

function SelfHostedPaasPage() {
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
							The Self-Hosted PaaS Built for Developers
						</h1>
						<p className="mt-6 text-balance text-lg text-muted-foreground">
							Dokploy is a free, open source PaaS that enables developers to
							deploy apps and databases on their own infrastructure. Full
							control, no vendor lock-in, and none of the Kubernetes complexity.
							Install it with a single command and start deploying in minutes.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-4">
							<Button asChild>
								<Link
									href="https://app.dokploy.com/register"
									aria-label="Get Started with Dokploy"
									target="_blank"
								>
									Get Started
								</Link>
							</Button>
							<Button variant="outline" asChild>
								<Link
									href="/contact"
									aria-label="Contact Us"
									className="text-foreground"
								>
									Contact Us
								</Link>
							</Button>
						</div>

						{/* Install command */}
						<div className="mx-auto mt-12 max-w-2xl">
							<p className="mb-3 text-sm text-muted-foreground">
								Deploy with one line of code
							</p>
							<div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-left font-mono text-[13px] text-foreground">
								<span className="select-none text-muted-foreground/50">$</span>
								<code className="flex-1 overflow-x-auto whitespace-nowrap">
									{INSTALL_COMMAND}
								</code>
							</div>
						</div>
					</div>
				</Container>
			</section>

			{/* Full control over your platform */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Full control over your platform
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Self-hosting a PaaS solution means you decide where your
							infrastructure lives, how resources are allocated, and who has
							access—without paying for a managed service to make those
							decisions for you.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{controlFeatures.map((feature) => (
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
				</Container>
			</section>

			{/* Self-Hosted Enterprise PaaS */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Self-Hosted Enterprise PaaS
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							For organizations that need more than the open source version,
							Dokploy Enterprise adds the security, compliance, and support
							features that larger teams require, deployable on-premises or in
							your own cloud, with no external dependencies.
						</p>
						<div className="mt-8">
							<Button asChild>
								<Link href="/enterprise">
									Learn more about Dokploy Enterprise
								</Link>
							</Button>
						</div>
					</div>
					<div className="mx-auto mt-16 max-w-3xl">
						<h3 className="text-center text-[15px] font-medium tracking-[-0.01em] text-foreground">
							What you get with Dokploy Enterprise
						</h3>
						<div className="mt-8 grid gap-6 sm:grid-cols-2">
							{enterpriseFeatures.map((feature) => (
								<div
									key={feature.title}
									className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
								>
									<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
										<feature.icon className="size-4" />
									</div>
									<h4 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
										{feature.title}
									</h4>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
										{feature.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</Container>
			</section>

			{/* How to get set up */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							How to get set up with self-hosted Dokploy
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Getting a self-hosted PaaS running doesn&apos;t have to be an
							infrastructure project. Dokploy is designed for minimal overhead,
							so you can go from a blank server to a running deployment platform
							in under ten minutes.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
						{setupSteps.map((step) => (
							<div
								key={step.number}
								className="relative rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="absolute right-6 top-6 font-mono text-sm text-muted-foreground/60">
									{step.number}
								</div>
								<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
									<step.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{step.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{step.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Should you choose Cloud or Self-Hosted? */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Should you choose Cloud or Self-Hosted?
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Both are great options. The core deployment features are the same
							in both; a few instance-level features, such as white labeling and
							enforced SSO, are self-hosted only. The choice comes down to how
							much you want to manage yourself.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<Server className="size-4" />
							</div>
							<h3 className="text-lg font-medium tracking-[-0.02em] text-foreground">
								Self-Hosted
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Choose Self-Hosted if you want zero cost beyond your server
								bills, full control over everything, or need to run Dokploy in
								an air-gapped or private network.
							</p>
							<ul className="mt-6 space-y-3 text-sm text-muted-foreground">
								{selfHostedBullets.map((bullet) => (
									<li key={bullet} className="flex gap-3">
										<CheckCircle2 className="mt-0.5 size-4 flex-shrink-0 text-emerald-500" />
										<span>{bullet}</span>
									</li>
								))}
							</ul>
						</div>
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input">
							<div className="mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<Cloud className="size-4" />
							</div>
							<h3 className="text-lg font-medium tracking-[-0.02em] text-foreground">
								Dokploy Cloud
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Choose Cloud if you&apos;d rather not maintain the Dokploy
								instance itself. Your apps still run on your own servers —
								Dokploy manages the control plane for you.
							</p>
							<ul className="mt-6 space-y-3 text-sm text-muted-foreground">
								{cloudBullets.map((bullet) => (
									<li key={bullet} className="flex gap-3">
										<CheckCircle2 className="mt-0.5 size-4 flex-shrink-0 text-emerald-500" />
										<span>{bullet}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</Container>
			</section>

			{/* One product, two ways to run the control plane */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							One product, two ways to run the control plane
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy&apos;s deployment engine is the same in both options. The
							main difference is where the control plane—the UI and its
							PostgreSQL database—runs.
						</p>
					</div>
					<div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input text-center">
							<div className="mx-auto mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<Server className="size-4" />
							</div>
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Self-Hosted
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Everything runs on your server. Full control, zero external
								dependencies.
							</p>
						</div>
						<div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-input text-center">
							<div className="mx-auto mb-4 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground">
								<Cloud className="size-4" />
							</div>
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Dokploy Cloud
							</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								Your apps keep running independently even if the Cloud control
								plane is temporarily unavailable.
							</p>
						</div>
					</div>
				</Container>
			</section>

			{/* CTA */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Your own PaaS, up and running today
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dokploy is free to self-host and takes just a few commands to
							install. Create your account, follow the setup guide, and
							you&apos;ll have a fully functional open source PaaS running on
							your own infrastructure in minutes.
						</p>
						<div className="mt-10">
							<Button asChild>
								<Link
									href="https://app.dokploy.com/register"
									target="_blank"
									rel="noopener noreferrer"
								>
									Create your account
								</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* FAQs */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Self-hosted PaaS FAQs
						</h2>
					</div>
					<Accordion
						type="single"
						collapsible
						className="mx-auto mt-12 w-full max-w-3xl"
					>
						{faqs.map((faq, index) => (
							<AccordionItem value={`faq-${index}`} key={faq.question}>
								<AccordionTrigger className="text-left">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent>{faq.answer}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</Container>
			</section>
		</div>
	);
}
