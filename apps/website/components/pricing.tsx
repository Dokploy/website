"use client";

import {
	CLOUD_INCLUDES,
	CLOUD_SIZES,
	CONNECT_EXTRA_SERVER_MONTHLY,
	CONNECT_PLANS,
	ENTERPRISE_CONNECT,
	ENTERPRISE_SELF,
	OPEN_SOURCE_FEATURES,
	yearlyPrice,
} from "@/lib/pricing-plans";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
	ArrowDownUp,
	Check,
	Cpu,
	HardDrive,
	MemoryStick,
	ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ContactFormModal } from "./ContactFormModal";
import { Container } from "./Container";
import { HeroBackdrop } from "./HeroBackdrop";
import { SectionHeading } from "./SectionHeading";
import { PricingFeatureTable } from "./pricing/PricingFeatureTable";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "./ui/accordion";
import { Button, buttonVariants } from "./ui/button";

const CLOUD_APP_URL = "https://app.dokploy.com";
const REGISTER_URL = `${CLOUD_APP_URL}/register`;

// The app reads these params to preselect the plan in its onboarding.
const registerUrl = (plan: string, isAnnual = false) => {
	const params = new URLSearchParams({ plan });
	if (isAnnual) params.set("interval", "year");
	return `${REGISTER_URL}?${params}`;
};

type Tab = "cloud" | "connect" | "self";

const TABS: { id: Tab; label: string; sub: string; recommended?: boolean }[] = [
	{
		id: "cloud",
		label: "Dokploy Cloud",
		sub: "Fully managed, server included",
		recommended: true,
	},
	{
		id: "connect",
		label: "Dokploy Connect",
		sub: "Your server, our dashboard",
	},
	{ id: "self", label: "Self-hosted", sub: "Your infrastructure" },
];

const TAB_INTRO: Record<Tab, string> = {
	cloud: "We set up everything you need to deploy. Just pick a server size.",
	connect:
		"We run the Dokploy dashboard for you. You connect servers from any provider, and they only run your apps.",
	self: "Install Dokploy for free on your own infrastructure, or add Enterprise for SSO, audit logs, support and a contract.",
};

const FAQS = [
	{
		question: "Is there a free trial?",
		answer:
			"No. You pay when you pick a plan, monthly or yearly, and you can cancel any time from Settings → Billing. You keep access until the end of the period you paid for.",
	},
	{
		question:
			"What is the difference between Dokploy Cloud and Dokploy Connect?",
		answer:
			"With Dokploy Cloud we create and run the server for you, and the price includes it. With Dokploy Connect you bring a server from any provider, pay them for it, and pay Dokploy per server.",
	},
	{
		question: "Can I change plans or server size later?",
		answer:
			"Yes. Change your Connect plan from Settings → Billing, or move to a bigger Cloud size from Settings → Cloud Servers.",
	},
	{
		question: "How does the yearly discount work?",
		answer:
			"Dokploy Connect plans are 20% off when billed yearly. For example, Hobby goes from $4.50 to $3.60 a month per server. Dokploy Cloud servers are billed monthly.",
	},
	{
		question: "Is Enterprise self-hosted the same software as open source?",
		answer:
			"Yes. Enterprise adds features like SSO, SCIM, audit logs and custom roles through a license key, so you can upgrade an existing install without migrating.",
	},
	{
		question: "Do you sign security reviews, MSAs and DPAs?",
		answer:
			"Yes, on Enterprise plans. Contact sales and we will send our security overview and DPA.",
	},
	{
		question: "Do you offer refunds?",
		answer:
			"We do not offer refunds, but you can cancel your subscription at any time. You can also try the open-source version for free before buying.",
	},
];

const formatPrice = (value: number) =>
	Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;

const CheckItem = ({ children }: { children: React.ReactNode }) => (
	<li className="flex items-start gap-2.5 text-sm text-muted-foreground">
		<Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
		{children}
	</li>
);

const RecommendedBadge = () => (
	<span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-background">
		Recommended
	</span>
);

const cardClass = (highlighted?: boolean) =>
	cn(
		"flex flex-col rounded-xl border bg-card p-6 transition-colors",
		highlighted ? "border-foreground/30" : "border-border hover:border-input",
	);

