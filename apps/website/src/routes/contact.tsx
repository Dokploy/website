import { ContactForm } from "@/components/ContactForm";
import { CustomerLogoGrid } from "@/components/CustomerLogos";
import { Columns } from "@/components/page/Columns";
import { FaqSection } from "@/components/page/FaqSection";
import { PageShell } from "@/components/page/Frame";
import { Eyebrow, H1 } from "@/components/page/Section";
import { Button } from "@/components/ui/button";
import { ALL_FAQS } from "@/lib/faqs";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";

const metadata: Metadata = {
	title: "Contact Us",
	description:
		"Get in touch with our team. We're here to help with any questions about Dokploy.",
};

export const Route = createFileRoute("/contact")({
	head: ({ match }) => buildHead(metadata, { path: match.pathname }),
	component: ContactPage,
});

const CHANNELS = [
	{
		label: "Discord",
		text: "Real-time help from the community.",
		href: "https://discord.gg/2tBnJ3jDJc",
	},
	{
		label: "GitHub Discussions",
		text: "Questions, ideas and bug reports.",
		href: "https://github.com/Dokploy/dokploy/discussions",
	},
	{
		label: "Documentation",
		text: "Guides for every part of Dokploy.",
		href: "https://docs.dokploy.com",
	},
];

function ContactPage() {
	const [isSubmitted, setIsSubmitted] = useState(false);

	return (
		<>
			<PageShell>
				<Columns
					aside={
						<>
							<Eyebrow>Contact</Eyebrow>
							<h1 className={H1}>Contact Us</h1>
							<p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
								Get in touch with our team. We're here to help with any
								questions about Dokploy.
							</p>
							<ul className="mt-4 w-full divide-y divide-border overflow-hidden rounded-xl border border-border bg-card text-left">
								{CHANNELS.map((channel) => (
									<li key={channel.label}>
										<a
											href={channel.href}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center justify-between gap-4 px-5 py-4 outline-none transition-colors hover:bg-muted focus-visible:bg-muted"
										>
											<span>
												<span className="block text-[15px] font-medium text-foreground">
													{channel.label}
												</span>
												<span className="mt-0.5 block text-sm text-muted-foreground">
													{channel.text}
												</span>
											</span>
											<ArrowUpRight className="size-4 flex-none text-muted-foreground/50 transition-colors group-hover:text-foreground" />
										</a>
									</li>
								))}
							</ul>
							<CustomerLogoGrid className="mt-4 w-full max-lg:hidden" />
						</>
					}
				>
					<div className="overflow-hidden rounded-xl border border-border bg-card">
						<div className="flex items-center justify-between border-b border-border px-5 py-3.5 text-sm sm:px-8">
							<span className="font-medium text-foreground">
								Send a message
							</span>
							<span className="text-muted-foreground">Sales · Support</span>
						</div>
						<div className="p-5 sm:p-8">
							{isSubmitted ? (
								<div className="flex min-h-[360px] flex-col items-center justify-center text-center">
									<span className="grid size-10 place-items-center rounded-lg border border-input text-emerald-500">
										<Check className="size-5" />
									</span>
									<h2 className="mt-5 text-2xl font-medium tracking-[-0.035em] text-foreground sm:text-3xl">
										Thank you for contacting us!
									</h2>
									<p className="mt-3 max-w-sm text-balance text-muted-foreground">
										We've received your message and will get back to you as soon
										as possible.
									</p>
									<Button
										variant="outline"
										className="mt-8"
										onClick={() => setIsSubmitted(false)}
									>
										Send Another Message
									</Button>
								</div>
							) : (
								<ContactForm onSuccess={() => setIsSubmitted(true)} />
							)}
						</div>
					</div>
					<CustomerLogoGrid className="mt-10 text-center lg:hidden" />
				</Columns>
			</PageShell>
			<FaqSection
				id="faqs"
				hideContactLink
				title="Frequently asked questions"
				description="Answers about getting help, the product, plans and billing."
				groups={ALL_FAQS}
			/>
		</>
	);
}
