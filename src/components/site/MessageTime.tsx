export function MessageTime({
	time,
	read = false,
	status = read ? "read" : undefined,
}: {
	time: string;
	read?: boolean;
	status?: "read" | "sent" | "delivered";
}) {
	return (
		<small className="wa-time">
			{time}
			{status && (
				<svg
					viewBox="0 0 22 14"
					width="18"
					height="12"
					fill="none"
					stroke={status === "read" ? "#42b9ef" : "currentColor"}
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					role="img"
					aria-label={status}
				>
					<path d={status === "sent" ? "m3 7 4.5 4.5L16 2" : "m1 7 4.5 4.5L14 2m-4 8 1.5 1.5L20 2"} />
				</svg>
			)}
		</small>
	);
}
