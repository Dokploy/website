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
import {
	ArrowUpDown,
	Blocks,
	Building2,
	CircleCheck,
	Cpu,
	HardDrive,
	type LucideIcon,
	MemoryStick,
	Rocket,
	Server,
	Sprout,
	Users,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { ContactFormModal } from "./ContactFormModal";
import { FaqSection } from "./page/FaqSection";
import { INSET, PageShell } from "./page/Frame";
import { Eyebrow } from "./page/Section";
import { H1, Section } from "./page/Section";
import { PricingFeatureTable } from "./pricing/PricingFeatureTable";

const CLOUD_APP_URL = "https://app.dokploy.com";
const REGISTER_URL = `${CLOUD_APP_URL}/register`;

// The app reads these params to preselect the plan in its onboarding.
const registerUrl = (plan: string, isAnnual = false) => {
	const params = new URLSearchParams({ plan });
	if (isAnnual) params.set("interval", "year");
	return `${REGISTER_URL}?${params}`;
};

type Tab = "cloud" | "connect" | "self";

const TABS: { id: Tab; label: string }[] = [
	{ id: "cloud", label: "Dokploy Cloud" },
	{ id: "connect", label: "Dokploy Connect" },
	{ id: "self", label: "Self-hosted" },
];

const CLOUD_ICONS: Record<string, LucideIcon> = {
	hobby: Sprout,
	starter: Rocket,
	pro: Server,
	business: Building2,
};

const CONNECT_ICONS: Record<string, LucideIcon> = {
	hobby: Sprout,
	startup: Users,
};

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
	"inline-flex h-9 w-full items-center justify-center rounded-lg text-sm font-semibold transition-colors";
const btn = (primary?: boolean) =>
	cn(
		BTN,
		primary
			? "bg-foreground text-background hover:bg-primary/80"
			: "border border-input bg-input/30 text-foreground hover:bg-input/50",
	);

type Feature = { icon?: LucideIcon; text: string };

function FeatureList({ items, lead }: { items: Feature[]; lead?: string }) {
	return (
		<ul className="flex flex-col gap-3 text-[13px] text-muted-foreground">
			{lead && <li className="text-foreground">{lead}</li>}
			{items.map(({ icon: Icon = CircleCheck, text }) => (
				<li key={text} className="flex items-start gap-3">
					<Icon
						aria-hidden
						className="mt-px size-4 flex-none text-foreground"
					/>
					{text}
				</li>
			))}
		</ul>
	);
}

const toFeatures = (items: string[]): Feature[] =>
	items.map((text) => ({ text }));

function PlanCard({
	name,
	icon: Icon,
	recommended,
	price,
	unit,
	oldPrice,
	action,
	description,
	note,
	children,
}: {
	name: string;
	icon: LucideIcon;
	recommended?: boolean;
	price: string;
	unit?: string;
	oldPrice?: string;
	action: ReactNode;
	description: string;
	note?: ReactNode;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				"flex flex-col rounded-2xl border bg-background p-1",
				recommended ? "border-input lg:-my-3" : "border-border",
			)}
		>
			<div
				className={cn(
					"rounded-xl border p-4",
					recommended ? "border-input bg-card lg:py-7" : "border-border",
				)}
			>
				<div className="mb-8 flex h-6 items-center justify-between gap-2">
					<h2 className="flex items-center gap-2 text-sm font-medium text-foreground">
						<Icon aria-hidden className="size-4" />
						{name}
					</h2>
					{recommended && (
						<span className="rounded-full border border-input bg-background px-2.5 py-0.5 text-xs text-foreground">
							Recommended
						</span>
					)}
				</div>
				<div className="mb-4 flex items-end gap-1">
					<span className="text-3xl font-extrabold tracking-tight text-foreground">
						{price}
					</span>
					{unit && (
						<span className="pb-0.5 text-sm text-muted-foreground">{unit}</span>
					)}
					{oldPrice && (
						<span className="ml-auto text-lg text-muted-foreground line-through">
							<span className="sr-only">Monthly billing price </span>
							{oldPrice}
						</span>
					)}
				</div>
				{action}
			</div>
			<div className="flex flex-col gap-5 px-4 py-5">
				<div className="text-[13px] leading-relaxed">
					<p className="text-muted-foreground">{description}</p>
					{note && <p className="mt-1 text-muted-foreground">{note}</p>}
				</div>
				{children}
			</div>
		</div>
	);
}

