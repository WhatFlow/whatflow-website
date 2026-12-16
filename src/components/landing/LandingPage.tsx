import { Sticker } from "../site/Sticker";
import { MessageTime } from "../site/MessageTime";
import { HOMEPAGE_FAQS } from "@/lib/marketing-faqs";
import Image from "next/image";
import Link from "@/components/site/SiteLink";
import { Hero, Arrow } from "./Hero";
import { ChatExchange } from "../site/ChatExchange";
import { Workflow } from "./Workflow";
import { CtaBand } from "../site/CtaBand";
import { ReviewsSection } from "../ReviewsSection";
import "./landing.css";
import "./stories.css";

function Faq() {
	return (
		<section id="faq" className="lp-faq" aria-labelledby="lp-faq-title">
			<div className="lp-shell lp-faq-grid">
				<div data-reveal>
					<h2 id="lp-faq-title" className="lp-h2">
						Questions, answered.
					</h2>
					<Sticker name="learn" />
				</div>
				<div className="lp-faq-list">
					{HOMEPAGE_FAQS.map(({ question, answer }, index) => (
						<details key={question} data-reveal style={{ "--d": `${index * 50}ms` } as React.CSSProperties}>
							<summary>
								{question}
								<span aria-hidden="true">+</span>
							</summary>
							<p>{answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

const tools = [
	["Shopify Flow", "Trigger WhatsApp messages from the workflows you already use.", "flow", "flow"],
	["Broadcasts", "Send a collection launch to a Shopify customer segment.", "broadcasts", "broadcast"],
	["Auto-replies", "Answer routine questions using your own keywords and replies.", "auto-replies", "switches"],
	["Analytics", "Follow messages from delivery to clicks and recovered revenue.", "analytics", "chart"],
	["AI connections", "Connect your inbox to Claude or ChatGPT through MCP.", "ai", "spark"],
] as const;

export function LandingPage() {
	return (
		<div className="lp stories">
			<Hero />
			<div className="shopper-chats" data-reveal aria-hidden="true">
				{[
					["chat-stock", "Is it back in stock?"],
					["chat-order", "Order confirmed 👍"],
					["chat-shipping", "Where’s my order?"],
					["chat-arrival", "Just arrived! 🙌"],
				].map(([photo, message]) => (
					<div key={photo}>
						<span>
							<Image src={`/brand/optimized/${photo}-inline.webp`} alt="" fill unoptimized />
						</span>
						<b>
							{message}
							<MessageTime time="10:24" />
						</b>
					</div>
				))}
			</div>
			<Workflow />
			<section className="story-inbox">
				<div className="story-width">
					<div className="story-team">
						<Sticker name="gift" />
						<Image
							src="/brand/optimized/studio-inline.webp"
							fill
							unoptimized
							alt="A shop owner checking her phone at her workbench"
						/>
						<div className="story-note" data-reveal>
							<strong>Private note · Sara</strong>Gift wrap this one. The card is on my desk.
						</div>
					</div>
					<div>
						<h2>
							One inbox for <em>your team.</em>
						</h2>
						<p>
							See Shopify orders beside every conversation. Assign a reply, leave a private note and pick up where a
							teammate left off.
						</p>
						<p>Add your whole team without paying per seat.</p>
						<Link href="/inbox">
							Explore the inbox <Arrow />
						</Link>
					</div>
				</div>
			</section>
			<section className="story-width story-tools">
				<div>
					<h2>
						Beyond the <em>first message.</em>
					</h2>
					<div className="story-florist">
						<Image
							src="/brand/optimized/florist-inline.webp"
							alt="A florist arranging a bouquet"
							fill
							unoptimized
						/>
						<ChatExchange
							message="Can you deliver today?"
							reply="Yes! Order by noon for delivery by 5 💐"
						/>
					</div>
				</div>
				<div>
					{tools.map(([title, description, anchor, sticker]) => (
						<Link key={anchor} href={`/features#${anchor}`}>
							<Sticker name={sticker} />
							<div>
								<h3>{title}</h3>
								<p>{description}</p>
							</div>
							<Arrow />
						</Link>
					))}
					<Link href="/features">
						See all features <Arrow />
					</Link>
				</div>
			</section>
			<ReviewsSection />
			<Faq />
			<CtaBand placement="bottom_cta_banner" />
		</div>
	);
}
