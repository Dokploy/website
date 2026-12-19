import { defineHandler } from "nitro";

// Next.js answered `/pricing/` with a permanent (308) redirect to `/pricing`.
// Do the same for every path, before prerendered pages or the app see it.
export default defineHandler((event) => {
	const { pathname, search } = event.url;
	if (pathname.length > 1 && pathname.endsWith("/")) {
		return new Response(null, {
			status: 308,
			headers: { Location: `${pathname.replace(/\/+$/, "")}${search}` },
		});
	}
});
