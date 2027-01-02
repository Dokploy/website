import { HOME_FAQS } from "@/lib/faqs";
import { FaqSection } from "./page/FaqSection";

export function Faqs() {
	return (
		<FaqSection
			id="faqs"
			title="Frequently asked questions"
			description="Common questions about Dokploy, its plans and how it works."
			items={HOME_FAQS}
		/>
	);
}
