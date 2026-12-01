"use client";

import { cn } from "@/lib/utils";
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
import { PricingFeatureTable } from "./pricing/PricingFeatureTable";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "./ui/accordion";
import AnimatedGridPattern from "./ui/animated-grid-pattern";
import { Badge } from "./ui/badge";
import { Button, buttonVariants } from "./ui/button";

const CLOUD_APP_URL = "https://app.dokploy.com";
const REGISTER_URL = `${CLOUD_APP_URL}/register`;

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

const CLOUD_SIZES = [
	{
		name: "Hobby",
		price: 19.99,
		cpus: 1,
		memoryGb: 2,
		storageGb: 50,
		transferTb: 2,
		tagline: "Try Dokploy or run one small app.",
	},
	{
		name: "Starter",
		price: 39.99,
		cpus: 2,
		memoryGb: 4,
		storageGb: 80,
		transferTb: 4,
		tagline: "A few small apps or a side project.",
		recommended: true,
	},
	{
		name: "Pro",
		price: 79.99,
		cpus: 4,
		memoryGb: 8,
		storageGb: 160,
		transferTb: 5,
		tagline: "Several apps with a database.",
	},
	{
		name: "Business",
		price: 159.99,
		cpus: 8,
		memoryGb: 16,
		storageGb: 320,
		transferTb: 6,
		tagline: "Busy apps and heavier builds.",
	},
];

const CLOUD_INCLUDES = [
	"All standard features",
	"Unlimited users and organizations",
	"HTTPS for your domains",
	"Pick your region",
	"Extra transfer at $0.03 per GB",
];

const CONNECT_PLANS = [
	{
		name: "Hobby",
		who: "Everything an individual developer needs.",
		monthly: 4.5,
		unit: "/ server / mo",
		detail: "Add as many servers as you like.",
		features: [
			"Nothing to install or maintain for Dokploy itself",
			"Unlimited deployments, apps and databases",
			"1 user and 1 organization",
			"2 environments",
			"Community support on Discord",
		],
	},
	{
		name: "Startup",
		who: "For small to mid-size teams.",
		monthly: 15,
		unit: "/ mo",
		detail: "3 servers included, then {extra} per extra server.",
		features: [
			"Everything in Hobby",
			"Unlimited users and environments",
			"3 organizations, built-in roles",
			"Email and chat support",
		],
		recommended: true,
	},
];

const ENTERPRISE_CONNECT = [
	"SSO (OIDC and SAML) and SCIM",
	"Audit logs",
	"Custom roles",
	"Unlimited servers and organizations",
	"MSA and SLA",
	"Priority support",
];

const OPEN_SOURCE_FEATURES = [
	"Unlimited apps, databases and deployments",
	"Unlimited servers and users",
	"Docker Compose, templates and backups",
	"Community support on Discord",
];

