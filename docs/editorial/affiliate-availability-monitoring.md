# Affiliate availability monitoring

Latest maintenance: [5 November destination and availability follow-up](availability-repair-2026-11-05.md).

## Beds n Dreams — added 3 November 2026

The approved Beds n Dreams campaign has a separate four-hour **identity-only** clean-page workflow, `monitor-beds-n-dreams-availability.yml`. It selects approved offers from the catalogue and deduplicates identical exact-variant destinations. The initial three variants are Orlando Queen Firm, Capri Natural bedside and Brooklyn bedside. Stock is checked by the existing daily local availability follow-up, with `node scripts/monitor-offer-availability.mjs --merchant="Beds n Dreams" --previous=tmp/availability-monitor/beds-n-dreams-previous.json --output=tmp/availability-monitor/beds-n-dreams.json`. Preserve the previous valid report, retain dated copies and verify fresh complete coverage. The local launch check found all three available in the anonymous Queensland context; that is not postcode or nationwide stock assurance.

The stock parser requires matching selected variant, offer and visible delivery text in a recognised Australian region. InStock schema alone cannot clear an unavailable regional offer. The initial GitHub artifact exposed region OR (not an Australian state), so its original available counts are invalid for Australian stock. The corrected cloud workflow returns identity-verified with stockCoverage unverified, never available. The daily local sweep handles stock; foreign regions fail closed. Delays, mismatched identity, redirects and access failures remain review items. No retailer scripts, cookies, affiliate redirects or cart actions are used. The Partnerize product feed was Not Processed and returned 404 at launch; it is not monitored feed coverage. Sanitised reports and one owned `beds-n-dreams` issue cover cloud destination/identity faults. See `beds-n-dreams-launch-2026-11-03.md` for evidence.

Implemented 24 October 2026. This replaces the expired manual supplier-order exceptions; it does not change affiliate link destinations or image assets.

## 21 November temporary stock loss

The fresh local Amazon sweep covered all 86 approved unique offers at run start: 71 available, 12 low-stock, two unverified and one unavailable. A separate exact-ASIN check confirmed that the Philips AC1715/70 (B0BCHWLXW5) is temporarily out of stock. Its offer is paused, its pollen-and-dust guide comparison is labelled as a specification reference, and the medium-room coverage gap is recorded. The existing lower-CADR Levoit and Breville options are not presented as equivalent replacements. Images, approved retailer artwork and retained destination records are unchanged. The active Amazon selection is now 85; the original 86-offer evidence is preserved. Re-enabling the Philips offer requires a fresh exact-product availability check.

The vidaXL 90L box and Giselle Solene Queen retained exact identities but lacked clear availability text on both checks. Their status remains unverified, not confirmed withdrawn. All six Beds n Dreams variants were checked in the anonymous Queensland context: five available and the already-disclosed Brooklyn bedside unavailable. These are not nationwide or postcode-specific guarantees.

Good Guys run 44828658230 completed its substantive steps and checked all 63 feed/page offers: 60 available and three supplier-order, with no unresolved faults. The Westinghouse WRC904SD, GOAT O600 RTK and Instant Duo Plus 8L retain their supplier-order advice. Beds cloud run 44779218455 verified all six identities only; stock came from the fresh local Australian-region sweep. Sanitised artifact hashes and current-catalogue URL selections were verified. Evidence: `tmp/availability-2026-11-21/`, including preserved prior reports, fresh sweeps, independent rechecks, named cloud steps, artifacts and publication checks. No affiliate or analytics requests were generated.

## Coverage and cadence

- Good Guys: every four hours, all approved primary and additional retailer offers. Check the authenticated product feed and clean exact-product purchase pages. As of 26 October the catalogue contains 55 distinct active offers, including the freshly researched Tefal B4850217 pan. C2780483 was already monitored; its new kitchen placement does not add a second unique offer. The monitor derives coverage from the current catalogue; no fixed SKU list needs updating.
- Amazon Australia: daily at 09:00 Australia/Brisbane through the local AHC affiliate availability follow-up, all currently approved ASINs, including additional retailer offers. As of 27 October, the catalogue selects 90 distinct offers after the AirFrame Max 21m addition; this count is not a fresh whole-catalogue stock result. Check primary ASIN, title, availability text and order control without activating it. This requires Shane's computer/Codex to be available; a missed or blocked run is a coverage gap, not a stock confirmation.
- GitHub checks Amazon link structure offline daily at 06:30 Brisbane. The first cloud stock run was challenged on 76 listings and gave different availability on two; the cloud requests have been removed. Its green offline result must never be presented as a stock check. No proxies, CAPTCHA bypass or browser impersonation are used.
- Both GitHub workflows run on relevant main-branch changes and manual dispatch. Catalogue additions are selected automatically; no fixed shortlist to become stale.
- Both workflows run the offline commercial audit for approved affiliate IDs, destinations and catalogue validation. They do not exercise commission redirects: redirect operation and actual merchant attribution cannot be proved without producing a referral.

