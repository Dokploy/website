"use client";

import Link from "@/components/ui/link";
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
import { useState } from "react";
import { ContactFormModal } from "./ContactFormModal";
import { Eyebrow } from "./landing/primitives";
import { PricingFeatureTable } from "./pricing/PricingFeatureTable";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "./ui/accordion";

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

const BTN =
	"inline-flex h-10 w-full items-center justify-center rounded-lg text-sm font-medium transition-colors";
const btn = (primary?: boolean) =>
	cn(
		BTN,
		primary
			? "bg-foreground text-background hover:bg-neutral-200"
			: "border border-[#333] text-foreground hover:border-white/25 hover:bg-neutral-900",
	);

const Tag = ({ children }: { children: React.ReactNode }) => (
	<span className="px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground shadow-[inset_0_0_0_1px_#333]">
		{children}
	</span>
);

const CheckList = ({
	items,
	lead,
}: {
	items: string[];
	lead?: string;
}) => (
	<ul className="flex flex-1 flex-col gap-2 border-t border-[#1a1a1a] pt-4 text-sm">
		{lead && <li className="text-neutral-300">{lead}</li>}
		{items.map((item) => (
			<li key={item} className="flex gap-2.5 text-muted-foreground">
				<span className="text-green-400">✓</span>
				{item}
			</li>
		))}
	</ul>
);

const Cell = ({
	highlighted,
	children,
}: {
	highlighted?: boolean;
	children: React.ReactNode;
}) => (
	<div
		className={cn(
			"relative flex flex-col gap-4 p-6",
			highlighted ? "bg-[#0a0a0a]" : "bg-background",
		)}
	>
		{highlighted && (
			<span
				aria-hidden
				className="absolute inset-x-0 top-0 h-px bg-foreground"
			/>
		)}
		{children}
	</div>
);

