import { ContactForm } from "@/components/ContactForm";
import { CustomerLogoGrid } from "@/components/CustomerLogos";
import { Eyebrow } from "@/components/landing/primitives";
import { type Metadata, buildHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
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
		<section className="relative overflow-hidden bg-background px-4 sm:px-8">
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[640px]"
			/>
			<div className="relative mx-auto grid max-w-[1200px] gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
				<div className="lp-fu flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
					<Eyebrow label="Contact" accent="#fafafa" />
					<h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
						Contact Us
					</h1>
					<p className="max-w-[420px] text-lg leading-relaxed text-muted-foreground">
						Get in touch with our team. We're here to help with any questions
						about Dokploy.
					</p>
					<div className="mt-4 flex flex-col border-t border-[#1a1a1a]">
						{CHANNELS.map((c) => (
							<a
								key={c.label}
								href={c.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex items-center justify-between gap-4 border-b border-[#1a1a1a] py-4 transition-colors"
							>
								<span className="flex flex-col gap-0.5">
									<span className="text-[15px] font-medium text-neutral-200 transition-colors group-hover:text-foreground">
										{c.label}
									</span>
									<span className="text-sm text-muted-foreground">
										{c.text}
									</span>
								</span>
								<span className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
									→
								</span>
							</a>
						))}
					</div>
					<CustomerLogoGrid className="mt-6 max-lg:hidden" />
				</div>

				<div
					className="lp-fu min-w-0 border border-border bg-[#0a0a0a] shadow-[0_0_0_1px_rgba(255,255,255,.04),0_40px_120px_-40px_rgba(255,255,255,.12)]"
					style={{ animationDelay: "80ms" }}
				>
					<div className="flex items-center justify-between border-b border-[#1a1a1a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground sm:px-8">
						<span>Send a message</span>
						<span>Sales · Support</span>
					</div>
					<div className="p-6 sm:p-8">
						{isSubmitted ? (
							<div className="flex min-h-[360px] flex-col items-center justify-center text-center">
								<span className="grid size-10 place-items-center border border-[#262626] text-green-400">
									✓
								</span>
								<h2 className="mt-5 text-2xl font-medium tracking-[-0.035em] text-foreground sm:text-3xl">
									Thank you for contacting us!
								</h2>
								<p className="mt-3 max-w-sm text-balance text-muted-foreground">
									We've received your message and will get back to you as soon
									as possible.
								</p>
								<button
									type="button"
									onClick={() => setIsSubmitted(false)}
									className="mt-8 inline-flex h-10 items-center rounded-lg border border-[#333] px-4 text-sm font-medium transition-colors hover:border-white/25 hover:bg-neutral-900"
								>
									Send Another Message
								</button>
							</div>
						) : (
							<ContactForm onSuccess={() => setIsSubmitted(true)} />
						)}
					</div>
				</div>
				{/* On small screens the form comes first and the logos follow it. */}
				<CustomerLogoGrid className="lg:hidden" />
			</div>
		</section>
	);
}
