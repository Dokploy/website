import { Logo } from "@/components/Logo";
import {
	BellRing,
	Cloud,
	Container,
	HardDrive,
	KeyRound,
	type LucideIcon,
	Mail,
	Webhook,
} from "lucide-react";
import type { ComponentType } from "react";
import {
	AzureDevopsIcon,
	BitbucketIcon,
	DockerIcon,
	GiteaIcon,
	GithubIcon,
	GitlabIcon,
} from "./integration-icons/data-tools-icons";
import {
	CloudflareIcon,
	InfomaniakIcon,
	OvhIcon,
	PorkbunIcon,
	Route53Icon,
} from "./integration-icons/dns-provider-icons";
import {
	DiscordIcon,
	GotifyIcon,
	LarkIcon,
	MailkubeIcon,
	MattermostIcon,
	NtfyIcon,
	PushoverIcon,
	ResendIcon,
	SlackIcon,
	TeamsIcon,
	TelegramIcon,
} from "./integration-icons/notification-icons";
import {
	AwsIcon,
	AzureIcon,
	DopplerIcon,
	HashicorpVaultIcon,
	InfisicalIcon,
	PhaseIcon,
	ScalewayIcon,
} from "./integration-icons/vault-provider-icons";

type IconComponent = ComponentType<{ className?: string }>;

type Provider = {
	name: string;
	category: string;
	icon: IconComponent;
	/** Icon is a single-color glyph (lucide); rendered muted instead of brand colors. */
	glyph?: boolean;
};

const glyph = (Icon: LucideIcon): IconComponent =>
	function GlyphIcon({ className }: { className?: string }) {
		return <Icon className={className} strokeWidth={1.5} />;
	};

const GIT = "Git source";
const REGISTRY = "Container registry";
const S3 = "Backup destination";
const NOTIFY = "Notifications";
const SECRETS = "Secrets provider";
const DNS = "DNS provider";
const SSO = "Single sign-on";

const PROVIDERS: Record<string, Provider> = {
	github: { name: "GitHub", category: GIT, icon: GithubIcon },
	gitlab: { name: "GitLab", category: GIT, icon: GitlabIcon },
	bitbucket: { name: "Bitbucket", category: GIT, icon: BitbucketIcon },
	gitea: { name: "Gitea", category: GIT, icon: GiteaIcon },
	"azure-devops": {
		name: "Azure DevOps",
		category: GIT,
		icon: AzureDevopsIcon,
	},
	docker: { name: "Docker", category: "Image source", icon: DockerIcon },

	dockerhub: { name: "Docker Hub", category: REGISTRY, icon: DockerIcon },
	ghcr: {
		name: "GitHub Container Registry",
		category: REGISTRY,
		icon: GithubIcon,
	},
	"digital-ocean": {
		name: "DigitalOcean",
		category: REGISTRY,
		icon: glyph(Container),
		glyph: true,
	},
	registry: {
		name: "Registries",
		category: REGISTRY,
		icon: glyph(Container),
		glyph: true,
	},

	"aws-s3": { name: "AWS S3", category: S3, icon: AwsIcon },
	"cloudflare-r2": {
		name: "Cloudflare R2",
		category: S3,
		icon: CloudflareIcon,
	},
	"backblaze-b2": {
		name: "Backblaze B2",
		category: S3,
		icon: glyph(HardDrive),
		glyph: true,
	},
	"cloud-storage": {
		name: "S3-compatible storage",
		category: S3,
		icon: glyph(Cloud),
		glyph: true,
	},

	notifications: {
		name: "Notifications",
		category: NOTIFY,
		icon: glyph(BellRing),
		glyph: true,
	},
	slack: { name: "Slack", category: NOTIFY, icon: SlackIcon },
	discord: { name: "Discord", category: NOTIFY, icon: DiscordIcon },
	telegram: { name: "Telegram", category: NOTIFY, icon: TelegramIcon },
	teams: { name: "Microsoft Teams", category: NOTIFY, icon: TeamsIcon },
	mattermost: { name: "Mattermost", category: NOTIFY, icon: MattermostIcon },
	lark: { name: "Lark", category: NOTIFY, icon: LarkIcon },
	gotify: { name: "Gotify", category: NOTIFY, icon: GotifyIcon },
	ntfy: { name: "ntfy", category: NOTIFY, icon: NtfyIcon },
	pushover: { name: "Pushover", category: NOTIFY, icon: PushoverIcon },
	resend: { name: "Resend", category: NOTIFY, icon: ResendIcon },
	mailkube: { name: "Mailkube", category: NOTIFY, icon: MailkubeIcon },
	email: {
		name: "Email (SMTP)",
		category: NOTIFY,
		icon: glyph(Mail),
		glyph: true,
	},
	webhook: {
		name: "Webhook",
		category: NOTIFY,
		icon: glyph(Webhook),
		glyph: true,
	},

	secrets: {
		name: "Secrets providers",
		category: SECRETS,
		icon: glyph(KeyRound),
		glyph: true,
	},
	hashicorp: {
		name: "HashiCorp Vault / OpenBao",
		category: SECRETS,
		icon: HashicorpVaultIcon,
	},
	infisical: { name: "Infisical", category: SECRETS, icon: InfisicalIcon },
	doppler: { name: "Doppler", category: SECRETS, icon: DopplerIcon },
	phase: { name: "Phase", category: SECRETS, icon: PhaseIcon },
	scaleway: {
		name: "Scaleway Secret Manager",
		category: SECRETS,
		icon: ScalewayIcon,
	},
	aws: { name: "AWS Secrets Manager", category: SECRETS, icon: AwsIcon },
	"aws-parameter-store": {
		name: "AWS Parameter Store",
		category: SECRETS,
		icon: AwsIcon,
	},
	azure: { name: "Azure Key Vault", category: SECRETS, icon: AzureIcon },

	dns: { name: "DNS providers", category: DNS, icon: CloudflareIcon },
	cloudflare: { name: "Cloudflare", category: DNS, icon: CloudflareIcon },
	route53: { name: "AWS Route 53", category: DNS, icon: Route53Icon },
	porkbun: { name: "Porkbun", category: DNS, icon: PorkbunIcon },
	infomaniak: { name: "Infomaniak", category: DNS, icon: InfomaniakIcon },
	ovh: { name: "OVHcloud", category: DNS, icon: OvhIcon },

	"sso-azure": { name: "Microsoft Entra ID", category: SSO, icon: AzureIcon },
	okta: { name: "Okta", category: SSO, icon: glyph(KeyRound), glyph: true },
	auth0: { name: "Auth0", category: SSO, icon: glyph(KeyRound), glyph: true },
	keycloak: {
		name: "Keycloak",
		category: SSO,
		icon: glyph(KeyRound),
		glyph: true,
	},
	zitadel: {
		name: "Zitadel",
		category: SSO,
		icon: glyph(KeyRound),
		glyph: true,
	},
};

