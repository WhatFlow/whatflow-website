"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "@/components/site/SiteLink";
import { WhatFlowLogo } from "./Navbar";
import { FooterCta } from "./site/FooterCta";
import "./site/footer.css";

const columns = [
	{
		title: "Product",
		icon: "bag",
		links: [
			["/features", "Features"],
			["/inbox", "Team inbox"],
			["/features#recovery", "Abandoned cart recovery"],
			["/features#automations", "Order confirmations and COD"],
			["/features#auto-replies", "Auto-replies"],
			["/pricing", "Pricing"],
		],
	},
	{
		title: "Solutions",
		icon: "delivery",
		links: [
			["/solutions", "All solutions"],
			["/solutions/abandoned-cart-recovery", "Abandoned cart recovery"],
			["/solutions/cod-order-verification", "COD verification"],
			["/solutions/order-tracking-notifications", "Order tracking and shipping"],
			["/solutions/whatsapp-reviews-ugc", "Reviews and UGC"],
			["/compare", "Compare alternatives"],
		],
	},
	{
		title: "Resources",
		icon: "learn",
		links: [
			["/blog", "Blog and guides"],
			["/case-studies", "Case studies"],
			["/changelog", "Changelog"],
			["/docs", "Documentation"],
			["/docs/mcp", "Connect AI apps (MCP)"],
		],
	},
	{
		title: "Company",
		icon: "chat",
		links: [
			["/about", "About WhatFlow"],
			["mailto:support@whatflow.tech", "Contact support"],
			["/affiliate", "Affiliate program"],
			["/admin", "Merchant portal"],
		],
	},
];

const legal = [
	["/privacy", "Privacy policy"],
	["/terms", "Terms of service"],
	["/security", "Security and GDPR"],
];

const social = [
	{
		name: "LinkedIn",
		href: "https://www.linkedin.com/company/whatflow",
		icon: <path d="M3 9h4v12H3zm2-6a2 2 0 1 1 0 4 2 2 0 1 1 0-4M10 9h4v2q1-3 4-2 4 0 4 5v7h-4v-7q-2-4-4 0v7h-4Z"/>,
	},
	{
		name: "Instagram",
		href: "https://www.instagram.com/usewhatflow",
		icon: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></g>,
	},
	{
		name: "Facebook",
		href: "https://www.facebook.com/usewhatflow",
		icon: <path d="M14 22h-4v-9H7V9h3V7q0-6 8-5v4q-4-1-4 1v2h4l-1 4h-3Z"/>,
	},
];

export function Footer() {
	const first = useRef<HTMLDetailsElement>(null);
	useEffect(() => {
		if (first.current && window.matchMedia("(min-width: 801px)").matches) first.current.open = true;
	}, []);

	return (
		<>
			<FooterCta />
			<footer className="wf-footer">
				<div className="wf-footer-frame">
					<div className="wf-footer-grid">
						<div className="wf-footer-brand">
							<WhatFlowLogo footer />
							<p>WhatsApp marketing, support and order automation for Shopify.</p>
							<div className="wf-footer-social">
								{social.map(({ name, href, icon }) => (
									<a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
										<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{icon}</svg>
									</a>
								))}
							</div>
						</div>
						<nav aria-label="Footer">
							{columns.map(({ title, icon, links }, index) => (
								<details key={title} name="footer-links" ref={index === 0 ? first : undefined}>
									<summary>
										<Image unoptimized width={42} height={42} alt="" src={`/brand/stickers/${icon}.svg`} />
										{title}
										<span aria-hidden="true" />
									</summary>
									<ul>
										{links.map(([href, label]) => (
											<li key={href}>
												{href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}
											</li>
										))}
									</ul>
								</details>
							))}
						</nav>
					</div>
					<div className="wf-footer-base">
						<span>© {new Date().getFullYear()} WhatFlow Solutions</span>
						<div className="wf-footer-legal">
							{legal.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
						</div>
						<a className="wf-footer-top" aria-label="Back to top" href="#top">↑</a>
					</div>
				</div>
			</footer>
		</>
	);
}