const PlanName = ({ children }: { children: React.ReactNode }) => (
	<span className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-foreground">
		{children}
	</span>
);

const PlanPrice = ({ children }: { children: React.ReactNode }) => (
	<span className="text-3xl font-semibold tracking-[-0.035em] text-foreground">
		{children}
	</span>
);

export function Pricing() {
	const [tab, setTab] = useState<Tab>("cloud");
	const [isAnnual, setIsAnnual] = useState(false);
	const [openContactModal, setOpenContactModal] = useState(false);
	const [openPartnerModal, setOpenPartnerModal] = useState(false);

	return (
		<section
			id="pricing"
			aria-label="Pricing"
			className="relative overflow-hidden bg-background py-24 sm:py-32"
		>
			<div className="absolute inset-x-0 top-0 h-[640px]">
				<HeroBackdrop />
			</div>
			<Container className="relative">
				<div className="mx-auto max-w-3xl text-center">
					<p className="app-label">Pricing</p>
					<h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
						Simple pricing, wherever your apps run
					</h2>
					<p className="mt-6 text-balance text-lg text-muted-foreground">
						Let us run the servers, connect your own, or run Dokploy on your
						infrastructure.
					</p>
				</div>

				<div className="mx-auto mt-14 flex max-w-6xl flex-col gap-4">
					<div
						role="tablist"
						aria-label="How you run Dokploy"
						className="mx-auto flex w-full max-w-3xl flex-col gap-1 rounded-lg border border-border bg-card p-1 backdrop-blur-md sm:flex-row"
					>
						{TABS.map((item) => (
							<button
								key={item.id}
								type="button"
								role="tab"
								aria-selected={tab === item.id}
								onClick={() => setTab(item.id)}
								className={cn(
									"relative flex-1 rounded-md px-3 py-2.5 text-center outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
									tab === item.id
										? "text-foreground"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								{tab === item.id && (
									<motion.span
										layoutId="pricing-tab"
										className="absolute inset-0 rounded-md border border-input bg-accent"
										transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
									/>
								)}
								<span className="relative inline-flex items-center gap-1.5 text-sm font-medium">
									{item.label}
									{item.recommended && (
										<span className="rounded-full border border-border bg-background px-1.5 py-px text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
											Recommended
										</span>
									)}
								</span>
								<span className="relative mt-0.5 block text-xs text-muted-foreground">
									{item.sub}
								</span>
							</button>
						))}
					</div>

					<div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-border bg-card px-4 py-3">
						<span className="app-label">How it works</span>
						<span className="flex-1 basis-80 text-sm text-muted-foreground">
							{TAB_INTRO[tab]}
						</span>
						{tab === "connect" && (
							<div
								role="radiogroup"
								aria-label="Billing period"
								className="flex gap-0.5 rounded-lg border border-border bg-background p-1"
							>
								{[
									{ annual: false, label: "Monthly" },
									{ annual: true, label: "Yearly (20% off)" },
								].map((option) => (
									<button
										key={option.label}
										type="button"
										role="radio"
										aria-checked={isAnnual === option.annual}
										onClick={() => setIsAnnual(option.annual)}
										className={cn(
											"h-7 rounded-md border px-3 text-[13px] font-medium transition-colors",
											isAnnual === option.annual
												? "border-input bg-accent text-foreground"
												: "border-transparent text-muted-foreground hover:text-foreground",
										)}
									>
										{option.label}
									</button>
								))}
							</div>
						)}
					</div>

					{tab === "cloud" && (
						<div className="flex flex-col gap-4">
							<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
								{CLOUD_SIZES.map((size) => (
									<div
										key={size.name}
										className={cn(cardClass(size.recommended), "gap-5")}
									>
										<div className="flex items-center justify-between gap-2">
											<PlanName>Cloud {size.name}</PlanName>
											{size.recommended && <RecommendedBadge />}
										</div>
										<PlanPrice>
											{formatPrice(size.price)}
											<span className="text-sm font-normal tracking-normal text-muted-foreground">
												{" "}
												a month
											</span>
										</PlanPrice>
										<ul className="flex flex-col gap-2 border-t border-border pt-5 text-sm text-foreground/90">
											<li className="flex items-center gap-2.5">
												<Cpu className="size-4 text-muted-foreground" />
												{size.cpus} vCPU
											</li>
											<li className="flex items-center gap-2.5">
												<MemoryStick className="size-4 text-muted-foreground" />
												{size.memoryGb} GB RAM
											</li>
											<li className="flex items-center gap-2.5">
												<HardDrive className="size-4 text-muted-foreground" />
												{size.storageGb} GB disk
											</li>
											<li className="flex items-center gap-2.5">
												<ArrowDownUp className="size-4 text-muted-foreground" />
												{size.transferTb} TB transfer
											</li>
										</ul>
										<span className="text-sm text-muted-foreground">
											{size.tagline}
										</span>
										<Link
											href={registerUrl(`cloud-${size.id}`)}
											target="_blank"
											className={buttonVariants({
												variant: size.recommended ? "default" : "outline",
												className: "mt-auto w-full",
											})}
										>
											Get started
										</Link>
									</div>
								))}
							</div>

							<div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-border bg-card px-5 py-4 text-sm text-muted-foreground">
								<span className="font-medium text-foreground">
									Every Cloud plan includes
								</span>
								{CLOUD_INCLUDES.map((item) => (
									<span key={item} className="inline-flex items-center gap-1.5">
										<Check className="size-3.5 text-emerald-500" />
										{item}
									</span>
								))}
							</div>

							<div className="flex flex-wrap items-center gap-6 rounded-xl border border-border bg-card px-6 py-5">
								<span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground">
									<ShieldCheck className="size-5" />
								</span>
								<div className="flex flex-1 basis-96 flex-col gap-1">
									<span className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
										Enterprise on Dokploy Cloud
									</span>
									<span className="text-sm text-muted-foreground">
										SSO (OIDC and SAML), SCIM, audit logs, custom roles,
										unlimited servers and organizations, an MSA and SLA, and
										priority support.
									</span>
								</div>
								<div className="flex flex-col items-end gap-1.5">
									<Button
										variant="outline"
										onClick={() => setOpenContactModal(true)}
									>
										Contact sales
									</Button>
									<button
										type="button"
										onClick={() => setTab("self")}
										className="text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
									>
										Need it on your own infrastructure?
									</button>
								</div>
							</div>
						</div>
					)}

					{tab === "connect" && (
						<div className="flex flex-col gap-6">
							<div className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-3">
								{CONNECT_PLANS.map((plan) => (
									<div key={plan.name} className={cardClass(plan.recommended)}>
										<PlanName>
											{plan.name}
											{plan.recommended && <RecommendedBadge />}
										</PlanName>
										<span className="mt-1.5 min-h-10 text-sm text-muted-foreground">
											{plan.who}
										</span>
										<span className="mt-4">
											<PlanPrice>
												{formatPrice(
													isAnnual ? yearlyPrice(plan.monthly) : plan.monthly,
												)}
												<span className="text-sm font-normal tracking-normal text-muted-foreground">
													{" "}
													{plan.unit}
												</span>
											</PlanPrice>
										</span>
										<span className="mt-1 text-xs text-muted-foreground">
											{isAnnual ? "Billed yearly. " : ""}
											{plan.detail.replace(
												"{extra}",
												formatPrice(
													isAnnual
														? yearlyPrice(CONNECT_EXTRA_SERVER_MONTHLY)
														: CONNECT_EXTRA_SERVER_MONTHLY,
												),
											)}
										</span>
										<ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-border pt-5">
											{plan.features.map((feature) => (
												<CheckItem key={feature}>{feature}</CheckItem>
											))}
										</ul>
										<Link
											href={registerUrl(`connect-${plan.id}`, isAnnual)}
											target="_blank"
											className={buttonVariants({
												variant: plan.recommended ? "default" : "outline",
												className: "mt-6 w-full",
											})}
										>
											Get started
										</Link>
									</div>
								))}

								<div className={cardClass()}>
									<PlanName>Enterprise</PlanName>
									<span className="mt-1.5 min-h-10 text-sm text-muted-foreground">
										For teams that need security reviews, compliance and a
										contract.
									</span>
									<span className="mt-4">
										<PlanPrice>Custom</PlanPrice>
									</span>
									<span className="mt-1 text-xs text-muted-foreground">
										Contact sales.
									</span>
									<ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-border pt-5">
										<li className="text-sm text-foreground/90">
											Everything in Startup, plus…
										</li>
										{ENTERPRISE_CONNECT.map((feature) => (
											<CheckItem key={feature}>{feature}</CheckItem>
										))}
									</ul>
									<Button
										variant="outline"
										className="mt-6 w-full"
										onClick={() => setOpenContactModal(true)}
									>
										Contact sales
									</Button>
								</div>
							</div>
							<p className="text-center text-xs text-muted-foreground">
								We host and update the Dokploy dashboard. Your apps run on your
								own server, from any provider. Your server bill is separate.
							</p>
						</div>
					)}

					{tab === "self" && (
						<div className="mx-auto grid w-full max-w-4xl gap-4 md:grid-cols-2">
							<div className={cardClass()}>
								<PlanName>Open source</PlanName>
								<span className="mt-1.5 text-sm text-muted-foreground">
									Install Dokploy on your own server with one command.
								</span>
								<span className="mt-4">
									<PlanPrice>Free</PlanPrice>
								</span>
								<span className="mt-1 text-xs text-muted-foreground">
									Forever. Apache 2.0 license.
								</span>
								<ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-border pt-5">
									{OPEN_SOURCE_FEATURES.map((feature) => (
										<CheckItem key={feature}>{feature}</CheckItem>
									))}
								</ul>
								<Link
									href="https://docs.dokploy.com/docs/core/installation#docker"
									target="_blank"
									className={buttonVariants({
										variant: "outline",
										className: "mt-6 w-full",
									})}
								>
									Install Dokploy
								</Link>
							</div>
							<div className={cardClass(true)}>
								<PlanName>Enterprise</PlanName>
								<span className="mt-1.5 text-sm text-muted-foreground">
									Run Dokploy on your own infrastructure, with enterprise
									controls and support.
								</span>
								<span className="mt-4">
									<PlanPrice>Contact sales</PlanPrice>
								</span>
								<span className="mt-1 text-xs text-muted-foreground">
									Priced on users and instances.
								</span>
								<ul className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
									<li className="text-sm text-foreground/90">
										Everything in open source, plus…
									</li>
									{ENTERPRISE_SELF.map((feature) => (
										<CheckItem key={feature}>{feature}</CheckItem>
									))}
								</ul>
								<div className="mt-5 rounded-lg border border-border bg-background px-3 py-2.5 text-xs text-muted-foreground">
									<span className="font-medium text-foreground">
										Already running open source?
									</span>{" "}
									Add a license key. Nothing to migrate.
								</div>
								<Button
									className="mt-5 w-full"
									onClick={() => setOpenContactModal(true)}
								>
									Contact sales
								</Button>
							</div>
						</div>
					)}

					<p className="mt-4 text-center text-sm text-muted-foreground">
						Agency or certified partner?{" "}
						<button
							type="button"
							onClick={() => setOpenPartnerModal(true)}
							className="text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80"
						>
							Contact the partner team
						</button>
					</p>
				</div>

				{tab === "connect" && (
					<div className="mx-auto mt-24 max-w-6xl sm:mt-32">
						<SectionHeading title="Feature breakdown by plan" />
						<div className="mt-10">
							<PricingFeatureTable />
						</div>
					</div>
				)}

				<div className="mx-auto mt-24 max-w-3xl sm:mt-32">
					<SectionHeading title="Questions" />
					<Accordion
						type="single"
						collapsible
						className="mt-10 w-full border-t border-border"
					>
						{FAQS.map((faq) => (
							<AccordionItem value={faq.question} key={faq.question}>
								<AccordionTrigger className="text-left">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent>{faq.answer}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</Container>

			<ContactFormModal
				open={openContactModal}
				onOpenChange={setOpenContactModal}
				defaultInquiryType="sales"
			/>
			<ContactFormModal
				open={openPartnerModal}
				onOpenChange={setOpenPartnerModal}
				defaultInquiryType="sales"
			/>
		</section>
	);
}