export function Pricing() {
	const [tab, setTab] = useState<Tab>("cloud");
	const [isAnnual, setIsAnnual] = useState(false);
	const [openContactModal, setOpenContactModal] = useState(false);
	const [openPartnerModal, setOpenPartnerModal] = useState(false);

	return (
		<div id="pricing">
			<PageShell>
				<div
					className={cn(
						"flex flex-col items-center gap-8 py-16 sm:py-20",
						INSET,
					)}
				>
					<div className="flex flex-col items-center gap-5 text-center">
						<Eyebrow>Pricing</Eyebrow>
						<h1 className={H1}>Simple pricing, wherever your apps run</h1>
						<p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
							Let us run the servers, connect your own, or run Dokploy on your
							infrastructure.
						</p>
					</div>

					<div className="flex w-full flex-col items-center gap-4">
						<div
							role="tablist"
							aria-label="How you run Dokploy"
							className="flex w-full max-w-md gap-1 rounded-lg border border-border bg-card p-[3px]"
						>
							{TABS.map((item) => (
								<button
									key={item.id}
									type="button"
									role="tab"
									aria-selected={tab === item.id}
									onClick={() => setTab(item.id)}
									className={cn(
										"h-9 flex-auto whitespace-nowrap rounded-md border px-1 text-xs font-medium outline-none min-[360px]:px-2 transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:px-3 sm:text-[13px]",
										tab === item.id
											? "border-border bg-background text-foreground"
											: "border-transparent text-muted-foreground hover:text-foreground",
									)}
								>
									{item.label}
								</button>
							))}
						</div>
						<p className="max-w-xl text-balance text-center text-sm leading-relaxed text-muted-foreground">
							{TAB_INTRO[tab]}
						</p>
						{tab === "connect" && (
							<div
								role="radiogroup"
								aria-label="Billing period"
								className="flex gap-1 rounded-lg border border-border bg-card p-[3px] text-[13px] font-medium"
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
											"h-8 rounded-md border px-3 transition-colors",
											isAnnual === option.annual
												? "border-border bg-background text-foreground"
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
						<div className="flex w-full max-w-6xl flex-col gap-8 lg:pt-3">
							<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
								{CLOUD_SIZES.map((size) => (
									<PlanCard
										key={size.id}
										name={`Cloud ${size.name}`}
										icon={CLOUD_ICONS[size.id]}
										recommended={size.recommended}
										price={formatPrice(size.price)}
										unit="/ mo"
										description={size.tagline}
										action={
											<Link
												href={registerUrl(`cloud-${size.id}`)}
												target="_blank"
												className={btn(size.recommended)}
											>
												Get started
											</Link>
										}
									>
										<FeatureList
											items={[
												{ icon: Cpu, text: `${size.cpus} vCPU` },
												{ icon: MemoryStick, text: `${size.memoryGb} GB RAM` },
												{ icon: HardDrive, text: `${size.storageGb} GB disk` },
												{
													icon: ArrowUpDown,
													text: `${size.transferTb} TB transfer`,
												},
											]}
										/>
									</PlanCard>
								))}
							</div>
							<div className="flex flex-col items-center gap-3 text-[13px] text-muted-foreground lg:pt-3">
								<span className="font-medium text-foreground">
									Every Cloud plan includes
								</span>
								<ul className="flex flex-wrap justify-center gap-x-6 gap-y-2.5">
									{CLOUD_INCLUDES.map((item) => (
										<li key={item} className="flex items-center gap-2">
											<CircleCheck
												aria-hidden
												className="size-4 flex-none text-foreground"
											/>
											{item}
										</li>
									))}
								</ul>
							</div>
							<div className="rounded-2xl border border-border bg-background p-1">
								<div className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-xl border border-border bg-card p-5">
									<div className="flex flex-1 basis-80 flex-col gap-1.5">
										<h2 className="flex items-center gap-2 text-sm font-medium text-foreground">
											<Building2 aria-hidden className="size-4" />
											Enterprise on Dokploy Cloud
										</h2>
										<p className="text-[13px] leading-relaxed text-muted-foreground">
											SSO (OIDC and SAML), SCIM, audit logs, custom roles,
											unlimited servers and organizations, an MSA and SLA, and
											priority support.
										</p>
									</div>
									<div className="flex flex-wrap items-center gap-4 max-sm:w-full max-sm:flex-col">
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
											className={cn(btn(), "px-4 sm:w-auto")}
										>
											Contact sales
										</button>
									</div>
								</div>
							</div>
						</div>
					)}

					{tab === "connect" && (
						<div className="flex w-full max-w-4xl flex-col gap-8 lg:pt-3">
							<div className="grid gap-4 lg:grid-cols-3">
								{CONNECT_PLANS.map((plan) => (
									<PlanCard
										key={plan.id}
										name={plan.name}
										icon={CONNECT_ICONS[plan.id]}
										recommended={plan.recommended}
										price={formatPrice(
											isAnnual ? yearlyPrice(plan.monthly) : plan.monthly,
										)}
										oldPrice={isAnnual ? formatPrice(plan.monthly) : undefined}
										unit={plan.unit}
										description={plan.who}
										note={`${isAnnual ? "Billed yearly. " : ""}${plan.detail.replace(
											"{extra}",
											formatPrice(
												isAnnual
													? yearlyPrice(CONNECT_EXTRA_SERVER_MONTHLY)
													: CONNECT_EXTRA_SERVER_MONTHLY,
											),
										)}`}
										action={
											<Link
												href={registerUrl(`connect-${plan.id}`, isAnnual)}
												target="_blank"
												className={btn(plan.recommended)}
											>
												Get started
											</Link>
										}
									>
										<FeatureList items={toFeatures(plan.features)} />
									</PlanCard>
								))}
								<PlanCard
									name="Enterprise"
									icon={Building2}
									price="Custom"
									description="For teams that need security reviews, compliance and a contract."
									action={
										<button
											type="button"
											className={btn()}
											onClick={() => setOpenContactModal(true)}
										>
											Contact sales
										</button>
									}
								>
									<FeatureList
										lead="Everything in Startup, plus…"
										items={toFeatures(ENTERPRISE_CONNECT)}
									/>
								</PlanCard>
							</div>
							<p className="text-balance text-center text-xs leading-relaxed text-muted-foreground lg:pt-3">
								We host and update the Dokploy dashboard. Your apps run on your
								own server, from any provider. Your server bill is separate.
							</p>
						</div>
					)}

					{tab === "self" && (
						<div className="grid w-full max-w-3xl gap-4 md:grid-cols-2 lg:py-3">
							<PlanCard
								name="Open source"
								icon={Blocks}
								price="Free"
								description="Install Dokploy on your own server with one command."
								note="Free forever. Apache 2.0 license."
								action={
									<Link
										href="https://docs.dokploy.com/docs/core/installation#docker"
										target="_blank"
										className={btn()}
									>
										Install Dokploy
									</Link>
								}
							>
								<FeatureList items={toFeatures(OPEN_SOURCE_FEATURES)} />
							</PlanCard>
							<PlanCard
								name="Enterprise"
								icon={Building2}
								price="Custom"
								description="Run Dokploy on your own infrastructure, with enterprise controls and support."
								note="Priced on users and instances."
								action={
									<button
										type="button"
										className={btn(true)}
										onClick={() => setOpenContactModal(true)}
									>
										Contact sales
									</button>
								}
							>
								<FeatureList
									lead="Everything in open source, plus…"
									items={toFeatures(ENTERPRISE_SELF)}
								/>
								<p className="rounded-lg border border-border bg-field px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
									<span className="font-medium text-foreground">
										Already running open source?
									</span>{" "}
									Add a license key. Nothing to migrate.
								</p>
							</PlanCard>
						</div>
					)}

					<p className="text-center text-sm text-muted-foreground">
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
			</PageShell>

			{tab === "connect" && (
				<Section title="Feature breakdown by plan">
					<PricingFeatureTable />
				</Section>
			)}

			<FaqSection
				title="Frequently asked questions"
				description="Common questions about plans, billing and refunds."
				items={FAQS}
			/>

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
		</div>
	);
}
