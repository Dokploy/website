import { Pricing } from "@/components/pricing";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

const metadata: Metadata = {
	title: "Dokploy Pricing—Simple pricing, wherever your apps run",
	description:
		"Compare Dokploy Cloud with the server included, Dokploy Connect for your own servers, and Enterprise for self-hosted teams.",
};

export const Route = createFileRoute("/pricing")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: PricingPage,
});

function PricingPage() {
	return (
		<div className="relative w-full">
			<Pricing />
		</div>
	);
}
