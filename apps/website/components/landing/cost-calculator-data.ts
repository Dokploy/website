// Assumptions and list prices behind the cost calculator on the landing page.
// Every competitor price links to its source; update PRICES_CHECKED when
// re-checking them.

export type AppSize = "small" | "medium" | "large";

export interface CalculatorInput {
	apps: number;
	workers: number;
	databases: number;
	redis: number;
	size: AppSize;
}

export const APP_SIZES: Record<
	AppSize,
	{ label: string; memory: string; gb: number }
> = {
	small: { label: "Small", memory: "512 MB", gb: 0.5 },
	medium: { label: "Medium", memory: "1 GB", gb: 1 },
	large: { label: "Large", memory: "2 GB", gb: 2 },
};

/** RAM for one small PostgreSQL database. */
const DATABASE_GB = 1;
/** RAM for one Redis instance. */
const REDIS_GB = 0.25;
/** Dokploy itself (dashboard, PostgreSQL, Redis, Traefik) plus room for one build. */
const DOKPLOY_BASE_GB = 1.5;

export function memoryNeeded(input: CalculatorInput) {
	const perApp = APP_SIZES[input.size].gb;
	const total =
		DOKPLOY_BASE_GB +
		(input.apps + input.workers) * perApp +
		input.databases * DATABASE_GB +
		input.redis * REDIS_GB;
	return Math.round(total * 10) / 10;
}

export const PRICES_CHECKED = "December 2026";

export interface Provider {
	name: string;
	/** Short note on how the estimate is built. */
	basis: string;
	/** Official pricing page the numbers come from. */
	source: string;
	estimate: (input: CalculatorInput) => number;
}

const services = (i: CalculatorInput) => i.apps + i.workers;

// render.com/pricing: services and workers share one instance table; the
// Hobby workspace is $0. Postgres storage ($0.30/GB) is not included.
const RENDER_INSTANCE: Record<AppSize, number> = {
	small: 7, // 0.5c-512mb
	medium: 25, // 1c-2g (no 1 GB type)
	large: 25, // 1c-2g
};

// railway.com/pricing: Hobby is $5 a month including $5 of usage. RAM is
// $10/GB/month and CPU $20/vCPU/month, billed on actual use.
const RAILWAY_RAM_GB = 10;
const RAILWAY_VCPU = 20;
/** Assumed average CPU use per service; Railway bills what is used. */
const RAILWAY_AVG_VCPU = 0.1;

// heroku.com/pricing and devcenter.heroku.com/articles/dyno-types.
const HEROKU_DYNO: Record<AppSize, number> = {
	small: 7, // Basic, 0.5 GB
	medium: 50, // Standard-2X, 1 GB
	large: 250, // Performance-M, 2.5 GB
};

export const PROVIDERS: Provider[] = [
	{
		name: "Render",
		basis: "Instance per app and worker, Postgres 0.5c-1g, Key Value 256 MB",
		source: "https://render.com/pricing",
		estimate: (i) =>
			services(i) * RENDER_INSTANCE[i.size] + i.databases * 19 + i.redis * 10,
	},
	{
		name: "Railway",
		basis: "Hobby plan, RAM in use plus 0.1 vCPU average per service",
		source: "https://railway.com/pricing",
		estimate: (i) => {
			const ramGb =
				services(i) * APP_SIZES[i.size].gb +
				i.databases * DATABASE_GB +
				i.redis * REDIS_GB;
			const count = services(i) + i.databases + i.redis;
			const usage =
				ramGb * RAILWAY_RAM_GB + count * RAILWAY_AVG_VCPU * RAILWAY_VCPU;
			// the $5 plan fee includes $5 of usage
			return Math.max(5, usage);
		},
	},
	{
		name: "Heroku",
		basis: "Dyno per app and worker, Postgres Essential-1, Key-Value Premium 0",
		source: "https://www.heroku.com/pricing",
		estimate: (i) =>
			services(i) * HEROKU_DYNO[i.size] + i.databases * 9 + i.redis * 15,
	},
];

// hetzner.com/cloud/cost-optimized: EU list prices, EUR excl. VAT, incl. IPv4.
export const HETZNER_SERVERS = [
	{ name: "CX23", cpus: 2, memoryGb: 4, eur: 5.99 },
	{ name: "CX33", cpus: 4, memoryGb: 8, eur: 8.99 },
	{ name: "CX43", cpus: 8, memoryGb: 16, eur: 16.49 },
	{ name: "CX53", cpus: 16, memoryGb: 32, eur: 29.99 },
];
export const HETZNER_SOURCE = "https://www.hetzner.com/cloud/cost-optimized/";

/** ECB EUR/USD reference rate on PRICES_CHECKED; Hetzner lists prices in EUR. */
export const EUR_USD = 1.0695;
export const toUsd = (eur: number) => Math.round(eur * EUR_USD * 100) / 100;

/** Smallest example server with enough memory, or undefined past the largest. */
export function serverFor(input: CalculatorInput) {
	const memoryGb = memoryNeeded(input);
	return HETZNER_SERVERS.find((s) => s.memoryGb >= memoryGb);
}
