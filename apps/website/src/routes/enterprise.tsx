import { EnterpriseLanding } from "@/components/EnterpriseLanding";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

const metadata: Metadata = {
	title: "Dokploy Enterprise | Secure, Flexible App Deployment",
	description:
		"Deploy on-premises or in the cloud with enterprise-grade security, SSO, audit logs, fine-grained RBAC, and dedicated SLAs. Scale on your own terms.",
};

export const Route = createFileRoute("/enterprise")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: EnterprisePage,
});

function EnterprisePage() {
	return <EnterpriseLanding />;
}
