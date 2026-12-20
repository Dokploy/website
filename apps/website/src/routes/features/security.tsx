import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import Link from "@/components/ui/link";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	EyeOff,
	Fingerprint,
	KeyRound,
	Link2,
	Lock,
	Plug,
	Rocket,
	ScrollText,
	Server,
	Shield,
	ShieldCheck,
	SlidersHorizontal,
	UserCog,
	UserMinus,
	Users,
} from "lucide-react";

const metadata: Metadata = {
	title: "Security, Access Control, & Governance",
	description:
		"Dokploy gives teams enterprise-grade security with SSO, fine-grained RBAC, audit logs, and 2FA – built for compliance and infrastructure control.",
};

export const Route = createFileRoute("/features/security")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: SecurityPage,
});

const ssoFeatures = [
	{
		icon: Link2,
		title: "Integrate with OIDC and SAML",
		description:
			"Dokploy's SSO supports both OpenID Connect and SAML 2.0, so it works with virtually any enterprise IdP—no custom engineering work required.",
	},
	{
		icon: Plug,
		title: "Connect the providers you use",
		description:
			"Works with Okta, Microsoft Entra ID, Auth0, Keycloak, Zitadel, and any other OIDC or SAML 2.0 provider. For OIDC, enter the issuer URL and discovery fills in the endpoints.",
	},
	{
		icon: UserMinus,
		title: "Centralize user provisioning",
		description:
			"With SCIM 2.0 provisioning, when you add or remove a user in your IdP, it's reflected in Dokploy. No parallel user management, no accounts lingering after someone leaves.",
	},
	{
		icon: ShieldCheck,
		title: "Enforce your auth policies",
		description:
			"MFA requirements, session timeouts, and conditional access rules configured in your IdP apply to Dokploy automatically so your security posture stays consistent.",
	},
	{
		icon: Shield,
		title: "Put SSO in front of your apps",
		description:
			"Forward auth protects the applications you deploy behind your OIDC provider, so internal tools require a company login before anyone reaches them.",
	},
	{
		icon: Lock,
		title: "Enforce SSO sign-in",
		description:
			"On self-hosted instances, require every member to sign in through your identity provider instead of email and password.",
	},
];

const rbacFeatures = [
	{
		icon: Users,
		plan: "All plans",
		title: "Assign built-in roles",
		description:
			"Built-in Owner, Admin, and Member roles ship with Dokploy, giving you immediate control over who can manage the platform and who simply uses it, with no configuration needed. On Dokploy Cloud, the Hobby plan is limited to a single user.",
	},
	{
		icon: UserCog,
		plan: "Enterprise",
		title: "Build custom roles from scratch",
		description:
			"Go beyond the defaults by creating roles with the permissions each function needs: a “deployer” who can trigger releases but can't touch infrastructure, or a “viewer” who can just read logs.",
	},
	{
		icon: SlidersHorizontal,
		plan: "Enterprise",
		title: "Set permissions at the resource level",
		description:
			"Permissions span users, projects, services, servers, certificates, environment variables, domains, backups, and more—each with granular read, write, create, and delete controls.",
	},
	{
		icon: Rocket,
		plan: "Enterprise",
		title: "Control deployment access independently",
		description:
			"Deployment permissions are separate from service configuration permissions. A team member might be able to trigger a deploy without access to edit environment variables or infrastructure settings.",
	},
	{
		icon: EyeOff,
		plan: "Enterprise",
		title: "Restrict environment variable visibility",
		description:
			"Sensitive configuration values stay hidden from users whose roles don't include environment variable read access, even if they can deploy and manage the service itself.",
	},
	{
		icon: ScrollText,
		plan: "Enterprise",
		title: "Scope access to logs and monitoring",
		description:
			"Read access to application logs, audit entries, and server metrics—each one has separate permissions, so teams get the visibility they need without exposure to production configuration.",
	},
];

const auditLogItems = [
	{
		title: "Authentication events",
		description:
			"every login, logout, and session change, with timestamps and the user responsible",
	},
	{
		title: "User management",
		description: "role assignments, invitations, and member removals",
	},
	{
		title: "Deployments",
		description:
			"every deploy triggered, cancelled, or queued, with the user and resource named",
	},
	{
		title: "Infrastructure changes",
		description:
			"servers, certificates, SSH keys, registries, and S3 destinations",
	},
	{
		title: "Configuration changes",
		description: "environment variables, domains, backups, and scheduled jobs",
	},
	{
		title: "Powerful filtering",
		description:
			"filter by user, action type, resource type, resource name, or date range, and export the results as CSV or JSON",
	},
];

