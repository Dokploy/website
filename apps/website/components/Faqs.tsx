import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { FRAMEWORKS } from "./landing/framework-icons";
import { LandingHeading, LandingSection } from "./landing/primitives";

function FrameworkLogos() {
	return (
		<div className="mt-4">
			<ul
				className="flex flex-wrap gap-1.5"
				aria-label="Examples of frameworks you can deploy"
			>
				{FRAMEWORKS.map((fw) => (
					<li
						key={fw.name}
						title={fw.name}
						className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground"
					>
						<svg role="img" viewBox="0 0 24 24" className="size-4 fill-current">
							<title>{fw.name}</title>
							<path d={fw.path} />
						</svg>
					</li>
				))}
			</ul>
			<p className="mt-2 text-xs text-muted-foreground">
				And anything else you can put in a Dockerfile.
			</p>
		</div>
	);
}

const faqs: { question: string; answer: string; extra?: React.ReactNode }[] = [
	{
		question: "What is Dokploy?",
		answer:
			"Dokploy is an open source platform for deploying apps and databases on your own servers. You get the experience of Heroku, Vercel or Netlify, with Docker underneath and no lock-in to a provider.",
	},
	{
		question: "Is Dokploy free?",
		answer:
			"Yes. Dokploy is open source and free to self-host, with unlimited apps, databases, servers and users. You install it with one command and handle its updates yourself. Dokploy Cloud and Enterprise are the paid options.",
	},
	{
		question:
			"What is the difference between Dokploy Cloud and Dokploy Connect?",
		answer:
			"Both run the Dokploy dashboard for you, so there is nothing to install or update. With Dokploy Cloud we also create the server, and its price is included, from $19.99 a month. With Dokploy Connect you bring a server from any provider (Hetzner, AWS, DigitalOcean and so on), pay them for it, and pay Dokploy from $4.50 a month per server.",
	},
	{
		question: "Can I use more than one server?",
		answer:
			"Yes. On Connect Hobby each server costs $4.50 a month. Connect Startup is $15 a month with 3 servers included, then $4.50 for each extra one. On Dokploy Cloud each server is a separate size you pick, and you can mix Cloud servers and your own servers in the same organization.",
	},
	{
		question: "What happens if I go over my server limit?",
		answer:
			"The servers you added most recently are deactivated. Your apps keep their data, but you can't create services on an inactive server until you upgrade or remove another server.",
	},
	{
		question: "Is there a limit on apps or deployments?",
		answer:
			"No. Every plan, including the free self-hosted version, has unlimited apps, databases and deployments. Paid plans differ in users, organizations, environments and support.",
	},
	{
		question: "Do my code and data stay on my servers?",
		answer:
			"Yes. Your apps, databases and volumes run on your servers. On Dokploy Cloud and Connect, the hosted dashboard only orchestrates deployments and collects metrics from a lightweight agent.",
	},
	{
		question: "What can I deploy?",
		extra: <FrameworkLogos />,
		answer:
			"Anything that runs in Docker, in any language or framework. Build from GitHub, GitLab, Bitbucket, Gitea, Azure DevOps or any Git repository with Nixpacks, Railpack, Dockerfiles, Heroku and Paketo buildpacks or static builds, deploy a Docker image, run Docker Compose stacks, or start from hundreds of one-click templates.",
	},
	{
		question: "Which databases are supported?",
		answer:
			"PostgreSQL, MySQL, MariaDB, MongoDB, Redis and libSQL, with scheduled backups to any S3-compatible storage and one-click restores. You can also back up Docker volumes.",
	},
	{
		question: "Does Dokploy work with AI tools?",
		answer:
			"Yes. The Dokploy MCP server lets assistants like Claude, Cursor and VS Code create projects, deploy and read logs for you. You can connect your own AI provider to explain failed deployments, and Sandboxes give AI agents isolated containers to run the code they write.",
	},
	{
		question: "Can I manage Dokploy as code?",
		answer:
			"Yes. Everything in the dashboard is available through the REST API, the CLI and the TypeScript SDK, and there are official Terraform and Pulumi providers.",
	},
	{
		question: "What does Enterprise add?",
		answer:
			"SSO with OIDC and SAML, SCIM provisioning, audit logs, custom roles, priority support with an SLA, and MSA and DPA agreements. It is available on Dokploy Cloud, and as a license key for self-hosted installs (which also adds white labeling), so you can upgrade an existing install without migrating.",
	},
	{
		question: "What kind of support do you offer?",
		answer:
			"Community support on Discord and GitHub for everyone. Connect Startup adds email and chat support, and Enterprise adds priority support with an SLA.",
	},
	{
		question: "Do you track the usage of Dokploy?",
		answer:
			"The self-hosted version does not send any telemetry. Dokploy Cloud uses product analytics to understand how the platform is used and improve it.",
	},
	{
		question: "Do you offer refunds?",
		answer:
			"We do not offer refunds, but you can cancel any time from Settings → Billing and keep access until the end of the period you paid for. You can try the open source version for free first.",
	},
	{
		question: "How do I request a feature or report a bug?",
		answer:
			"Open an issue on GitHub, or ask in GitHub Discussions or on Discord, where you can also get help from other users.",
	},
];

export function Faqs() {
	return (
		<LandingSection id="faqs">
			<div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<div className="lg:sticky lg:top-24 lg:self-start" id="faq-title">
					<LandingHeading
						index="12"
						label="FAQ"
						accent="#818cf8"
						title="Frequently asked questions"
						description="If you can't find what you're looking for, please submit an issue through our GitHub repository or ask questions on our Discord."
					/>
				</div>
				<Accordion
					type="single"
					collapsible
					className="w-full border-t border-border"
				>
					{faqs.map((faq, columnIndex) => (
						<AccordionItem value={`${columnIndex}`} key={columnIndex}>
							<AccordionTrigger className="text-left">
								{faq.question}
							</AccordionTrigger>
							<AccordionContent>
								{faq.answer}
								{faq.extra}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</LandingSection>
	);
}
