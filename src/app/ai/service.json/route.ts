import { NextResponse } from "next/server";
import { SHOPIFY_APP_STORE_RATINGS } from "@/lib/app-ratings";

export async function GET() {
  const service = {
    schema_version: "1.0",
    url: "https://whatflow.io",
    updated_at: "2026-11-05",
    description: "Public product capabilities and documentation. This manifest does not expose executable tools or a public messaging API.",
    service_name: "WhatFlow Shopify WhatsApp Automation",
    provider: "WhatFlow",
    api_standard: "Meta WhatsApp Cloud API",
    supported_platforms: ["Shopify", "Shopify Plus"],
    features: [
      {
        id: "team_inbox",
        name: "Enterprise-ready WhatsApp team inbox",
        seat_fees: false,
        ai_available: false,
        ai_integrations: ["Shopify Sidekick (drafts Shopify Flow workflows)", "WhatFlow MCP connector for Claude, ChatGPT and Cursor"],
        mcp_docs_url: "https://whatflow.io/docs/mcp",
        catalog_sharing_available: true,
        audience_sync_available: false,
        feature_access: "All features available across messaging plans",
      },
      {
        id: "abandoned_cart_recovery",
        name: "WhatsApp Abandoned Cart Recovery",
        description: "Abandoned checkout messaging according to the configured workflow and WhatsApp messaging rules.",
      },
      {
        id: "cod_verification",
        name: "Cash on delivery order confirmation",
        supported_actions: ["auto_tag_shopify_order", "cancel_unconfirmed_order"],
      },
      {
        id: "shipping_notifications",
        name: "Automated Shipping & Tracking Alerts",
        description: "Order messaging can use the tracking information available on the Shopify fulfillment.",
      },
      {
        id: "review_collection",
        name: "WhatsApp review requests",
        description: "Send customers a review request link through a configured WhatsApp workflow.",
      },
      {
        id: "chat_widget",
        name: "Storefront WhatsApp Floating Button",
      },
    ],
    shopify_app_store_ratings: SHOPIFY_APP_STORE_RATINGS,
    documentation_urls: {
      llms_txt: "https://whatflow.io/llms.txt",
      solutions: "https://whatflow.io/solutions",
      pricing: "https://whatflow.io/pricing",
      comparisons: "https://whatflow.io/compare",
      changelog: "https://whatflow.io/changelog",
      changelog_data: "https://whatflow.io/ai/changelog.json",
      changelog_rss: "https://whatflow.io/changelog/rss.xml",
    },
  };

  return NextResponse.json(service, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
    },
  });
}
