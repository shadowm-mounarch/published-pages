# GulfBid Home and first-run onboarding

A supplier signs up to find work. Within a minute, they should be able to point at one Home card and say, “We sell that, we cover that market, and I know what to do next.” This is a proposed product design for GulfBid. All opportunity examples below are illustrative.

## The experience in one minute

Imagine a Riyadh chiller supplier. On the first screen they choose **Supply products or equipment**, then **Chillers**. On the second they choose **Saudi Arabia** and tap **Show my opportunities**. Home leads with a hospital chiller replacement, shows the scope phrase that earned the match, and offers **View tender**. The same person can also discover a verified contract award when it identifies a contractor they could approach. A design consultant covering the same country would see design appointments earlier in the project cycle.

Start with three pieces of information: how the user participates in projects, what they offer, and where they want work. Ask for all three across two screens. Let people browse immediately, change any answer, or keep a field broad. The target is under 45 seconds on mobile. Validate that target in testing.

## Where setup belongs

Today GulfBid uses email and password, sends authenticated users from Login to Tenders, and gives Home the three most recently scraped records with future deadlines plus the three closest upcoming deadlines. Saved searches already describe interests, and the watchlist captures deliberate choices. The intended change is a small setup panel inside Home, available later through **Edit Home preferences**. Keep the existing navigation.

| Arrival | Proposed behavior |
| --- | --- |
| New account, normal signup | After successful authentication, open localized Home with step one in focus. Signing up stays a single email/password form. |
| User originally opened a specific tender | Restore the requested internal destination after authentication. Offer setup the next time they visit Home. Accept only validated local destinations. |
| Existing account without a profile | Keep their normal sign-in destination. Show a dismissible **Personalize Home** invitation on Home beside working recommendations. If saved searches exist, offer their named scopes for explicit confirmation. |
| Existing account with a profile | Open the requested destination or Home on ordinary sign-in. Load saved preferences across devices. |
| Skipped or interrupted setup | After a deliberate skip, show broad Home and keep an edit link. After interruption, offer **Continue setup** with their last saved answers. Never block browsing on profile availability. |

## Screen one · What work are you looking for?

**Heading:** “What does your company do?” **Helper:** “We’ll use this to find projects where you can get involved.” Show **1 of 2**, **Skip setup**, and five large checkbox choices. Multi-select supports firms that design and build or supply and install. Use the user's language throughout.

| Choice on screen | Arabic copy | What it tells Home |
| --- | --- | --- |
| Build or install | تنفيذ المشاريع أو التركيب | Favor works packages, installation lots and subcontract opportunities. |
| Supply products or equipment | توريد المنتجات أو المعدات | Favor item-level specifications, purchasing opportunities and verified contractor appointments. |
| Design or engineer | التصميم أو الهندسة | Favor design briefs, engineering appointments and early procurement stages. |
| Advise or manage projects | الاستشارات أو إدارة المشاريع | Favor supervision, project management and advisory scopes. |
| Explore all project types | استكشاف جميع أنواع المشاريع | Keep stage preferences open. Selecting a specific role clears this option and vice versa. |

**Second control on the same screen:** “What do you supply or work on?” / “ما المنتجات التي توردها أو الأعمال التي تنفذها؟” Show up to six suggestions based on the role, a search field, and **Keep it broad**. Example suggestions for suppliers include chillers, pumps and switchgear. For designers, use architecture, structural design and MEP design. Let people type in either language and choose up to five specialties. Show selected terms as removable chips. The cap keeps the first screen short. Users with wider interests can keep the field broad or use saved searches.

Search matches known English and Arabic aliases to one specialty ID. “مبردات المياه” and “chillers” should lead to the same chip after vocabulary review. When an exact term is missing, offer **Use my words** with the entered phrase visible. Trim whitespace, allow up to 80 characters and treat it as a literal search preference until a reliable mapping exists. A supplier of refrigeration equipment must be able to decline a suggested mapping to general air conditioning.

**Continue** becomes available after choosing a role or Explore all. Specialty is optional. Leaving it empty means broad specialty coverage. Changes to role refresh suggestions while preserving chosen specialties. **Skip setup** opens broad Home. **Continue** saves a draft and opens screen two. No phone, company size, budget, logo or sales contact fields enter this flow.

## Screen two · Where do you want opportunities?

