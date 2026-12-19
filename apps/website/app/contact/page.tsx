"use client";

import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ContactPage() {
	const [isSubmitted, setIsSubmitted] = useState(false);

	if (isSubmitted) {
		return (
			<section className="relative overflow-hidden bg-background py-24 sm:py-32">
				<div className="absolute inset-0">
					<HeroBackdrop />
				</div>
				<Container className="relative">
					<div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-8 text-center sm:p-12">
						<h1 className="text-balance text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
							Thank you for contacting us!
						</h1>
						<p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">
							We've received your message and will get back to you as soon as
							possible.
						</p>
						<div className="mt-8">
							<Button
								type="button"
								variant="outline"
								onClick={() => setIsSubmitted(false)}
							>
								Send Another Message
							</Button>
						</div>
					</div>
				</Container>
			</section>
		);
	}

	return (
		<section className="relative overflow-hidden bg-background py-24 sm:py-32">
			<div className="absolute inset-x-0 top-0 h-[720px]">
				<HeroBackdrop />
			</div>
			<Container className="relative">
				<div className="mx-auto max-w-2xl text-center">
					<h1 className="hero-in text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
						Contact Us
					</h1>
					<p
						className="hero-in mt-6 text-balance text-lg text-muted-foreground"
						style={{ animationDelay: "60ms" }}
					>
						Get in touch with our team. We're here to help with any questions
						about Dokploy.
					</p>
				</div>

				<div
					className="hero-in mx-auto mt-12 max-w-3xl rounded-xl border border-border bg-card p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)] sm:p-8"
					style={{ animationDelay: "120ms" }}
				>
					<ContactForm onSuccess={() => setIsSubmitted(true)} />
				</div>
			</Container>
		</section>
	);
}
