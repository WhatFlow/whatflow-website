"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/** Keep visible lists of links from fetching entire directories on mobile. */
export default function SiteLink({ onPointerEnter, onFocus, prefetch, ...props }: ComponentProps<typeof Link>) {
	const [interested, setInterested] = useState(false);
	return (
		<Link
			{...props}
			prefetch={prefetch === undefined ? (interested ? null : false) : prefetch}
			onPointerEnter={(event) => {
				if (event.pointerType === "mouse") setInterested(true);
				onPointerEnter?.(event);
			}}
			onFocus={(event) => {
				if (event.currentTarget.matches(":focus-visible")) setInterested(true);
				onFocus?.(event);
			}}
		/>
	);
}