**Heading:** “Which markets do you want to work in?” / “في أي أسواق تريد العمل؟” **Helper:** “Choose every country where you want to find projects.” Show Saudi Arabia, United Arab Emirates, Qatar, Kuwait, Oman and Bahrain by localized name, plus **All GCC markets**. Country names remain readable without flags. Use intake coverage to distinguish an empty market from a loading error. Choosing a country with sparse coverage is still a valid preference.

Start with no preselected market for a new user. **All GCC markets** is a one-tap exclusive choice that also covers future opportunities across the six markets. Individual chips allow several countries. A user who selects one can add or remove another without losing their first choice. Avoid inferring operating territory from interface language or location.

Above the button, echo the choices in plain language: **“Chillers and pumps · Supply · Saudi Arabia and UAE.”** Let **Back** edit screen one without losing countries. Enable **Show my opportunities** / **اعرض الفرص المناسبة لي** once there is a country choice or All GCC markets. Save once, disable repeated submits while pending, and take the user straight to Home. No third confirmation page. **Skip setup** remains accessible and discards the unconfirmed setup from ranking. In edit mode use **Cancel** and preserve the current profile.

## First Home · Pay off each answer

Lead with **Opportunities for you** and three distinct cards when three qualify. Each card has a project title, market, one evidence-backed reason, and one action. Show a source and relevant date in the detail view. Put market totals below the opportunities. Keep **Edit Home preferences** beside the heading.

| Example card | Reason visible to the supplier | Action |
| --- | --- | --- |
| Hospital cooling upgrade in Riyadh | “The scope includes supply and commissioning of water chillers. Bids close in 18 days.” | View tender |
| Contractor appointed for a hotel you follow | “The owner named the main contractor. You follow this project.” | View award |
| Bid deadline moved forward | “A tender on your watchlist now closes Thursday, four days earlier.” Show the full localized date alongside relative dates. | Review amendment |

A first-time user with an empty watchlist can only receive the first example or another independently supported match. A watched deadline change can take first place on a later visit. If there is only one qualified opportunity, show it. If there are none, say **“No current chiller opportunities in Oman.”** Offer **Browse all Oman projects** and **Edit preferences**. Widening the view is a one-time action unless the user explicitly saves it.

## How to choose the first three

1. **Assemble eligible candidates.** Combine open notices, early project leads, confirmed awards relevant to the user's role, and material changes to watched records. Respect access rights, explicit dismissals and selected markets for discovery. Apply lifecycle rules separately. An expired tender cannot invite a bid. An award can still identify a buyer. A missing deadline can support discovery when the source establishes an active stage. Show “Deadline unconfirmed” where appropriate.
2. **Find fit.** Prefer exact or reviewed bilingual specialty matches in the actual scope, followed by known specialty aliases and relevant categories. Match role to the action available at this stage. Keep the source excerpt and its provenance. AI may extract scope and stage at ingestion. Low-confidence extraction falls back to verified structured fields. A category-only match gets a category-level explanation.
3. **Choose a useful moment.** Give a verified material change on a watched project priority when action is still possible. A watched project outside the selected discovery markets can appear with an explicit “From your watchlist” reason. Otherwise rank exact specialty plus role and market above broad category matches. Within comparable fit, favor enough time to act, a credible source, and a newly published or materially changed opportunity. A scrape timestamp alone cannot establish a change.
4. **Construct the list.** Group notices for the same project and action, preserving a distinct procurement lot when the scope differs. Show one representative per group before repeating a buyer or project when similarly relevant alternatives exist. Lower repeatedly seen, unchanged discoveries. Resolve remaining ties with the source event date and stable record ID so refreshes keep order.
5. **Learn gradually.** Confirmed preferences govern discovery. Use watchlist saves and repeated saved-search use as secondary signals. Treat one-off clicks as weak evidence. **Less like this** offers optional reasons such as wrong specialty, wrong stage or already seen. Dismiss the card immediately. Offer an explicit preference edit before changing a whole market or specialty.

**Cold start:** With broad or skipped answers, lead with verified, actionable opportunities across different markets and work types. If the user has saved searches or watched items, use those as supporting signals. Label the section **Across the Gulf** when there is no personal evidence. Explicit choices remain individually editable even after behavioral signals accumulate.

## Data contract and recovery

| Field | Proposed representation | Consumer |
| --- | --- | --- |
| Participation | Unique role IDs or explicit broad mode | Stage and action matching |
| Specialty | Canonical IDs plus optional user-confirmed literal terms | Bilingual scope matching and reason generation |
| Market | All-GCC mode or a nonempty set of supported country codes | Discovery eligibility |
| Setup lifecycle | Unseen, draft, skipped or complete, current step, schema version, updated time | Entry, resume, migrations and measurement |
| Preference revision | Account-scoped, monotonically increasing revision | Safe updates, cache invalidation and cross-device consistency |

