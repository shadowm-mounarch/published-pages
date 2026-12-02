# GulfBid construction tender acquisition plan

**Decision brief for Mahmoud Sharif Ata · 2 December 2026 · Six GCC countries**

See the [Sharjah Finance and Dubai Holding source findings](gulfbid-bnc-source-findings.html).

Acquire new construction packages and recover existing records in one release covering all six GCC countries, historic notices and authorized private feeds. Use the source-by-source evidence below to build each integration and measure its contribution to open inventory.

## 1. Where GulfBid starts

The earlier count of 194 live construction-related listings includes five UK listings. A read-only rerun against GulfBid found **189 GCC listings with live bidding status, 1,721 past and six unclear**, totaling **1,916**. These are database listings under the previous scope, which includes building maintenance. Source aliases, cross-posting, title classification and purchase cutoffs can change the number a contractor can actually act on. Keep this baseline frozen for comparison.

| Country on the record | Live | All matched listings | First opportunity |
|---|---:|---:|---|
| Saudi Arabia | 87 | 984 | All 87 live results came from Etimad. Measure how many new and amended notices fall outside the scheduled scan. |
| Oman | 85 | 378 | 80 live matches on the central board. Its separately published subcontract packages are the strongest adjacent source found. |
| Qatar | 7 | 127 | Match Ashghal, Monaqasat and KAHRAMAA references. Test incremental coverage at buyer level. |
| UAE | 5 | 197 | Combines both UAE country spellings. Test Abu Dhabi and Sharjah independently of Dubai eSupply. |
| Bahrain | 4 | 214 | Two concrete false negatives already sit in the database. Improve detail classification and document-purchase visibility. |
| Kuwait | 1 | 16 | GulfBid has one row of any kind under the CAPT source name. Official bulletins contain identifiable municipal work packages. |
| **GCC** | **189** | **1,916** | **Saudi Arabia and Oman supply 172 of 189 live matches, or 91%.** |

The original all-country procurement set contained 72,424 records. The total database also contains developer profiles, project news, awards and international records. Determine geography from delivery location, then buyer and official notice. Preserve ambiguous or multi-country works for review. Never infer GCC delivery solely from an international feed or a bidder’s headquarters.

## 2. What counts as growth

**Primary metric:** unique, independently biddable GCC construction packages open today. Show a second number for packages a newly arriving eligible contractor can still enter, after mandatory purchase, registration and site-visit deadlines. Store whether each requirement actually applies. Unknown eligibility deserves its own label. Measure both a daily snapshot and a 28-day average.

| Count in the contractor feed | Store separately | Example of the decision |
|---|---|---|
| Building construction, alterations, demolition, fit-out, rehabilitation, roads, bridges, drainage, utilities, on-site electrical and mechanical installation | Materials-only purchase, cleaning, equipment rental, staffing, standalone design/supervision, general consultancy | A supply-and-install fire system in a building qualifies. A purchase order for fire pumps alone belongs in supply. |
| Physical repairs and recurring specialist building maintenance, with a distinct maintenance filter | Groundskeeping and bundled facilities management with unclear work scope | A lift replacement qualifies. A general cleaning contract at a hospital does not. |
| Public and authorized private requests for priced works, including independently awarded trade packages | Qualification, invitation-only notices without access for the viewer, market soundings, plans, awards, news | A rail-project earthworks RFQ can count. A rail project announcement is a parent record. |

Preserve the earlier broad definition for a comparison series. Show **core works** and **specialist maintenance** separately so acquisition cannot inflate growth by reclassifying ordinary services. Count separately bid lots when the buyer allows separate submissions. Group amendments, extensions, translations and mirror listings under the same opportunity. Preserve parent tenders with linked packages and count only the independently biddable units at a given level.

## 3. Ranked acquisition plays

### 1 · Saudi Etimad — highest existing volume, known collection ceiling

