export function pauseOffscreen(element: HTMLElement | null) {
	if (!element) return;
	const observer = new IntersectionObserver(([entry]) =>
		element.toggleAttribute("data-offscreen", !entry.isIntersecting),
	);
	observer.observe(element);
	return () => observer.disconnect();
}
