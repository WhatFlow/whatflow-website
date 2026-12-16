"use client";

import { OrderChoices, type OrderChoice } from "../site/OrderChoices";
import { Sticker } from "../site/Sticker";
import Image from "next/image";
import { MessageTime } from "../site/MessageTime";
import { Phone } from "./Phone";
import Link from "@/components/site/SiteLink";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Arrow } from "./Hero";

const workflows = [
	{
		image: "red-trainers",
		question: "Can I still get these in a 42?",
		caption: "Weekend sneakers",
		title: "Recover a checkout",
		body: "Send up to three reminders with a direct checkout link. WhatFlow checks for payment before each one.",
		message: "Yes, Jo! We saved size 42 in your cart.",
		action: "Complete checkout",
		reply: "Just checked out!",
		result: "Checkout completed",
		note: "WhatFlow stops the remaining reminders.",
		href: "/solutions/abandoned-cart-recovery",
	},
	{
		image: "studio-audio",
		question: "Can I pay when they arrive?",
		caption: "Studio headphones",
		title: "Confirm a COD order",
		body: "Ask buyers to confirm cash on delivery before you pack. Their answer tags the order in Shopify.",
		message: "Yes! Please confirm your $48 cash on delivery order #1048.",
		action: "Confirm",
		confirmation: true,
		reply: "Confirm",
		result: "Order confirmed",
		note: "Shopify tags order #1048 for your packing team.",
		href: "/solutions/cod-order-verification",
	},
	{
		image: "white-tee",
		question: "When will my order arrive?",
		caption: "White cotton tee",
		title: "Track a delivery",
		body: "Choose which shipping events should trigger a message. Customers get the carrier link in the same chat.",
		message: "Your order is out for delivery! Follow your package here.",
		action: "Track package",
		reply: "Got it, thanks!",
		result: "Out for delivery",
		note: "The shopper can see the latest update on the carrier’s tracking page.",
		href: "/solutions/order-tracking-notifications",
	},
	{
		image: "leather-sneakers",
		question: "They fit perfectly!",
		caption: "Weekend sneakers",
		title: "Ask for a review",
		body: "Choose when to ask for feedback after delivery and customize the follow-up for each response.",
		message: "How did we do with your order, Jo?",
		action: "Loved it!",
		reply: "Loved it!",
		result: "Thanks, Jo!",
		note: "What did you like most about your order?",
		href: "/solutions/whatsapp-reviews-ugc",
	},
];

const mobileQuery = "(max-width: 850px)";

export function Workflow() {
	const [index, select] = useState(0);
	const [collapsed, setCollapsed] = useState(false);
	const pendingHeading = useRef<HTMLButtonElement | null>(null);

	useEffect(() => {
		const mobile = window.matchMedia(mobileQuery);
		const restoreDesktop = () => {
			if (!mobile.matches) setCollapsed(false);
		};
		mobile.addEventListener("change", restoreDesktop);
		return () => mobile.removeEventListener("change", restoreDesktop);
	}, []);

	useLayoutEffect(() => {
		const heading = pendingHeading.current;
		pendingHeading.current = null;
		if (!heading) return;
		// Closing a tall panel above the tapped heading can move it offscreen.
		heading.scrollIntoView({ block: "start", behavior: "instant" });
	}, [index, collapsed]);

	return (
		<section id="see-it-work" className="story-width workflow">
			<h2>
				Try the customer <em>experience.</em>
			</h2>
			{workflows.map((flow, i) => {
				const open = i === index && !collapsed;
				return (
					<div className="flow-row" key={flow.title}>
						<button
							type="button"
							aria-expanded={open}
							aria-controls={`flow-${i}`}
							onClick={(event) => {
								const mobile = window.matchMedia(mobileQuery).matches;
								if (mobile && !open) pendingHeading.current = event.currentTarget;
								setCollapsed(mobile && open);
								select(i);
							}}
						>
							{flow.title}
							<Arrow />
						</button>
						<div className="flow-panel" id={`flow-${i}`} hidden={!open}>
							{open && <WorkflowDemo index={i} />}
							<div className="flow-copy">
								<p>{flow.body}</p>
								<Link href={flow.href}>Explore this feature</Link>
							</div>
						</div>
					</div>
				);
			})}
		</section>
	);
}

function WorkflowDemo({ index }: { index: number }) {
	const [complete, setComplete] = useState<OrderChoice | "done">();
	const cancelled = complete === "Cancel";
	const item = workflows[index];
	return (
		<div className="flow-stage">
			<Sticker name={(["bag", "confirmed", "delivery", "review"] as const)[index]} />
			<Phone className="flow-demo" interactive label="Interactive WhatsApp conversation with Juniper Goods">
				<div className="flow-thread" aria-live="polite" data-reveal>
					<span className="flow-day">Today</span>
					<div className="flow-photo wa-out">
						<Image
							src={`/brand/optimized/${item.image}-inline.webp`}
							width={240}
							height={130}
							alt={item.caption}
							unoptimized
						/>
						<span>
							{item.question}
							<MessageTime time="10:22" read />
						</span>
					</div>
					<div className="flow-question">
						<div>
							{item.message}
							<MessageTime time="10:23" />
						</div>
						{item.confirmation ? (
							<OrderChoices onChoose={setComplete} selected={complete === "done" ? undefined : complete} />
						) : (
							<button disabled={Boolean(complete)} onClick={() => setComplete("done")}>
								<svg
									width="18"
									height="18"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									aria-hidden="true"
								>
									<path d="M7 17 17 7M7 7h10v10" />
								</svg>
								{item.action}
							</button>
						)}
					</div>
					{complete && (
						<div className="flow-answer wa-out">
							{cancelled ? "Cancel" : item.reply}
							<MessageTime time="10:24" read />
						</div>
					)}
				</div>
			</Phone>
			<div className="flow-bottom" aria-live="polite">
				{complete ? (
					<>
						<b>{cancelled ? "Cancellation requested" : item.result}</b>{" "}
						{cancelled ? "The customer asked to cancel order #1048." : item.note}{" "}
						<button onClick={() => setComplete(undefined)}>Replay example</button>
					</>
				) : (
					"Try the sample chat above"
				)}
			</div>
		</div>
	);
}
