# CLAUDE.md – Broo

Broo is a Finnish, friendship-first social app. It is never a dating app. All user-facing copy is in Finnish. The stack is vanilla HTML, CSS and JS with no framework. Do not add a UI framework.

## Visual identity: Urban Lime (production)

- **Palette.** Electric Lime #D1F34A (signature), Deep Forest #243E35, Warm Off-White #F5F5EF, Soft Sage #DCE3D7, Near Black #171B18, Pressed Lime #ADC927. Use them only through semantic tokens.
- **Proportions.** Roughly 70 % neutral, 20 % forest and supporting surfaces, 10 % lime in the app.
- **Lime rules.** Never put white text on lime. Never use small lime text or icons on light backgrounds; use `--color-link`.
- **Components.** Primary actions are lime with Near Black text. Secondary actions are neutral. Profile and group cards are Deep Forest colour fields (`BRO.aurora`) with a lime accent. The match score is lime with Near Black.
- **Typography.** The brand typeface (`--font-brand`) is only for the wordmark, onboarding, celebrations and the Plus hero. Everything functional uses SF Pro via `--font-system`.
- **Dark mode.** Forest-tinted near-black, never pure black. Surfaces get lighter as they rise, and the lime stays the same.
- **Palette and appearance.** These are separate properties (`data-brand`, `data-appearance`). The experimental palettes (Electric Social, Human Connection, Social Orange, Digital Lavender) exist only in `ds.html`; never expose them to end users.
- **Off-limits.** Dating-app cues, romance, stereotypical masculinity, gaming aesthetics, generic AI illustration and decoration for its own sake. Gradients are allowed (brand colours only, nothing bright behind text). All imagery uses colour fields (`BRO.aurora`, modifiers flip/calm/lime/paper); no geometric decoration anywhere.

## Brand assets

- Never draw the logo, app icon, patterns or marketing layouts by hand. Use `BRO.wordmark`, `BRO.appIcon`, `BRO.pattern`, `BRO.frame`, `BRO.device` and `BRO.photo`.
- Respect clear space (the dot height) and minimum sizes (`--logo-min-*`). Never stretch, recolour outside the listed variants, add effects or put the wordmark on busy photos.
- Marketing frames use the fixed `--brand-*` tokens so they look the same in any appearance. App UI never uses `--brand-*`; it uses semantic tokens.
- Store screenshots show real components inside `BRO.device`, never mock images.
- Photography placeholders are briefs (`BRO.photo`). Never generate or insert AI people.
- Copy follows the tone of voice in `ds.html` → Äänensävy: direct, warm, a little playful, never playful about safety, money or privacy. Friendly standard Finnish (sinä, sinun); no slang or spoken forms (sä, sun, mä, "synkkaa", "meininki") in the app's own voice. Sample users' own texts may be colloquial.

## Mandatory: use the design system

Read `DESIGN-SYSTEM.md` before any UI work. These rules are not optional.

1. **Reuse existing components.** Build UI only with `BRODS.UI.*` (base) and `BRODS.BRO.*` (product) from `ds/ui.js`. Before writing new markup, check whether an existing component, prop or `--modifier` already does it.
2. **Extend before creating.** If something is close, add a prop or a modifier to that component. Create a new component only when nothing existing can express the need. Then:
   - put base UI in `UI` with `.ui-*` classes, and BRO-specific parts in `BRO` with `.bro-*` classes;
   - add it to the showcase (`ds.html`) with its states in light and dark;
   - document it in `DESIGN-SYSTEM.md`.