function Tile({
	children,
	label,
}: { children: React.ReactNode; label: string }) {
	return (
		<div className="flex w-24 shrink-0 flex-col items-center gap-2 sm:w-40">
			<div className="flex size-14 items-center justify-center rounded-xl border border-fd-border bg-fd-background shadow-[0_0_0_4px_hsl(0_0%_100%/0.02)] sm:size-16">
				{children}
			</div>
			<span className="w-full text-balance text-center leading-snug font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground sm:text-[11px]">
				{label}
			</span>
		</div>
	);
}

/**
 * Header band for integration pages: Dokploy ⟷ provider, with the provider's
 * category. Usage in MDX: `<IntegrationHero provider="bitbucket" />`.
 */
export function IntegrationHero({ provider }: { provider: string }) {
	const p = PROVIDERS[provider];
	if (!p) return null;
	const Icon = p.icon;

	return (
		<div
			className="not-prose relative my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card"
			aria-label={`Dokploy integration with ${p.name}`}
			role="img"
		>
			<div
				aria-hidden
				className="docs-scan pointer-events-none absolute inset-0 opacity-70"
			/>
			<div className="relative flex items-start justify-center gap-3 px-4 pb-4 pt-6 sm:gap-6 sm:pt-7">
				<Tile label="Dokploy">
					<Logo className="size-8 sm:size-9" aria-hidden />
				</Tile>

				<div
					className="mt-7 flex w-16 shrink items-center sm:mt-8 sm:w-40"
					aria-hidden
				>
					<span className="size-1.5 shrink-0 rounded-full bg-fd-muted-foreground/60" />
					<span className="integration-link relative h-px flex-1 overflow-hidden">
						<span className="integration-pulse absolute inset-y-0 left-0 w-1/3" />
					</span>
					<span className="size-1.5 shrink-0 rounded-full bg-fd-muted-foreground/60" />
				</div>

				<Tile label={p.name}>
					<Icon
						className={
							p.glyph
								? "size-7 text-fd-foreground sm:size-8"
								: "size-8 text-fd-foreground sm:size-9"
						}
					/>
				</Tile>
			</div>
			<div className="relative border-t border-dashed border-fd-border px-4 py-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-fd-muted-foreground">
				Integration · {p.category}
			</div>
		</div>
	);
}
