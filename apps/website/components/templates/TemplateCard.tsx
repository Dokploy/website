import Link from "@/components/ui/link";
import { type Template, getTemplateLogoUrl } from "@/lib/templates";

interface TemplateCardProps {
	template: Template;
}

export function TemplateCard({ template }: TemplateCardProps) {
	return (
		<Link
			href={`/templates/${template.id}`}
			className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-input"
		>
			<div className="flex items-center gap-3">
				<img
					src={getTemplateLogoUrl(template)}
					alt={`${template.name} logo`}
					width={40}
					height={40}
					loading="lazy"
					decoding="async"
					className="size-10 shrink-0 rounded-md border border-border bg-background object-contain p-1"
				/>
				<div className="min-w-0">
					<h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
						{template.name}
					</h3>
					<p className="font-mono text-[11px] text-muted-foreground">
						Version: {template.version}
					</p>
				</div>
			</div>
			<p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
				{template.description}
			</p>
			{template.tags.length > 0 && (
				<div className="mt-auto flex flex-wrap gap-1.5">
					{template.tags.slice(0, 3).map((tag) => (
						<span
							key={tag}
							className="rounded-full border border-border bg-background px-2 py-0.5 text-[11px] text-muted-foreground"
						>
							{tag}
						</span>
					))}
				</div>
			)}
		</Link>
	);
}
