import Image from "@/components/ui/image";
import { cn } from "@/lib/utils";

type Crop = [left: number, top: number, zoom: number];

const WIDTH = 2880;
const HEIGHT = 1396;
const FULL: Crop = [0, 0, 1];
const DRAWER: Crop = [47, 0, 1.88];
const CONTENT: Crop = [18, 0, 1.65];
const MODAL: Crop = [8, 3, 1.2];

const CROPS: Record<string, Crop> = {
	"/backups.webp": DRAWER,
	"/compose.webp": DRAWER,
	"/enterprise/custom-roles.webp": [18.5, 5, 1.55],
	"/images/dokploy-audit-logs.webp": CONTENT,
	"/images/dokploy-backups.webp": DRAWER,
	"/images/dokploy-build-logs.webp": DRAWER,
	"/images/dokploy-compose-editor.webp": DRAWER,
	"/images/dokploy-create-backup.webp": [25, 14, 2],
	"/images/dokploy-deployment-log.webp": DRAWER,
	"/images/dokploy-domains.webp": DRAWER,
	"/images/dokploy-environments.webp": [0, 0, 1.7],
	"/images/dokploy-github-repository.webp": [0, 0, 1.7],
	"/images/dokploy-monitoring-dashboard.webp": MODAL,
	"/images/dokploy-provider-settings.webp": DRAWER,
	"/images/dokploy-remote-servers.webp": CONTENT,
	"/images/dokploy-users.webp": [19, 0, 1.25],
	"/logs.webp": DRAWER,
	"/primary/monitoring.webp": MODAL,
	"/remote.webp": CONTENT,
	"/templates.webp": [13.5, 2, 1.4],
	"/traefik.webp": MODAL,
};

export type ShotImage = { src: string; alt: string };

export function Shot({
	src,
	alt,
	crop = true,
	className,
	priority,
}: ShotImage & { crop?: boolean; className?: string; priority?: boolean }) {
	const [left, top, zoom] = (crop && CROPS[src]) || FULL;
	const cover = (100 * WIDTH) / (HEIGHT * (1 - top / 100));
	return (
		<div
			className={cn(
				"relative overflow-hidden bg-card [container-type:size]",
				className,
			)}
		>
			<Image
				src={src}
				alt={alt}
				width={WIDTH}
				height={HEIGHT}
				priority={priority}
				className="absolute left-0 top-0 h-auto w-[170%] max-w-none"
				style={{
					width: `max(${zoom * 100}cqw, ${Math.ceil(cover)}cqh)`,
					transform: `translate(-${left}%, -${top}%)`,
				}}
			/>
		</div>
	);
}

export function WideShot({
	crop = false,
	priority,
	...image
}: ShotImage & { crop?: boolean; priority?: boolean }) {
	return (
		<div className="relative px-3 sm:px-8 lg:px-14">
			<div className="bezel tilt rounded-b-none border-b-0 pb-0 [mask-image:linear-gradient(#000_55%,transparent)]">
				<Shot
					{...image}
					crop={crop}
					priority={priority}
					className="aspect-[4/3] rounded-t-xl border border-b-0 border-white/10 sm:aspect-[2880/1396]"
				/>
			</div>
		</div>
	);
}
