# Broo Brand & Design System

Broo's interface is built from one layered system. Apple's Human Interface Guidelines are the platform base. Broo's tokens, brand palettes and product components sit on top. Every screen is assembled from these parts, and no screen defines its own colours, sizes or motion.

The production visual identity is **Urban Lime**. Brand assets (wordmark, app icon, patterns, marketing frames) are part of the same system: they are rendered by the same component library from the same tokens, so the app, the store page and a poster cannot drift apart.

## Urban Lime

Broo should feel like a contemporary urban lifestyle brand, not a social network. The brand is bold, gender-neutral, contemporary, approachable, confident, social, authentic, playful without being childish, and premium without being exclusive.

References are streetwear, independent coffee shops, music festivals, editorial graphic design and Scandinavian lifestyle brands. Avoid dating-app aesthetics, romance, stereotypical masculinity, gaming looks, generic startup illustration and decoration for its own sake.

| Primitive | Hex | Token |
| --- | --- | --- |
| Electric Lime (signature) | #D1F34A | `--p-electric-lime` |
| Deep Forest | #243E35 | `--p-deep-forest` |
| Warm Off-White | #F5F5EF | `--p-warm-off-white` |
| Soft Sage | #DCE3D7 | `--p-soft-sage` |
| Near Black | #171B18 | `--p-near-black` |
| Pressed Lime | #ADC927 | `--p-pressed-lime` |

The interface is roughly 70 % neutral surfaces, 20 % Deep Forest and supporting surfaces, and 10 % lime accents. Marketing may use much more lime.

