import "./stickers.css";

export type StickerName =
	| "bag"
	| "confirmed"
	| "music"
	| "delivery"
	| "broadcast"
	| "review"
	| "gift"
	| "switches"
	| "receipt"
	| "lock"
	| "chat"
	| "form"
	| "parcel"
	| "flow"
	| "spark"
	| "chart"
	| "learn"
	| "party";

export function Sticker({ name }: { name: StickerName }) {
	return (
		<i
			aria-hidden="true"
			data-reveal
			className="wf-sticker"
			style={{ backgroundImage: `url(/brand/stickers/${name}.svg)` }}
		/>
	);
}
