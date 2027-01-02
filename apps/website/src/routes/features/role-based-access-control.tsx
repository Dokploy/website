import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	FolderLock,
	KeyRound,
	Paintbrush,
	ScrollText,
	Server,
	SlidersHorizontal,
	UserCog,
	UserPlus,
	Users,
} from "lucide-react";

const metadata: Metadata = {
	title: "Role-Based Access Control for Teams",
	description:
		"Control who can access what across your Dokploy projects. Fine-grained RBAC keeps your infrastructure secure as your team scales.",
};

export const Route = createFileRoute("/features/role-based-access-control")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: RoleBasedAccessControlPage,
});

const coreFeatures = [
	{
		icon: Users,
		title: "Set organization-wide roles",
		description:
			"Assign owners, admins, and members across your organization, with each role scoping what that user can access and action within Dokploy.",
	},
	{
		icon: FolderLock,
		title: "Grant project-level access",
		description:
			"Go beyond top-level roles and give individual users access to specific projects, services, or environments\u2014keeping sensitive deployments off-limits to those who don\u2019t need them.",
	},
	{
		icon: SlidersHorizontal,
		title: "Manage permissions for every workflow",
		description:
			"Enable or restrict actions at a granular level: creating projects, deploying services, accessing Docker, managing SSH keys, running the CLI, and more. Build a permission set that reflects how your team actually works.",
	},
	{
		icon: UserPlus,
		title: "Scale access as your team grows",
		description:
			"As you add engineers, contractors, stakeholders, and third parties, RBAC makes it straightforward to onboard them with the right level of access from day one\u2014and to update or revoke permissions as roles change.",
	},
	{
		icon: UserCog,
		title: "Build custom roles on Enterprise",
		description:
			"Enterprise adds custom roles built from individual permissions on deployments, environment variables, domains, backups, schedules, servers, the server terminal, registries, certificates, notifications, audit logs, and more.",
	},
	{
		icon: Server,
		title: "Assign servers and Git providers per member",
		description:
			"On Enterprise, choose which servers and Git providers each member can use, so teams only deploy to the infrastructure and repositories meant for them.",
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
		icon: ScrollText,
		title: "Audit logs",
		description:
			"Keep a full record of every action taken across your Dokploy environment for compliance and accountability.",
		href: "/features/audit-logs",
	},
	{
		icon: Paintbrush,
		title: "White labeling",
		description:
			"Present Dokploy as your own product, with custom branding for your clients or organization.",
		href: "/features/white-labeling",
	},
];

function RoleBasedAccessControlPage() {
	return (
		<>
			<PageHero
				title="Secure access at every level"
				description="Give every team member the right permissions in your application deployment solution with fine-grained role-based access control—no more, no less."
				actions={
					<>
						<Action href="/contact">Contact sales</Action>
						<Action href="https://docs.dokploy.com/docs/core" variant="outline">
							View documentation
						</Action>
					</>
				}
				footer={
					<WideShot
						priority
						src="/enterprise/custom-roles.webp"
						alt="Dokploy Add role dialog with presets and permissions for each resource"
					/>
				}
			/>
			<Section
				title="Control without compromise"
				description="RBAC in Dokploy lets you define exactly what each person on your team can see, create, control, and manage."
			>
				<FeatureGrid items={coreFeatures} />
			</Section>
			<Section
				title="Powerful features for growing teams"
				description="Dokploy scales with your team, with features and plans for when you're ready to take the next step."
			>
				<FeatureGrid cards items={relatedFeatures} />
			</Section>
			<CallToAction
				title="Ready to take your business to the next level?"
				description="Talk to us about fine-grained RBAC and the rest of Dokploy's higher-tier feature set."
				actions={<Action href="/contact">Schedule a call</Action>}
			/>
		</>
	);
}
