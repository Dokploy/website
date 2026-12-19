import { useFetchSearch } from "fumadocs-core/search/client";
import {
	SearchDialog,
	SearchDialogClose,
	SearchDialogContent,
	SearchDialogFooter,
	SearchDialogHeader,
	SearchDialogIcon,
	SearchDialogInput,
	SearchDialogList,
	SearchDialogOverlay,
	type SharedProps,
	TagsList,
	TagsListItem,
} from "fumadocs-ui/components/dialog/search";
import { useState } from "react";

export default function CustomSearchDialog(props: SharedProps) {
	const [tag, setTag] = useState<string | undefined>("all");
	// When tag is "all", don't filter by tag (pass undefined)
	const search = useFetchSearch({
		tag: tag === "all" ? undefined : tag,
	});

	return (
		<SearchDialog {...search} {...props}>
			<SearchDialogOverlay className="bg-black/60 backdrop-blur-[2px]" />
			<SearchDialogContent className="rounded-xl border-fd-border bg-fd-card shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]">
				<SearchDialogHeader>
					<SearchDialogIcon />
					<SearchDialogInput className="text-base" />
					<SearchDialogClose />
				</SearchDialogHeader>
				<SearchDialogList />
				<SearchDialogFooter className="flex items-center justify-between gap-3 bg-transparent">
					<TagsList tag={tag} onTagChange={setTag}>
						<TagsListItem value="all">All</TagsListItem>
						<TagsListItem value="core">Core</TagsListItem>
						<TagsListItem value="cli">CLI</TagsListItem>
						<TagsListItem value="api">API</TagsListItem>
						<TagsListItem value="templates">Templates</TagsListItem>
					</TagsList>
					<span className="docs-eyebrow max-sm:hidden">Dokploy Docs</span>
				</SearchDialogFooter>
			</SearchDialogContent>
		</SearchDialog>
	);
}