- **Lime and text.** Never put white text on lime; lime always carries Near Black. Small lime text or icons are never used on light backgrounds; use `--color-link` (#48651D light, lime dark) instead.
- **Dark mode.** Dark mode is designed on its own terms. It uses forest-tinted near-black (#111713) instead of pure black, with surfaces getting lighter as they rise (#222D26 → #29362E → #304039). The lime stays the same in both appearances.
- **Typography.** Archivo Black Expanded is the brand face, used only for the Broo. wordmark, onboarding, celebrations and the Plus hero. SF Pro (the system font) handles everything functional. Never use the brand face for body text, inputs or navigation.
- **Visual language.**
  - Profile and group cards: Deep Forest colour fields (`BRO.aurora`) with a lime accent, high-contrast type and clearly visible white interest chips. No geometric decoration anywhere.
  - Match score: lime with Near Black.
  - Primary button: lime with a Near Black label. Secondary buttons: neutral.
  - Logo: a Near Black or Off-White wordmark; the dot uses `--logo-dot`.
- **Standard controls stay familiar.** Switches use iOS green, and the unread dot and status colours stay functional and independent of the brand.

Live showcase: open `ds.html`, or open the app with `#design-system`.

## File map

| File | Layer | Contains |
| --- | --- | --- |
| `ds/tokens.css` | 1–2 | The only place with raw values: primitives, brand palettes, semantic tokens, type scale, spacing, radius, borders, sizes, elevation, materials, motion, states, layers, component dimensions |
| `ds/components.css` | 3–4 | Styles for base UI (`.ui-*`) and BRO components (`.bro-*`), tokens only |
| `ds/ui.js` | 3–4 | `BRODS.UI.*` and `BRODS.BRO.*` render functions, icons, portrait illustration, `Theme` |
| `app.js` | 5 | Screens, state, business logic, actions |
| `index.html` | 5 | App shell |
| `ds.html` | – | Internal showcase: tokens, components and states in light and dark, palette switcher, live accessibility audit |
| `tools/palette.py` | – | Generates contrast-safe brand palettes from one signature colour |
| `tools/check-tokens.py` | – | Guard: fails if components or screens hardcode colours, px values or timings, or reference `--p-*` / `--b-*` directly |
| `tools/test-app.py` | – | End-to-end test: all app states × light/dark × 320/390/430 px × 100/200 % text, with axe-core, overflow, text-fit and covered-text (overlap) checks |
| `tools/test-showcase.py` | – | Showcase test: production-component check, axe-core in every palette × appearance, 200 % text |

## Layers

1. **Apple platform conventions.** Large-title navigation, inline navigation for chats, a floating tab bar, segmented controls, inset grouped lists, switches, sheets with a grabber, action menus with Cancel, alerts that confirm destructive actions, 44 pt touch targets, Dynamic Type, materials, and reduced motion and transparency.
2. **Broo foundations.** Primitives → brand palette → semantic tokens. Light and dark values are defined independently with `light-dark()`, not inverted.
3. **Base components** (`UI.*`). Platform-equivalent controls built on the tokens.
4. **BRO components** (`BRO.*`). Product components that carry the brand and the friendship-first rules.
5. **Screens** (`app.js`). These compose components only.

The stack is vanilla HTML, CSS and JS with no framework. Components are string-returning functions. Interactive elements carry `data-a` (action) and `data-v` (value), and the app maps actions to behaviour.

## Tokens

Use semantic tokens in components. Never use primitives (`--p-*`) or illustration colours (`--illu-*`) for UI.

| Group | Tokens |
| --- | --- |
| Spec names | `--bg-primary` (background.primary), `--surface-primary`, `--surface-secondary`, `--surface-elevated`, `--surface-inverse`, `--text-primary`, `--text-secondary`, `--text-inverse`, `--color-action` (action.primary), `--color-on-action`, `--color-action-pressed`, `--color-link` (action.link), `--line-separator` (border.default), `--profile-bg`, `--profile-fg`, `--match-bg`, `--match-fg` |
| Backgrounds | `--bg-primary`, `--bg-grouped`, `--bg-secondary`, `--bg-elevated`, `--bg-elevated-2`, `--bg-sheet`, `--bg-inverse`, `--bg-bubble-them`, `--bg-canvas`, `--bg-stage-dark` |
| Fills | `--fill-1`, `--fill-2`, `--fill-segment-thumb`, `--fill-control-off` |
| Text | `--text-primary`, `--text-secondary`, `--text-inverse`, `--text-on-media`, `--text-on-light`, `--text-on-dark`, `--text-on-dark-secondary` |
| Lines | `--line-separator`, `--line-control` (≥ 3:1 component boundary), `--line-media` |
| Brand and action | `--color-brand`, `--color-on-brand`, `--color-action`, `--color-on-action`, `--color-action-pressed`, `--color-link`, `--color-tint`, `--color-action-subtle`, `--color-supporting`, `--logo-dot` |
| Profile and match | `--profile-bg`, `--profile-fg`, `--profile-shape`, `--profile-accent`, `--profile-tone`, `--match-bg`, `--match-fg` |
| Selection, disabled, focus | `--color-selection-bg`, `--color-selection-fg`, `--color-disabled-bg`, `--color-disabled-fg`, `--text-disabled`, `--color-focus` |
| Status (brand-independent) | `--color-success`, `--color-success-fill`, `--color-warning`, `--color-danger`, `--color-info`, `--color-unread`, `--color-badge` |
| Overlays | `--overlay-scrim`, `--overlay-media`, `--overlay-chip-media`, `--overlay-glass-media` |
| Type | `--font-system` (SF Pro), `--font-brand` (Archivo Expanded, brand moments only), `--type-{large-title,title1,title2,title3,headline,body,callout,subhead,footnote,caption1,caption2}-{size,line,weight,track}`, `--type-brand-{hero,xl,logo}-*`, `--type-score-*` |
| Spacing | `--space-0` … `--space-11` (4 pt grid: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64), `--layout-margin`, `--layout-max` |
| Radius | `--radius-{xs,sm,md,lg,xl,2xl,sheet,frame,full}` |
| Borders and focus | `--border-{hairline,thin,thick,heavy}`, `--focus-ring-width`, `--focus-ring-offset` |
| Sizes | `--size-touch` (44), `--size-control-{sm,md,lg}`, `--size-icon-{xs,sm,md,lg}`, `--size-avatar-{xs,sm,md,lg,xl}`, `--size-switch-*`, `--size-hero*` |
| Elevation | `--shadow-0` … `--shadow-4` |
| Materials | `--material-glass`, `--material-glass-strong`, `--material-blur`, `--material-blur-thin`, `--material-stroke`, `--material-highlight` |
| Motion | `--dur-{instant,fast,base,slow,deliberate,reveal,loop}`, `--dur-bot-pause` (onboarding bot pacing between chat bubbles; pacing, so not reset by reduced motion), `--ease-{standard,out,spring,bounce}`, `--motion-reveal-blur` |
| States | `--state-pressed-scale`, `--state-pressed-overlay`, `--state-disabled-opacity` |
| Layers | `--z-{raised,tabbar,sheet,takeover,toast}` |
| Component dimensions | `--comp-*`: intrinsic sizes such as the badge, grabber and photo picker, kept in one place |

The type sizes are in `rem`, so all text scales with the user's text size setting. This has been tested up to 200 %.

## Appearance: System, Light, Dark

- `Theme.set('system' | 'light' | 'dark')` sets `data-appearance` on `<html>` and stores the choice in `localStorage['bro.appearance']`. System is the default.
- In System mode, `color-scheme: light dark` follows the OS, or the host's `data-theme` when one is set. `Theme` listens to `prefers-color-scheme` changes and updates `meta[name=theme-color]`.
- Any subtree can be forced with `data-appearance="light|dark"`. The showcase uses this to render light and dark side by side.
- The earlier saved preference (`bro-v1 → set.theme`) is migrated automatically.

## Brand palettes × appearance

The brand palette and the appearance are two independent properties. Together they produce the semantic tokens, and every component reads only those tokens:

```
brand palette  [data-brand]   ─┐
                                ├─> --b-* brand inputs (light-dark pairs) ─> semantic tokens ─> UI + BRO components ─> app
appearance     [data-appearance]┘
```

| Palette | Status | Primary / Secondary / Background / Supporting / Text |
| --- | --- | --- |
| Urban Lime | Production default | #D1F34A / #243E35 / #F5F5EF / #DCE3D7 / #171B18 |
| Electric Social | Experimental | #3449DB / #F8DF83 / #F5F4F0 / #DFE4FA / #171923 |
| Human Connection | Experimental | #28604D / #F5AC91 / #F7F3E9 / #D7E5D9 / #202820 |
| Social Orange | Experimental | #F45A32 / #343C35 / #F7F2E8 / #EAC9AF / #242321 |
| Digital Lavender | Experimental | #D0B9FA / #3A2D48 / #F8F5F1 / #EAE3F3 / #241D2D |

- Urban Lime uses the official semantic values from the brand specification. The other four are derived by `tools/palette.py`, which gives them their own light and dark sets and validates both for WCAG AA before writing them.
- Experimental palettes can only be selected in `ds.html`. The production app never offers a palette choice to end users.
- To add a palette: add it to `PALETTES` in `tools/palette.py`, run `python3 tools/palette.py --css out.css`, paste the block into `ds/tokens.css` §2, and add an entry to `Theme.BRANDS`. No component or screen changes.

## Liquid Glass

**Tab bar = iOS 26 geometry (measured from native):** capsule 62 pt high (`--comp-tabbar-h`), 21 pt from the left, right and bottom screen edges (`--comp-tabbar-inset`, over the home-indicator area like native), 4 pt padding (`--comp-tabbar-pad`). The selected tab sits on a glass lens (`.ui-tabbar__lens`) that slides between tabs. Scrolling content down minimises the bar to the selected tab (`.is-min`, like `tabBarMinimizeBehavior .onScrollDown`); scrolling up, reaching the top or tapping it expands it. `index.html` uses `viewport-fit=cover`, and `.ui-app` pads the top with `env(safe-area-inset-top)`.

**What the web can and cannot do:** clear glass (`--material-glass-clear`, `--material-blur-clear`) and a specular rim (`--material-specular`: bright top edge, faint lower edge, thin inner ring) get close, but real Liquid Glass refraction (lensing of the content behind) is drawn by iOS itself and is not available to web pages in Safari. A native SwiftUI tab bar gets it automatically.

Glass (`--material-glass*`) is used only for floating chrome that sits over content:

- the tab bar
- navigation buttons over media
- inline chat navigation
- toasts
- alerts

Never use it for content cards, lists or primary surfaces. With `prefers-reduced-transparency`, glass becomes solid `--bg-elevated-2`.

## Base components (`BRODS.UI`)

`button` (variants `filled | tinted | gray | neutral | plain | inverse | on-inverse | destructive | on-brand | on-brand-ghost`; states pressed, `loading` and `disabled`; sizes `sm | md | lg`; `block`, `grow`, `href`), `iconButton` (`glass | gray | filled`), `navbar` (`large | inline | overlay`, `identity`), `tabbar`, `segmented` (radiogroup with arrow keys), `list`, `cell` (icon, media, detail, chevron, trailing, destructive, disabled), `switchCell`, `section` (header, title, footer), `chip` (`aria-pressed`), `chips`, `tag` (`action | inverse | light | media | scrim`), `badge`, `field` (label, multiline, pill), `search`, `slider` (`disabled`), `stepper`, `progress`, `avatar` (person, locked, group, initial; `xs | sm | md | lg`, round, reveal), `choice` (`media` slot for a visual above the title), `card`, `file`, `sheet`, `menu` (action sheet with Cancel), `alert` (alertdialog), `toast`.

## BRO components (`BRODS.BRO`)

| Component | Function | Rule it carries |
| --- | --- | --- |
| Bro Card | `broCard` | One suggestion at a time, with reasons first and the photo locked |
| Match Score | `matchScore` (`overlay`, `meter`, `inline`) | Always shown together with reasons, never alone |
| Interest Chip | `interestChip` (neutral, shared, selectable, cover) | Shared interests are highlighted and announced to screen readers |
| Bro Request | `broRequest` | Accept and decline carry equal weight. The sender is not notified of a decline |
| Group Card | `groupCard`, `members` | Shows what the group is looking for and its tool |
| Profile Reveal | `profileReveal`, `nameplate` | The photo stays locked until a mutual match, then animates in. The locked cover (`.bro-reveal--locked`) is an Aurora Field (below), then one column: interests, a photo hint ("Profiilissa on kuva – näette toistenne kuvat, kun olette broja", or "Ei vielä kuvaa" when `person.ph===0`) and the name. It grows with text instead of overlapping; `--comp-cover-top` keeps clear of the score badge and overlay nav |
| Verification | `verification` (`badge`, `inline`, `cta`) | Free for everyone |
| Daily Bro Progress | `dailyProgress` | The daily set is finite, so there is no endless loop |
| Conversation Preview | `conversationPreview`, `convoList` | Unread is shown as a dot plus a label |
| Empty State | `emptyState` | Always offers a next step |
| Plan | `plan({kicker,title,meta,action,value,followUp})` | An agreed meeting in Brot. `followUp` holds "Kerro, miten meni" until the survey is answered |
| Chat parts | `bubble`, `sender`, `note`, `typing`, `meetCard` (`followUp` slot: "Miten meni?"), `starters`, `composer` | Moving from message to meeting is one tap |
| Profile parts | `prompt`, `trait`, `idea`, `feature`, `tool` | – |
| Theme Preview | `themePreview({appearance})` (`light`, `dark`, `system` = halves side by side) | A tiny static screen drawn with the real tokens in a forced appearance; used in the onboarding appearance step inside `UI.choice({media})`. Choosing applies the theme at once |
| Onboarding conversation | `botSay()` in app.js (the app's own welcoming voice, not a named bot persona) + `.bro-bot`, `BRO.typing` | One bubble at a time, `--dur-bot-pause` apart, typing indicator between, `role=log`. Inputs stay usable while the bot talks. Bubbles already on screen get `.bro-bot__bubble--still` on re-render, so a chip tap does not replay them (asserted in the test). The rest of the profile (photo, bio, 5+ interests, verification) is a checklist in Minä, not extra onboarding steps |
| Celebration | `takeover` | Brand field. Used for matches only, never for upsell |

## Brand system (Layer 4b)

Brand assets are components in `BRODS.BRO`, styled in `ds/components.css` (Layer 4b block) and documented in `ds.html` sections Periaatteet → Somepohjat.

| Asset | Function | Notes |
| --- | --- | --- |
| Wordmark | `BRO.wordmark({surface,size,tagline,monogram})` | Variants: lime (default on paper/ink), forest, mono-dark, mono-light. The dot is the only accent. Monogram "B." for small spaces |
| App icon | `BRO.appIcon({variant,size})` | Default (lime), iOS dark (forest + lime), iOS tinted (system tint). Radius `--radius-app-icon` (22.37 %, Apple squircle approximation) |
| Clear space & minimum size | `.bro-clearspace`, `--logo-clearspace`, `--logo-min-*` | Clear space = height of the dot (0.5 em of the wordmark). Minimums: 64 px / 18 mm wordmark, 120 px / 35 mm with tagline, 20 px / 6 mm monogram |
| Aurora Field | `BRO.aurora({id,interests})`, `BRODS.auroraFields()` | Background of the locked profile card. Dark forest base, three blurred brand fields (lime, sage, pressed lime), a 3.5 % fine texture and a calm dark bottom zone for the name. Deterministic: FNV-1a seed from id + sorted interests → Mulberry32; never uses age, place or gender. Field centres stay in the top 62 % and at least 22 % of the diagonal apart. Same in light and dark appearance (a branded dark object). Per card only custom properties are inline; all styling is in `.bro-aurora`. Modifiers: `flip` (calm top, group card titles), `calm` (dimmed, text everywhere: group hero, Plus hero, forest frames), `lime` and `paper` (marketing). Also behind portraits (`art()`, as SVG), group avatars and theme previews. `shapes(seed)` remains only as a short name for an Aurora Field. Verified by `tools/test-aurora.py` (people and groups) |
| Pattern (colour field) | `BRO.pattern({surface,seed,ratio})` | An Aurora Field in a rounded box; surface forest, lime or paper. Replaces the old geometric pattern |
| Frame | `BRO.frame({format,surface,kicker,hero,title,body,chips,cta,media,pattern})` | Marketing layouts. Formats: square 1:1, portrait 4:5, story 9:16, landscape 1.91:1, store 9:19.5, poster 3:4, billboard 3:1. Type and padding scale with the frame (`cqi`), so one definition serves every size |
| Device | `BRO.device(html)` | Renders real production components inside a scaled phone for store screenshots. Always light appearance |
| Photo brief | `BRO.photo({title,brief,treatment})` | A placeholder that states the shot, not a fake photo |

Brand rules that the showcase documents in Finnish:
- **Principles.** Friendship first, never dating. Fewer, better. Real places, not platforms. Everyone fits: no ethnicity, background or gender cues; Broo has no gender at all and people use nicknames. Warm, never loud.
- **Typography.** Archivo (expanded, 800–900) for brand moments only; SF Pro for everything functional. Headlines ≤ 5 words, sentence case, full stop allowed.
- **Photography.** Groups doing something together, natural light, real Finnish places, mixed ages and backgrounds. No couples, sunsets, six-packs, stock high-fives or AI-generated people. Optional Deep Forest duotone for headline backgrounds.
- **Illustration.** Flat portraits from `art()` plus the four geometric primitives. No 3D, no "AI sheen".
- **Gradients are allowed (30.12.2026, Tomi).** Use them with care: brand colours only, nothing bright behind text, and text contrast still checked. The Aurora Field on the locked profile card is the reference example.
- **Iconography.** SF-Symbol-style line icons from `ICONS`, 1.75 stroke, rounded joins. One icon = one meaning.
- **Tone of voice.** Direct, warm, a little playful; never playful about safety, money or privacy. Friendly standard Finnish with informal "sinä" address: no slang and no spoken forms (sä, sun, mä) in the app's own voice (bot, buttons, titles, conversation starters, toasts). Sample users' own texts (bios, chats) may stay colloquial. Do/don't pairs for ten situations are in `ds.html` → Äänensävy.
- **Marketing tokens.** Marketing frames use the fixed `--brand-*` tokens (lime, pressed lime, forest, paper, sage, ink) so a poster looks the same whatever appearance the viewer's device is in. App UI never uses `--brand-*`.

## Production-ready vs simulated

| Area | Status | Notes |
| --- | --- | --- |
| Design tokens, palettes, light/dark | Production-ready | Single source, AA-validated by `palette.py`, guarded by `check-tokens.py` |
| Component library (`UI.*`, `BRO.*`) | Production-ready (web) | A native iOS app needs a SwiftUI implementation of the same tokens |
| Accessibility patterns | Production-ready | Focus management, roles, contrast, large-text mode: tested, see report below |
| Brand assets (wordmark, icon, pattern, frames) | Production-ready (web) | Rendered from components. Print-ready SVG/PDF masters are not produced yet |
| Marketing, App Store and social templates | Concept | Real components, but no produced campaign or store screenshots |
| Photography | Brief only | Placeholders describe the shot |
| Brand typeface (Archivo) | Interim | Swappable through `--font-brand` |
| Profiles, matching, compatibility | Simulated | Fixed sample profiles, scored in the browser |
| Request acceptance, replies | Simulated | Timed auto-accept and auto-reply |
| Groups and group matches | Simulated | Sample groups, timed approval |
| Verification | Simulated | No real selfie check |
| Age limit (16+) and age bands | Simulated | Self-declared birthday; no identity check. 16–17 only meet 16–17 |
| Age search (mutual) | Simulated | Sample profiles carry `hk`; scored in the browser. No gender anywhere |
| Nicknames (unique) | Simulated | Checked against nicknames known to the browser; the server must enforce uniqueness |
| "Miten meni?" after a meeting | Simulated | Answers stay in this browser; nothing is sent |
| Report and block | Partial | Block works locally; reports are not sent anywhere |
| Broo Plus, Bro-bono, payments | Simulated | No App Store purchase, no billing |
| Photo upload | Simulated | Resized and stored in this browser only |
| Accounts, login, backend | Missing | All data lives in localStorage (`bro-v1`) |

## Accessibility (WCAG 2.2 AA target)

- **Contrast.** All 22 audited pairs pass in light and dark for all five palettes. The pairs cover text, links, buttons and their pressed state, match, profile, the brand field, bubbles, status colours, control borders, focus and the logo dot (see `ds.html` → Saavutettavuus). Status colours were darkened in light mode and lightened in dark mode so that they pass on every palette surface.
- **Targets.** Every control is at least 24 px (WCAG 2.5.8). Small buttons and chips get an invisible 44 pt hit area. Steppers and tags are the only ones that are visually lower.
- **Focus.** Every control shows a 3 px `--color-focus` ring. Dialogs move focus in, trap Tab, close on Esc and return focus to the element that opened them.
- **Semantics.**
  - Switches use `role=switch`, segmented controls `role=radiogroup` and toggle chips `aria-pressed`.
  - Chats are `role=log`, and toasts and typing indicators are `role=status`.
  - Sheets are `dialog` with `aria-modal`, and alerts are `alertdialog`.
  - Decorative images and icons are `aria-hidden`. Locked avatars are named "Name, kuva piilossa".
- **Motion.** `prefers-reduced-motion` or `data-motion=reduce` sets all durations to about 0 and removes animations.
- **Text scaling.** Type is in rem. Brand screens scroll instead of clipping at 200 %. When the app column is narrower than 18 root-em (≈ 320 px at 130 % text, any phone at 200 %), `Theme.checkTextSize()` sets `data-text-large` on `<html>`: choice grids go to one column, paired buttons and alert buttons stack, buttons wrap, decorative shapes in the group hero step aside, and headlines are capped with `--type-*-fit` tokens (`cqi`) so long Finnish words do not clip. Container queries can't do this: Chromium resolves `rem` in `@container` conditions against 16 px, not the user's text size.

## Test report (30.12.2026, automated, real results)

Commands: `python3 tools/test-app.py --axe node_modules/axe-core/axe.min.js` and `python3 tools/test-showcase.py --axe …` (Playwright Chromium, axe-core 4.14.1, rules tagged WCAG 2.0/2.1/2.2 A and AA).

**App:** 60 states per run (onboarding is 10 steps: appearance, nickname, birthday, city, friend type, interests, personality, photo, settings, Brotokolla), (×3 viewports: 320×568, 390×844, 430×932) (onboarding 1–7 incl. birthday and the paced bot bubbles, under-16 block, 16–17 onboarding/Discover/Porukat/Me, legacy account age check, age search narrowed, nickname drawn/redrawn/taken, "Miten meni?" survey and its safety follow-up, Brotokolla from the meeting sheet, Discover, profile, match, chat, meeting sheet, connections, requests, groups, group chat, group match, create group, Me, edit, Brotokolla, Plus, Bro-bono, filters, report, alerts, "daily set seen").

| Viewport | Appearance | Text | axe violations | Horizontal overflow | Text wider than its box | JS errors |
| --- | --- | --- | --- | --- | --- | --- |
| 320×568 | light | 100 % | 0 | 0 | 0 | 0 |
| 320×568 | light | 200 % | 0 | 0 | 0 | 0 |
| 320×568 | dark | 100 % | 0 | 0 | 0 | 0 |
| 320×568 | dark | 200 % | 0 | 0 | 0 | 0 |
| 390×844 | light | 100 % | 0 | 0 | 0 | 0 |
| 390×844 | light | 200 % | 0 | 0 | 0 | 0 |
| 390×844 | dark | 100 % | 0 | 0 | 0 | 0 |
| 390×844 | dark | 200 % | 0 | 0 | 0 | 0 |

**Showcase (`ds.html`):** 0 axe violations, 0 overflow, 0 JS errors and 0 contrast-audit failures in all 5 palettes × light/dark, and for Urban Lime also at 200 % text. No unscoped overrides of production classes and no hand-written component markup (only four production layout wrappers are used directly).

**Other checks:** keyboard (dialog focus in, focus trap, Esc returns to the opener, segmented arrow keys), reduced motion (durations 1 ms), legacy `bro-v1` data migration, `check-tokens.py` and `palette.py` (all palettes AA): pass.

**Fixed because the tests found them:** locked profile cover: interests, lock label and name overlapped at 320 px and at 200 % text (now a growing column); onboarding "Valmis" screen: tilted avatar covered the headline at 430 px (now a round avatar in flow); "Muunsukupuolinen" chip clipping at 320 px/200 % (chips now wrap at a soft hyphen, `max-width:100%`); segmented control overlapping itself at 320 px/200 % (now scrolls, selected segment kept in view); app shifting sideways when a field took focus (`overflow:clip`); scroll regions not keyboard-reachable; card button name not containing its visible text; `aria-label` on role-less elements (members, match score, logo); Social Orange ghost button below 4.5:1; long titles, slider labels, buttons, choice cards and alerts clipping at 200 % text; marketing frames rendering text at 5 px (padding in `cqi` resolved against the wrong container).

**Not automated / needs manual review:**
- axe reports about 80–90 "needs review" contrast items per showcase run and a few in the app: text over pseudo-element backgrounds, overlapping layers and illustrations, which axe cannot measure. The colour pairs behind them are covered by the token contrast audit (22 pairs × 5 palettes × 2 appearances, all pass); the cover interest chips (Near Black on Warm Off-White) were checked by hand.
- VoiceOver and a real iPhone with Dynamic Type have not been tested. Browser zoom/text 200 % is the proxy.
- Stacked member initials in group cards deliberately overlap (avatar stack); they are `aria-hidden` and the count is announced.

## Governance

- Reuse before creating. Check `UI.*` and `BRO.*` first, then extend an existing component with a prop or a `--modifier`. Create a new component only when no existing one can express the need, and add it to `ds.html` and this document in the same change.
- No raw values outside `ds/tokens.css`. `python3 tools/check-tokens.py` must pass.
- New colours start as primitives, then become semantic tokens with separate light and dark values and a checked contrast.
- Preserve the `data-a` / `data-v` contract and the `bro-v1` storage shape. Migrate saved data instead of breaking it.

## Showcase (`ds.html`)

The showcase uses the production components, not replicas.

- Brand palette selector (production plus experimental) and appearance selector (side by side, System, Light, Dark), plus text size and motion controls.
- Urban Lime overview, primitives and semantic tokens, brand and interface typography, spacing and radius, materials, icons, motion, base components and BRO components with their states.
- A component inspector that shows one component at a time without app logic.
- Example screens: the real app in light and dark at the same time.
- Accessibility: a live contrast table for the selected palette and a summary across all five.
- Brand sections: principles, logo system, app icon, clear space and minimum sizes, brand typography, graphic language, photography, illustration, iconography, tone of voice, marketing layouts, App Store concepts, social templates, and the production-vs-simulated table. Each section renders `BRODS` functions; the showcase's own `<style>` only defines `.ds-*` layout and scopes any override under a `.ds-*` container (checked by `tools/test-showcase.py`).

## Remaining inconsistencies

- Profile photos are illustrated. Real photos will need a treatment rule: forest duotone or a neutral grade, tested on the cover.
- Archivo (expanded) stands in as the brand face. A licensed editorial typeface can replace it through `--font-brand` alone.
- Steppers and tags are visually under 44 pt; they meet WCAG 2.5.8 (24 px).
- The `--illu-*` colours are still used for portrait skin and hair. They are content, not UI, and stay constant across palettes.

## Audit before the system (December 2026)

The app was a single HTML file with about 360 lines of CSS. It had 90 hardcoded colours in the CSS, 100 inline style attributes and 100 hex colours in the JS, and around 130 ad-hoc class names. Brand colours were hardcoded and there was no focus management, no palette layer and no text scaling. All of this now lives in the layers above, with the same flows, logic and saved data.
