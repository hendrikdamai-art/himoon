# HiMoon SEO weekly backlog

Weekly commercial-intent pass for **2026-12-27**. Source: `docs/SEO-GEO-MARKETING-PLAN.md` (still draft on `cursor/add-seo-geo-docs-17ac` / PR #7; not on `main`), live catalog `src/data/products.json` (`lastSynced` 2026-12-27, 27 curated SKUs still `syncedAt` 2026-09-04, 28 Shopee rows `syncedAt` 2026-10-29), shop/category/product/blog slugs in code, open marketing PRs, and last Sunday backlog (PR #89, 2026-12-20).

Do not write full articles in this file. Next writer picks from **Next 2 articles**.

## Carry-forward from 2026-12-20 (PR #89)

Almost nothing from the Sunday backlogs or cluster drafts has merged to `main`. What *did* change since last Sunday:

- **Catalog stamp moved 2026-12-20 → 2026-12-27** (chore syncs only). Still **55 SKUs**, 27 priced (Rp22.500–Rp123.000) + 28 Rp0 with real item URLs. No new SKU, no price change on priced heroes. `SITE_CONTENT_UPDATED` is still `2026-11-14`.
- **Only merge this week:** PR #91 (22 Dec) — production Next.js parse error in product schema. It does not change titles, IDR, or Shopee CTAs.
- Last week’s Next 2 **were both not drafted as P0 articles.** Hydra Soft (katalog Rp93.000) and Beeme Honey Bee Bubble Wash (katalog Rp87.000) still have no harga page.
- Wednesday instead drafted **P1 peralatan**: PR #90 `/blog/harga-saringan-mpasi-ceko-original` (saringan MPASI Ceko, katalog Rp29.500, shop-home CTA). Do not rewrite it. That is **off-queue** vs last Sunday’s Next 2 — next Wednesday should write Hydra Soft, not another P1.
- New open ops/content PRs this week (not on `main`): #89 weekly SEO backlog (20 Dec), #90 saringan cluster (21 Dec), #92 shop SEO/sales regressions (22 Dec), #93 GEO citation checklist (23 Dec), #94 Shop QA toko-bayi-bali (24 Dec), #95 price/GEO sync (26 Dec).
- PR #7, #10, #17, #19, #22, #25, #28, #31, #34, #40, #43, #44, #49, #55, #58, #61, #64, #67, #70, #73, #78, #84 remain open drafts. Do not rewrite them. Prefer newer QA **#64 over #25** for skincare; prefer **#58 over #19** for MPASI; prefer **#81 over #37** for peralatan; prefer **#87 over #43** for bibir; prefer **#94 over #46** for toko-bayi-bali.
- **PR #70 is still the newest popok QA.** Prefer it over #31 for FAQ/schema/Shopee-first, but **do not ship #70 title as-is** — `<title>` becomes `Popok Bayi Bali | MamyPoko Rp123.000` and drops Makuku the same way #31 did. Keep Makuku in the live title without inventing IDR.
- Footer on `main` still omits `/shop/perawatan-bibir` (drafted again in #85 / #87 / **#92**). Prefer **#92** over #85 for shop regressions.
- Category `<title>`s on `main` are unchanged from 14 Nov: `/shop/mpasi` is `Toko MPASI Bali | Bunda Elia, Milna, Bumboo`; `/shop/perawatan-kulit-bayi` is `Skincare Bayi Bali | Moell, Gently, Beeme`. Brands are named; **harga / original / 6 bulan / Shopee are still missing.** H1s are still `{label} di toko HiMoon Badung`. `categoryPageHeadings` in `src/lib/seo/indonesia.ts` is unused.
- `/shop/popok` title on `main` is still `Popok Makuku & MamyPoko` (factually true). **PR #31 and PR #70 both rewrite it to drop Makuku — do not ship either title as-is.**
- PDP titles on `main` are still `${product.name} | Beli di Shopee`. Product cards remain Shopee-only (`OrderButtons`). Homepage / how-to-buy / blog CTA / category meta still treat WhatsApp as a checkout channel.
- EN inclusions on `main` still leak “Catalog listing ± Rp65,000” (Makuku vs MamyPoko) and “± Rp89,000” (ASI booster). Newest re-apply is **PR #95** (26 Dec). Prefer #95 over #88 / #82 / #76 / #71.

This week stays on P0. Saringan is no longer the underserved P1 article gap; Hydra Soft and Beeme bubble wash still are. Use title tweaks on the live PDPs + one new harga article for Gently Hydra Soft (carry two weeks) and one for Beeme Honey Bee Bubble Wash. No P1 lip-care exception — PR #87 (prefer over #43) already drafted that money-page QA, and PR #90 already drafted peralatan. Do not start a lip-balm article until the two P0 drafts exist.

## Slug inventory (this run)

Money pages:

- `/shop` — Baby Shop Bali (55 SKUs; priced range Rp22.500–Rp123.000; 28 cards show “Cek harga di Shopee”)
- `/shop/mpasi` — 22 SKUs (Bunda Elia 5 + 17 other MPASI/snack brands)
- `/shop/perawatan-kulit-bayi` — Beeme 5 + Gently 9 + Moell 8 + Bambi 2 + Cussons 1 + Doodle 1 (26)
- `/shop/popok` — MamyPoko Royal Soft Rp123.000 (shop-home) + Makuku SAP Comfort Fit (item URL, Rp0)
- `/shop/peralatan-bayi` — Paseo Rp22.500 + saringan MPASI Rp29.500 + Coconi bib + Cussons wipes
- `/shop/perawatan-bibir` — Beeme Honey Lollipop Balm only (Rp70.000, shop-home)
- `/toko-bayi-bali` — local store vs Shopee

Product PDPs exist for every catalog slug, e.g.:

- `/shop/mpasi/bumbu-bunda-elia-bb-booster-rice-mpasi-beras` (Rp55.000, shop-home URL)
- `/shop/mpasi/bumbu-bunda-elia-bpom-kaldu-mpasi-kaldu-anak-kaldu-bayi-non-gula-garam-kaldu-non` (Rp0, item `53019019042`)
- `/shop/mpasi/bumbu-bunda-elia-chicken-fat-oil-beef-fat-oil-minyak-mpasi-bb-booster-mpasi-lema` (Rp0, item `49569047166`)
- `/shop/mpasi/bumbu-bunda-elia-coconut-milk-powder-santan-mpasi-santan-anak-bb-booster-mpasi-s` (Rp0, item `46319042106`)
- `/shop/mpasi/bumbu-bunda-elia-kecap-saus-non-msg-kecap-saus-mpasi-kecap-saus-anak-kecap-saus-` (Rp0, item `49269042218`)
- `/shop/perawatan-kulit-bayi/moell-physical-sunscreen-bayi-anak-30gr-spf` (Rp79.000, item `48013199704`)
- `/shop/perawatan-kulit-bayi/beeme-bee-gentle-baby-lotion-200ml-pelembap-bayi` (Rp65.000, shop-home URL)
- `/shop/perawatan-kulit-bayi/moell-body-lotion-185ml-pelembap-kulit-bayi-sensitif` (Rp76.000, shop-home URL)
- `/shop/perawatan-kulit-bayi/gently-baby-hydra-soft-body-lotion-150gr-skin-barrier` (Rp93.000, shop-home URL)
- `/shop/perawatan-kulit-bayi/beeme-honey-bee-bubble-wash-250ml-sabun-sampo-bayi` (Rp87.000, shop-home URL)
- `/shop/perawatan-kulit-bayi/gently-baby-physical-sunscreen-serum-30gr-spf50` (Rp75.000, shop-home URL)
- `/shop/peralatan-bayi/saringan-mpasi-ceko-stainless-steel-bpa-free` (Rp29.500, shop-home URL)
- `/shop/popok/makuku-sap-diapers-comfort-fit-tape-nbsmlxlxxl-popok-bayi-tipis-extra-dry-anti-g` (Rp0, item `49969731055`)
- `/shop/popok/mamypoko-royal-soft-popok-bayi-tipe-celana-perekat` (Rp123.000, shop-home URL)

Blog / guide slugs on `main` (`src/lib/seo/guides.ts`; `src/data/blog.json` is leftover long-form, not what `/blog` serves):

- `/blog/toko-mpasi-bali`
- `/blog/panduan-mpasi-6-bulan`
- `/blog/beli-sunscreen-bayi`
- `/blog/perawatan-kulit-bayi-sensitif`
- `/blog/tips-memilih-popok-bayi`
- `/blog/makuku-vs-mamypoko`
- `/blog/perlengkapan-bayi-baru-lahir`
- `/blog/asi-booster-ibu-menyusui`

Draft only (not on `main`):

- `/blog/moell-vs-gently-sunscreen-bayi` (PR #10)
- `/blog/harga-bunda-elia-bb-booster-rice-original` (PR #17)
- `/blog/beeme-vs-gently-lotion-bayi` (PR #22)
- `/blog/harga-mamypoko-royal-soft-original` (PR #28)
- `/blog/beeme-vs-gently-vs-moell-sabun-bayi` (PR #34)
- `/blog/harga-moell-face-cream-original` (PR #40)
- `/blog/harga-gently-baby-rash-cream-original` (PR #44)
- `/blog/harga-makuku-sap-original` (PR #49)
- `/blog/harga-bunda-elia-kaldu-mpasi-original` (PR #55)
- `/blog/harga-bunda-elia-fat-oil-original` (PR #61)
- `/blog/harga-beeme-bee-gentle-lotion-original` (PR #67)
- `/blog/harga-bunda-elia-santan-original` (PR #73)
- `/blog/harga-moell-body-lotion-original` (PR #78)
- `/blog/harga-bunda-elia-kecap-saus-original` (PR #84)
- `/blog/harga-saringan-mpasi-ceko-original` (PR #90) — drafted this week, off-queue P1

## This week — top 5 opportunities

1. **Target keyword:** harga Bunda Elia BB Booster Rice original / toko MPASI 6 bulan Badung Shopee
   **Money-page URL:** https://himoonbaby.com/shop/mpasi and https://himoonbaby.com/shop/mpasi/bumbu-bunda-elia-bb-booster-rice-mpasi-beras
   **Why it sells:** Parents searching this already want a pack for complementary feeding. `/shop/mpasi` is still a **22-SKU** aisle whose `<title>` names Bunda Elia / Milna / Bumboo but still omits harga / original / 6 bulan / Shopee. H1 is still `MPASI di toko HiMoon Badung`. The rice SKU has a PDP, but the orange CTA on that PDP opens shop-home (synthetic `itemId` 100010). Cluster blogs still describe a one-SKU rice + saringan aisle. Rice harga body is PR #17; fat oil is PR #61; kaldu is PR #55; santan is PR #73; kecap is PR #84; saringan harga (P1 peralatan) is now PR #90; newer mpasi QA is PR #58 (and older PR #19).
   **Effort:** S
   **Expected action:** title tweak — ship PR #58 / #19 for category title+H1 (do not rewrite), then add harga / original / 6 bulan / Shopee on the **rice PDP** title. Internal links from `/blog/toko-mpasi-bali` and `/blog/panduan-mpasi-6-bulan` should hit the rice PDP (katalog Rp55.000) plus “cek Shopee” PDPs for kaldu / fat oil / santan / kecap. Saringan MPASI Rp29.500 still lives on `/shop/peralatan-bayi` (harga draft is PR #90 — link, do not rewrite). Do not invent IDR for Rp0 rows. Ship/link PR #17, #61, #73, and #84, do not rewrite.

2. **Target keyword:** sunscreen bayi 6 bulan Bali / Moell SPF 50 original
   **Money-page URL:** https://himoonbaby.com/shop/perawatan-kulit-bayi/moell-physical-sunscreen-bayi-anak-30gr-spf
   **Why it sells:** Year-round UV in Badung/Canggu. Moell Physical Sunscreen 30gr SPF 50+ is still katalog Rp79.000 and **one of two curated SKUs with a working Shopee item URL** (`48013199704`). The live PDP title is the raw product name + “Beli di Shopee” — it already has SPF, not 6 bulan / original / Badung / harga. Category `<title>` on `main` is still `Skincare Bayi Bali | Moell, Gently, Beeme`; H1 is still `Perawatan Kulit Bayi di toko HiMoon Badung`. PR #64 (19 Nov) already drafted category title `Perawatan Kulit Bayi Bali | Moell Rp79.000` plus H1/FAQ/Offer JSON-LD — ship that, do not rewrite. Gently Physical SPF 50 remains Rp75.000 (shop-home). Vs draft is PR #10; older category QA is PR #25.
   **Effort:** S
   **Expected action:** title tweak on the Moell sunscreen PDP (name 6 bulan + original + Badung / Shopee + katalog Rp79.000). Ship/link **PR #64** (prefer over #25) and PR #10, do not rewrite. Internal links from `/blog/beli-sunscreen-bayi` should point at the PDP, not only the category. Follow label age; no medical claim.

3. **Target keyword:** harga Makuku SAP original / popok bayi tipis Badung Shopee
   **Money-page URL:** https://himoonbaby.com/shop/popok/makuku-sap-diapers-comfort-fit-tape-nbsmlxlxxl-popok-bayi-tipis-extra-dry-anti-g
   **Why it sells:** Makuku is live (`item` `49969731055`). Price is 0 — **do not publish a third number or invent a size**. Category `<title>` `Popok Makuku & MamyPoko` is factually true but still omits original / Badung / Shopee. The PDP is the first indexable Makuku URL; `/blog/makuku-vs-mamypoko` and shop inclusions still hedge “Makuku sesuai stok Shopee”. PR #31 drops Makuku from the category title. Newer PR #70 keeps Makuku in FAQ/meta but sets `<title>`/`H1` to MamyPoko-only (`Popok Bayi Bali | MamyPoko Rp123.000`) — same miss. Saturday QA then moved to peralatan (#81), bibir (#87), then **toko-bayi-bali as PR #94**.
   **Effort:** S
   **Expected action:** title tweak on `/shop/popok` that **keeps Makuku**, adds original + Badung + Shopee, and on the Makuku PDP. Do **not** ship PR #31 or PR #70 title as-is (prefer #70 over #31 for schema/FAQ/Shopee-first, then patch the title to name Makuku without inventing IDR). Ship/link PR #49 (and PR #28 for MamyPoko Rp123.000), do not rewrite. Internal-link pass from `/blog/tips-memilih-popok-bayi` and `/blog/makuku-vs-mamypoko` to the live Makuku PDP / item URL. WhatsApp only for size/stok toko.

4. **Target keyword:** harga Gently Hydra Soft original / lotion bayi kulit sensitif Bali
   **Money-page URL:** https://himoonbaby.com/shop/perawatan-kulit-bayi/gently-baby-hydra-soft-body-lotion-150gr-skin-barrier
   **Why it sells:** P0 skincare rotation after Beeme lotion (PR #67), Moell body lotion (PR #78), and Bunda Elia kecap (PR #84) were drafted. Gently Hydra Soft Body Lotion 150gr is katalog Rp93.000, named for skin barrier / kulit sensitif, and has a PDP — but no harga article. This was Next 2 #1 last week and **Next 2 #2 the week before**; Wednesday wrote P1 saringan (#90) instead. Lotion vs (Beeme / Gently / Moell) is already PR #22; those two harga pages now exist, so this closes the remaining priced lotion SKU in the trio. Shop-home CTA is friction (see notes); still better to title the PDP than to skip Gently lotion. Neighbor Moell Body Lotion 185ml Rp76.000 (shop-home; PR #78) and Beeme Bee Gentle 200ml Rp65.000 (shop-home; PR #67).
   **Effort:** M
   **Expected action:** new article (see Next 2 #1) + title tweak on the Gently Hydra Soft PDP (harga / original / kulit sensitif / Badung). Internal links from `/blog/perawatan-kulit-bayi-sensitif` to the Gently, Moell, and Beeme lotion PDPs. Link PR #22, PR #67, and PR #78, do not rewrite. No dermatitis winner. WhatsApp only for stok toko.

5. **Target keyword:** harga Beeme Honey Bee Bubble Wash original / sabun bayi 3in1 kulit sensitif Badung Shopee
   **Money-page URL:** https://himoonbaby.com/shop/perawatan-kulit-bayi/beeme-honey-bee-bubble-wash-250ml-sabun-sampo-bayi
   **Why it sells:** After the lotion trio is queued, the next priced P0 skincare SKU without a dedicated harga page is Beeme Honey Bee Bubble Wash 250ml (katalog Rp87.000, shop-home). Buying intent: sabun bayi original / 3in1 / newborn / kulit sensitif. Sabun vs (Beeme / Gently / Moell) is already PR #34 — do not rewrite the vs. Neighbors: Gently Ultra Soft Wash 250gr Rp76.000 (shop-home) and Moell Gentle Body Wash 185ml Rp72.000 (shop-home). Last two Sundays already named this SKU as next after Hydra Soft; still unwritten.
   **Effort:** M
   **Expected action:** new article (see Next 2 #2) + title tweak on the Beeme bubble-wash PDP (harga / original / sabun bayi / Badung). Internal links from `/blog/perawatan-kulit-bayi-sensitif` to the Beeme wash PDP. Link PR #34, do not rewrite. No medical winner / no “aman 100%” claim beyond the listing. WhatsApp hanya tanya stok toko.

## P0 rotation

Stay on P0. Lip-care is still the only money page with zero blog, but PR #87 (prefer over #43) already drafted its title/QA. Peralatan now has a harga draft (PR #90). The unwritten Gently Hydra Soft + Beeme bubble-wash harga pages remain the underserved commercial gap this week.

| Cluster | Money page | Status this week |
| --- | --- | --- |
| MPASI Bunda Elia | `/shop/mpasi` + rice PDP | #1 title on category + rice PDP — ship PR #58/#19 + #17, do not rewrite; fat oil is PR #61; kaldu is PR #55; santan is PR #73; kecap is PR #84 — all do not rewrite |
| Sunscreen Moell (+ Gently physical) | Moell sunscreen PDP | #2 title on PDP; ship/link **PR #64** (prefer over #25) + PR #10; do not rewrite. Gently Physical SPF 50 Rp75.000 still has no harga page — park until Next 2 drafts exist |
| Popok | Makuku PDP + `/shop/popok` | #3 title **keep Makuku**; do not ship PR #31 or PR #70 title as-is (prefer #70 over #31 then patch title); ship PR #49 + PR #28; do not rewrite |
| Skincare Beeme / Gently / Moell | Gently Hydra Soft + Beeme bubble-wash PDPs | #4 / Next 2 #1 Hydra Soft harga; #5 / Next 2 #2 Beeme Honey Bee Bubble Wash harga; Beeme lotion is PR #67; Moell lotion is PR #78; ship PR #22 lotion vs + PR #34 sabun vs + PR #40 Face Cream + PR #44 rash cream; do not rewrite |

P1 still parked (do not write unless a P0 slot finishes early):

- `/shop/perawatan-bibir` — still zero blog; money-page QA drafted as PR #43, then again as **PR #87** (17 Dec). Prefer #87 over #43. Do not start a lip-balm article until the two new P0 drafts exist.
- `/shop/peralatan-bayi` — saringan MPASI Rp29.500 now has harga draft **PR #90** (do not rewrite) + Saturday QA PR #37 then **PR #81**. Prefer #81 over #37. Do not write a second peralatan article until Hydra Soft exists.
- `/blog/asi-booster-ibu-menyusui` — still no matching SKU; English inclusions still leak “± Rp89,000” on `main` (fix drafted in PR #71 / #76 / #82 / #88 / **#95**)
- `/toko-bayi-bali` — local page exists; QA drafted as PR #46, then again as **PR #94** (24 Dec). Prefer #94 over #46.
- Next skincare after Beeme Honey Bee Bubble Wash: Gently Physical Sunscreen Serum SPF 50 Rp75.000 (shop-home; vs is PR #10 — do not rewrite the vs; a dedicated harga page can wait until the two Next 2 drafts exist)
- Merge-first ops (not content): PR #7 (plan docs), PR #10 (sunscreen vs), PR #17 (Bunda Elia rice harga), PR #19/#58 (mpasi QA title), PR #22 (lotion vs), PR #25/#64 (skincare QA title — prefer #64), PR #28 (MamyPoko harga), PR #31/#70 (popok QA — **stale vs live Makuku in title**; prefer #70 then patch), PR #34 (sabun vs), PR #35/#41/#45/#50/#56/#62/#68/#74/#79/#85/**#92** (shop regressions — prefer **#92**), PR #37/#81 (peralatan QA — prefer #81), PR #38/#47/#53/#59/#65/#71/#76/#82/#88/**#95** (price/GEO sync — prefer **#95**), PR #40 (Face Cream), PR #43/#87 (bibir QA — prefer **#87**), PR #44 (rash cream), PR #46/#94 (toko-bayi-bali QA — prefer **#94**), PR #49 (Makuku SAP harga), PR #52 (shop QA), PR #55 (kaldu harga), PR #57/#63/#69/#75/#80/#86/**#93** (GEO — prefer **#93**), PR #61 (fat oil harga), PR #67 (Beeme lotion harga), PR #73 (santan harga), PR #78 (Moell body lotion harga), PR #84 (kecap harga), PR #90 (saringan harga)

## Next 2 articles to write

1. **Title:** Harga Gently Hydra Soft original — lotion bayi kulit sensitif Badung & Shopee
   **Primary keyword:** harga Gently Hydra Soft original
   **Target:** `/shop/perawatan-kulit-bayi` (CTA to `/shop/perawatan-kulit-bayi/gently-baby-hydra-soft-body-lotion-150gr-skin-barrier`)
   **Shopee CTA angle:** SKU katalog Rp93.000 (`gently-baby-hydra-soft-body-lotion-150gr-skin-barrier`). Orange CTA today opens shop-home — say “Beli di Shopee himoonbabykids” and do not invent a listing IDR besides the catalog number. Neighbors: Beeme Bee Gentle 200ml Rp65.000 (shop-home; PR #67), Moell Body Lotion 185ml Rp76.000 (shop-home; PR #78); vs is PR #22 — link all three, do not rewrite. Pack is 150gr (grams, not ml). WhatsApp hanya tanya stok toko. No medical winner / no dermatitis guide.

2. **Title:** Harga Beeme Honey Bee Bubble Wash original — sabun bayi 3in1 Badung & Shopee
   **Primary keyword:** harga Beeme Honey Bee Bubble Wash original
   **Target:** `/shop/perawatan-kulit-bayi` (CTA to `/shop/perawatan-kulit-bayi/beeme-honey-bee-bubble-wash-250ml-sabun-sampo-bayi`)
   **Shopee CTA angle:** SKU katalog Rp87.000 (`beeme-honey-bee-bubble-wash-250ml-sabun-sampo-bayi`). Orange CTA today opens shop-home — say “Beli di Shopee himoonbabykids” and do not invent a listing ID besides the catalog number. Neighbors: Gently Ultra Soft Body Wash 250gr Rp76.000 (shop-home), Moell Gentle Body Wash 185ml Rp72.000 (shop-home); sabun vs is PR #34 — link, do not rewrite. Pack is 250ml. Retailer copy only — no “aman 100%” / no medical claim beyond the listing. WhatsApp hanya tanya stok toko Badung.

Do not re-queue “Moell vs Gently sunscreen” (PR #10), “harga Bunda Elia BB Booster Rice” (PR #17), “Beeme vs Gently lotion” (PR #22), “harga MamyPoko Royal Soft” (PR #28), “sabun bayi non SLS vs” (PR #34), “harga Moell Face Cream” (PR #40), “harga Gently Baby Rash Cream” (PR #44), “harga Makuku SAP original” (PR #49), “harga Bunda Elia kaldu MPASI original” (PR #55), “harga Bunda Elia fat oil original” (PR #61), “harga Beeme Bee Gentle lotion original” (PR #67), “harga Bunda Elia santan original” (PR #73), “harga Moell body lotion original” (PR #78), “harga Bunda Elia kecap saus original” (PR #84), or “harga saringan MPASI Ceko original” (PR #90). Do not start a lip-balm article until these two P0 drafts exist. Next Wednesday: write Hydra Soft, not another P1.

## Sales friction notes

List only. Do not redesign UI in this run. Verified against `main` 2026-12-27 (catalog 55 SKUs, `lastSynced` 2026-12-27; PDPs shipped 2026-11-14; only merge since last Sunday is schema-parse PR #91). Shop-regression PRs #50/#56/#62/#68/#74/#79/#85/**#92**, skincare QA #64, popok QA #31/#70, peralatan QA #81, bibir QA #87, toko-bayi-bali QA #94, and price sync #71/#76/#82/#88/**#95** remain unmerged.

- 28 of 55 SKUs have `price: 0`. Cards and PDPs correctly show “Cek harga di Shopee”, but there is no on-site IDR for the new MPASI line, Makuku, Bambi, Cussons, Coconi, or Milna/Promina. Product JSON-LD omits `offers.price` when price is 0 (good) but still marks `InStock`. Do not invent a number in copy.
- 25 of 55 curated SKUs still set `shopeeUrl` to `https://shopee.co.id/himoonbabykids` (shop home). That includes priced heroes: Bunda Elia BB Booster Rice, MamyPoko Royal Soft, Beeme lotion / lip balm / bubble wash, Gently Hydra Soft, Moell body lotion, Paseo, saringan MPASI. Only 2 curated SKUs have item URLs (Moell sunscreen `48013199704`, Moell Face Cream `52863165431`). The 28 new rows *do* have `…-i.{shopId}.{itemId}` links. PDP `ShopeeCta href={product.shopeeUrl}` therefore dumps those 25 carts to shop-home even though the on-site PDP now exists.
- 25 curated `itemId` values are still synthetic `100001`–`100025`. PDPs exist now, but they cannot recover a deep Shopee link from a fake itemId.
- `OrderButtons` on cards is Shopee-only (WhatsApp button removed 2026-11-14). `whatsappOrderUrl` in `src/lib/utils.ts` is unused leftover copy: “Saya ingin memesan” + harga + “cara pembayaran”.
- Homepage/how-to-buy copy still equals the two channels: “Pesan via WhatsApp atau Shopee” / “Checkout via WhatsApp atau Shopee”. Category meta: “Pesan via WhatsApp atau Shopee himoonbabykids”. Contact `whatsappText`: “Chat kami untuk tanya produk & pesan.” `indonesiaFaqs` how-to-buy was tightened on `/shop` (“WhatsApp hanya untuk tanya stok”) but homepage values/how-to-buy/hero were not. `llms.ts` WhatsApp note still says “Chat stok dan pesanan.”
- `BlogProductCta` has shop-catalog + WhatsApp only. No orange Shopee checkout on the article CTA (PR #78 / #90 draft the Shopee button on that component — do not rewrite). Related-products subtitle on `main` still says “pesan via WhatsApp atau Shopee”.
- `/shop` intro still says “popok Makuku/MamyPoko” (true) and priced range Rp22.500–Rp123.000 (true for priced rows only). Shop inclusions still hedge “Makuku sesuai stok Shopee” even though Makuku has a live item URL and PDP.
- `brands.json` still logos Mom Uung, Asi Booster, Philips Avent, Safe Baby, Gea Baby, Mustela with no matching SKU. Cussons has 2 catalog rows (wipes + hair lotion). `reviews.json` still attributes rows to Asi Booster / Philips Avent / Mustela with no catalog SKU.
- Newborn guide still tells shoppers to buy skincare “Gently, Mustela, Cussons”. Mustela still has no catalog row.
- ASI booster / Mom Uung is a live blog + `/shop/mpasi` mention with zero catalog row. English `inclusions` on that guide still say “± Rp89,000” on `main`. Do not invent IDR. PR #71/#76/#82/#88/#95 drafted the live-Shopee wording.
- `/blog/makuku-vs-mamypoko` English inclusions still say “Catalog listing ± Rp65,000” while ID/catalog MamyPoko is Rp123.000. The ID hedge “Makuku hanya jika listing Shopee ada” is still stale (live item URL + PDP exist). PR #71/#76/#82/#88/#95 drafted the catalog-true EN line.
- MPASI cluster speakable/price notes still describe a one-SKU Bunda Elia rice + saringan aisle. 21 other `/shop/mpasi` cards (including 4 Bunda Elia item URLs + PDPs; kecap harga is draft PR #84) are invisible to those articles on `main`.
- Two Gogofield cards (`29996024711` and `51519026608`) share the same Shopee listing title (“Gogofield Teri Kremes NON MSG / MPASI Bayi…”). Orange CTAs go to different item IDs; on-site names look duplicated.
- Saringan MPASI (feeding tool, Rp29.500) is still categorized `peralatan-bayi` while MPASI money-page copy talks about it. Harga article is now draft PR #90 (shop-home CTA, same as the PDP).
- Footer shop list on `main` still skips `/shop/perawatan-bibir` (drafted in PR #35/#41/#45/#50/#56/#62/#68/#74/#79/#85/#87/**#92**).
- File `lastSynced` is 2026-12-27. Curated SKU `syncedAt` is still 2026-09-04; new Shopee rows `syncedAt` 2026-10-29. Priced IDR range still Rp22.500–Rp123.000 and matches `PRICE_RANGE_IDR`. Catalog/Shopee wins; do not publish a third number.
- Category H1s still `{label} di toko HiMoon Badung`. `categoryPageHeadings` exists (`Beli MPASI bayi di Bali: kaldu, bubur, dan snack`, etc.) and is unused.
- New PDP titles are raw Shopee/catalog names + “Beli di Shopee”. They are indexable but do not yet carry the commercial modifiers this pass cares about (harga, original, Badung, 6 bulan) except where the product name already includes SPF / brand.
- README still documents dual checkout (“WhatsApp (hijau) dan Shopee (oranye)”) after product cards dropped the WhatsApp button.

## Last run

2026-12-27
