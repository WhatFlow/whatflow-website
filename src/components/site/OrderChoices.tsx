export const orderChoices = ["Confirm", "Cancel"] as const;
export type OrderChoice = (typeof orderChoices)[number];

export function isOrderPair(buttons?: readonly string[]) {
	return buttons?.length === 2 && orderChoices.every((choice, i) => buttons[i] === choice || buttons[i] === choice + " Order");
}

function ReplyIcon() {
	return (
		<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
			strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
			<path d="M10 4 2 12l8 8v-5c5.5 0 9 1.5 12 5 0-7-4-11-12-11Z" />
		</svg>
	);
}

export function OrderChoices({
	onChoose,
	selected,
	labels = orderChoices,
}: {
	onChoose?: (choice: OrderChoice) => void;
	selected?: OrderChoice;
	labels?: readonly string[];
}) {
	return (
		<span className="wf-order-choices">
			{orderChoices.map((choice, i) => {
				const label = <><ReplyIcon />{labels[i]}</>;
				return onChoose ? (
					<button type="button" key={choice} aria-pressed={selected === choice} onClick={() => onChoose(choice)}>
						{label}
					</button>
				) : (
					<span key={choice}>{label}</span>
				);
			})}
		</span>
	);
}