## Meaning of results

Available, low-stock and supplier-order/delayed-dispatch are separate observations. Availability reflects the retailer's anonymous delivery context, not nationwide or postcode-specific stock. Low-stock and delayed dispatch stay visible in each report. Explicit unavailable status or HTTP 404/410, identity changes, redirects, bot challenges, missing evidence and network failures require attention. A challenge or unknown status never counts as available or as confirmed out of stock.

### Amazon delivery-region safeguard — 23 November 2026

Anonymous Amazon Australia requests returned a United States delivery destination while the exact-product purchase sections said temporarily out of stock. Beds n Dreams also returned region CA. These observations do not establish Australian stock loss. The Amazon parser now records the visible delivery region and requires an explicit Australian destination before classifying stock, low stock, supplier orders or unavailability. Missing or unrecognised regions return unverified, even when an exact ASIN and order control are present. Recognised text currently includes Australia, an Australian state/territory abbreviation with postcode, or a capital city with postcode; other Australian locality formats remain conservatively unverified pending evidence. No region is changed or spoofed, and no cookies are supplied.

Regression checks cover overseas and missing regions against both in-stock and out-of-stock text, plus recognised Australian destinations. No offers were paused or restored from foreign-region responses, and the dated Scanpan warning from 22 November remains historical evidence rather than a current availability claim. Today's diagnostic and fresh reports are retained in `tmp/availability-2026-11-23/`. The earlier parser's partial run is superseded for stock interpretation, not erased. Amazon cloud monitoring remains offline link validation only; Beds cloud identity checks still do not establish local stock.

Good Guys feed Stock=No remains in the raw report. It is explained only by a fresh matching-model purchase page accepting supplier orders in the same execution. A missing feed row, wrong campaign, invalid price/currency, identity change or failed page check cannot be waived this way. No indefinitely renewed manual exception is used.

Previous listing titles remain the comparison baseline across failures and changes. A changed title requires review; repeated runs do not silently accept the new identity. After a verified legitimate identity change, explicitly refresh the relevant cached baseline with documented evidence.

## Response to problems

Each Good Guys execution saves a sanitised report artifact and summary. Failures open or update one owned GitHub issue, with product names and clean URLs. Unchanged faults do not generate repeated comments; a fully successful subsequent check closes the issue. Missing reports are monitoring failures, not a pass. Amazon's daily local follow-up saves its current report and previous comparison at `tmp/availability-monitor/amazon.json` and `amazon-previous.json`, investigates faults and reports meaningful changes in this chat.

Investigate reported faults against a clean direct listing. Pause a confirmed withdrawn offer and correct affected article wording/coverage; do not disable links solely because an automated request was blocked. Do not substitute another model without proper suitability research. Keep low-stock offers under observation and disclose a material wait where it affects suitability. Do not promise delivery.

## Click integrity

`scripts/research-url.mjs` decodes approved destinations offline. `fetchProduct` accepts canonical clean retailer product URLs only, strips no query at fetch time, follows no redirects, sends no cookies or Referer, and executes no JavaScript, analytics, image or cart requests. Tests exercise rejection of tagged URLs, redirects, ASIN mismatches, hidden unrelated stock text and invalid feed exceptions. This prevents the monitor from generating affiliate referrals; retailer server access logs can still record the anonymous page request.

AHC browser QA must use `?ahc_internal=1` with analytics and merchant requests blocked. Never test a shopping button by clicking through. No historical merchant clicks are subtracted because of this repair.

## Initial findings

24 October clean-page sweep: 128 offers, 113 available, 10 low-stock, four orderable with delayed dispatch/supplier ordering, one withdrawn. All 78 Amazon ASINs were orderable at that observation; this does not guarantee later availability.

- De'Longhi TRRS0715EG: exact Good Guys page says NOT AVAILABLE / no longer available. Buying option paused; heater guide revised; oil-column replacement remains an explicitly recorded research gap.
- GOAT O600 RTK: supplier-order purchase option remains present. Existing delivery caveat retained, warranty unchanged. Fresh page validation replaces the expired exception.
- Instant Duo Plus 8L: also supplier-order on its purchase page; existing caveat retained.
- Cowdroy repair patches: Amazon dispatch stated 2–4 weeks. Updated the product drawback to flag unsuitability for an urgent repair.
- Keter Borneo: Amazon dispatch stated 6–7 days. Updated both article placements with the dated dispatch caveat.

