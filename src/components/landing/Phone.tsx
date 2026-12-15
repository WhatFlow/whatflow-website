import { isOrderPair, OrderChoices } from "../site/OrderChoices";
import "./phone.css";
import Image from "next/image";
import { MessageTime } from "../site/MessageTime";
import type { ReactNode } from "react";

export type ChatMessage = {
	id: string;
	from: "store" | "customer" | "agent";
	text: ReactNode;
	time?: string;
	buttons?: string[];
	/** Highlight one button as "tapped". */
	tapped?: number;
	card?: { title: string; meta: string; price: string; emoji: string };
};

export function Bubble({ message, shown = true }: { message: ChatMessage; shown?: boolean }) {
	const orderPair = isOrderPair(message.buttons);
	const outgoing = message.from !== "customer";
	return (
		<div className={`lp-msg ${outgoing ? "lp-msg-in" : "lp-msg-out"} ${shown ? "is-shown" : ""}`} aria-hidden={!shown}>
			<div className="lp-msg-inner">
				<div className="lp-bubble">
					{message.from === "agent" && <span className="lp-bubble-agent">Sara · Support</span>}
					{message.card && (
						<span className="lp-bubble-card">
							<span className="lp-bubble-card-img" aria-hidden="true">
								{message.card.emoji}
							</span>
							<span className="min-w-0">
								<span className="block font-bold text-[12px] leading-tight">{message.card.title}</span>
								<span className="block text-[11px] text-black/55">{message.card.meta}</span>
							</span>
							<span className="ml-auto font-bold text-[12px]">{message.card.price}</span>
						</span>
					)}
					<span className="block">{message.text}</span>
					<MessageTime time={message.time ?? "10:24"} read={!outgoing} />
					{orderPair && <OrderChoices />}
				</div>
				{message.buttons && !orderPair && (
					<div className="lp-bubble-buttons">
						{message.buttons.map((label, index) => (
							<span key={label} className={message.tapped === index ? "is-tapped" : ""}>
								{label}
							</span>
						))}
					</div>
				)}
			</div>
		</div>
	);
}

export function Phone({
	children,
	className = "",
	label = "WhatsApp chat preview",
	interactive = false,
	contact,
}: {
	children: ReactNode;
	className?: string;
	label?: string;
	interactive?: boolean;
	contact?: { name: string; verified: boolean; time: string };
}) {
	return (
		<div className={`lp-phone ${className}`} role={interactive || contact ? "group" : "img"} aria-label={label}>
			<div className="lp-phone-screen">
				<div className="wa-header" aria-hidden="true">
					<div className="wa-status">
						<span>{contact?.time?.match(/\d{1,2}:\d{2}/)?.[0] ?? "10:24"}</span>
						<i className="wa-island" />
						<svg viewBox="0 0 66 14" fill="currentColor">
							{[5, 8, 10, 12].map((height, i) => (
								<rect key={height} x={i * 4.6} y={13 - height} width="3.4" height={height} rx="1" />
							))}
							<path d="M20 4Q28 -3 36 4L34 6Q28 1 22 6ZM23 7Q28 2.8 33 7L31 9Q28 6.6 25 9ZM26 10Q28 8 30 10L28 13Z" />
							<rect x="40.5" y="1.5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
							<rect x="42" y="3" width="19" height="8" rx="2" />
							<path d="M64 5q3 2 0 4Z" opacity=".5" />
						</svg>
					</div>
					<div className="wa-contact">
						<svg viewBox="0 0 24 24">
							<path d="M16 3L7 12l9 9" strokeWidth="2.8" />
						</svg>
						{contact ? (
							<span className="wa-initial">{Array.from(contact.name)[0]}</span>
						) : (
							<Image src="/brand/stories/shop.webp" width={34} height={34} alt="" unoptimized />
						)}
						<div>
							<span className="wa-name">
								<span>{contact?.name ?? "Juniper Goods"}</span>
								{contact?.verified && <b>✓</b>}
							</span>
							<small>Business account</small>
						</div>
						<svg viewBox="0 0 24 24">
							<rect x="1.5" y="5" width="14.5" height="14" rx="3.5" />
							<path d="M16 10l5-3.5q1.5-1 1.5 1v9q0 2-1.5 1L16 14" />
						</svg>
						<svg viewBox="0 0 24 24">
							<path d="M3 3q3-2 4 0l3 4q1 1.5-1 3l-1 1q2 4 6 5l1-1q1.5-2 3-1l4 3q1 2-1 4C15 26-3 9 3 3Z" />
						</svg>
					</div>
				</div>
				<div className="lp-phone-chat" data-reveal={interactive ? undefined : true}>
					{children}
				</div>
				<div className="wa-compose" aria-hidden="true">
					<svg viewBox="0 0 24 24">
						<path d="M12 2v20M2 12h20" />
					</svg>
					<div>
						<svg viewBox="0 0 24 24">
							<path d="M20.5 13V8q0-5-5-5h-7q-5 0-5 5v8q0 5 5 5H13q2 0 3-1l4-4q.5-1 .5-3ZM13 21v-4q0-4 4-4h3.5" />
						</svg>
					</div>
					<svg viewBox="0 0 24 24">
						<path d="M5 6h1q1 0 2-2t2-1h4q1-1 2 1t2 2h1q4 0 4 4v7q0 4-4 4H5q-4 0-4-4v-7q0-4 4-4Z" />
						<circle cx="12" cy="13" r="4.4" />
						<circle cx="19" cy="9" r=".9" fill="currentColor" stroke="none" />
					</svg>
					<svg viewBox="0 0 24 24">
						<rect x="8.5" y="1" width="7" height="14" rx="3.5" />
						<path d="M4.5 11a7.5 7.5 0 0 0 15 0M12 19v3m-4 0h8" />
					</svg>
				</div>
			</div>
		</div>
	);
}
