"use client";

import { ChatExchange } from "../site/ChatExchange";
import { useEffect, useRef } from "react";

export function HeroScene() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const element = canvas.current!;
		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		let dispose: (() => void) | undefined;
		let active = true;
		async function sync() {
			dispose?.();
			dispose = undefined;
			if (motion.matches) return;
			try {
				const { mountScene } = await import("./order-scene");
				if (active && !motion.matches && !dispose) dispose = mountScene(element);
			} catch {
				// Keep the pre-rendered frame if WebGL or the scene chunk is unavailable.
				element.removeAttribute("data-ready");
			}
		}
		void sync();
		motion.addEventListener("change", sync);
		return () => {
			active = false;
			motion.removeEventListener("change", sync);
			dispose?.();
		};
	}, []);

	return (
		<div className="lp-hero-stage lp-load" style={{ "--d": "300ms" } as React.CSSProperties}>
			<canvas ref={canvas} aria-hidden="true" />
			<ChatExchange message="Order confirmed!" reply="Thanks! 🙌" />
		</div>
	);
}