Local evidence: `tmp/availability-2026-10-24/requests.json`, numbered raw HTML, and `all.json`. Images were not downloaded or modified. Scheduled-run verification is required separately from this local sweep.

## Deployment and actual execution verification

Commit `781cdf2` passed the full local build, GitHub build/audits and Cloudflare deployment. The five affected live pages were checked with internal/no-cache requests: withdrawn heater shopping link absent, corrected heater copy present, both Keter placements and Cowdroy dispatch caveats present, GOAT supplier-order caveat retained.

[Good Guys run 40030935129](https://github.com/Shamus-T/australian-home-collective/actions/runs/40030935129) substantively checked 49 feed offers and 49 clean pages: 47 available, two supplier-order, zero unresolved faults. Raw feed Stock=No for GOAT is preserved and reconciled against its fresh exact-model supplier-order purchase page.

[Initial Amazon cloud run 40030935087](https://github.com/Shamus-T/australian-home-collective/actions/runs/40030935087) failed honestly: 76 challenged pages and two different availability results from the cloud delivery context. This is not evidence of 78 unavailable products. That cloud stock fetch has been removed; the named daily local follow-up performs fresh checks instead. The GitHub workflow name now explicitly says offline, and its summary states that it does not verify stock.

## 30 October availability repair

A fresh local sweep checked all 90 then-approved Amazon offers. The SimpleHouseware expandable under-sink shelf (ASIN B081K723P2) returned HTTP 404, confirmed by a separate clean request. Its three bathroom, laundry-tub and kitchen placements were paused; the remaining approved buying options were retained and the expandable-shelf coverage gaps recorded explicitly. This establishes that the listed destination is unavailable, not that the product is discontinued. No replacement model was added.

The other 89 Amazon offers were orderable in the observed anonymous delivery context: 77 available, ten low-stock and two with dispatch delays. Keter Borneo changed from 6–7 to 3–4 day dispatch; both dated reader notes were updated. The L.T. Williams airer still showed 1–3 weeks, with its existing reader warning retained. Images and approved retailer artwork were preserved. No affiliate links were requested.

Evidence: `tmp/availability-2026-10-30/amazon.json`, `simplehouseware-recheck.json`, `review.json` and the local/live verification reports. The sweep predates the catalogue pause; ongoing selection is now 89 approved unique Amazon offers. The original 90-offer report is retained without rewriting its coverage or fault history.

## 31 October Fujitsu destination repair

The scheduled Good Guys run 41097390114 matched 53 of 55 feed offers and reported redirects for the two approved Fujitsu NXT split systems. Clean requests confirmed HTTP 301 responses from the old addresses. The proposed same-retailer canonical addresses were validated offline and requested separately without following redirects. Both pages returned HTTP 200, InStock metadata and ordering controls with the original exact models and SKUs: SET-ASTG09KMTC-NXT / 50087940 and SET-ASTH18KMTD-NXT / 50087945.

Five catalogue placements across the air-conditioning, home-heating and air-conditioner-format guides now use these canonical destinations inside the existing approved Partnerize campaign and creative. No model substitution, product-image change or commission-click test was made. Previous source records remain dated historical evidence. The old failure artifact is retained separately from the post-repair monitor results in `tmp/availability-2026-10-31/`.

The commercial audit now accepts exact-destination seller evidence dated on or after the full product review, while still rejecting future dates and retaining the original research-date, stock-evidence and review-expiry checks. This permits address maintenance without falsely redating specifications, safety checks or warranty research. Regression coverage checks later, stale and future seller-evidence dates. The broader product review and seasonal audit rules are unchanged.

The fresh 31 October Amazon sweep covered all 89 approved ASINs: 75 available, 11 low-stock, two delayed-dispatch and one unverified. The vidaXL 90L box (B07TC6PHJC) retained its exact ASIN/title but showed no primary availability statement; a separate clean recheck showed the same, with buying-options wording and no featured offer. It remains enabled because this is not proof of withdrawal. Its availability is unverified; no offer-list, cart, merchant-cookie or script interaction was used.

## 1 November monitoring and dispatch repair

The fresh local Amazon sweep checked all 89 currently approved offers after this run started, with exact catalogue URL coverage: 76 available, ten low-stock, two delayed-dispatch and one unchanged unverified listing. The L.T. Williams airer changed from 1–3 to 2–4 weeks dispatch, independently confirmed on its clean exact-ASIN page. The card and laundry-drying article now state the longer wait. The existing AirFrame alternative showed an in-stock offer, without a postcode-specific arrival confirmation. No replacement, image or affiliate destination was changed.

Good Guys scheduled run 41250108895 stopped before collecting feed/page evidence because an optional Breville manufacturer price reached its verification deadline. Removed that unverified price rather than extending its date. Post-repair run 41250744007 successfully executed the feed check, clean-page reconciliation, issue management and sanitised artifact steps: 55 of 55 offers, 53 available, two supplier-order, zero unresolved faults. The artifact SHA256 was verified and owned issue #3 closed. The Instant Duo Plus 8L supplier-order notice had returned; its reader summary again makes that condition explicit. GOAT's existing supplier-order advice remains applicable.

Evidence: `tmp/availability-2026-11-01/` contains prior/current Amazon reports, run-start and coverage validation, independent airer evidence, the failed and recovered Good Guys runs, verified artifact, removed price record, and local/live page checks. Availability remains an anonymous retailer observation, not nationwide stock, delivery assurance or commission attribution. No affiliate redirects were requested.

## 3 November stock and dispatch repair

The fresh local sweep covered all 89 approved Amazon offers at run start: 75 available, eleven low-stock, two delayed-dispatch and one unavailable. The KitchenAid KSM195 white offer (B0FD93C954) explicitly said currently unavailable, independently confirmed on its clean exact-ASIN page. Its buying option was paused and the medium-bowl mixer coverage gap recorded; the remaining Kenwood XL is explicitly described as a larger-batch option, not a compact substitute. No replacement model or image change was made. The active Amazon selection is now 88; the original 89-offer sweep is retained unchanged.

The L.T. Williams airer dispatch estimate increased from 2–4 to 2–5 weeks, confirmed separately. The dated card and article warnings were updated. The existing AirFrame offer remained in stock in the sweep, without postcode delivery verification. Other low-stock and dispatch observations remain watch items.

Good Guys run 41523485157 completed all substantive named steps and matched 57/57 offers. Its verified sanitised artifact reported 55 available and the same two supplier-order offers, with no unresolved faults; owned issue #3 remained closed. Evidence: `tmp/availability-2026-11-03/`, including fresh timestamps, exact catalogue coverage, independent rechecks and local/live verification. No affiliate referrals were generated.

## 6 November airer and monitoring repair

Two independent clean checks of Amazon ASIN B0FJ7ZMN4H showed the exact L.T. Williams black airer with an explicit unavailable notice and no ordering control. Its buying link was paused. The guide now directs readers to the existing AirFrame Max and Brabantia HangOn options, both observed in stock. The complete run covered the 88 approved Amazon offers at its start. The catalogue contains 87 after the pause. A network failure on the Glocusent reading light cleared on a separate exact-ASIN check. The Sterilite backorder and unverified Traderight listing retain their dated notices. All six Beds n Dreams variants showed stock in the anonymous Queensland context.

Good Guys run 42090622817 and Beds n Dreams run 42118616748 stopped before collecting evidence when retailer commission records for five dual-retailer products reached their review deadline. No sanitised stock or identity reports were produced by those runs. The signed-in Partnerize Good Guys campaign showed the active small kitchen appliances rate of 2.5%, heating and cooling rate of 3.5%, and the online sale, brand and supplier-shipping exclusions. The five models were checked against these terms. Amazon Australia's standard schedule showed 10% for the applicable Home and Kitchen categories. Each exact listing's category was checked against its product information. Only commission evidence was renewed using 5 December as the next editorial deadline. The campaign, eligibility checks and retailer ordering rules are preserved.

Run-start evidence, preserved prior reports, full sweeps, separate rechecks, cloud monitor evidence and publication checks are stored under `tmp/availability-2026-11-06/`.

## 24 November KitchenAid exact-destination withdrawal

Good Guys run 45249954161 checked all 63 selected offers and found the KSM195 Porcelain White destination missing from the feed and returning HTTP 301. A separate clean anonymous request confirmed that its Location points to the general stand-mixer category. No redirect was followed. The exact-product buying option is paused and the small-kitchen-appliance guide records its medium-bowl mixer gap; the remaining Kenwood XL is explicitly a larger-batch option. Existing destination records, images and approved retailer artwork are preserved. This is not a claim of nationwide stock loss or discontinuation. Re-enabling requires a verified exact-product destination and availability. The active Good Guys selection is now 62; the original 63-offer report remains evidence. See `tmp/availability-2026-11-24/`.

## 29 November Capri Natural regional stock change

The complete local Beds n Dreams sweep and an independent clean request both returned Out of Stock for Capri Natural bedside variant 43488987086941 in Queensland. The three bedside/bedroom guide placements now carry a dated regional warning, including removal of the earlier available claim. Brooklyn remains unavailable for Queensland. Neither result establishes nationwide withdrawal or a restock date, so approved exact-variant destinations remain available for readers to check their own postcode; no replacement was added. Historical specifications, commission evidence, product images and approved retailer artwork are unchanged. Evidence: `tmp/availability-2026-11-29/beds-n-dreams.json` and `capri-recheck.json`.
