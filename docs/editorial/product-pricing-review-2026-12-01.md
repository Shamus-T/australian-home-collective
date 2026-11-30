# Product pricing review — 1 December 2026

Starting main: b42b6b4ee4a98b2c71c6ab7cb5f8ef04f8eb8a4d. Scope: all 268 catalogue products, manufacturerPrice records, article selling prices, shared card template and rendered/deployed Small Kitchen Appliances shortlist.

## Dormant manufacturer price and actual outage distinction

Only stored manufacturerPrice was Breville Fast Slow GO BPR680BSS, AUD 339, checked 1 November, due 1 December. The kitchen article passes a five-item shortlist including this product; CommercialProductBlock explicitly renders ManufacturerPrice only when !shortlist. Fresh HTTP 200 production HTML on 1 December contained the shortlist, no $339 and no data-manufacturer-price. The record therefore served no reader-visible price placement. Removed the dormant optional record, preserving every shortlist and template condition. Did not relabel or renew a BPR680-family offer; exact BPR680BSS/BPR680BSS2JAN1 versus Sea Salt BPR680SST2JAN1 pricing was not established or needed for removal.

Before correction, local commercial audit failed solely because the Breville price was due for verification. This is a new-build/monitor blocker, not evidence that existing deployed pages were down. Good Guys run 46507331022 failed its offline commercial audit and skipped feed and product checks; issue #14 remained open before this correction. No manual issue closure or monitor/configuration changes.

## Article price review

Removed unrenewed 9 November checkout/delivery examples from:
- /guides/small-kitchen-appliances-what-to-check-before-you-buy/ (Braun MQ30202MBK kit and postcode total).
- /guides/bathroom-essentials-australian-homes/ (Lorraine Lea Cooper Rust towel and postcode total).
- /guides/pet-feeding-station-ideas-for-australian-homes/ (Advwin bundle, refill price and postcode total).
- /guides/pantry-storage-ideas-australian-kitchens/ (Good Buyz/Kitchen Warehouse retailer quotes and freight comparisons, not eligible manufacturer-direct prices).
- /guides/robot-lawn-mower-buying-guide-australia/ (ECOVACS O600 RTK standalone/bundle and postcode totals).

Retained exact model/fit guidance, separate approved retailer links and instructions to check current delivered totals. Restored the policy-required shared card prompt “Check current retailer prices and availability”; no layout, shortlist suppression or retailer destination changed. Budget thresholds and illustrative electricity calculations remain.

Source observations, not new published price promises: official Braun Australia MQ30202MBK Black page exposed AUD 89 and Lorraine Lea Cooper Bath Towel Rust exposed selling price AUD 30, but the former postcode freight/checkout totals were not freshly established. Their retrievals carried older crawl timestamps, so no fresh checkout verification is claimed. Official ECOVACS exact Australian shop page retrieved today shows O600 RTK AUD 999 with Add To Cart and a second O600 option at AUD 1,049, differing from old article quotes; package distinction and postcode checkout totals were not freshly established. Removed the old figures rather than guessing bundle/installed totals. Correct Advwin bundle and refill URLs retrieved, with differing cache dates; no fresh postcode delivery quote established. Initial ECOVACS non-shop and guessed Advwin paths failed; canonical catalogue sources used instead. No affiliate redirects, tagged Amazon links or affiliate account logins opened.

## Separate commission-evidence deadline (unchanged)

15 commission records still validUntil 2026-12-05: Amazon AU 5, The Good Guys 9, ECOVACS direct 1, across 7 exact families (Philips EP5541/20, Philips NA352/00, Kenwood KVL85.004BK, Breville BPR680BSS, Breville LAD208WHT, DeLonghi PACEM82K, ECOVACS O600 RTK; duplicated guide placements retained). Commercial-retailers validation rejects validUntil < today in Brisbane time, so these become blockers at midnight entering 6 December AEST. This is an internal evidence deadline, not proof of campaign/network expiry or deployed-site outage. Commission records, retailer links and workflow settings are outside this review and unchanged.

## Verification scope

Full local production build/audit chain passed after dormant-price removal; repeated for the shared prompt correction. Targeted rendered and independent production checks are required before completion. Check normal push-triggered Good Guys and Beds n Dreams runs on the corrected commit: offline audit, substantive evidence steps and newly generated sanitised artifacts. Beds n Dreams identity-only cloud checks cannot establish stock. Monitoring recovery and site deployment must be reported separately; do not manually close issue #14.
