# genie — Validation Memo

## 1. Verdict

**GO-WITH-PIVOT** (hard pivot required). The category demand is real and the "give-first" emotional hook is genuinely differentiated, but the product **as specified is not launchable** — its two defining features (the mandatory "donate to 3 before you wish" gate and goal-based escrow custody) map almost exactly onto structures the FTC prosecutes as illegal gifting-circle pyramids and that federal law treats as unlicensed money transmission. There is a narrow, de-risked v1 worth building, but only if you decouple the gate and never touch custody. Ship that or don't ship.

## 2. The one thing that will kill this

**The mandatory "donate $10 to 3 others as a precondition to posting your own wish" gate is, as written, an illegal gifting-circle / endless-chain scheme.** Pay-in (consideration) → precondition to a payout funded by later participants is the exact structure the FTC and multiple state AGs banned in the 2023 *Blessings In No Time* "Blessing Loom" case, and it satisfies the illegal-lottery test (prize + chance + consideration, 18 U.S.C. §1302). This is not a fine-print risk — it is an asset-freeze, founder-MLM-ban, processor-de-risking, app-store-rejection risk that triggers *before you ever have revenue*. The identical mechanic (WHIRL's "Karma" gate, 2018) also failed on adoption before it could even be tested legally. The gate is simultaneously the differentiator, the legal detonator, and the conversion cliff.

## 3. Scorecard

| Dimension | Rating | One-line takeaway |
|---|---|---|
| Market & competitors | 🔴 | Real demand, but the core mechanic is a proven graveyard (WHIRL) and a funded copycat (Wishew, $10M) already owns the "wish-granting" space without the toxic gate. |
| Legal & regulatory | 🔴 | The gate reads as an illegal pyramid/lottery; escrow custody is unlicensed money transmission (a §1960 felony). Two existential triggers stacked. |
| Payments & escrow | 🟡 | Viable only via Stripe Connect direct-to-recipient / agent-of-payee; self-custody is off the table. (Dimension data thin, but the constraint is clear.) |
| Behavioral & conversion | 🟡→🔴 | A $30 cash wall before any value delivered is a fatal onboarding cliff; mandating the gift crowds out the "warm glow" the whole pitch rests on. |
| Business model | 🟡 | $10 ticket + optional tip nets low-single-digit %; can't fund paid CAC. The forced-3 does cleverly solve cold-start, but GMV is largely circular. |
| Trust, fraud & safety | 🔴 | "Wish for anything" + cash payout is a top-tier fraud magnet; the $30 gate enables sockpuppet round-tripping/laundering rather than deterring it. |

## 4. Key findings by dimension

**Market & competitors**
- The category is large and growing: GoFundMe enabled $40B+ since 2010, 47M+ donations to individuals in 2025 — demand is not the problem. [businesswire.com](https://www.businesswire.com/news/home/20251209239850/en/GoFundMes-2025-Year-in-Help-Report-Reveals-A-Growing-Community-of-Global-Helpers)
- The near-identical precedent, **WHIRL (2018)**, used a give-before-you-receive "Karma" gate and collapsed at ICO; founders concluded pay-forward was "too complicated… people prefer not to give anything away before they form trust." [newsbtc.com](https://www.newsbtc.com/2018/11/29/whirl-new-crowdfunding-platform-with-a-social-mission/)
- **Wishew** already occupies the "wish-granting social network" positioning with $10M pre-seed, 50k+ pre-registrations, a 12% fee — and *no* forced gate. Your only differentiator is the mechanic that fails. [leadsontrees.com](https://www.leadsontrees.com/news/wishew-raises-10m-to-propel-the-worlds-1-wish-granting-social-network-into-the-future)
- Kiva shows the legal escape hatch: reciprocity works when there is **no promised return** for paying in (~96% repayment, zero interest). [impactdots.com](https://impactdots.com/blog/kiva-microfinance-loans-to-support-global-entrepreneurs/)

**Legal & regulatory**
- FTC + Arkansas banned the BINT "Blessing Loom" operators from MLM as a chain-referral pyramid; gifting schemes are also charged as illegal lotteries under §1302. [ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2023/07/operators-blessing-loom-scheme-banned-multi-level-marketing-result-pyramid-scheme-charges-brought)
- Holding funds until a goal is met = money transmission → FinCEN MSB registration + ~50-state MTLs; unlicensed transmission is a **federal felony** (18 U.S.C. §1960). [nimbleappgenie.com](https://www.nimbleappgenie.com/blogs/money-transmitter-license-for-fintech-startups/)
- GoFundMe/Kickstarter survive by **never taking custody** — funds route through licensed processors under agent-of-payee; escrow-until-goal defeats that exemption. [csbs.org](https://www.csbs.org/agent-payee-exemption-map)
- Good news: personal fundraisers generally aren't "charitable solicitation," and the 1099-K threshold reverted to $20k/200 txns under OBBBA. But **"seed funding for a business idea" wishes stray into securities and taxable income** — prohibit them. [irs.gov](https://www.irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000)

**Behavioral & conversion**
- A costly, non-reversible action *before* value delivery is the worst funnel position; even free trials lose 80–95% of users. [businessofapps.com](https://www.businessofapps.com/data/app-subscription-trial-benchmarks/)
- Pay-it-forward reciprocity to strangers is empirically **transient and not self-sustaining** — it decays after the first few decisions. [PMC4726336](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4726336/)
- Mandating the gift **crowds out** the intrinsic warm-glow motivation the marketing depends on. [Nature Human Behaviour 2022](https://www.nature.com/articles/s41562-022-01293-y)
- Cold stranger-giving barely happens: only ~12–17% of GoFundMe campaigns hit goal; success "begins with family, friends and acquaintances." P2P converts 14% vs 1–2% *only* because a trusted person asks. [forbes.com](https://www.forbes.com/sites/brucelee/2022/02/05/most-gofundme-campaigns-for-medical-bills-fail-less-than-12-reach-goals/)

**Business model**
- On a $10 gift, Stripe's 2.9% + $0.30 = ~$0.59 (**~5.9% effective**); a stacked mandatory fee pushes visible leakage to 12–18%, contradicting "pay it forward." [swipesum.com](https://www.swipesum.com/insights/guide-to-stripe-fees-rates-for-2025)
- Donor CAC runs $30–100+ against ~19% first-year retention — at ~$0.50 net/donation, LTV can't cover paid acquisition. Growth must be viral/organic. [fundraisingreportcard.com](https://fundraisingreportcard.com/data-driven-fundraiser/part-3/)
- The one real structural win: forced-3 injects a guaranteed **$30 GMV per new wisher**, partially solving marketplace cold-start — but that GMV is largely circular.

**Trust, fraud & safety**
- Platforms verify the *person*, never the *story* or fund use; GoFundMe's "guarantee" is a capped (~$1,000), discretionary refund requiring a police report — "not a warranty against fraud." [gofundme support](https://support.gofundme.com/hc/en-us/articles/203604704-Donor-Protection-The-GoFundMe-Giving-Guarantee)
- A single viral fake wish can raise six figures and become national news (the $400k fake-"homeless veteran" scandal → prison). [nbcnews.com](https://www.nbcnews.com/news/us-news/homeless-man-involved-400k-gofundme-scam-sentenced-five-years-probation-n993796)
- The $30 gate does **not** deter fraud — it enables sockpuppet rings that round-trip the mandatory donations to unlock and converge payouts (laundering vector). [sanctionscanner.com](https://www.sanctionscanner.com/blog/crowdfunding-fraud-and-money-laundering-risks-139)

## 5. The pyramid-scheme / "gifting circle" landmine

**Is the "give to 3 before you receive" gate legally distinguishable from a banned blessing loom? As currently designed — no.** The illegal structure has three elements, and genie's gate hits all three:
- **Consideration:** mandatory $30 outbound payment.
- **Chance/dependence on later entrants:** whether your own wish gets funded depends on others doing the same.
- **Prize/payout:** the fulfilled wish.

That is the BINT fact pattern and the §1302 lottery test. Charitable or "genie" framing does **not** cure it — state AGs (MI, NC, CT, WA, GA) explicitly say gifting circles "marketed as charitable ventures" are still illegal pyramids.

**How to stay on the right side (the single non-negotiable redesign):**
1. **Decouple receiving from paying.** Your ability to *receive* must never be conditioned on having *paid*. Wishing is free and open to all verified users.
2. **Make giving voluntary and non-reciprocal.** No promise, express or implied, that donating improves your own funding odds or payout. This is the Kiva distinction: no promised return for paying in or recruiting.
3. **Reward the ritual with status, not money.** Preserve the "grant 3 wishes" theater as a celebrated **"Genie Karma" badge + priority/featured placement** — a recognition reward, never a payout multiplier or a paywall. This also fixes the crowding-out problem: autonomy is what keeps the warm-glow hook true *and* legal.
4. **Ban recruitment/referral rewards entirely** — those are the other half of the chain-referral trigger.
5. **Get a written promotions/consumer-protection legal opinion pre-build** documenting why the decoupled model is not a pyramid or lottery — you will need it for Stripe's and Apple/Google's risk teams regardless of actual legality.

If you cannot bring yourself to make donating optional, do not build this.

## 6. Recommended MVP wedge

The narrowest de-risked v1 worth building keeps the emotion and removes the four killers:

- **Bounded, trusted cohort — not the open internet.** Launch inside a single identity-verified community (the **Emma** user base, or one campus/creator-fan group), 200–2,000 invite-only mission-aligned members. This gives you the trusted-asker graph P2P giving actually requires (14% vs 1–2% conversion), natural fraud deterrence, and the small self-selected group the friction research says the ritual *suits*.
- **Gate decoupled** (per Section 5): wishing free; giving voluntary-but-honored via Genie Karma. Gate **behind** value — let users browse/create and feel the magic first; the 3-gift ritual unlocks *featured placement*, not the right to exist.
- **Funds never touch genie.** Stripe Connect **destination charges / agent-of-payee**, routing each donation directly to the recipient's connected account. **No goal-based escrow genie controls.** If "hold until goal" is truly required, a licensed BaaS/FBO partner is the transmitter of record and genie is only the tech layer.
- **In-kind, vetted wishes only** — a laptop shipped, tuition paid to the school, tools/gear to a named individual with a story + evidence. **No open cash, no "seed funding for a business."** This kills the fraud-cashout vector, the round-tripping laundering loop, and the securities/taxable-income trap in one move — and makes the "wish granted" moment tangible and shareable (feeding the near-zero-CAC viral loop you must rely on).
- **Monetize on the payout/tip side.** 0% mandatory donor fee; optional low-default donor tip + a small fulfillment fee on the granted wish or on sponsor-matching partners. Seed the feed with high-emotion vetted wishes and a sponsor "genie fund" matching pool so the first gifts feel meaningful, not like a tax.
- **Do not fund paid acquisition in v1.** Lean entirely on the "grant 3 wishes" viral loop and Emma distribution; validate the viral coefficient before any ad spend.

## 7. De-risking checklist (before writing product code)

1. **Legal opinion (existential):** Engage a promotions/consumer-protection firm for a written memo that the *decoupled, voluntary* model is not a pyramid/lottery/gifting scheme, and that in-kind personal wishes are neither securities nor charitable solicitation. Gate all further work on this.
2. **Payments architecture (existential):** Confirm with Stripe's risk team a Connect destination-charge / agent-of-payee flow where **genie never takes custody**. If any goal-hold is needed, sign a licensed BaaS/FBO partner as transmitter of record. Get processor written sign-off on the reframed "charitable giving" (not "pay-to-play money game") language.
3. **App-store pre-clearance:** Get Apple/Google policy read on the model *before* build — money-game/gifting resemblance gets apps rejected at review regardless of legality.
4. **KYC / AML / fraud stack:** Design ID + liveness + bank-match on *payout*, one payout identity per person, device/IP collusion-cluster detection, velocity limits, delayed payouts with clawback windows, and Stripe Radar / card-testing defense. Decide MSB registration posture with counsel.
5. **Wedge willingness-to-pay test:** Before building, run a landing-page/waitlist test inside the target cohort measuring whether people will voluntarily grant 3 wishes when it's *not* required — this validates the whole emotional premise cheaply.
6. **Fraud & content policy:** Restricted wish categories, required narrative + evidence, in-kind fulfillment to vendors (not withdrawable cash), takedown SLA, and a funded, honestly-disclosed capped refund reserve.
7. **Health metrics instrumented from day one:** Track **giver:wisher ratio** and **net external money in vs. recycled GMV** — because the forced-3 makes headline volume circular, these are the only signals that tell you whether the magic is real demand or money chasing its own tail.

---
*Bottom line: the category is real and the hook is good, but the product as specified is legally and behaviorally self-detonating. Rebuild it as a curated, voluntary, no-custody, in-kind wish circle inside a trusted cohort — keep the genie theater, kill the toll — and there is a defensible v1. Anything short of that decoupling is a NO-GO.*