"use client";

import { useEffect, useRef } from "react";

export function ChatExchange({ message, reply, placement = "hero" }: {
	message: string;
	reply: string;
	placement?: "hero" | "first" | "last";
}) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const element = ref.current!;
		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		if (motion.matches || !("IntersectionObserver" in window)) return;
		const animations: Animation[] = [];
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			const easing = getComputedStyle(element).getPropertyValue("--spring").trim();
			Array.from(element.children).forEach((bubble, index) => {
				animations.push(bubble.animate([
					{ opacity: 0, transform: "translateY(12px) scale(.92)" },
					{ opacity: 1, transform: "translateY(0) scale(1)" },
				], { delay: (placement === "hero" ? 500 : 0) + index * 650, duration: 250, easing, fill: "backwards" }));
			});
		}, { threshold: 0.15 });
		observer.observe(element);
		function cancel() {
			observer.disconnect();
			animations.forEach(animation => animation.cancel());
		}
		motion.addEventListener("change", cancel);
		return () => {
			cancel();
			motion.removeEventListener("change", cancel);
		};
	}, [placement]);

	return (
		<div ref={ref} className={`wf-exchange wf-exchange-${placement}`} aria-hidden={placement !== "hero"}>
			<span className="wf-message wf-sent">
				{message}
				<small aria-hidden="true">09:15
					<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2">
						<path d="m1 8 5 5 10-11M10 11l2 2L23 2" />
					</svg>
				</small>
			</span>
			<span className="wf-message wf-received">{reply}</span>
		</div>
	);
}

export function ClosingChats() {
	return (
		<>
			<ChatExchange placement="first" message="Your size is back in stock!" reply="Just ordered 🎉" />
			<ChatExchange placement="last" message="Your order’s on its way." reply="Can’t wait!" />
		</>
	);
}
