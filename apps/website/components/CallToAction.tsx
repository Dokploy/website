"use client";

import Link from "@/components/ui/link";
import { pauseOffscreen } from "@/lib/pause-offscreen";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import {
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useRef,
	useState,
} from "react";
import { Frame, INSET } from "./page/Frame";
import { H2 } from "./page/Section";
import { Logo } from "./shared/Logo";
import { Button } from "./ui/button";

const WHALE =
	"m 415.64694,135.13058 c -4.13025,0.88716 -4.70882,4.98315 -4.13015,15.88795 0.6156,11.6004 5.39853,28.11012 26.95361,43.68032 9.37579,7.0073 20.28575,5.14552 16.84396,11.48335 -9.41711,14.47925 -13.84997,17.07213 -33.13383,23.02743 -8.95273,2.76481 -24.05642,1.5444 -41.60905,-3.34868 -17.55262,-4.89307 -37.46971,-13.03264 -56.99736,-21.82698 -19.5276,-8.79435 -38.68102,-18.22532 -55.21523,-25.73002 -16.53416,-7.50468 -29.5365,-13.34358 -41.28463,-14.29605 -6.11622,-0.49585 -12.34956,-0.7224 -18.83967,-0.78429 -19.47032,-0.18568 -41.24869,1.11691 -69.09654,1.11691 -18.87067,0 -32.91463,6.31578 -39.718088,17.82335 -6.803458,11.50756 -6.842619,24.52789 -7.212699,38.59091 -0.361534,13.73829 -1.0242,23.9633 -0.344928,33.21168 0.679273,9.24836 3.193285,18.04645 9.000985,25.44257 2.62143,3.3384 5.31017,5.29701 9.30896,8.22696 3.99879,2.92992 9.06388,6.29061 15.105,9.97006 12.08222,7.35889 28.04023,15.96716 46.43187,24.23533 36.78327,16.53634 83.16829,31.84428 127.69945,31.84428 103.17013,0 202.63311,-79.82628 202.63311,-79.82628 4.56176,-3.59112 5.34862,-10.20035 1.75749,-14.76212 -3.59112,-4.56176 -10.20035,-5.34862 -14.76211,-1.75748 0,0 -97.59863,75.32167 -189.62849,75.32167 -39.61426,0 -83.96219,-14.20961 -119.0783,-29.99645 -17.55805,-7.89341 -32.84319,-16.14989 -44.11593,-23.01576 -5.63637,-3.43292 -10.2781,-6.52622 -13.61645,-8.97223 -3.33835,-2.44603 -5.61759,-4.78572 -5.19857,-4.25207 -1.28098,-1.63137 -2.15375,-3.19861 -2.83539,-4.95013 h 53.84578 c 19.10679,0 32.83258,7.74675 52.3244,16.72082 19.49182,8.97405 44.14408,18.35401 81.06433,17.67347 52.84817,-0.97417 84.59458,-11.4249 114.8283,-28.8467 17.48029,-10.0728 30.46345,-18.5899 41.75472,-31.09857 7.31825,-8.56024 11.74392,-14.512 17.40428,-24.25773 3.46211,-6.08754 9.97887,-6.7744 18.06058,-6.71712 15.3995,0.10915 35.13961,-19.20288 41.71768,-30.33405 6.57809,-11.13118 9.9968,-22.21876 0.40932,-22.26661 -9.58747,-0.0478 -9.18469,9.66696 -23.2267,10.90194 -13.99629,0.45738 -31.84481,2.36207 -39.52905,17.27315 -1.37219,-5.48874 -8.10992,-21.40458 -30.25103,-27.06867 -22.14112,-5.66408 -13.52589,-21.28697 -27.31963,-18.32416 z m -207.61971,49.14804 c 18.55937,-1.31877 34.98433,5.75476 51.64276,13.17091 16.05462,7.28702 35.30914,16.76491 55.27066,25.75465 19.96152,8.98975 40.617,17.50995 59.98469,22.909 9.15773,2.55286 18.01634,4.41879 26.52663,5.24578 -26.36638,14.49294 -52.49161,22.61354 -100.04155,23.49004 -33.3264,0.6143 -53.31693,-7.20404 -71.88266,-15.75174 -18.56573,-8.54769 -36.31491,-18.64665 -61.11802,-18.64665 h -55.70183 c 0.10677,-5.38294 0.31713,-11.61126 0.51535,-19.14354 0.36175,-13.74657 1.55813,-23.81475 4.29518,-28.44427 2.73703,-4.62951 6.54086,-7.49808 21.61961,-7.49808 28.47575,0 50.46232,-1.2225 68.88918,-1.0861 z m -25.71155,20.2132 c -5.96155,-5e-4 -10.7948,4.83182 -10.79543,10.79339 -5e-4,5.96235 4.83308,10.79594 10.79543,10.79543 5.96157,-6.3e-4 10.7939,-4.83388 10.7934,-10.79543 -6.3e-4,-5.96077 -4.83263,-10.79276 -10.7934,-10.79339 z m -72.17009,101.7436 c -0.67579,-0.018 -1.35604,0.002 -2.03672,0.0617 -4.7441,0.41704 -9.245546,3.09716 -11.865124,6.64809 -2.619577,3.55093 -3.658704,7.68171 -3.658704,11.73783 -4.81e-4,107.79556 92.835918,188.75986 207.414868,188.76 114.57894,-1.4e-4 207.41536,-80.96444 207.41487,-188.76 0,-4.05612 -1.03912,-8.1869 -3.65869,-11.73783 -2.61959,-3.55093 -7.12103,-6.23105 -11.86513,-6.64809 -1.36136,-0.11973 -2.71894,-0.0766 -4.0488,0.1006 -3.55743,0.4736 -6.8953,1.87575 -10.0871,3.92151 -32.63377,20.91645 -95.50579,73.55182 -177.75515,73.55182 -82.24935,0 -145.12138,-52.63537 -177.75513,-73.55186 -3.1918,-2.04576 -6.52968,-3.4479 -10.0871,-3.92151 -0.66493,-0.0885 -1.33629,-0.14422 -2.01209,-0.1622 z m 1.56655,19.99969 c 0.1379,0.0807 0.10313,0.0199 0.2546,0.11703 29.41248,18.85183 97.54158,76.56178 188.03317,76.56178 90.49159,0 158.62071,-57.70995 188.03319,-76.56178 0.15147,-0.097 0.1167,-0.0362 0.25459,-0.11703 -0.0681,7.35313 -0.20898,10.42861 -1.20314,17.47843 -7.35807,9.91852 -87.42371,96.94129 -187.08464,96.94129 -99.66094,0 -179.72656,-87.02277 -187.08463,-96.94129 -0.99416,-7.04982 -1.13505,-10.1253 -1.20314,-17.47843 z m 11.49146,58.69326 c 34.07035,31.31915 100.60099,77.06275 176.79631,77.06275 76.19531,0 142.72598,-45.7436 176.79633,-77.06275 -26.19438,65.3053 -94.47506,109.47151 -176.79633,109.47165 -82.32128,-1.1e-4 -150.60194,-44.16635 -176.79631,-109.47165 z";