const ENTERPRISE_SELF = [
	"SSO (OIDC and SAML)",
	"SCIM provisioning",
	"Audit logs",
	"Custom roles",
	"White labeling",
	"Priority support with SLA",
	"MSA and DPA",
];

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
	<li className="flex items-start gap-2 text-sm text-muted-foreground">
		<Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
		{children}
	</li>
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
			className="relative border-t border-border/30 bg-black py-20 sm:py-32 overflow-hidden"
		>
			<Container className="relative">
				<div className="relative text-center overflow-hidden py-8 -my-8">
					<AnimatedGridPattern
						numSquares={20}
						maxOpacity={0.1}
						height={40}
						width={40}
						duration={3}
						repeatDelay={1}
						className={cn(
							"[mask-image:radial-gradient(600px_circle_at_50%_50%,white,transparent)]",
							"absolute inset-0",
						)}
					/>
					<p className="relative text-xs uppercase tracking-widest text-muted-foreground">
						Pricing
					</p>
					<h2 className="relative mt-2 font-display text-3xl tracking-tight text-white sm:text-4xl">
						Simple pricing, wherever your apps run
					</h2>
					<p className="relative mt-4 text-lg text-muted-foreground">
						Let us run the servers, connect your own, or run Dokploy on your
						infrastructure.
					</p>
				</div>

				<div className="mx-auto mt-12 flex max-w-6xl flex-col gap-6">
					<div
						role="tablist"
						aria-label="How you run Dokploy"
						className="mx-auto flex w-full max-w-3xl gap-1 rounded-xl border border-border/50 bg-zinc-900/60 p-1"
					>
						{TABS.map((item) => (
							<button
								key={item.id}
								type="button"
								role="tab"
								aria-selected={tab === item.id}
								onClick={() => setTab(item.id)}
								className={cn(
									"flex-1 rounded-lg px-3 py-2.5 text-center transition-colors",
									tab === item.id
										? "bg-zinc-800 text-white ring-1 ring-zinc-700"
										: "text-muted-foreground hover:text-white",
								)}
							>
								<span className="inline-flex items-center gap-1.5 text-sm font-semibold">
									{item.label}
									{item.recommended && (
										<span className="rounded-full bg-emerald-900 px-2 py-0.5 text-[10px] font-medium text-emerald-200">
											Recommended
										</span>
									)}
								</span>
								<span className="mt-0.5 block text-xs text-muted-foreground">
									{item.sub}
								</span>
							</button>
						))}
					</div>

					<div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-border/50 bg-zinc-950 px-4 py-3">
						<span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
							How it works
						</span>
						<span className="flex-1 basis-80 text-sm text-muted-foreground">
							{TAB_INTRO[tab]}
						</span>
						{tab === "connect" && (
							<div
								role="radiogroup"
								aria-label="Billing period"
								className="flex gap-1 rounded-lg border border-border/50 bg-black p-1"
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
											"h-8 rounded-md px-3 text-sm font-medium transition-colors",
											isAnnual === option.annual
												? "bg-white text-black"
												: "text-muted-foreground hover:text-white",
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
										className={cn(
											"flex flex-col gap-4 rounded-2xl border bg-zinc-950 p-6",
											size.recommended
												? "border-white ring-1 ring-white"
												: "border-border/50",
										)}
									>
										<div className="flex items-center justify-between gap-2">
											<span className="text-lg font-semibold text-white">
												Cloud {size.name}
											</span>
											{size.recommended && (
												<Badge className="bg-white text-black">
													Recommended
												</Badge>
											)}
										</div>
										<span className="text-3xl font-semibold tracking-tight text-white">
											{formatPrice(size.price)}
											<span className="text-sm font-normal text-muted-foreground">
												{" "}
												a month
											</span>
										</span>
										<ul className="flex flex-col gap-1.5 text-sm text-zinc-300">
											<li className="flex items-center gap-2">
												<Cpu className="h-3.5 w-3.5" />
												{size.cpus} vCPU
											</li>
											<li className="flex items-center gap-2">
												<MemoryStick className="h-3.5 w-3.5" />
												{size.memoryGb} GB RAM
											</li>
											<li className="flex items-center gap-2">
												<HardDrive className="h-3.5 w-3.5" />
												{size.storageGb} GB disk
											</li>
											<li className="flex items-center gap-2">
												<ArrowDownUp className="h-3.5 w-3.5" />
												{size.transferTb} TB transfer
											</li>
										</ul>
										<span className="text-sm text-muted-foreground">
											{size.tagline}
										</span>
										<Link
											href={REGISTER_URL}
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

							<div className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-border/50 bg-zinc-950 px-5 py-4 text-sm text-zinc-300">
								<span className="font-semibold text-white">
									Every Cloud plan includes
								</span>
								{CLOUD_INCLUDES.map((item) => (
									<span key={item}>✓ {item}</span>
								))}
							</div>

							<div className="flex flex-wrap items-center gap-6 rounded-xl border border-zinc-600 bg-gradient-to-br from-zinc-900 to-zinc-950 px-6 py-5">
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800">
									<ShieldCheck className="h-5 w-5 text-white" />
								</span>
								<div className="flex flex-1 basis-96 flex-col gap-1">
									<span className="text-lg font-semibold text-white">
										Enterprise on Dokploy Cloud
									</span>
									<span className="text-sm text-muted-foreground">
										SSO (OIDC and SAML), SCIM, audit logs, custom roles,
										unlimited servers and organizations, an MSA and SLA, and
										priority support.
									</span>
								</div>
								<div className="flex flex-col items-end gap-1">
									<Button
										variant="outline"
										onClick={() => setOpenContactModal(true)}
									>
										Contact sales
									</Button>
									<button
										type="button"
										onClick={() => setTab("self")}
										className="text-xs text-muted-foreground underline hover:text-white"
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
									<div
										key={plan.name}
										className={cn(
											"flex flex-col rounded-2xl border bg-zinc-950 p-6",
											plan.recommended
												? "border-white ring-1 ring-white"
												: "border-border/50",
										)}
									>
										<span className="flex items-center gap-2 text-lg font-semibold text-white">
											{plan.name}
											{plan.recommended && (
												<Badge className="bg-white text-black">
													Recommended
												</Badge>
											)}
										</span>
										<span className="mt-1 min-h-10 text-sm text-muted-foreground">
											{plan.who}
										</span>
										<span className="mt-3 text-3xl font-semibold tracking-tight text-white">
											{formatPrice(
												isAnnual ? plan.monthly * 0.8 : plan.monthly,
											)}
											<span className="text-sm font-normal text-muted-foreground">
												{" "}
												{plan.unit}
											</span>
										</span>
										<span className="mt-1 text-xs text-muted-foreground">
											{isAnnual ? "Billed yearly. " : ""}
											{plan.detail.replace(
												"{extra}",
												formatPrice(isAnnual ? 4.5 * 0.8 : 4.5),
											)}
										</span>
										<ul className="mt-5 flex flex-1 flex-col gap-2">
											{plan.features.map((feature) => (
												<CheckItem key={feature}>{feature}</CheckItem>
											))}
										</ul>
										<Link
											href={REGISTER_URL}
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

								<div className="flex flex-col rounded-2xl border border-border/50 bg-zinc-950 p-6">
									<span className="text-lg font-semibold text-white">
										Enterprise
									</span>
									<span className="mt-1 min-h-10 text-sm text-muted-foreground">
										For teams that need security reviews, compliance and a
										contract.
									</span>
									<span className="mt-3 text-3xl font-semibold tracking-tight text-white">
										Custom
									</span>
									<span className="mt-1 text-xs text-muted-foreground">
										Contact sales.
									</span>
									<ul className="mt-5 flex flex-1 flex-col gap-2">
										<li className="text-sm text-muted-foreground">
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
							<div className="flex flex-col rounded-2xl border border-border/50 bg-zinc-950 p-6">
								<span className="text-lg font-semibold text-white">
									Open source
								</span>
								<span className="mt-1 text-sm text-muted-foreground">
									Install Dokploy on your own server with one command.
								</span>
								<span className="mt-3 text-3xl font-semibold tracking-tight text-white">
									Free
								</span>
								<span className="mt-1 text-xs text-muted-foreground">
									Forever. Apache 2.0 license.
								</span>
								<ul className="mt-5 flex flex-1 flex-col gap-2">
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
							<div className="flex flex-col rounded-2xl border border-white bg-zinc-950 p-6 ring-1 ring-white">
								<span className="text-lg font-semibold text-white">
									Enterprise
								</span>
								<span className="mt-1 text-sm text-muted-foreground">
									Run Dokploy on your own infrastructure, with enterprise
									controls and support.
								</span>
								<span className="mt-3 text-3xl font-semibold tracking-tight text-white">
									Contact sales
								</span>
								<span className="mt-1 text-xs text-muted-foreground">
									Priced on users and instances.
								</span>
								<ul className="mt-5 flex flex-col gap-2">
									<li className="text-sm text-muted-foreground">
										Everything in open source, plus…
									</li>
									{ENTERPRISE_SELF.map((feature) => (
										<CheckItem key={feature}>{feature}</CheckItem>
									))}
								</ul>
								<div className="mt-5 rounded-lg border border-border/50 bg-zinc-900 px-3 py-2.5 text-xs text-muted-foreground">
									<span className="font-semibold text-white">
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

					<p className="text-center text-sm text-muted-foreground">
						Agency or certified partner?{" "}
						<button
							type="button"
							onClick={() => setOpenPartnerModal(true)}
							className="text-white underline underline-offset-4"
						>
							Contact the partner team
						</button>
					</p>
				</div>

				{tab === "connect" && (
					<div className="mx-auto mt-24 max-w-6xl">
						<h3 className="text-center font-display text-3xl tracking-tight text-white">
							Feature breakdown by plan
						</h3>
						<div className="mt-8">
							<PricingFeatureTable />
						</div>
					</div>
				)}

				<div className="mx-auto mt-24 max-w-3xl">
					<h3 className="text-center font-display text-3xl tracking-tight text-white">
						Questions
					</h3>
					<Accordion type="single" collapsible className="mt-8 w-full">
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