const startupPlanFeatures = [
	"Built-in Owner, Admin, and Member roles",
	"Two-factor authentication (2FA) and passkeys",
	"Session management",
	"SSH key management",
	"SSL/TLS certificate management",
	"API key authentication",
	"Server security audit checks",
	"UFW firewall guidance",
	"Email and chat support",
];

const enterprisePlanFeatures = [
	"SSO via OIDC and SAML (Okta, Entra ID, Auth0, Keycloak, Zitadel, and more)",
	"SCIM 2.0 user provisioning",
	"Forward auth for deployed applications",
	"Fine-grained RBAC with custom roles",
	"Audit logs with CSV and JSON export",
	"MSA/SLA",
	"Complete hosting flexibility (on-prem or your own cloud)",
	"Priority support",
];

const infrastructureFeatures = [
	{
		icon: Fingerprint,
		title: "Enable two-factor authentication and passkeys",
		description:
			"Every plan includes 2FA and passkey sign-in for all users: an extra layer of protection on top of passwords, without needing SSO.",
	},
	{
		icon: Lock,
		title: "Automate SSL/TLS certificate management",
		description:
			"Dokploy handles Let's Encrypt certificate provisioning and renewal automatically via Traefik, so your services stay encrypted without manual intervention. You can also upload your own certificates.",
	},
	{
		icon: KeyRound,
		title: "Authenticate with SSH keys, not passwords",
		description:
			"Dokploy's built-in security checks recommend disabling password authentication on your servers and switching to key-based SSH. You can manage your keys directly within the platform.",
	},
	{
		icon: Server,
		title: "Keep your data on your own infrastructure",
		description:
			"Self-hosted Dokploy means your deployments, credentials, and configurations stay on servers you control. No vendor accesses your environment.",
	},
	{
		icon: ShieldCheck,
		title: "Harden servers from the dashboard",
		description:
			"Configure Fail2ban and ban or unban IPs, review exposed ports and UFW status, manage SSH settings and authorized keys, and check pending updates on each remote server.",
	},
	{
		icon: EyeOff,
		title: "Encrypt environment variables at rest",
		description:
			"Environment variables are encrypted with AES-256-GCM before they are stored, so secrets are not readable in a database dump.",
	},
	{
		icon: Plug,
		title: "Pull secrets from your vault",
		description:
			"Reference secrets from HashiCorp Vault, Infisical, AWS Secrets Manager, AWS Parameter Store, Doppler, Azure Key Vault, Scaleway, or Phase instead of copying them into Dokploy.",
	},
	{
		icon: Users,
		title: "Review and revoke sessions",
		description:
			"Every user can list their active sessions and revoke any of them from the dashboard.",
	},
];

const relatedFeatures = [
	{
		icon: KeyRound,
		title: "SSO",
		description:
			"Centralize authentication with your existing identity provider for secure, seamless access across your organization.",
		href: "/features/single-sign-on",
	},
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Define exactly what each user can do once they're in Dokploy, with granular role and permission controls across projects, services, and features.",
		href: "/features/role-based-access-control",
	},
	{
		icon: ScrollText,
		title: "Audit logs",
		description:
			"Keep a full record of every login, logout, and action taken across your Dokploy environment for compliance and accountability.",
		href: "/features/audit-logs",
	},
];

const faqs = [
	{
		question: "What SSO providers does Dokploy support?",
		answer:
			"Dokploy supports any OIDC or SAML 2.0 provider, including Okta, Microsoft Entra ID (formerly Azure AD), Auth0, Keycloak, and Zitadel. You configure each provider with its standard endpoints, and OIDC discovery fills them in from the issuer URL when available.",
	},
	{
		question: "Is RBAC available on every plan?",
		answer:
			"Basic role-based access control—Owner, Admin, and Member roles—is included on every plan, although the Cloud Hobby plan is limited to a single user. Custom roles with granular, resource-level permissions are an Enterprise feature.",
	},
	{
		question: "What does the audit log record?",
		answer:
			"Every meaningful action: logins and logouts, user and role changes, deployments, domain and certificate changes, environment variable edits, backup events, and infrastructure modifications.",
	},
	{
		question: "Does Dokploy support SOC 2 or GDPR compliance?",
		answer:
			"Dokploy's Enterprise features—SSO, custom RBAC, and audit logs—are designed to support compliance with SOC 2, GDPR, and internal governance requirements. For MSA/SLA and compliance documentation, contact the Dokploy team.",
	},
	{
		question: "Can I use SSO on Dokploy Cloud and self-hosted?",
		answer:
			"SSO is available on both Dokploy Cloud and self-hosted Enterprise instances. Contact sales for configuration support.",
	},
];

