import Image from "next/image";
import { getShopifyAppUrl } from "@/lib/shopify-app";
import { PageHero } from "@/components/site/PageKit";



export function InboxHero() {
  return (
    <PageHero
      tone="dark"
      story={{ sticker: "gift", photo: "merchant", message: "We can gift wrap it for you.", reply: "That would be perfect!" }}
      title="A shared WhatsApp inbox for Shopify."
      accent={["inbox"]}
      sub={
        <p>
          See Shopify orders beside each chat, assign teammates and keep track of the 24-hour reply window. Add your whole team without seat fees.
        </p>
      }
      actions={
        <>
          <a
            href={getShopifyAppUrl("inbox_hero_cta")}
            target="_blank"
            rel="noopener noreferrer"
            className="wf-btn wf-btn-green"
          >
            Install on Shopify free
          </a>
          <a href="#live-mock" className="wf-btn wf-btn-ghost">
            Try the interactive demo
          </a>
        </>
      }
      meta={
        <>
          <span className="inline-flex items-center gap-2 text-white/80">
            <Image
              src="/brand/meta-lockup.webp" unoptimized
              width={38}
              height={12}
              alt="Meta"
              className="h-3 w-auto invert"
            />
            Official Cloud API engine
          </span>
          <span className="text-white/80">All features on every plan</span>
        </>
      }
      />
  );
}
