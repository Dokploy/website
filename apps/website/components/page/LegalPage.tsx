import type { ReactNode } from "react";
import { Columns } from "./Columns";
import { PageShell } from "./Frame";
import { H1 } from "./Section";

export function LegalPage({
	title,
	updated,
	children,
}: {
	title: string;
	updated?: string;
	children: ReactNode;
}) {
	return (
		<PageShell>
			<Columns
				asideClassName="items-start text-left"
				aside={
					<>
						<h1 className={H1}>{title}</h1>
						{updated && (
							<p className="text-sm text-muted-foreground">{updated}</p>
						)}
					</>
				}
			>
				<div className="flex flex-col gap-12 text-[15px] leading-relaxed text-muted-foreground [&_h2]:text-balance [&_h2]:text-xl [&_h2]:font-medium [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground sm:[&_h2]:text-2xl [&_li]:marker:text-muted-foreground/50 [&_ol]:list-outside [&_ol]:pl-5 [&_ul]:list-outside [&_ul]:pl-5 [&_strong]:font-medium [&_strong]:text-foreground">
					{children}
				</div>
			</Columns>
		</PageShell>
	);
}
