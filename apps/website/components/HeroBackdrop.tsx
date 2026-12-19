// Page backdrop: the same moving scan lines as the home page hero. It fills
// its positioned parent, so callers size it (e.g. `absolute inset-x-0 top-0 h-[720px]`).
export function HeroBackdrop() {
	return (
		<div
			aria-hidden
			className="lp-scan pointer-events-none absolute inset-0 select-none"
		/>
	);
}