function SecurityPage() {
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
							Lock down your deployments without blocking your team
						</h1>
						<p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
							Dokploy gives you layered security at every level, from how your
							team authenticates to exactly what each user can access. Get SSO,
							custom roles, a complete audit trail, and host in your own secure
							environment.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
							<Button size="lg" asChild>
								<Link
									href="https://app.dokploy.com/register"
									aria-label="Get Started with Dokploy"
									target="_blank"
								>
									Get Started
								</Link>
							</Button>
							<Button
								size="lg"
								variant="outline"
								className="bg-background/60 backdrop-blur-md"
								asChild
							>
								<Link href="/contact">Contact sales</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>

			{/* SSO */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Connect any identity provider
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Enterprise users can authenticate through any OIDC or SAML
							2.0-compatible identity provider. If your organization already
							runs Okta, Azure AD, or Keycloak, Dokploy connects to it.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{ssoFeatures.map((feature) => (
							<div
								key={feature.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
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

			{/* RBAC */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Control exactly what each user can access
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Built-in roles ship with every plan. Enterprise extends it with
							fully custom roles built from individual permissions across every
							resource type in the platform.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{rbacFeatures.map((feature) => (
							<div
								key={feature.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex items-center justify-between">
									<div className="flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
										<feature.icon className="size-4" />
									</div>
									<span className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
										{feature.plan}
									</span>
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
					<div className="mt-10 text-center">
						<Button variant="outline" asChild>
							<Link href="/enterprise">Discover Enterprise</Link>
						</Button>
					</div>
				</Container>
			</section>

			{/* Audit Logs */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Know exactly who did what and when
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Audit Logs give Enterprise organizations a complete, filterable
							record of every action taken across the platform&mdash;essential
							for SOC 2, GDPR, and internal change management processes.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{auditLogItems.map((item) => (
							<div
								key={item.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{item.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Security features by plan */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Security features by plan
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Core access controls come with every paid plan. Enterprise adds
							the layers that compliance-conscious teams and larger
							organizations need.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
						<div className="group rounded-xl border border-border bg-card p-8 transition-colors hover:border-input">
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Startup and above
							</h3>
							<p className="mt-2 text-sm text-muted-foreground">
								A great starting point:
							</p>
							<ul className="mt-6 space-y-3">
								{startupPlanFeatures.map((feature) => (
									<li
										key={feature}
										className="flex items-start gap-3 text-sm text-muted-foreground"
									>
										<ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
										{feature}
									</li>
								))}
							</ul>
						</div>
						<div className="rounded-xl border border-foreground/30 bg-card p-8">
							<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
								Enterprise
							</h3>
							<p className="mt-2 text-sm text-muted-foreground">
								Everything in Startup, plus:
							</p>
							<ul className="mt-6 space-y-3">
								{enterprisePlanFeatures.map((feature) => (
									<li
										key={feature}
										className="flex items-start gap-3 text-sm text-muted-foreground"
									>
										<ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
										{feature}
									</li>
								))}
							</ul>
						</div>
					</div>
				</Container>
			</section>

			{/* Infrastructure security */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Security from the infrastructure up
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Access control is only one part of the picture. Dokploy is built
							with server-level security in mind, including built-in guidance to
							keep your infrastructure hardened alongside your access policies.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
						{infrastructureFeatures.map((feature) => (
							<div
								key={feature.title}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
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

			{/* FAQs */}
			<section className="border-b border-border bg-background py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Security and governance FAQs
						</h2>
					</div>
					<div className="mx-auto mt-14 max-w-3xl space-y-4">
						{faqs.map((faq) => (
							<div
								key={faq.question}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{faq.question}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{faq.answer}
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Related Features */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Explore Dokploy&apos;s security features in depth
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Dive deeper into the access control and governance features that
							keep your organization secure.
						</p>
					</div>
					<div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
						{relatedFeatures.map((feature) => (
							<Link
								key={feature.title}
								href={feature.href}
								className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-input"
							>
								<div className="mb-5 flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-input group-hover:text-foreground">
									<feature.icon className="size-4" />
								</div>
								<h3 className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
									{feature.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{feature.description}
								</p>
							</Link>
						))}
					</div>
				</Container>
			</section>

			{/* CTA */}
			<section className="border-b border-border py-24 sm:py-32">
				<Container>
					<div className="mx-auto max-w-2xl text-center">
						<h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Deploy securely with Dokploy
						</h2>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							Start shipping applications today with Dokploy, safe in the
							knowledge that your environment is secure. For additional
							governance, choose our Enterprise plan.
						</p>
						<div className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
								<Link href="/contact">Contact sales</Link>
							</Button>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
