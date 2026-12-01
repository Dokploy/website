import { Pricing } from "@/components/pricing";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Dokploy Pricing—Simple pricing, wherever your apps run",
	description:
		"Compare Dokploy Cloud with the server included, Dokploy Connect for your own servers, and Enterprise for self-hosted teams.",
};

export default function PricingPage() {
	return (
		<div className="relative w-full">
			<Pricing />
		</div>
	);
}
