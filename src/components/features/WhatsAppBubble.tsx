"use client";

import {MessageTime} from "../site/MessageTime";
import Image from "next/image";
import React from "react";

export type BubbleSender = "bot" | "user" | "system";

export interface WhatsAppBubbleProps {
  sender?: BubbleSender;
  time?: string;
  senderName?: string;
  children?: React.ReactNode;
  status?: "sent" | "delivered" | "read";
  buttons?: {
    text: string;
    icon?: string;
    onClick?: () => void;
    highlight?: boolean;
  }[];
  headerBadge?: string;
  footerText?: string;
  media?: {
    type: "image" | "video" | "document" | "audio" | "location";
    url?: string;
    title?: string;
    subtitle?: string;
    icon?: string;
  };
  className?: string;
}

export function WhatsAppBubble({
  sender = "bot",
  time = "10:24 AM",
  senderName,
  children,
  status = "read",
  buttons,
  headerBadge,
  footerText,
  media,
  className = "",
}: WhatsAppBubbleProps) {
  const isOutbound = sender === "bot";
  const isSystem = sender === "system";

  if (isSystem) {
    return (
      <div className="flex justify-center my-3">
        <span className="bg-[var(--wa-panel)]/80 text-[#8696A0] text-[11px] font-semibold px-3 py-1 rounded-md shadow-xs border border-white/5">
          {children}
        </span>
      </div>
    );
  }

  return (
    <div className={`wa-example ${className}`} data-side={isOutbound?"out":"in"} data-reveal>
      <div className="wa-surface">
        {senderName && (
          <div className="text-[11px] font-bold text-[var(--wa-accent)] mb-1">
            {senderName}
          </div>
        )}

        {headerBadge && (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--wa-accent)]/15 text-[var(--wa-outgoing-dark)] text-[11px] font-bold mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--wa-accent)]" />
            {headerBadge}
          </div>
        )}

        {media && (
          <div className="mb-2.5 rounded-xl overflow-hidden border border-black/10 bg-black/5">
            {(media.type === "image" || media.type === "video") && (
              <div className="relative">
                <Image src={media.url || "/brand/stories/shoes.webp"} width={640} height={460} unoptimized alt={media.title || ""} className="aspect-video object-cover w-full" />
                {media.type==="video" && <span className="absolute bottom-2 left-2 bg-black/75 text-white rounded px-2 py-1 text-xs">▶ 0:45</span>}
              </div>
            )}
            {media.type==="location" && <div className="p-3 text-sm">
              <svg viewBox="0 0 240 84" className="w-full mb-2 rounded" aria-hidden="true">
                <rect width="240" height="84" fill="#e6e4dc"/><path d="M0 0H65L30 84H0Z" fill="#c6e3bd"/>
                <path d="M0 20L240 65M63 0L33 84M175 0L138 84M208 0L179 84M0 69L240 12" fill="none" stroke="white" strokeWidth="7"/>
                <path d="M120 65Q89 31 120 22Q151 31 120 65" fill="#e44132"/><circle cx="120" cy="37" r="5" fill="white"/>
              </svg>
              <strong>{media.title}</strong><div>{media.subtitle}</div>
            </div>}
            {media.type === "document" && (
              <div className="flex items-center gap-3 p-3 bg-white/80">
                <div className="w-10 h-10 rounded-lg bg-red-100 border border-red-200 flex items-center justify-center text-red-700 font-bold text-xs">
                  PDF
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-gray-900 truncate">{media.title || "Invoice.pdf"}</div>
                  <div className="text-[10px] text-[var(--text-neutral)]">{media.subtitle || "124 KB • Click to view"}</div>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[var(--text-neutral)]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </div>
            )}
            {media.type === "audio" && (
              <div className="flex items-center gap-3 p-3 bg-white/90">
                <span aria-hidden="true" className="w-8 h-8 shrink-0 rounded-full bg-[var(--wa-accent)] text-white flex items-center justify-center shadow-xs">
                  ▶
                </span>
                <div className="flex-1 space-y-1">
                  <div className="h-1.5 bg-[var(--wa-accent)]/30 rounded-full overflow-hidden">
                    <div className="w-2/5 h-full bg-[var(--wa-accent)] rounded-full" />
                  </div>
                  <div className="flex justify-between text-[10px] text-[var(--text-neutral)] tabular-nums">
                    <span>0:14</span>
                    <span>0:38</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="text-sm leading-snug break-words">
          {children}
        </div>

        {footerText && (
          <div className="mt-2 pt-1.5 border-t border-black/5 text-[11px] text-[var(--text-neutral)] italic">
            {footerText}
          </div>
        )}

        <MessageTime time={time} status={isOutbound?status:undefined}/>
      </div>

      {buttons && buttons.length > 0 && (
        <div className="wa-actions">
          {buttons.map((btn, i) => (
            <button
              key={i}
              type="button"
              disabled={!btn.onClick} onClick={btn.onClick}
              className={`w-full py-2 px-3 rounded-xl border text-center text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-2 ${
                btn.highlight
                  ? "bg-[#007a64] text-white border-[#007a64] hover:bg-[#006e58]"
                  : "bg-white text-[#006e58] border-gray-200 hover:bg-[#F0F2F5]"
              }`}
            >
              {btn.icon && <span aria-hidden="true">{btn.icon}</span>}
              <span>{btn.text}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