const BOX_COLORS = [
	"#939393",
	"#656565",
	"#bababa",
	"#797979",
	"#60a5fa",
	"#a1a1a1",
	"#565656",
];

interface CallToActionProps {
	title?: string;
	description?: ReactNode;
	actions?: ReactNode;
}

export function CallToAction({
	title = "Unlock Your Deployment Potential with Dokploy Cloud",
	description = "Skip running the control plane yourself—Dokploy Cloud hosts and updates the dashboard for you. Connect your own servers, deploy and manage Docker containers, and secure your traffic with Traefik.",
	actions,
}: CallToActionProps) {
	const [count, setCount] = useState(16);
	const frame = useRef<number | null>(null);
	const sea = useRef<HTMLDivElement>(null);

	const addBox = () => setCount((c) => (c >= 21 ? 16 : c + 1));
	const onKey = (e: KeyboardEvent) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			addBox();
		}
	};
	const steer = ({ clientX, clientY }: MouseEvent) => {
		if (frame.current) return;
		frame.current = requestAnimationFrame(() => {
			frame.current = null;
			const el = sea.current;
			if (!el) return;
			const r = el.getBoundingClientRect();
			el.style.setProperty("--mx", `${clientX - r.left}px`);
			el.style.setProperty("--my", `${clientY - r.top}px`);
			el.style.setProperty("--lr", "300px");
		});
	};
	const unsteer = () => sea.current?.style.setProperty("--lr", "0px");

	const boxes = Array.from({ length: count }, (_, i) => {
		const c = i % 7;
		const r = Math.floor(i / 7);
		return (
			<div
				key={i}
				className="lp-box"
				style={{
					position: "absolute",
					left: 92 + c * 42,
					top: 74 - r * 21,
					width: 40,
					height: 20,
					backgroundColor: BOX_COLORS[(i * 3) % 7],
					backgroundImage:
						"linear-gradient(180deg, rgba(255,255,255,.18) 0 2px, transparent 2px calc(100% - 2px), rgba(0,0,0,.3) calc(100% - 2px)), repeating-linear-gradient(90deg, rgba(0,0,0,.32) 0 1px, transparent 1px 4px)",
					boxShadow: "inset 0 0 0 1px rgba(0,0,0,.45)",
					animationDelay: `${i < 16 ? i * 0.06 : 0}s`,
				}}
			/>
		);
	});

	return (
		<section
			ref={pauseOffscreen}
			id="get-started-today"
			className="scroll-mt-14 border-t border-border"
			onMouseMove={steer}
			onMouseLeave={unsteer}
		>
			<Frame marks>
				<div
					className={cn(
						"rise flex flex-col items-center pb-4 pt-14 text-center sm:pt-16 lg:pb-8",
						INSET,
					)}
				>
					<span className="surface mb-6 flex size-16 items-center justify-center rounded-2xl">
						<Logo aria-hidden className="size-9" />
					</span>
					<h2 className={cn(H2, "max-w-3xl")}>{title}</h2>
					{description && (
						<p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
							{description}
						</p>
					)}
					<div className="mt-7 grid max-w-full auto-cols-fr grid-flow-col gap-2 max-[359px]:[&>*]:text-xs sm:gap-3">
						{actions ?? (
							<Button size="lg" asChild>
								<Link
									href="https://app.dokploy.com/register"
									aria-label="Create a Dokploy Cloud account"
									target="_blank"
									className="group"
								>
									Create an account
									<ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
								</Link>
							</Button>
						)}
					</div>
				</div>

				<div
					ref={sea}
					className="lp-cta lp-sea relative h-[240px] cursor-pointer overflow-hidden outline-none"
					role="button"
					tabIndex={0}
					aria-label="Ship a container. Click to add one to the ship."
					onClick={addBox}
					onKeyDown={onKey}
				>
					<div
						className="lp-halftone"
						aria-hidden="true"
						style={{ position: "absolute", inset: "0" }}
					>
						<div className="lp-scene">
							<div
								style={{
									position: "absolute",
									left: "0",
									right: "0",
									bottom: "150px",
									textAlign: "center",
									fontSize: "clamp(120px, 19vw, 200px)",
									fontWeight: "600",
									letterSpacing: "-0.06em",
									lineHeight: "1",
									color: "#404040",
									whiteSpace: "nowrap",
									userSelect: "none",
								}}
							>
								Dokploy
							</div>
							<svg
								className="lp-wv lp-wv-a"
								viewBox="0 0 2880 110"
								preserveAspectRatio="none"
								style={{
									position: "absolute",
									left: "0",
									bottom: "92px",
									width: "200%",
									height: "110px",
								}}
							>
								<path
									d="M0 40 Q 30.0 30 60.0 40 T 120 40 T 180 40 T 240 40 T 300 40 T 360 40 T 420 40 T 480 40 T 540 40 T 600 40 T 660 40 T 720 40 T 780 40 T 840 40 T 900 40 T 960 40 T 1020 40 T 1080 40 T 1140 40 T 1200 40 T 1260 40 T 1320 40 T 1380 40 T 1440 40 T 1500 40 T 1560 40 T 1620 40 T 1680 40 T 1740 40 T 1800 40 T 1860 40 T 1920 40 T 1980 40 T 2040 40 T 2100 40 T 2160 40 T 2220 40 T 2280 40 T 2340 40 T 2400 40 T 2460 40 T 2520 40 T 2580 40 T 2640 40 T 2700 40 T 2760 40 T 2820 40 T 2880 40 L 2880 110 L 0 110 Z"
									fill="#272727"
								/>
							</svg>
							<svg
								className="lp-wv lp-wv-b"
								viewBox="0 0 2880 110"
								preserveAspectRatio="none"
								style={{
									position: "absolute",
									left: "0",
									bottom: "64px",
									width: "200%",
									height: "110px",
								}}
							>
								<path
									d="M0 50 Q 30.0 42 60.0 50 T 120 50 T 180 50 T 240 50 T 300 50 T 360 50 T 420 50 T 480 50 T 540 50 T 600 50 T 660 50 T 720 50 T 780 50 T 840 50 T 900 50 T 960 50 T 1020 50 T 1080 50 T 1140 50 T 1200 50 T 1260 50 T 1320 50 T 1380 50 T 1440 50 T 1500 50 T 1560 50 T 1620 50 T 1680 50 T 1740 50 T 1800 50 T 1860 50 T 1920 50 T 1980 50 T 2040 50 T 2100 50 T 2160 50 T 2220 50 T 2280 50 T 2340 50 T 2400 50 T 2460 50 T 2520 50 T 2580 50 T 2640 50 T 2700 50 T 2760 50 T 2820 50 T 2880 50 L 2880 110 L 0 110 Z"
									fill="#313131"
								/>
							</svg>
							<div
								style={{
									position: "absolute",
									left: "0",
									right: "0",
									bottom: "0",
									height: "65px",
									background: "#313131",
								}}
							/>
							<div
								style={{
									position: "absolute",
									left: "calc(6% - 41px)",
									bottom: "118px",
									width: "82px",
									height: "110px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "18px",
										bottom: "0",
										width: "46px",
										height: "46px",
										color: "#797979",
										animationDuration: "11s",
										animationDelay: "-0s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(17% - 30px)",
									bottom: "118px",
									width: "61px",
									height: "81px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "13px",
										bottom: "0",
										width: "34px",
										height: "34px",
										color: "#797979",
										animationDuration: "9s",
										animationDelay: "-3.2s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(-1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(29% - 36px)",
									bottom: "118px",
									width: "72px",
									height: "96px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "16px",
										bottom: "0",
										width: "40px",
										height: "40px",
										color: "#797979",
										animationDuration: "13s",
										animationDelay: "-6.5s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(44% - 27px)",
									bottom: "118px",
									width: "54px",
									height: "72px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "12px",
										bottom: "0",
										width: "30px",
										height: "30px",
										color: "#797979",
										animationDuration: "10s",
										animationDelay: "-1.4s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(-1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(58% - 46px)",
									bottom: "118px",
									width: "93px",
									height: "124px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "20px",
										bottom: "0",
										width: "52px",
										height: "52px",
										color: "#797979",
										animationDuration: "12s",
										animationDelay: "-8.1s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(69% - 32px)",
									bottom: "118px",
									width: "64px",
									height: "86px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "14px",
										bottom: "0",
										width: "36px",
										height: "36px",
										color: "#797979",
										animationDuration: "9.5s",
										animationDelay: "-4.6s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(-1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(81% - 39px)",
									bottom: "118px",
									width: "79px",
									height: "105px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "17px",
										bottom: "0",
										width: "44px",
										height: "44px",
										color: "#797979",
										animationDuration: "11.5s",
										animationDelay: "-2.3s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								style={{
									position: "absolute",
									left: "calc(91% - 27px)",
									bottom: "118px",
									width: "54px",
									height: "72px",
									overflow: "hidden",
								}}
							>
								<div
									className="lp-wj"
									style={{
										position: "absolute",
										left: "12px",
										bottom: "0",
										width: "30px",
										height: "30px",
										color: "#797979",
										animationDuration: "10.5s",
										animationDelay: "-7.2s",
									}}
								>
									<div
										style={{
											width: "100%",
											height: "100%",
											transform: "scaleX(-1)",
										}}
									>
										<svg
											viewBox="0 0 600 600"
											width="100%"
											height="100%"
											fill="currentColor"
										>
											<path fillRule="evenodd" d={WHALE} />
										</svg>
									</div>
								</div>
							</div>
							<div
								className="lp-ship"
								style={{
									position: "absolute",
									insetInline: 0,
									bottom: 38,
									height: 170,
								}}
							>
								<div
									className="lp-bob"
									style={{
										position: "relative",
										width: "420px",
										height: "170px",
									}}
								>
									<div style={{ position: "absolute", inset: 0 }}>
										{boxes}
										<svg
											viewBox="0 0 420 170"
											width="420"
											height="170"
											style={{ position: "absolute", inset: "0" }}
										>
											<defs>
												<linearGradient
													id="lp-hullg"
													x1="0"
													y1="0"
													x2="0"
													y2="1"
												>
													<stop offset="0" stopColor="#e3e3e3" />
													<stop offset="1" stopColor="#a2a2a2" />
												</linearGradient>
												<linearGradient
													id="lp-bridg"
													x1="0"
													y1="0"
													x2="0"
													y2="1"
												>
													<stop offset="0" stopColor="#e7e7e7" />
													<stop offset="1" stopColor="#bababa" />
												</linearGradient>
											</defs>
											<line
												x1="392"
												y1="40"
												x2="392"
												y2="90"
												stroke="#a1a1a1"
												strokeWidth="2"
											/>
											<line
												x1="384"
												y1="52"
												x2="400"
												y2="52"
												stroke="#a1a1a1"
												strokeWidth="2"
											/>
											<path
												d="M372 92 L372 82 L404 82 L410 92 Z"
												fill="url(#lp-bridg)"
											/>
											<rect
												x="46"
												y="8"
												width="16"
												height="26"
												fill="#868686"
											/>
											<rect x="46" y="8" width="16" height="5" fill="#565656" />
											<rect
												x="44"
												y="14"
												width="20"
												height="2"
												fill="#565656"
											/>
											<path
												d="M28 46 L84 46 L84 92 L22 92 L22 56 Z"
												fill="url(#lp-bridg)"
											/>
											<rect
												x="34"
												y="30"
												width="44"
												height="16"
												fill="#eaeaea"
											/>
											<rect
												x="30"
												y="28"
												width="52"
												height="3"
												fill="#a1a1a1"
											/>
											<rect
												x="38"
												y="35"
												width="36"
												height="6"
												fill="#272727"
											/>
											<path
												d="M44 35 V41 M50 35 V41 M56 35 V41 M62 35 V41 M68 35 V41"
												stroke="#565656"
												strokeWidth="1"
											/>
											<rect
												x="28"
												y="54"
												width="52"
												height="5"
												fill="#313131"
											/>
											<rect
												x="28"
												y="66"
												width="52"
												height="3"
												fill="#939393"
											/>
											<rect
												x="28"
												y="76"
												width="52"
												height="3"
												fill="#939393"
											/>
											<path
												d="M6 92 L406 92 Q418 92 416 102 L398 150 Q394 160 382 160 L54 160 Q42 160 36 152 L12 114 Q4 102 6 92 Z"
												fill="url(#lp-hullg)"
											/>
											<path
												d="M6 92 L406 92 Q418 92 417 98 L6 98 Z"
												fill="#f0f0f0"
											/>
											<path
												d="M22 132 L410 132 L398 150 Q394 160 382 160 L54 160 Q42 160 36 152 Z"
												fill="#565656"
											/>
											<path
												d="M24 129 L411 129 L410 132 L22 132 Z"
												fill="#f0f0f0"
											/>
											<circle cx="104" cy="117" r="2.4" fill="#565656" />
											<circle cx="128" cy="117" r="2.4" fill="#565656" />
											<circle cx="152" cy="117" r="2.4" fill="#565656" />
											<circle cx="176" cy="117" r="2.4" fill="#565656" />
											<circle cx="200" cy="117" r="2.4" fill="#565656" />
											<circle cx="224" cy="117" r="2.4" fill="#565656" />
											<circle cx="248" cy="117" r="2.4" fill="#565656" />
											<circle cx="272" cy="117" r="2.4" fill="#565656" />
											<circle cx="296" cy="117" r="2.4" fill="#565656" />
											<circle cx="320" cy="117" r="2.4" fill="#565656" />
											<circle cx="344" cy="117" r="2.4" fill="#565656" />
											<circle cx="368" cy="117" r="2.4" fill="#565656" />
											<svg
												x="298"
												y="106"
												width="18"
												height="18"
												viewBox="0 0 600 600"
											>
												<path fillRule="evenodd" fill="#565656" d={WHALE} />
											</svg>
											<text
												x="320"
												y="122"
												fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
												fontSize="8"
												letterSpacing="2"
												fill="#565656"
											>
												DOKPLOY
											</text>
											<path
												d="M84 88 H372"
												stroke="#bababa"
												strokeWidth="1"
												strokeDasharray="1 5"
											/>
										</svg>
										<div
											className="lp-puff"
											style={{
												animationDelay: "-0s",
												width: "14px",
												height: "14px",
											}}
										/>
										<div
											className="lp-puff"
											style={{
												animationDelay: "-0.9s",
												width: "16px",
												height: "16px",
											}}
										/>
										<div
											className="lp-puff"
											style={{
												animationDelay: "-1.8s",
												width: "13px",
												height: "13px",
											}}
										/>
										<div
											className="lp-puff"
											style={{
												animationDelay: "-2.7s",
												width: "15px",
												height: "15px",
											}}
										/>
									</div>
								</div>
							</div>
							<svg
								className="lp-wv lp-wv-c"
								viewBox="0 0 2880 110"
								preserveAspectRatio="none"
								style={{
									position: "absolute",
									left: "0",
									bottom: "-6px",
									width: "200%",
									height: "110px",
								}}
							>
								<path
									d="M0 46 Q 30.0 34 60.0 46 T 120 46 T 180 46 T 240 46 T 300 46 T 360 46 T 420 46 T 480 46 T 540 46 T 600 46 T 660 46 T 720 46 T 780 46 T 840 46 T 900 46 T 960 46 T 1020 46 T 1080 46 T 1140 46 T 1200 46 T 1260 46 T 1320 46 T 1380 46 T 1440 46 T 1500 46 T 1560 46 T 1620 46 T 1680 46 T 1740 46 T 1800 46 T 1860 46 T 1920 46 T 1980 46 T 2040 46 T 2100 46 T 2160 46 T 2220 46 T 2280 46 T 2340 46 T 2400 46 T 2460 46 T 2520 46 T 2580 46 T 2640 46 T 2700 46 T 2760 46 T 2820 46 T 2880 46 L 2880 110 L 0 110 Z"
									fill="#5c5c5c"
								/>
							</svg>
							<div
								style={{
									position: "absolute",
									left: "0",
									right: "0",
									bottom: "0",
									height: "30px",
									background: "#5c5c5c",
								}}
							/>
						</div>
						<div className="lp-veil pointer-events-none absolute inset-0" />
					</div>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent"
					/>
				</div>
			</Frame>
		</section>
	);
}
