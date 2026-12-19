import { Link as RouterLink } from "@tanstack/react-router";
import { type AnchorHTMLAttributes, forwardRef } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
	href: string;
};

// Paths served by server routes (feeds, API, static files) are not router
// pages, so they must be loaded by the browser instead of client navigation.
const isDocumentPath = (pathname: string) =>
	pathname.startsWith("/api/") || /\.[a-z0-9]+$/i.test(pathname);

/**
 * Drop-in replacement for `next/link`: internal URLs use the TanStack Router
 * <Link> (client-side navigation + preloading), everything else is a plain <a>.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
	{ href, ...props },
	ref,
) {
	if (!href.startsWith("/") || href.startsWith("//")) {
		return <a ref={ref} href={href} {...props} />;
	}
	const url = new URL(href, "http://localhost");
	if (isDocumentPath(url.pathname)) {
		return <a ref={ref} href={href} {...props} />;
	}
	return (
		<RouterLink
			ref={ref}
			to={url.pathname}
			search={Object.fromEntries(url.searchParams)}
			hash={url.hash ? url.hash.slice(1) : undefined}
			{...props}
		/>
	);
});

export default Link;
