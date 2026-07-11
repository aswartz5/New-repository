# Accessibility Audit: Crossguard Cyber Homepage (Re-run)

**URL:** https://www.crossguardcyber.com/
**Standard:** WCAG 2.1 AA | **Date:** 2026-07-10 (re-audit)
**Method:** Source review of the Next.js codebase (components, color tokens, ARIA), plus programmatic contrast calculation.

## Summary

**Issues found:** 0 open | **Critical:** 0 | **Major:** 0 | **Minor:** 0
**Previously flagged:** 9 | **Resolved:** 9

All nine issues from the previous audit have been fixed. The homepage now passes the WCAG 2.1 AA checks in scope. No new issues found.

## Resolved Since Last Audit

| # | Prior Issue | WCAG | Fix Verified |
|---|-------------|------|--------------|
| 1 | Input/control borders ~1.6:1 | 1.4.11 | New `--border-input: #64748b` token applied to all fields. 4.16:1 vs background, 3.83:1 vs card. Passes 3:1. |
| 2 | Partner logos at 45% opacity | 1.4.11 (info) | Resting opacity raised to 65%, hover to 90%. |
| 3 | Collapsed mobile menu still in tab order | 2.4.3 / 4.1.2 | `inert={!open}` added to the panel, removing collapsed links from focus order. |
| 4 | Weak focus indicator on form fields | 2.4.7 | `focus-visible:ring-2 focus-visible:ring-primary` added to `inputClass` and the consent checkbox. |
| 5 | Hamburger target ~40px | 2.5.5 | Padding increased to `p-2.5` (about 44px). |
| 6 | No Escape-to-close on mobile menu | 2.1.1 (best practice) | `keydown` handler closes the menu on Escape. |
| 7 | Errors not tied to fields | 3.3.1 | Failed fields set `aria-invalid` and `aria-describedby={errorId}`. |
| 8 | No required-field legend | 3.3.2 | "Fields marked * are required." note added to the form. |
| 9 | Status messages not announced | 4.1.3 | Error `<p>` now `role="alert"` with `id={errorId}`; success panel `role="status"` and focus is moved to the "Message sent" heading (`tabIndex={-1}` + ref) on submit. Also FAQ panels now set `aria-hidden={!isOpen}` when collapsed. |

## Color Contrast Check (re-verified)

| Element | Foreground | Background | Ratio | Required | Pass? |
|---------|-----------|------------|-------|----------|-------|
| Body / hero heading | #f1f5f9 | #060a13 | 18.1:1 | 4.5:1 | Pass |
| Muted body text | #94a3b8 | #060a13 | 7.7:1 | 4.5:1 | Pass |
| Muted text on secondary | #94a3b8 | #1e293b | 5.7:1 | 4.5:1 | Pass |
| Primary accent / links | #22d3ee | #060a13 | 11.0:1 | 4.5:1 | Pass |
| Primary button label | #04141a | #22d3ee | 10.4:1 | 4.5:1 | Pass |
| Error text | #f87171 | #060a13 | 7.2:1 | 4.5:1 | Pass |
| Input border (control boundary) | #64748b | #060a13 | 4.2:1 | 3:1 | Pass |
| Input border on card | #64748b | #0d1526 | 3.8:1 | 3:1 | Pass |

## Keyboard Navigation

| Element | Behavior | Status |
|---------|----------|--------|
| Skip link | Appears on first Tab, jumps to `#main-content` | Pass |
| Hamburger toggle | `aria-expanded` / `aria-controls`, ~44px target | Pass |
| Mobile nav (collapsed) | `inert`, removed from tab order | Pass |
| Mobile nav (open) | Closes on Escape | Pass |
| FAQ accordion | Enter/Space toggle, `aria-expanded`/`aria-controls`, `aria-hidden` when closed | Pass |
| Buttons, links, form fields | Visible 2px focus-visible ring | Pass |

## Screen Reader

| Element | Announced As | Status |
|---------|-------------|--------|
| Primary nav | "Primary, navigation" | Pass |
| Partner logos | Vendor names via `alt`; duplicate row `aria-hidden` | Pass |
| Form validation error | `role="alert"`, tied to fields via `aria-describedby` | Pass |
| Submit success | `role="status"`, focus moved to heading | Pass |
| Collapsed FAQ answers | `aria-hidden` when closed | Pass |

## Notes / Optional Enhancements

Nothing blocking. If you want to go beyond AA:

- The success `role="status"` (polite) announces after focus moves to the heading, which works well. If you ever see double-announcement in testing, drop `role="status"` since the focus move already reads the heading.
- Consider WCAG 2.2 target-size (2.5.8, 24px minimum) for inline footer links if you adopt 2.2, though they currently sit on their own lines with adequate spacing.

## What Passes (unchanged strengths)

Skip link, `lang` attribute, semantic landmarks, single `h1` with clean h2/h3 hierarchy, labeled inputs with `autocomplete`, ARIA on accordion and mobile toggle, focus-visible rings, `prefers-reduced-motion` support including the paused marquee, and strong text contrast site-wide.
