import { source } from "@/lib/source";
import { createFileRoute } from "@tanstack/react-router";
import { generateOGImage } from "fumadocs-ui/og/takumi";

export const Route = createFileRoute("/og/docs/$")({
	server: {
		handlers: {
			GET: ({ params }) => {
				// last segment is the image file name (`image.png`)
				const slugs = (params._splat?.split("/") ?? [])
					.filter((v) => v.length > 0)
					.slice(0, -1);
				const page = source.getPage(slugs);
				if (!page) return new Response("Not Found", { status: 404 });

				return generateOGImage({
					title: page.data.title,
					description: page.data.description,
					site: "My App",
					format: "png",
				});
			},
		},
	},
});
