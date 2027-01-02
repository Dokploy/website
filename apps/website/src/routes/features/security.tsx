import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { CheckColumns } from "@/components/page/CheckColumns";
import { FaqSection } from "@/components/page/FaqSection";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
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
		badge: "All plans",
		title: "Assign built-in roles",
		description:
			"Built-in Owner, Admin, and Member roles ship with Dokploy, giving you immediate control over who can manage the platform and who simply uses it, with no configuration needed. On Dokploy Cloud, the Hobby plan is limited to a single user.",
	},
	{
		icon: UserCog,
		badge: "Enterprise",
		title: "Build custom roles from scratch",
		description:
			"Go beyond the defaults by creating roles with the permissions each function needs: a “deployer” who can trigger releases but can't touch infrastructure, or a “viewer” who can just read logs.",
	},
	{
		icon: SlidersHorizontal,
		badge: "Enterprise",
		title: "Set permissions at the resource level",
		description:
			"Permissions span users, projects, services, servers, certificates, environment variables, domains, backups, and more—each with granular read, write, create, and delete controls.",
	},
	{
		icon: Rocket,
		badge: "Enterprise",
		title: "Control deployment access independently",
		description:
			"Deployment permissions are separate from service configuration permissions. A team member might be able to trigger a deploy without access to edit environment variables or infrastructure settings.",
	},
	{
		icon: EyeOff,
		badge: "Enterprise",
		title: "Restrict environment variable visibility",
		description:
			"Sensitive configuration values stay hidden from users whose roles don't include environment variable read access, even if they can deploy and manage the service itself.",
	},
	{
		icon: ScrollText,
		badge: "Enterprise",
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
		<>
			<PageHero
				title="Lock down your deployments without blocking your team"
				description="Dokploy gives you layered security at every level, from how your team authenticates to exactly what each user can access. Get SSO, custom roles, a complete audit trail, and host in your own secure environment."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href="/contact" variant="outline">
							Contact sales
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/images/dokploy-users.webp"
						alt="Dokploy members page showing each person's sign in method and role"
					/>
				}
			/>
			<Section
				title="Connect any identity provider"
				description="Enterprise users can authenticate through any OIDC or SAML 2.0-compatible identity provider. If your organization already runs Okta, Azure AD, or Keycloak, Dokploy connects to it."
			>
				<FeatureGrid cards items={ssoFeatures} />
			</Section>
			<Section
				title="Control exactly what each user can access"
				description="Built-in roles ship with every plan. Enterprise extends it with fully custom roles built from individual permissions across every resource type in the platform."
				action={
					<Action href="/enterprise" variant="outline" size="default">
						Discover Enterprise
					</Action>
				}
			>
				<FeatureGrid items={rbacFeatures} />
			</Section>
			<Section
				title="Know exactly who did what and when"
				description="Audit Logs give Enterprise organizations a complete, filterable record of every action taken across the platform—essential for SOC 2, GDPR, and internal change management processes."
			>
				<FeatureGrid items={auditLogItems} />
			</Section>
			<Section
				center
				title="Security features by plan"
				description="Core access controls come with every paid plan. Enterprise adds the layers that compliance-conscious teams and larger organizations need."
			>
				<CheckColumns
					items={[
						{
							title: "Startup and above",
							description: "A great starting point:",
							points: startupPlanFeatures,
						},
						{
							title: "Enterprise",
							description: "Everything in Startup, plus:",
							points: enterprisePlanFeatures,
							highlight: true,
						},
					]}
				/>
			</Section>
			<Section
				title="Security from the infrastructure up"
				description="Access control is only one part of the picture. Dokploy is built with server-level security in mind, including built-in guidance to keep your infrastructure hardened alongside your access policies."
			>
				<FeatureGrid items={infrastructureFeatures} columns={4} />
			</Section>
			<Section
				title="Explore Dokploy's security features in depth"
				description="Dive deeper into the access control and governance features that keep your organization secure."
			>
				<FeatureGrid cards items={relatedFeatures} />
			</Section>
			<FaqSection title="Security and governance FAQs" items={faqs} />
			<CallToAction
				title="Deploy securely with Dokploy"
				description="Start shipping applications today with Dokploy, safe in the knowledge that your environment is secure. For additional governance, choose our Enterprise plan."
				actions={
					<>
						<Action
							href="https://app.dokploy.com/register"
							label="Get Started with Dokploy"
						>
							Get Started
						</Action>
						<Action href="/contact" variant="outline">
							Contact sales
						</Action>
					</>
				}
			/>
		</>
	);
}
