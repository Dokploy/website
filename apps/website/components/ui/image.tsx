import type { CSSProperties, ImgHTMLAttributes } from "react";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
	src: string;
	alt: string;
	fill?: boolean;
	priority?: boolean;
};

const fillStyle: CSSProperties = {
	position: "absolute",
	height: "100%",
	width: "100%",
	left: 0,
	top: 0,
	right: 0,
	bottom: 0,
};

/**
 * Plain <img> with the same rendering defaults `next/image` had (lazy
 * loading, async decoding, `fill` absolute positioning, `priority` eager +
 * high fetch priority), without the image optimizer.
 */
export default function Image({
	alt,
	fill,
	priority,
	style,
	loading,
	...props
}: ImageProps) {
	return (
		// biome-ignore lint/a11y/useAltText: alt is a required prop, passed through
		<img
			alt={alt}
			decoding="async"
			loading={priority ? undefined : loading ?? "lazy"}
			fetchPriority={priority ? "high" : undefined}
			style={{
				...(fill ? fillStyle : undefined),
				color: "transparent",
				...style,
			}}
			{...props}
		/>
	);
}