const Head = ({
	name,
	recommended,
	price,
	unit,
	note,
}: {
	name: string;
	recommended?: boolean;
	price: string;
	unit?: string;
	note?: React.ReactNode;
}) => (
	<div className="flex flex-col gap-3">
		<div className="flex items-center justify-between gap-2">
			<span className="text-[15px] font-medium text-foreground">{name}</span>
			{recommended && <Tag>Recommended</Tag>}
		</div>
		<div>
			<span className="text-3xl font-medium tracking-[-0.04em] text-foreground">
				{price}
			</span>
			{unit && <span className="text-sm text-muted-foreground"> {unit}</span>}
			{note && <div className="mt-1 text-xs text-muted-foreground">{note}</div>}
		</div>
	</div>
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
			className="relative overflow-hidden bg-background px-4 sm:px-8"
		>
			<div
				aria-hidden
				className="lp-scan pointer-events-none absolute inset-x-0 top-0 h-[560px]"
			/>
			<div className="relative mx-auto flex max-w-[1200px] flex-col gap-8 py-16 sm:py-20">
				<div className="lp-fu flex flex-col gap-5">
					<Eyebrow label="Pricing" accent="#fafafa" />
					<h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[44px]">
						Simple pricing, wherever your apps run
					</h1>
					<p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
						Let us run the servers, connect your own, or run Dokploy on your
						infrastructure.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="How you run Dokploy"
					className="grid gap-px border border-border bg-border sm:grid-cols-3"
				>
					{TABS.map((item) => {
						const on = tab === item.id;
						return (
							<button
								key={item.id}
								type="button"
								role="tab"
								aria-selected={on}
								onClick={() => setTab(item.id)}
								className={cn(
									"relative flex flex-col gap-0.5 px-5 py-4 text-left outline-none transition-colors focus-visible:bg-[#0a0a0a]",
									on ? "bg-[#0a0a0a]" : "bg-background hover:bg-[#070707]",
								)}
							>
								{on && (
									<span
										aria-hidden
										className="absolute inset-x-0 bottom-0 h-px bg-foreground"
									/>
								)}
								<span
									className={cn(
										"flex items-center gap-2 text-sm font-medium",
										on ? "text-foreground" : "text-neutral-400",
									)}
								>
									{item.label}
									{item.recommended && <Tag>Recommended</Tag>}
								</span>
								<span className="text-[13px] text-muted-foreground">
									{item.sub}
								</span>
							</button>
						);
					})}
				</div>

				<div className="-mt-3 flex flex-wrap items-center justify-between gap-3">
					<p className="text-sm text-muted-foreground">{TAB_INTRO[tab]}</p>
					{tab === "connect" && (
						<div
							role="radiogroup"
							aria-label="Billing period"
							className="flex font-mono text-xs"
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
										"h-8 border px-3 transition-colors first:border-r-0",
										isAnnual === option.annual
											? "border-[#444] bg-[#111] text-foreground"
											: "border-[#262626] text-muted-foreground hover:text-foreground",
									)}
								>
									{option.label}
								</button>
							))}
						</div>
					)}
				</div>

				{tab === "cloud" && (
					<div className="flex flex-col">
						<div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
							{CLOUD_SIZES.map((size) => (
								<Cell key={size.name} highlighted={size.recommended}>
									<Head
										name={`Cloud ${size.name}`}
										recommended={size.recommended}
										price={formatPrice(size.price)}
										unit="a month"
									/>
									<div className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-[#1a1a1a] pt-4 font-mono text-[12.5px] text-neutral-300">
										<span>{size.cpus} vCPU</span>
										<span>{size.memoryGb} GB RAM</span>
										<span>{size.storageGb} GB disk</span>
										<span>{size.transferTb} TB transfer</span>
									</div>
									<span className="text-sm text-muted-foreground">
										{size.tagline}
									</span>
									<Link
										href={registerUrl(`cloud-${size.id}`)}
										target="_blank"
										className={cn(btn(size.recommended), "mt-auto")}
									>
										Get started
									</Link>
								</Cell>
							))}
						</div>
						<div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-x border-b border-border px-6 py-4 text-sm text-muted-foreground xl:flex-nowrap xl:justify-between xl:gap-x-4">
							<span className="whitespace-nowrap font-medium text-foreground">
								Every Cloud plan includes
							</span>
							{CLOUD_INCLUDES.map((item) => (
								<span
									key={item}
									className="inline-flex items-center gap-1.5 whitespace-nowrap"
								>
									<span className="text-green-400">✓</span>
									{item}
								</span>
							))}
						</div>
						<div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4 border border-border px-6 py-5">
							<div className="flex flex-1 basis-96 flex-col gap-1">
								<span className="text-[15px] font-medium text-foreground">
									Enterprise on Dokploy Cloud
								</span>
								<span className="text-sm text-muted-foreground">
									SSO (OIDC and SAML), SCIM, audit logs, custom roles, unlimited
									servers and organizations, an MSA and SLA, and priority
									support.
								</span>
							</div>
							<div className="flex items-center gap-4">
								<button
									type="button"
									onClick={() => setTab("self")}
									className="text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
								>
									Need it on your own infrastructure?
								</button>
								<button
									type="button"
									onClick={() => setOpenContactModal(true)}
									className={cn(btn(), "w-auto px-4")}
								>
									Contact sales
								</button>
							</div>
						</div>
					</div>
				)}

				{tab === "connect" && (
					<div className="flex flex-col gap-4">
						<div className="grid gap-px border border-border bg-border md:grid-cols-3">
							{CONNECT_PLANS.map((plan) => (
								<Cell key={plan.name} highlighted={plan.recommended}>
									<Head
										name={plan.name}
										recommended={plan.recommended}
										price={formatPrice(
											isAnnual ? yearlyPrice(plan.monthly) : plan.monthly,
										)}
										unit={plan.unit}
										note={
											<>
												{isAnnual ? "Billed yearly. " : ""}
												{plan.detail.replace(
													"{extra}",
													formatPrice(
														isAnnual
															? yearlyPrice(CONNECT_EXTRA_SERVER_MONTHLY)
															: CONNECT_EXTRA_SERVER_MONTHLY,
													),
												)}
											</>
										}
									/>
									<span className="text-sm text-muted-foreground">
										{plan.who}
									</span>
									<CheckList items={plan.features} />
									<Link
										href={registerUrl(`connect-${plan.id}`, isAnnual)}
										target="_blank"
										className={btn(plan.recommended)}
									>
										Get started
									</Link>
								</Cell>
							))}
							<Cell>
								<Head name="Enterprise" price="Custom" note="Contact sales." />
								<span className="text-sm text-muted-foreground">
									For teams that need security reviews, compliance and a
									contract.
								</span>
								<CheckList
									lead="Everything in Startup, plus…"
									items={ENTERPRISE_CONNECT}
								/>
								<button
									type="button"
									className={btn()}
									onClick={() => setOpenContactModal(true)}
								>
									Contact sales
								</button>
							</Cell>
						</div>
						<p className="text-xs text-muted-foreground">
							We host and update the Dokploy dashboard. Your apps run on your
							own server, from any provider. Your server bill is separate.
						</p>
					</div>
				)}

				{tab === "self" && (
					<div className="grid gap-px border border-border bg-border md:grid-cols-2">
						<Cell>
							<Head
								name="Open source"
								price="Free"
								note="Forever. Apache 2.0 license."
							/>
							<span className="text-sm text-muted-foreground">
								Install Dokploy on your own server with one command.
							</span>
							<CheckList items={OPEN_SOURCE_FEATURES} />
							<Link
								href="https://docs.dokploy.com/docs/core/installation#docker"
								target="_blank"
								className={btn()}
							>
								Install Dokploy
							</Link>
						</Cell>
						<Cell highlighted>
							<Head
								name="Enterprise"
								price="Contact sales"
								note="Priced on users and instances."
							/>
							<span className="text-sm text-muted-foreground">
								Run Dokploy on your own infrastructure, with enterprise controls
								and support.
							</span>
							<CheckList
								lead="Everything in open source, plus…"
								items={ENTERPRISE_SELF}
							/>
							<div className="border border-[#1a1a1a] bg-background px-3 py-2.5 text-xs text-muted-foreground">
								<span className="font-medium text-foreground">
									Already running open source?
								</span>{" "}
								Add a license key. Nothing to migrate.
							</div>
							<button
								type="button"
								className={btn(true)}
								onClick={() => setOpenContactModal(true)}
							>
								Contact sales
							</button>
						</Cell>
					</div>
				)}

				<p className="text-sm text-muted-foreground">
					Agency or certified partner?{" "}
					<button
						type="button"
						onClick={() => setOpenPartnerModal(true)}
						className="text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80"
					>
						Contact the partner team
					</button>
				</p>

				{tab === "connect" && (
					<div className="mt-12 flex flex-col gap-8">
						<h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground">
							Feature breakdown by plan
						</h2>
						<PricingFeatureTable />
					</div>
				)}

				<div className="mt-12 grid gap-10 border-t border-border pt-16 lg:grid-cols-[1fr_1.6fr]">
					<div className="flex flex-col gap-4">
						<Eyebrow label="FAQ" accent="#fafafa" />
						<h2 className="text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
							Questions
						</h2>
					</div>
					<Accordion
						type="single"
						collapsible
						className="w-full border-t border-border"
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
			</div>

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