3. **Tokens only.** Never hardcode colours, px sizes, radii, shadows, durations or easings in `ds/components.css`, `ds/ui.js` or `app.js`, and never reference `--p-*` or `--b-*` there (the guard fails on both). Use the semantic tokens from `ds/tokens.css`. New values go into `ds/tokens.css` first: primitive → semantic token, with separate light and dark values.
4. **Never use primitives in UI.** `--p-*` and `--illu-*` are not for interface styling. `--illu-*` is only for illustration content such as portraits and group identities.
5. **Light and dark.** Every new colour token defines both appearances with `light-dark()`. Never assume light. Verify both in `ds.html` (Rinnakkain).
6. **Brand palette stays swappable.** Components reference semantic tokens (`--color-action`, `--profile-bg`, `--match-bg`, `--color-link` and so on), never a palette hex or a `--b-*` input. Add palettes only through `tools/palette.py` plus one `[data-brand]` block and a `Theme.BRANDS` entry.
7. **Apple conventions.** Follow the HIG patterns already in the system: large-title nav, floating glass tab bar, segmented controls, inset grouped lists, switches, sheets, action menus with Cancel, alerts confirming destructive actions, and 44 pt targets. Use glass only for floating chrome, never for content cards.
8. **Accessibility (WCAG 2.2 AA).**
   - Keep text contrast at 4.5:1 or more and UI and focus contrast at 3:1 or more.
   - Keep rem type, visible focus, dialog focus management and the ARIA roles listed in `DESIGN-SYSTEM.md`.
   - Respect reduced motion and reduced transparency.
   - Every icon-only button needs a `label`. Never put `aria-label` on an element without a role; give it `role="img"` or `role="group"`.
   - A button's accessible name must contain its visible text (WCAG 2.5.3).
   - Large-text mode (`[data-text-large]`) must keep working: no fixed widths on text, let long Finnish words break, stack paired controls.
9. **Preserve behaviour and data.**
   - Keep the `data-a` / `data-v` action contract.
   - Keep the localStorage key `bro-v1` and its state shape. Migrate saved data; never break or drop it.
   - Keep existing flows and business logic unless the user asks to change them.
10. **Product rules.**
    - Photos stay locked until a mutual match (Profile Reveal).
    - The daily set is finite; never introduce endless feeds or engagement loops.
    - Safety features (block, report, verification) are free.
    - The subscription is "Broo Plus", and its trial is "Bro-bono".
    - Age limit is 16. Under-16s cannot register (gate in onboarding; existing accounts without a birthday confirm it once). The birthday is never shown, only the age.
    - 16–17-year-olds only see and are seen by other 16–17-year-olds, in bros and in Porukat (`nu` groups). Adults' age range starts at 18. Never loosen this.
    - No gender anywhere (30.12.2026, Tomi): Broo never asks, stores, shows or searches by gender, and has no pronoun tags. "Kenet haen" (Minä) is an age range only. A match needs both people inside each other's age search (`fits()` in app.js).
    - Nicknames, not names: everyone has a unique nickname (onboarding step 2 draws a random Finnish adjective + animal, e.g. "UteliasSaukko"; "Arvo uusi" draws again; own nickname allowed, 3–20 letters or digits). Two users can never share one (`nickErr()`; the real check belongs on the server).
    - After an agreed meeting, ask "Miten meni?" (Brot → plan card, chat → meeting card). Answers are private; "Jokin tuntui oudolta" leads straight to report, block and Brotokolla.
    - No filters or ranking signals based on ethnicity, race, religion or similar traits. Matching is based on interests, activities, personality and distance, limited only by the mutual age search above. Brand line: "Bro ei tunne sukupuolia, ihonvärejä eikä muita typeriä rajoja. Bro on vain hyvä tyyppi – sulle sopiva, ellei täydellinen."

## Before you finish any change

- `python3 tools/check-tokens.py` passes.
- `node --check app.js ds/ui.js` passes.
- `python3 tools/test-app.py --axe <axe.min.js>` reports 0 axe violations, 0 overflow, 0 text-fit failures and 0 errors in all eight runs (light/dark × 320/390 px × 100/200 % text). Install with `pip install playwright && playwright install chromium` and `npm i axe-core`.
- `python3 tools/test-showcase.py --axe <axe.min.js>` ends with `RESULT: PASS`.
- If you add a screen or state, add it to the journey in `tools/test-app.py`.
- Report the actual test output, never assumed compliance. Update the test report in `DESIGN-SYSTEM.md` when results change.
