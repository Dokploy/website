"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}";

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform float scale;

float hash(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash(i), hash(i + vec2(1, 0)), f.x),
		mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x),
		f.y
	);
}

float folds(vec2 p, float density, float shift) {
	float w = p.y * density + shift;
	float id = floor(w), f = fract(w);
	float edge = mix(0.015, 0.45, noise(vec2(p.x * 0.9 + id * 3.7, id + time * 0.05)));
	float body = smoothstep(0.0, edge, f) * pow(1.0 - f, 1.7);
	float lit = noise(vec2(p.x * 0.7 - time * 0.07 + id * 5.3, id * 2.1 + time * 0.04));
	return body * smoothstep(0.3, 0.95, lit);
}

void main() {
	vec2 p = (gl_FragCoord.xy - 0.5 * size) / size.y;
	p = mat2(0.8776, 0.4794, -0.4794, 0.8776) * p;
	p.y += 0.20 * sin(p.x * 1.5 + time * 0.22) + 0.10 * sin(p.x * 2.9 - time * 0.16 + 1.7);
	p.x += 0.12 * sin(p.y * 2.3 + time * 0.18);
	float c = folds(p, scale, 0.0) + 0.45 * folds(p + vec2(0.4, 0.0), scale * 1.9, 0.37);
	c += (hash(gl_FragCoord.xy * 0.37 + fract(time)) - 0.5) / 160.0;
	c = clamp(c, 0.0, 1.0);
	gl_FragColor = vec4(mix(vec3(0.80, 0.87, 0.95), vec3(1.0), c) * c, c);
}`;

function setup(gl: WebGLRenderingContext) {
	const program = gl.createProgram();
	if (!program) return null;
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, FRAGMENT],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(
		gl.ARRAY_BUFFER,
		new Float32Array([-1, -1, 3, -1, -1, 3]),
		gl.STATIC_DRAW,
	);
	const q = gl.getAttribLocation(program, "q");
	gl.enableVertexAttribArray(q);
	gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
	return {
		size: gl.getUniformLocation(program, "size"),
		time: gl.getUniformLocation(program, "time"),
		scale: gl.getUniformLocation(program, "scale"),
	};
}

const RESOLUTION = 0.6;
const FRAME_MS = 32;

export function Waves({
	middle = 20,
	swing = 6,
	scale = 1.15,
	className,
}: {
	middle?: number;
	swing?: number;
	scale?: number;
	className?: string;
}) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const gl = canvas?.getContext("webgl", { antialias: false });
		const uniforms = gl && setup(gl);
		if (!canvas || !gl || !uniforms) return;

		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		let raf = 0;
		let last = 0;
		let clock = 0;

		const draw = () => {
			const width = Math.round(canvas.offsetWidth * RESOLUTION);
			const height = Math.round(canvas.offsetHeight * RESOLUTION);
			if (!width || !height) return;
			if (canvas.width !== width || canvas.height !== height) {
				canvas.width = width;
				canvas.height = height;
				gl.viewport(0, 0, width, height);
			}
			gl.uniform2f(uniforms.size, width, height);
			gl.uniform1f(uniforms.scale, scale);
			gl.uniform1f(uniforms.time, middle + swing * Math.sin(clock * 0.08));
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};
		const loop = (now: number) => {
			raf = requestAnimationFrame(loop);
			if (now - last < FRAME_MS) return;
			clock += Math.min(now - last, 100) / 1000;
			last = now;
			draw();
		};

		draw();
		canvas.style.opacity = "1";

		const visible = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(raf);
			if (entry.isIntersecting && !still) raf = requestAnimationFrame(loop);
		});
		visible.observe(canvas);
		const resized = new ResizeObserver(draw);
		resized.observe(canvas);

		return () => {
			cancelAnimationFrame(raf);
			visible.disconnect();
			resized.disconnect();
		};
	}, [middle, swing, scale]);

	return (
		<canvas
			ref={ref}
			aria-hidden
			className={cn(
				"pointer-events-none absolute opacity-0 transition-opacity duration-1000 motion-reduce:transition-none",
				className,
			)}
		/>
	);
}
