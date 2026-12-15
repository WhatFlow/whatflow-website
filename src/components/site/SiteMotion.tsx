"use client";

import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** Smooth-scrolls to a page offset, through Lenis when it is running. */
export function scrollToY(top: number) {
	if (lenis) lenis.scrollTo(top, { duration: 1.2 });
	else window.scrollTo({ top, behavior: "smooth" });
}

/**
 * Site-wide motion: inertial smooth scrolling (Lenis keeps the native scroll position,
 * so sticky scenes still work) and `data-in` on every `[data-reveal]` element as it
 * scrolls into view (an attribute React doesn't render, so streamed content still
 * hydrates cleanly). Content is only hidden once `.wf-js` is on <html>, so pages stay
 * readable without JS.
 */
export function SiteMotion() {
	const pathname = usePathname();

	useEffect(() => {
		// Touch scrolling is native. Avoid a permanent animation loop on phones.
		if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
		let disposed = false;
		void import("lenis").then(({ default: SmoothScroll }) => {
			if (disposed) return;
			lenis = new SmoothScroll({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.95, anchors: { offset: -72 } });
		}).catch(() => {
			// Native scrolling remains available if the optional chunk fails.
		});
		return () => {
			disposed = true;
			lenis?.destroy();
			lenis = null;
		};
	}, []);

	useEffect(() => {
		const root = document.documentElement;
		root.classList.add("wf-js");
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.setAttribute("data-in", "");
				observer.unobserve(entry.target);
			}
		}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
		const unrevealed = "[data-reveal]:not([data-in])";
		const scan = (root: Element) => {
			if (root.matches(unrevealed)) observer.observe(root);
			root.querySelectorAll(unrevealed).forEach((element) => observer.observe(element));
		};
		scan(document.body);
		// Only inspect new subtrees, even on pages with frequent chat updates.
		const mutations = new MutationObserver((records) => {
			for (const record of records) {
				for (const node of record.addedNodes) {
					if (node instanceof Element) scan(node);
				}
			}
		});
		mutations.observe(document.body, { childList: true, subtree: true });
		// Keyboard users never land on hidden content.
		const reveal = (event: FocusEvent) => (event.target as HTMLElement).closest?.("[data-reveal]")?.setAttribute("data-in", "");
		document.addEventListener("focusin", reveal);
		return () => {
			observer.disconnect();
			mutations.disconnect();
			document.removeEventListener("focusin", reveal);
		};
	}, [pathname]);

	return null;
}