**Evidence.** The scheduled job in `app/api/cron/route.ts` reads two pages of 24, sorts by submission date, skips every existing URL before checking for changes, and stops on a failed request. It stores an upstream date in `scraped_at` when available. The standalone script defaults to 50 pages. That script’s capacity says nothing about what the scheduler actually captured. The central portal covers numerous municipalities and public authorities. Etimad also documents a developer catalogue and subscription process. Availability, cost and reuse terms for the exact tender product require confirmation. [Public search](https://monafasat.etimad.sa/tenders/index) · [Official developer guide](https://portal.etimad.sa/getattachment/ab7ce9b8-00b7-42d3-98f0-5fc444467990/user-manaul-dev-portaluser-manaul-Dev-portal.pdf?disposition=attachment)

**Execution.** Reconcile the last seven run outcomes with the public service. A plain visitor HTTP request from the research machine returned 403. Existing rows establish prior collection, not present runtime access. First test the configured deployment’s normal public route and check the developer catalogue for list, revisions, reference lookup, quotas and redistribution. If access is unavailable, ask the operator for an approved export or subscription and build the Kuwait integration while that is pending. Record unresolved access separately in the release manifest.

With confirmed access, enumerate a whole currently open window and ten business days of publications. Record page cardinality, oldest/newest publication, unique references, gaps versus stored references, deadline changes, and construction share. Run a rolling overlap scan with persisted page/window state, stable source IDs and an independent daily reconciliation of open IDs. Deduplicate moving pages. Revisit open details on a faster schedule near deadline. Separate award enrichment from discovery. Measure additional eligible tenders observed beyond page two before spending on a higher-frequency schedule.

### 2 · Kuwait CAPT — strongest evidence of missing geographic coverage

**Evidence.** A 67-page official CAPT bulletin returned HTTP 200 and contains Kuwait Municipality packages for different governorates, repeated pages for the same notice and explicit deadline revisions. Page 44 lists Jahra facilities renovation and minor construction, tender 30 for the 2024/25 cycle, with a printed closing date of **26 January 2027**. Another page gives a roads/bridges/drainage extension to **1 December 2026**. The date of a clarification meeting is also printed. A latest-amendment check is necessary before publishing the January date as current. [CAPT bulletin, Jahra notice](https://files.capt.gov.kw/media/08ec78fb-39d1-4517-848f-ec0a0550cfc8.pdf#page=44) · [Road works amendment](https://files.capt.gov.kw/media/08ec78fb-39d1-4517-848f-ec0a0550cfc8.pdf#page=15) · [Government directory for CAPT announcements](https://e.gov.kw/sites/kgoEnglish/Pages/Business/EServices.aspx)

**Execution.** Establish a repeatable official bulletin index or licensed issue delivery first. One accessible PDF proves content, not continuous discovery. Pull the latest four issues, inventory links and issue dates, and compare with CAPT, university, oil-company and DGCA records. Split documents at notice headers. Extract authority, reference including fiscal year, governorate, action, close, site visit, publication, document fee, bond and page. Parse text before OCR. Normalize Arabic digits and direction for matching, retain the printed reference for display. Associate pages by reference and authority across issues. Parse “إلى … بدلاً من …” as new and prior dates. Queue ambiguous sequences for visual review. Acceptance fixtures should include the same package on adjacent pages, two similar municipal scopes in different governorates, a design-only procurement and an extension.

### 3 · Oman ESNAD subcontracts — an additional source of trade packages

The production Oman collector reads `viewFlag=NewTenders`, writes only still-open rows, and stops after two closed pages on an approximately sorted list. ESNAD also has a **Sub Contract Tenders** view. Its public page shows separate parent and child numbers, including alterations to a Ministry of Health technical building, alongside equipment hire for the UAE–Oman railway and kitchen supplies. The child’s scope determines whether it qualifies. The web reader returned the actual table. A direct request from this machine encountered a connection error, so scheduled access and pagination remain acceptance tests. [Subcontract list](https://etendering.tenderboard.gov.om/product/publicDash?viewFlag=SubContractTenders) · [Main ESNAD board](https://etendering.tenderboard.gov.om/product/publicDash?CTRL_STRDIRECTION=LTR)

Build a separate adapter and source ID namespace for child packages. Read the child detail, deadline, grade, submission route and local-company restrictions. Preserve parent reference and project name. Check whether Arabic and English views share IDs. Run a full bounded reconciliation against the main board once per week to quantify what the current stopping rule misses. Add historic subcontract pages in a separate resumable job after current coverage is complete. For Nama Water, capture bid-document purchase and submission separately. A real network construction notice exposes both dates, eligibility, attachments and evaluation status. [Nama Water example](https://nws.nama.om/en-us/Supplier-Hub/Tenders/Tenders-Details?api=N&id=300000120298423)

### 4 · Bahrain — immediate recovery from details already available

GulfBid row **87210**, reference **585/2026/BTB**, is titled “Multipurpose Support Facility in Salmaniya Medical Complex.” The buyer’s description explicitly seeks renovation and conversion work. GulfBid already has the correct December 30 deadline, yet the earlier classification missed it. The notice gives **December 5** as the purchase cutoff. Row **87480**, reference **597/2026/BTB**, is a mosque HVAC replacement and upgrade that the earlier match also missed. Both are excellent permanent regression cases. [Hospital tender and eligibility](https://www.tenderboard.gov.bh/TenderDetails/?id=585%2F2026%2FBTB+%28GH%2F274%2F2026%29) · [Status dashboard](https://etendering.tenderboard.gov.bh/Tenders/publicDash)

Reconcile all currently published BTB references before pulling more archives. Include full procuring-body descriptions, qualifications and meaningful category text. Alias the central board’s interfaces by BTB/PA reference. Compare buyer status, deadline and document purchase cutoff. Treat “to be opened” as a bid-opening event after submission when the source corroborates that status. Track closing and cancellation changes separately. Measure additional matches among the published set by manual scope review.

### 5 · UAE — Abu Dhabi, Sharjah and targeted Dubai buyers

Abu Dhabi’s public board indexed a health-sciences college renovation under RFQ **834205002520**, an example of the right scope. The current list HTML returned 200 with a client-rendered shell. Its published JavaScript uses a form POST, offset, limit, category and entity filters, and a JSON `TenderList`. The public list POST timed out from this machine. The RFQ illustrates coverage potential. Its present availability is unverified. [Public board](https://supplier.adgpg.gov.ae/pages/tender-list.html) · [Board request and paging logic](https://supplier.adgpg.gov.ae/assets/js/page.tenderlist.js) · [Public service routes](https://supplier.adgpg.gov.ae/assets/js/common.store.js)

Validate the public list from the intended runtime. Confirm ten returned IDs, page two novelty, detail links, and whether amended RFQs such as suffix “-2” represent a revision or a separately priced package. Start with an unfiltered control page and buyer subsets for municipalities, transport, education, health and infrastructure. Confirm scope using details. If the service is unavailable, seek the official notification/export route. A 200 response containing an empty application shell is an incomplete run.

Sharjah Finance publishes current and past opportunities through its own procurement portal. Inspect the public opportunities table, sample actual notices, then test reuse of the Dubai eSupply list/detail adapter with host-specific identifiers. Dubai RTA publishes a bids announcement route that includes planned and public tenders. Reconcile those references against eSupply before adding another collector. EtihadWE has separate tenders, prequalification and approved suppliers sections. Rank it by recent works per week after a sample. [Sharjah Finance](https://eprocurement-sfd.uae.app.jaggaer.com/) · [Dubai RTA](https://www.rta.ae/wps/portal/rta/ae/home/about-rta/contractors-suppliers?lang=en) · [EtihadWE procurement](https://etihadwe.ae/en/TenderAndRegistration/Pages/supplychain.aspx) · [UAE government procurement directory](https://u.ae/en/information-and-services/business/public-private-people-partnership/ppp/government-tendering-and-awarding)

### 6 · Qatar — make buyer-level sources improve both coverage and accuracy

KAHRAMAA notice **GTC/1291/2025** explicitly gives Monaqasat number **115/2026** for substation civil replacement and maintenance. The page says “Open” but gives a February 2026 closing date. Use it as a deduplication and stale-status test. Ashghal separately lists general tenders, electronic tenders, qualifications, awards and future projects. GulfBid’s schedule currently runs Ashghal weekly and Monaqasat daily. Compare consecutive weekday snapshots to see whether daily Ashghal collection would recover meaningful lead time. [KAHRAMAA notice](https://www.km.qa/Business/Pages/TenderDetails.aspx?ItemId=2163) · [KAHRAMAA tender list](https://www.km.qa/Business/Pages/Tenders.aspx) · [Ashghal procurement navigation](https://www.ashghal.gov.qa/en/pages/default.aspx)

Reconcile 30 recent buyer references or all available if fewer. Join on buyer and either published reference. Extract scope, bond, buyer grade and purchase deadline from the richest official copy. Publish a new opportunity only when independent bidding or a distinct reference is supported. Record how often buyer discovery leads the central portal. Early discovery and extra eligibility detail are valuable even at high source overlap.

### 7 · Private construction — build distribution relationships for sustained growth

Saudi Contractors Authority’s Muqawil Projects Platform is expressly designed for owners to seek contractor offers. Its headline mixes projects and job opportunities, and service conditions refer to membership or national sign-on. Asteco describes supplier registration and invitation-based procurement. Aramco describes qualification for contractor bid slates. These are practical partnership targets with different access models. Their marketing and registration counts cannot support a live-volume forecast. [Muqawil Projects](https://www.muqawil.org/en/market) · [Asteco procurement](https://pp.asteco.com/en/procurement) · [Aramco construction opportunities](https://www.aramco.com/en/what-we-do/suppliers/contracting-opportunities/project-management)

Target ten organizations including four general contractors from recent verifiable awards, three developers or asset managers, and three specialist EPC or facilities buyers. Select for recurring work in two or more trades, named procurement ownership, and ability to authorize syndication. Offer a standardized weekly package template or forwarded procurement digest. Ask for a 30-day sample with package ID, trade, jurisdiction, closing and purchase dates, participation rules, application URL, permission to display, audience restrictions, and withdrawal channel. Use an existing application link so the buyer keeps its process. Start with three willing partners. Report actual participating buyers, packages per active partner, expiry, subscriber eligibility and incremental yield. Exclude publicity-only submissions from partners that only send project publicity.

For prospects found in award news, use the prime contract as a lead. Create a subscriber-visible tender only after the buyer issues an actionable invitation. Limit private items to the permitted audience, propagate withdrawal, and omit confidential bid documents from public search. For licensed aggregators, request a dated 30-day reference-level sample and rights to show the proposed fields before discussing a subscription.

## 4. Recover missed construction work inside GulfBid

A second read-only pass found **139 additional live candidates** outside the earlier rule using broader Arabic/English infrastructure and building-services terms. Oman’s central board supplied 74, Etimad 41 and other sources 24. In a deterministic 30-title spot-check, the results included fire protection installation, wiring and water-line rehabilitation, streetlight replacement, office rental, cleaning and an event. Another confirmed miss, Salmaniya, surfaced via its official description. Adding 139 to the live total would materially overstate growth.

1. Evaluate the entire current GCC procurement set, including apparently unrelated categories. Prioritize the 139 candidates and Bahrain’s published notices for immediate review. Check descriptions and publicly reusable scope excerpts for vague titles. Sample the rejected remainder by language and buyer to estimate missed works.
2. Normalize Arabic hamza and ya variants, diacritics, tatweel, numerals and whitespace **for search only**. Keep the original source text. Identify action + physical asset: تمديد شبكات الصرف, إحلال وحدات التكييف, إعادة تأهيل مبنى, replacement of switchgear at a substation. Include transport, utilities, civil, MEP, fire systems, fit-out and rehabilitation. Treat standalone terms such as تنفيذ, تطوير, شبكات, building and contracting as ambiguous.
3. Resolve the purchased action from the sentence. “تنفيذ ملتقى” is an event. “تنظيف مبنى” buys cleaning. “استئجار مبنى” is a lease. “توريد وتركيب واختبار نظام إنذار حريق لمبنى” buys installed works. A software platform named after a building stays in IT. Use the original Arabic for evidence when a translation disagrees.
4. Output scope, trade, procurement stage, confidence, short supporting excerpt, classifier version and reason. Rules handle obvious cases. Use model review only for ambiguous cases, with quality and cost measured by source. Default unclear scopes to review. Refresh classifications when evidence changes.
5. Build a held-out set of at least 300 records stratified by six countries, language, apparent positives, ambiguous notices and rejected candidates. Include the known Bahrain examples and tender-shaped news as regression cases outside the holdout. Two independent labels for disagreements. Proposed acceptance: at least 95% precision on published works and 85% recall on the manually labeled set. Publish counts and uncertainty by stratum and report weighted estimates when sampling disproportionately.

## 5. Engineering handoff for one complete release

Deliver the public adapters, private intake, live and historical collection, classifier, identity, revisions, contractor-facing surfaces and reporting together. Every source has a named owner, authoritative evidence, measured coverage and a tested recovery path. The release manifest includes access verification, bilingual review, cross-source deduplication, privacy tests, replay results, publisher cutoffs and the deployment rollback procedure.

**Storage and identity.** Keep the public tender ID stable for existing saved searches and watchlists. Add a source-notice table keyed by source and native notice ID, a mapping to canonical tender/package, and an append-only observation of meaningful changes. Record buyer, raw/normalized refs, tender cycle, parent, lot, language, original URL, document page, publication/first-seen/last-seen timestamps, purchase and submission cutoffs with time zone and precision, status, stage, evidence/rights and audience. Index source ID, canonical ID, country/status/deadline, and buyer/ref/year. Keep full source snapshots only where permitted. Record hashes for change detection. Existing title/source uniqueness must be migrated after caller audit, old-row mapping and backfill, or it will silently discard unrelated same-title notices.

**Matching.** Exact source ID first. Explicit cross-reference next. Then normalized buyer + country + tender reference + year + lot. Fuzzy titles, date proximity and similar descriptions only nominate candidates for review. Similar titles in two governorates may be two contracts. Arabic and English mirrors with the same official ref generally describe one. Store merge provenance, allow reversals, and preserve the prior public link.

**Scheduling.** Keep existing Vercel routes and shared parser utilities where they fit. Give source runs a lease, bounded batches, durable checkpoints, a lookback and a separate archive queue. Start daily for each validated portal, test four checks/day only for high-change sources with permission and measured lead-time benefit. Hash documents, use conditional fetch where supported, throttle per host and honor backoff. A successful empty list requires a recognizable empty state. Partial pagination should flag the run incomplete and preserve prior live records. Retire availability only from explicit status, elapsed verified cutoff, or validated complete reconciliations. Do not auto-close from one disappearance.

**Product and permissions.** Use existing tender search, detail and watchlist surfaces. Add filters for core works, specialist maintenance, trade, country, bid readiness and stage. List the buyer, scope, nearest participation cutoff, submission deadline, source link and last check. Apply tenant or partner visibility on every search, detail, alert and export. Keep extraction workers read-only toward external procurement portals. Keep credentials out of source snapshots, URLs and logs. Validate downloaded document origin, content type and size, isolate PDF processing and use a retention limit.

**Operations and rollback.** Track requests, complete pages, HTTP status, source-reported totals, actual distinct IDs, duplicate rate, stage transitions, rejected construction candidates, review backlog, last full reconciliation and cost. Alert after two expected runs without a complete scan, a material ID-count drop against the comparable weekday, or a spike in unknown dates. Validate all adapters in staging, reconcile their output and activate the complete build with one cutover. Roll back with a source flag and rebuild derived classifications from versioned evidence. Keep source IDs and prior records intact. Run ingestion/replay checks locally or approved non-GitHub infrastructure. No GitHub CI is required.

## 6. How much growth would count as “a lot”?

**A useful first target is 500 concurrently open GCC works packages**, about 2.65× the 189-listing baseline before deduplication. Treat **1,000** as a second investment decision. The market volume and access rights to support either are unverified. A one-day backfill spike cannot establish sustainable supply.

| Additional concurrent stock sought | 14 useful open days at discovery | 21 days | 30 days |
|---|---:|---:|---:|
| +311 to reach 500 | 22.2 new/day | 14.8/day | 10.4/day |
| +811 to reach 1,000 | 57.9 new/day | 38.6/day | 27.0/day |

These are steady-state planning scenarios, assuming the existing baseline is sustained. Divide additional desired stock by the mean remaining actionable days at discovery. Revise the baseline after canonical deduplication and precision review. Measure actual days until the earlier applicable cutoff. Compute the sum of eligible open package-days over the observation window to avoid double-counting packages found by several sources.

**Coverage scorecard, one row per source:** official notices inspected; works confirmed; new to GulfBid; missed by existing classifier; duplicate mirrors; independent packages; previously unknown but already expired; eligible and open; days remaining; percentage with traceable bid route; collection and review cost. Credit existing matches with better details separately. Compare each source against the union of sources already selected. Do not add each source’s standalone yield.

**Economics.** For each adapter, estimate build hours × internal hourly cost, monthly maintenance hours, feed fee, hosting, OCR/model calls and review minutes. Divide recurring cost plus build cost amortized over six months by verified incremental actionable packages/month. As a planning illustration, 12 build hours and 2 maintenance hours/month at $50/hour give $200/month before infrastructure. That is $4 per package at 50 incremental packages/month and $40 at five. These are illustrative inputs, not supplier prices. Compare against gross margin and demonstrated subscriber demand by trade. Promote a low-volume source when it fills a valuable geographic gap and buyer engagement supports it.

**Historical target.** Backfill in resumable 90-day increments alongside live polling. Record completeness by source, year, quarter and status; store legacy awards against the original notice. Publish an archive counter independently of the open counter. Extend a window when last quarter’s new historical references per engineering hour justify it. Use the archive to identify recurring issuers and primes that subsequently issue trade packages. This helps the private acquisition program without turning an award into an open bid.

**Decision if the public market falls short.** If two weeks of measured overlap-adjusted throughput cannot support 500 concurrent packages, calibrate using a full 28-day cycle and seasonal variation. Put the next investment into independently bid subcontracts, authorized buyer distribution and faster discovery that preserves more bid days. An inventory target is useful only while a contractor can open the source and still act on the opportunity.

## Appendix · Reproduce the starting count

Run this read-only query against the tender table. It freezes the evaluation clock. Subsequent imports, corrections or source withdrawals can change a historical rerun. The baseline intentionally preserves the previous classification rule. Use the new reviewed taxonomy for the comparison series.

```sql
with procurement AS (
  SELECT *, concat_ws(' ',title,title_en,title_ar) t
  FROM tenders WHERE source IN ('Ashghal','Bahrain Tender Board','DEWA','Dubai eSupply','GlobalTenders','Kuwait DGCA','Kuwait Oil Company','Kuwait University','Monaqasat (Qatar)','Nama Electricity Distribution','Nama Water Services','OCDS Standard Feed','OQ Tawreed','Oman Tender Board','Royal Oman Police','TenderDetail','TenderNews','TenderNews (Saudi Arabia)','TenderTiger','Tenders Electronic Daily','TendersInfo','UAE MoF Procurement Platform','UAE University','UN Global Marketplace','capt.gov.kw','qatarenergy.qa','tenderboard.gov.bh','tenders.etimad.sa')),
matches AS (
  SELECT *, CASE
    WHEN ocds_status in ('complete','cancelled','unsuccessful','withdrawn') or description ~* '^Portal status: (Opened / under evaluation|Awaiting opening|Closed|Awarded|Cancelled)' or nullif(trim(winner_company),'') is not null or nullif(trim(award_date),'') is not null THEN 'Past'
    WHEN nullif(trim(deadline),'')::timestamptz < timestamptz '2026-12-02 14:06:35+00' THEN 'Past'
    WHEN ocds_status in ('planning','planned') then 'Unknown' when nullif(trim(deadline),'')::timestamptz>=timestamptz '2026-12-02 14:06:35+00' then 'Live' else 'Unknown' END st
  FROM procurement
  WHERE project_type='Construction & Contracting'
    OR lower(trim(category)) in ('works','construction','civil works','building construction')
    OR category ~ '(مقاولات|المقاولات|تشييد|صيانة الطرق)'
    OR ((t ~* '(civil works|civil and structural|civil & structural|construction of|building construction|construction works|roadworks|road works|resurfac|asphalt|paving works|earthworks|excavation works|demolition|fit[ -]out|refurbishment|renovation|waterproofing|landscaping works|drainage works|sewer(age)? (works|network construction)|road (maintenance|repair|rehabilitation)|bridge (repair|rehabilitation)|building maintenance|إنشاء|انشاء|تشييد|ترميم|سفلت|أعمال الرصف|اعمال الرصف|أعمال مدنية|اعمال مدنية|أعمال إنشائية|أعمال انشائية|اعمال انشائية|صيانة الطرق|صيانة المباني|هدم المباني|توسعة مبنى|تأهيل مبنى|تأهيل المباني)' and t !~* '(capacity building|construction of (a )?(database|website|platform)|إنشاء (منصة|قاعدة بيانات|موقع إلكتروني|حساب)|توريد (خلطة|مادة))')))
SELECT country, st, count(*) AS listings
FROM matches
WHERE country IN ('Saudi Arabia','Oman','Qatar','Bahrain','Kuwait','UAE','United Arab Emirates')
GROUP BY country, st
ORDER BY country, st;
```
