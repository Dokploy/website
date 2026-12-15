// Single source of truth for plan data. Used by the pricing page and by
// /llms.txt, so prices only need to change here.

/** Extra server price on the Connect Startup plan (per month). */
export const CONNECT_EXTRA_SERVER_MONTHLY = 4.5;

/** Discount applied to Connect plans when billed yearly. */
export const CONNECT_YEARLY_DISCOUNT = 0.2;

export const yearlyPrice = (monthly: number) =>
	monthly * (1 - CONNECT_YEARLY_DISCOUNT);

export const CLOUD_SIZES = [
	{
		id: "hobby",
		name: "Hobby",
		price: 19.99,
		cpus: 1,
		memoryGb: 2,
		storageGb: 50,
		transferTb: 2,
		tagline: "Try Dokploy or run one small app.",
	},
	{
		id: "starter",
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
		id: "pro",
		name: "Pro",
		price: 79.99,
		cpus: 4,
		memoryGb: 8,
		storageGb: 160,
		transferTb: 5,
		tagline: "Several apps with a database.",
	},
	{
		id: "business",
		name: "Business",
		price: 159.99,
		cpus: 8,
		memoryGb: 16,
		storageGb: 320,
		transferTb: 6,
		tagline: "Busy apps and heavier builds.",
	},
];

export const CLOUD_INCLUDES = [
	"All standard features",
	"Unlimited users and organizations",
	"HTTPS for your domains",
	"Pick your region",
	"Extra transfer at $0.03 per GB",
];

export const CONNECT_PLANS = [
	{
		id: "hobby",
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
		id: "startup",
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

export const ENTERPRISE_CONNECT = [
	"SSO (OIDC and SAML) and SCIM",
	"Audit logs",
	"Custom roles",
	"Unlimited servers and organizations",
	"MSA and SLA",
	"Priority support",
];

export const OPEN_SOURCE_FEATURES = [
	"Unlimited apps, databases and deployments",
	"Unlimited servers and users",
	"Docker Compose, templates and backups",
	"Community support on Discord",
];

export const ENTERPRISE_SELF = [
	"SSO (OIDC and SAML)",
	"SCIM provisioning",
	"Audit logs",
	"Custom roles",
	"White labeling",
	"Priority support with SLA",
	"MSA and DPA",
];
