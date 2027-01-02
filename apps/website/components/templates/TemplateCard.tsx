import Link from "@/components/ui/link";
import type { Template } from "@/lib/templates";
import { TemplateLogo } from "./TemplateLogo";

interface TemplateCardProps {
	template: Template;
}

export function TemplateCard({ template }: TemplateCardProps) {
	return (
		<Link
			href={`/templates/${template.id}`}
			className="group flex flex-col gap-4 bg-background p-5 outline-none transition-colors hover:bg-card focus-visible:bg-card sm:p-6 lg:px-8"
		>
			<div className="flex items-center gap-3">
				<TemplateLogo template={template} />
				<div className="min-w-0">
					<h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
						{template.name}
					</h3>
					<p className="truncate text-xs text-muted-foreground">
						Version: {template.version}
					</p>
				</div>
			</div>
			<p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
				{template.description}
			</p>
			{template.tags.length > 0 && (
				<div className="mt-auto flex flex-wrap gap-1.5">
					{template.tags.slice(0, 3).map((tag) => (
						<span
							key={tag}
							className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
						>
							{tag}
						</span>
					))}
				</div>
			)}
		</Link>
	);
}
