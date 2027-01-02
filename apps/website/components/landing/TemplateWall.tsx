import { cn } from "@/lib/utils";

const ROWS: [id: string, logo: string, name: string][][] = [
	[
		["chatwoot", "chatwoot.svg", "Chatwoot"],
		["tooljet", "tooljet.webp", "Tooljet"],
		["zulip", "zulip.svg", "Zulip"],
		["activepieces", "activepieces.svg", "Activepieces"],
		["paperless-ngx", "paperless-ngx.svg", "Paperless-ngx"],
		["appwrite", "appwrite.svg", "Appwrite"],
		["bookstack", "logo.svg", "BookStack"],
		["typebot", "typebot.svg", "Typebot"],
	],
	[
		["supabase", "supabase.svg", "Supabase"],
		["budibase", "budibase.svg", "Budibase"],
		["drawio", "drawio.svg", "draw.io"],
		["strapi", "strapi.svg", "Strapi"],
		["forgejo", "forgejo.svg", "Forgejo"],
		["homeassistant", "homeassistant.svg", "Home Assistant"],
		["windmill", "windmill.svg", "Windmill"],
		["immich", "immich.svg", "Immich"],
	],
	[
		["peertube", "peertube.webp", "PeerTube"],
		["navidrome", "navidrome.webp", "Navidrome"],
		["vaultwarden", "vaultwarden.svg", "Vaultwarden"],
		["hedgedoc", "hedgedoc.svg", "HedgeDoc"],
		["pocketbase", "logo.svg", "PocketBase"],
		["unleash", "unleash.webp", "Unleash"],
		["infisical", "infisical.webp", "Infisical"],
		["appsmith", "appsmith.webp", "Appsmith"],
	],
	[
		["clickhouse", "clickhouse.webp", "ClickHouse"],
		["umami", "umami.webp", "Umami"],
		["actualbudget", "actualbudget.webp", "Actual Budget"],
		["n8n", "n8n.webp", "n8n"],
		["grafana", "grafana.svg", "Grafana"],
		["it-tools", "it-tools.svg", "IT Tools"],
		["code-server", "code-server.webp", "code-server"],
		["meilisearch", "meilisearch.webp", "Meilisearch"],
	],
	[
		["uptime-kuma", "uptime-kuma.webp", "Uptime Kuma"],
		["langflow", "langflow.svg", "Langflow"],
		["convex", "convex.svg", "Convex"],
		["adminer", "logo.svg", "Adminer"],
		["posthog", "posthog.svg", "PostHog"],
		["glitchtip", "glitchtip.webp", "Glitchtip"],
		["rocketchat", "rocketchat.webp", "Rocketchat"],
		["flowise", "flowise.webp", "Flowise"],
	],
];

export const templateLogo = (id: string, logo: string) =>
	logo.endsWith(".webp")
		? `/images/templates/${logo}`
		: `https://templates.dokploy.com/blueprints/${id}/${logo}`;

export function TemplateWall() {
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 hidden flex-col justify-center gap-3 overflow-hidden opacity-70 [--gap:0.75rem] [mask-image:linear-gradient(90deg,transparent,#000_22%,#000_78%,transparent)] sm:flex"
		>
			{ROWS.map((row, i) => (
				<div key={row[0][0]} className="flex gap-3">
					{[0, 1].map((copy) => (
						<div
							key={copy}
							className={cn(
								"flex flex-none animate-marquee gap-3 motion-reduce:animate-none",
								i % 2 === 1 && "[animation-direction:reverse]",
							)}
							style={{ "--duration": `${70 + i * 9}s` } as React.CSSProperties}
						>
							{row.map(([id, logo, name]) => (
								<div
									key={id}
									className="surface flex h-24 w-52 flex-none items-center gap-3.5 rounded-xl px-5"
								>
									<img
										src={templateLogo(id, logo)}
										alt=""
										width={28}
										height={28}
										loading="lazy"
										decoding="async"
										className="size-7 flex-none rounded-md object-contain"
									/>
									<span className="truncate text-sm text-foreground/80">
										{name}
									</span>
								</div>
							))}
						</div>
					))}
				</div>
			))}
		</div>
	);
}
