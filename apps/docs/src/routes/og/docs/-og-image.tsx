// Not a route (`-` prefix): the Open Graph card rendered by `og/docs/$.ts`.
import interFont from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?inline";
import { ImageResponse } from "takumi-js/response";
import logoSvg from "../../../../public/icon.svg?raw";

const logoSrc = `data:image/svg+xml;base64,${btoa(logoSvg)}`;

function dataUrlToBytes(dataUrl: string) {
	const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
	return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

const inter = dataUrlToBytes(interFont);

const BORDER = "#1f1f1f";
const MUTED = "#a1a1a1";

/** Section label from the page path (`core/...` → "Core"). */
function sectionLabel(slugs: string[]) {
	const section = slugs[0];
	if (section === "api") return "API Reference";
	if (section === "cli") return "CLI";
	return "Documentation";
}

export function renderOGImage({
	title,
	description,
	slugs,
}: {
	title: string;
	description?: string;
	slugs: string[];
}) {
	const path = ["docs", ...slugs].join(" / ");

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				width: "100%",
				height: "100%",
				backgroundColor: "#000000",
				color: "#fafafa",
				fontFamily: "Inter",
				position: "relative",
			}}
		>
			{/* scan lines, like the website hero */}
			<div
				style={{
					position: "absolute",
					top: 0,
					left: 0,
					right: 0,
					height: "360px",
					backgroundImage:
						"repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 7px)",
					maskImage:
						"radial-gradient(70% 100% at 25% 0%, #000 0%, transparent 85%)",
				}}
			/>

			{/* header bar */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					height: "96px",
					padding: "0 64px",
					borderBottom: `1px solid ${BORDER}`,
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
					<img src={logoSrc} width={44} height={40} alt="" />
					<span style={{ fontSize: "30px", fontWeight: 600 }}>Dokploy</span>
					<span style={{ fontSize: "30px", color: "#3a3a3a" }}>/</span>
					<span
						style={{
							fontSize: "18px",
							letterSpacing: "0.16em",
							textTransform: "uppercase",
							color: MUTED,
						}}
					>
						Docs
					</span>
				</div>
				<span
					style={{
						fontSize: "18px",
						letterSpacing: "0.12em",
						textTransform: "uppercase",
						color: MUTED,
					}}
				>
					docs.dokploy.com
				</span>
			</div>

			{/* body */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					flex: 1,
					padding: "56px 64px 0 64px",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
					<div
						style={{
							width: "10px",
							height: "10px",
							backgroundColor: "#fafafa",
						}}
					/>
					<span
						style={{
							fontSize: "18px",
							letterSpacing: "0.16em",
							textTransform: "uppercase",
							color: MUTED,
						}}
					>
						{sectionLabel(slugs)}
					</span>
				</div>
				<div
					style={{
						display: "block",
						marginTop: "28px",
						fontSize: title.length > 40 ? "64px" : "76px",
						fontWeight: 600,
						letterSpacing: "-0.035em",
						lineHeight: 1.05,
						lineClamp: 2,
						textOverflow: "ellipsis",
						overflow: "hidden",
					}}
				>
					{title}
				</div>
				{description ? (
					<div
						style={{
							display: "block",
							marginTop: "24px",
							fontSize: "28px",
							lineHeight: 1.45,
							color: MUTED,
							maxWidth: "980px",
							lineClamp: 2,
							textOverflow: "ellipsis",
							overflow: "hidden",
						}}
					>
						{description}
					</div>
				) : null}
			</div>

			{/* footer: dashed rule + path */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					height: "84px",
					margin: "0 64px",
					borderTop: `1px dashed ${BORDER}`,
				}}
			>
				<span
					style={{
						fontSize: "18px",
						letterSpacing: "0.12em",
						textTransform: "uppercase",
						color: "#6b6b6b",
					}}
				>
					{path}
				</span>
				<span style={{ fontSize: "18px", color: MUTED }}>
					Open source · Self-hostable PaaS
				</span>
			</div>
		</div>,
		{
			width: 1200,
			height: 630,
			format: "png",
			fonts: [{ name: "Inter", data: inter }],
		},
	);
}
