# Fourth SEO batch — December 11, 2026

## Shipped (CMS, live)

**21 new posts** (live total 295 posts, 1,265 post FAQs):
- Message libraries: Ramadan, Eid Mubarak, Valentine's Day, flash sale, order confirmations in Urdu/Roman Urdu and in Arabic.
- Country guides: Qatar, Oman, Sri Lanka, Argentina, Chile, Poland.
- Platform comparisons: shopify-vs-salla, shopify-vs-daraz.
- Explainers: Business API error codes, template approval time, coexistence, authentication templates and OTP, fake COD orders.
- Alternatives: gupshup-alternatives, twilio-whatsapp-alternatives.

**Internal links:** 141 contextual links added across 76 existing posts so every post from the Nov 23–24 batches has 3+ inbound links (log: LINKS-ADDED.md, gitignored).

**Ratings refresh:** Business API 5.0 from 113 ratings (112 five-star); Chat Automation 4.1 from 382 (checked Dec 11). 55 posts and 144 comparisons updated, "sources checked" dates kept (KEEP_REVIEWED=1), plus the reviews block, AI JSON routes, FAQ and llms files.

**Release checks:** lint clean, round-trip 0 mismatches, render checks passed (252 patched, 21 new), rehearsed on a fresh D1 export (re-run produces identical data).

## Worth knowing
- **Salla:** pricing and help pages are behind a CAPTCHA, so the post gives no Salla prices and tells readers to check Mada/COD in their dashboard.
- **Daraz:** fee numbers aren't public on the seller page; the post uses a payout formula.
- **Coexistence:** the post does not say whether WhatFlow supports it. Confirm and update the post if it does.
- **OTP post:** assumes WhatFlow's COD OTP is billed as an authentication template; confirm.
- **Blocklist:** the docs describe it as opt-out suppression, so the fake-COD post handles repeat offenders with tags and Flow instead.
- **Chile:** Ley 21.719 now takes effect Oct 15, 2027 (changed by Ley 21.855, Nov 2026).
- **Weak legal sources:** Oman (unofficial translations, executive regulation paywalled), Sri Lanka (2025 amendment and gazette not opened), Qatar (NCSA guidelines not opened, fines from a law-firm summary).
- **Translations:** Roman Urdu, Urdu, Arabic (MSA, Gulf, Egyptian), Sinhala, Tamil, Spanish (AR/CL) and Polish need a native-speaker check.
- **Plan fit:** country cost examples assume sent templates count toward the plan allowance.
