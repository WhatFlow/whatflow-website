import { OrderChoices } from "./OrderChoices";
import { Sticker } from "../site/Sticker";
import { MessageTime } from "./MessageTime";
export function ChatExchange({
	message,
	reply,
	orderConfirmation,
	placement = "hero",
}: {
	orderConfirmation?: boolean;
	message: string;
	reply: string;
	placement?: "hero" | "first" | "last";
}) {
	return (
		<div data-reveal className={`wf-exchange wf-exchange-${placement}`} aria-hidden={placement !== "hero"}>
			{placement === "first" && <Sticker name="party" />}
			<span className="wf-message wf-sent">
				{message}
				<MessageTime time="09:15" read />
				{orderConfirmation && <OrderChoices />}
			</span>
			<span className="wf-message wf-received">
				{reply}
				<MessageTime time="09:16" />
			</span>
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
