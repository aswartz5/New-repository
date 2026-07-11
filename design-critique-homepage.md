# Design Critique: Crossguard Cyber Homepage

**Context:** B2B marketing site for a managed IT and cybersecurity provider serving SMBs. Dark theme, cyan accent. Live/near-final stage.
**Date:** 2026-07-10

## Overall Impression

Confident, cohesive, and credible. The dark navy-and-cyan palette reads as "security" without leaning on cliches, the copy is benefit-led and jargon-free, and the conversion path is disciplined. The biggest opportunity is commercial, not visual: the page shows no price and no product imagery, so a self-directed buyer cannot gauge fit or cost without contacting you.

## Usability

| Finding | Severity | Recommendation |
|---------|----------|----------------|
| Pricing tiers show "Per-user monthly" but no actual number. Every tier funnels to Contact. | Moderate | Add a starting price ("from $X/user/mo") to Guard and Fortify. SMB buyers self-qualify on price; its absence adds friction and can signal "expensive." Keep Command as custom. If pricing must stay gated, add a one-line range or "most SMBs land between $X-$Y/user." |
| "Free Assessment" appears as a nav text link and as a button immediately beside it. | Minor | Drop the redundant nav-text link and keep the single button, or make the nav link "Assessment" and the button the action. Reduces duplicate targets in the same cluster. |
| Hero has two CTAs of near-equal visual weight when scanned quickly (primary cyan + outline). | Minor | This is fine as-is; just ensure the outline "Contact" never visually competes with the primary. Consider making the secondary a ghost/text link to further favor the assessment. |
| Service cards, stats, and badges are all non-price trust signals, but there is no social proof (testimonial, client name, case result, review count). | Moderate | Add one proof element above the fold or right after stats: a short client quote, a "trusted by N businesses," or a logo of an actual client (distinct from the tech-partner logos, which readers may misread as customers). |

## Visual Hierarchy

- **What draws the eye first:** The h1 and the cyan primary CTA. Correct. The glow and grid background stay subordinate.
- **Reading flow:** Clean top-to-bottom rhythm. Each section uses the same pattern (cyan eyebrow pill, h2, supporting line, then content), which makes the page easy to scan and predictable.
- **Emphasis:** Stats use large cyan numerals, the featured "Fortify" tier is elevated and ringed, and hover states reinforce interactivity. All the right things are emphasized.
- **Watch-out:** Many sections are centered heading over a grid. You already break this well in "Why Crossguard" and "FAQ" (left-aligned, two-column), so lean into that variety a little more; three-plus consecutive centered sections start to feel same-y.

## Consistency

| Element | Issue | Recommendation |
|---------|-------|----------------|
| Card hover | Service cards lift (`-translate-y-1`); pricing cards scale (`scale-[1.02]`). Both use the same cyan glow shadow. | Pick one motion (lift is the more common, less jittery choice) and apply it to all interactive cards. |
| Icon containers | Sizes vary across sections: `h-11` (service), `h-12` (differentiators, values), and mixed radii (`rounded-lg`, `rounded-xl`, `rounded-full`). | Standardize to two sizes and one radius per role (e.g. square-rounded for feature icons, circular for "badge" style). Minor, but tightens polish. |
| Corner radii | `rounded-2xl` cards, `rounded-3xl` CTA panels, `rounded-full` pills. | Reasonable scale; no change needed, just keep it intentional. |
| CTA repetition | The assessment CTA appears in navbar, hero, mid-page, and footer CTA. | Good for conversion; consistent. No change. |

## Accessibility

Covered in depth in the separate audit (currently a clean WCAG 2.1 AA pass), so briefly:

- **Color contrast:** Strong everywhere. Body text 7.7:1+, headings 18:1, cyan accents 11:1, input borders now 4.2:1.
- **Touch targets:** Buttons and the hamburger (~44px) are adequate.
- **Text readability:** Inter with generous `leading-relaxed` and a sensible type scale. Good.
- **Motion:** `prefers-reduced-motion` is honored, including the paused partner marquee and the scroll-driven values timeline.

## What Works Well

- A genuinely cohesive visual language: one accent color, consistent section grammar, disciplined spacing (`py-20/28`, `max-w-7xl` container).
- Copy is a standout. It is specific, confident, and speaks to SMB pain ("IT support that actually picks up the phone," "no jargon," "no long-term lock-in").
- Trust architecture is layered well: badges, hard stats (24/7, 99.9%, <15 min), compliance names, and partner logos.
- Tasteful micro-interactions (card lift, arrow nudge, marquee, animated stats, timeline) add life without feeling gimmicky.
- Featured-tier treatment makes the recommended plan obvious at a glance.

## Priority Recommendations

1. **Introduce a price signal.** Even "starting at $X/user/mo" on Guard and Fortify is the single highest-leverage change for a self-serve SMB audience. It qualifies leads, builds trust through transparency (which your copy already promises), and reduces the "have to call to find out" friction.
2. **Add real social proof.** One client testimonial or a "trusted by N SMBs" line near the stats would convert credibility claims into evidence and clearly separate customers from your tech-partner logos.
3. **Add a supporting hero visual.** The hero is purely typographic over a grid/glow. A product/dashboard mockup, a SOC visual, or a team photo (you already have an `images/team` folder) would boost credibility, break the all-text-and-cards rhythm, and give the eye an anchor.
4. **Unify hover motion and icon sizing.** Pick one card-hover motion and two icon-container sizes for final polish.
