"use client";

import { Check } from "lucide-react";
import React from "react";
import { type FeatureValue, pricingFeatures } from "./pricing-data";

function FeatureCell({ value }: { value: FeatureValue }) {
	if (value === true) {
		return (
			<div className="flex justify-center">
				<Check className="size-4 text-emerald-500" />
			</div>
		);
	}
	if (value === false) {
		return <div className="text-center text-muted-foreground/60">—</div>;
	}
	return <div className="text-center text-sm text-foreground/90">{value}</div>;
}

export function PricingFeatureTable() {
	const grouped = pricingFeatures.reduce(
		(acc, row) => {
			if (!acc[row.category]) {
				acc[row.category] = [];
			}
			acc[row.category].push(row);
			return acc;
		},
		{} as Record<string, typeof pricingFeatures>,
	);

	return (
		<div className="overflow-x-auto border-t border-border">
			<div className="min-w-[600px]">
				{/* Header */}
				<div className="grid grid-cols-4 bg-card text-[13px] font-medium text-muted-foreground">
					<div className="px-5 py-4 sm:px-6 lg:px-8">Features</div>
					<div className="border-l border-border px-4 py-4 text-center text-foreground">
						Hobby
					</div>
					<div className="border-l border-border px-4 py-4 text-center text-foreground">
						Startup
					</div>
					<div className="border-l border-border px-4 py-4 text-center text-foreground">
						Enterprise
					</div>
				</div>
				{Object.entries(grouped).map(([category, rows]) => (
					<React.Fragment key={category}>
						<div className="border-t border-border bg-sidebar px-5 py-2.5 sm:px-6 lg:px-8">
							<span className="text-[13px] font-medium text-muted-foreground">
								{category}
							</span>
						</div>
						{rows.map((row) => (
							<div
								key={`${row.category}-${row.feature}`}
								className="grid grid-cols-4 border-t border-border transition-colors hover:bg-card/60"
							>
								<div className="px-5 py-3.5 text-sm text-foreground sm:px-6 lg:px-8">
									{row.feature}
								</div>
								<div className="flex items-center justify-center border-l border-border px-4 py-3.5">
									<FeatureCell value={row.hobby as FeatureValue} />
								</div>
								<div className="flex items-center justify-center border-l border-border px-4 py-3.5">
									<FeatureCell value={row.startup as FeatureValue} />
								</div>
								<div className="flex items-center justify-center border-l border-border px-4 py-3.5">
									<FeatureCell value={row.enterprise as FeatureValue} />
								</div>
							</div>
						))}
					</React.Fragment>
				))}
			</div>
		</div>
	);
}