Store a private per-user profile under the authenticated account. Keep drafts separate from the active preference revision. A signed request derives ownership from the verified session. Enforce field limits, allowed IDs, valid state transitions and operation-specific permissions on the server. Apply final answers and completion status atomically. Identical repeated submissions have one effect. If two devices edit the same revision, show the latest saved choices and offer to reapply local changes. Provide profile deletion with account deletion. Keep personal recommendations and drafts out of shared page caches.

While the profile loads, reserve space for the cards and keep navigation usable. On a draft save failure keep answers in the current form, explain **“Your choices haven’t been saved yet”**, and offer **Retry** or **Browse Home**. On final save failure preserve both screens and offer the same actions. Editing preferences starts from the last completed revision. Saving refreshes Home immediately. Canceling or abandoning an edit keeps the previous Home. Language switching preserves selected IDs and draft position.

## What to learn later

Ask finer questions at the moment the answer helps. After several broad results, offer **Narrow to a city**. When recommendations repeatedly arrive too late, offer **How much time do you need to prepare a bid?** If someone repeatedly follows awards, offer **Show more contractor appointments**. Each prompt previews the effect and can be dismissed. Company size, procurement budget and phone number have no role in the proposed first ranking. Only introduce contract-value preferences when the source reliably distinguishes contract value from document fees.

## Delivery and acceptance

**Build order.** First normalize role, market and specialty IDs against real GulfBid records in both languages. Sample by country, stage and source. Manually review ambiguous aliases, duplicate projects, missing deadlines and award evidence. Then ship the authenticated profile store, draft transitions and preference editor behind a feature flag. Next add the two screens and the Home list with deterministic reasons. Gate watched-change promotion on reliable source snapshots or amendment history. Enable AI-assisted extraction only for fields where reviewed samples meet an agreed accuracy target. Retain the prior Home ordering as a rollback path.

**Accessibility and Arabic.** Use native labeled groups with announced selection state, visible focus, keyboard operation and touch targets of at least 44 pixels. Move focus to the next heading on navigation and announce save failures. Preserve scroll and choices on Back. Test mobile at 320 and 390 pixels, 200% zoom, long Arabic names, right-to-left layout and mixed-direction terms such as HVAC. Use localized dates, deadlines and numbers. Keep examples distinguishable from actual recommendations.

| Test scenario | Acceptance condition |
| --- | --- |
| Arabic-speaking supplier searches “chillers” | Selecting the equivalent Arabic chip stores the same specialty ID and retrieves the same eligible records. |
| Consultant selects Saudi Arabia and Oman | Both markets can appear. A UAE discovery is excluded. A design appointment ranks ahead of an otherwise equivalent completed works package. |
| User explores all roles and all markets | Home opens with broad evidence-backed picks. The summary accurately describes this choice. |
| Watchlist amendment and a fresh duplicate scrape arrive together | The verified amendment can lead. The duplicate produces no extra card and no “changed” reason. |
| Signed-in user refreshes midway or switches language | Last acknowledged draft survives. A completed user sees their current list and can reopen the editor. |
| Expired session, offline save or simultaneous edits | User sees a recoverable state, current answers remain available in the form, and another account cannot read them. |
| No results, one result or delayed source enrichment | Render only supported matches and an appropriate next action. Empty inventory and service failure have distinct messages. |
| User follows a protected deep link through signup | The original permitted destination opens once. Home setup remains available later. |

**Measure the whole journey.** Record invitation shown, setup started, step completed, skip, successful save, first Home rendered, card impression, detail open, watchlist save and dismissal. Record step, rank, reason class, experiment assignment and timings. Keep free-text specialties and source excerpts out of analytics. Count a card impression only when visible. Join follow-up actions to the displayed opportunity and deduplicate retries.

**Release decision.** Start with task-based tests: ask a supplier and a consultant in each language to personalize Home, explain the first pick, and change a market without help. Investigate wrong interpretations before rollout. For the pilot, compare randomized accounts with the existing Home. Measure the share of eligible accounts saving a newly discovered opportunity within seven days, and the share of users opening a verified watched amendment within its action window. Track completion, median setup time, skips, empty feeds, first-Home latency and users who reach no opportunity at all. Segment by language, role and market coverage. Set sample size, acceptable latency and stop thresholds from baseline data before launch. Expand only when better discovery justifies the extra step.
