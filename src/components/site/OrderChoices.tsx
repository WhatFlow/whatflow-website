export const orderChoices = ["Confirm", "Cancel"] as const;
export type OrderChoice = (typeof orderChoices)[number];

export function OrderChoices({
	onChoose,
	selected,
}: {
	onChoose?: (choice: OrderChoice) => void;
	selected?: OrderChoice;
}) {
	return (
		<span className="wf-order-choices">
			{orderChoices.map((choice) =>
				onChoose ? (
					<button type="button" key={choice} aria-pressed={selected === choice} onClick={() => onChoose(choice)}>
						{choice}
					</button>
				) : (
					<span key={choice}>{choice}</span>
				),
			)}
		</span>
	);
}
