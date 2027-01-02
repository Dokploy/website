import { CallToAction } from "@/components/CallToAction";
import { Action } from "@/components/page/Action";
import { FeatureGrid } from "@/components/page/FeatureGrid";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { WideShot } from "@/components/page/Shot";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import {
	AlertCircle,
	Building2,
	CalendarRange,
	FileCheck,
	FileDown,
	KeyRound,
	Paintbrush,
	Search,
	Shield,
} from "lucide-react";

const metadata: Metadata = {
	title: "Audit Logs for Enterprise Compliance",
	description:
		"Track every action across your Dokploy organization. Audit logs give enterprise teams the visibility they need for security and compliance.",
};

export const Route = createFileRoute("/features/audit-logs")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: AuditLogsPage,
});

const coreFeatures = [
	{
		icon: Building2,
		title: "Track actions across your whole organization",
		description:
			"Audit logs capture authentication events, user management changes, deployment activity, infrastructure updates, environment variable changes, backup configuration, and more. If it happened in Dokploy, it\u2019s recorded.",
	},
	{
		icon: AlertCircle,
		title: "Investigate issues quickly",
		description:
			"Each log entry includes a timestamp, the user who performed the action, the action type, the resource affected, and the user\u2019s role in Dokploy at the time. When something goes wrong, you have everything you need to trace it back to its source.",
	},
	{
		icon: Search,
		title: "Filter down to exactly what you need",
		description:
			"Search and filter audit logs by user, resource name, action type, resource type, or date range so you can find the specific event you\u2019re looking for without scrolling through unrelated activity.",
	},
	{
		icon: FileCheck,
		title: "Meet compliance requirements with confidence",
		description:
			"Audit logs give you documented evidence of access control and change management, making it straightforward to satisfy requirements for SOC 2, GDPR, and internal security policies.",
	},
	{
		icon: FileDown,
		title: "Export logs for auditors",
		description:
			"Export the filtered audit log as CSV or JSON to share with auditors or load into your own reporting and SIEM tools.",
	},
	{
		icon: CalendarRange,
		title: "Review a specific time window",
		description:
			"Narrow the log to a date range to reconstruct what happened during an incident or to cover an audit period.",
	},
];

const relatedFeatures = [
	{
		icon: Shield,
		title: "RBAC",
		description:
			"Control who can perform the actions your audit logs record, with fine-grained permissions across projects and services.",
		href: "/features/role-based-access-control",
	},
	{
		icon: KeyRound,
		title: "SSO",
		description:
			"Centralize authentication with your existing identity provider for secure, seamless access across your organization.",
		href: "/features/single-sign-on",
	},
	{
		icon: Paintbrush,
		title: "White labeling",
		description:
			"Present Dokploy as your own product, with custom branding for your clients or organization.",
		href: "/features/white-labeling",
	},
];

function AuditLogsPage() {
	return (
		<>
			<PageHero
				title="Full visibility into every action taken"
				description="Know exactly who did what, and when, across your entire Dokploy organization."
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
						src="/images/dokploy-audit-logs.webp"
						alt="Dokploy audit logs listing who did what across every project"
					/>
				}
			/>
			<Section
				title="A complete record of every change"
				description="Every create, update, delete, deployment, and configuration change is logged—giving you a reliable trail for security, compliance, and debugging."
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
				title="Ready to take control?"
				description="Talk to us about audit logs and the rest of Dokploy's higher-tier features."
				actions={<Action href="/contact">Schedule a call</Action>}
			/>
		</>
	);
}
