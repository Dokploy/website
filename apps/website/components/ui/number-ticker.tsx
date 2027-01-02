"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const format = (value: number) =>
	new Intl.NumberFormat("en-US").format(Math.round(value));

export default function NumberTicker({
	value,
	className,
}: {
	value: number;
	className?: string;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const shown = useRef(0);
	const [initial] = useState(value);
	const inView = useInView(ref, { once: true });
	const reducedMotion = useReducedMotion();

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (reducedMotion) {
			el.textContent = format(value);
			return;
		}
		if (!inView) return;
		const controls = animate(shown.current, value, {
			duration: 1.4,
			ease: [0.22, 1, 0.36, 1],
			onUpdate: (latest) => {
				shown.current = latest;
				el.textContent = format(latest);
			},
		});
		return () => controls.stop();
	}, [value, inView, reducedMotion]);

	return (
		<span ref={ref} className={className}>
			{format(initial)}
		</span>
	);
}
