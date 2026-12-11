# Public site — Dr. ZAID'S HOMEO CARE

The clinic's public marketing site: a standalone static app deployed to GitHub
Pages at <https://mdsaif45.github.io/dr-zaid-homeocare/>.

It is deliberately separate from `client/` (the clinic-facing dashboard). This
app ships no API client, no auth and no patient data, so it can be served as
static files.

## Pages

| Route      | Purpose                                                        |
| ---------- | -------------------------------------------------------------- |
| `/`        | Landing — hero, conditions, online consult, FAQ, chambers       |
| `/profile` | The doctor — credentials, approach, where to find him           |
| `/consult` | Online consultation — how it works, what it can cover           |

Routing uses `HashRouter`. GitHub Pages serves static files with no rewrite
rule, so a deep link like `/profile` would 404 on reload; the hash keeps
routing client-side.

## Languages

Every page is available in English and Bengali, switched from the header
(beside the menu on phones). The choice is remembered in `localStorage`
(`dz-lang`); a first visit picks Bengali if the browser asks for it.

- One-off labels: [`src/i18n/strings.ts`](src/i18n/strings.ts)
- Conditions, steps and FAQs: [`src/i18n/content.ts`](src/i18n/content.ts)
- Clinic facts (addresses, hours): [`src/data/clinic.ts`](src/data/clinic.ts)

Every entry needs both `en` and `bn`, so a missing translation is a type
error, not English text in the middle of a Bengali page. Bengali copy uses
Bengali numerals. **Have a native speaker proofread the Bengali before
relying on it** — it was translated from the approved English draft.

## Content

English wording comes from the static draft the clinic approved
(`dr_zaids_homeo_care (4).html`) — the *content* was signed off, the visual
design of that draft was not. Chamber hours come from the practice's Google
Business listings. Fees and the registration number are intentionally not
shown; fees are confirmed on WhatsApp when booking.

## Design

The logo is the real artwork cut from the clinic signboard (`public/img/logo-*`,
`mark-*`), and the brand red `#c81a21` and blue `#1366aa` are pixel-sampled
from the board's flat fields, so the site and the board outside the chamber
read as the same practice. The ECG trace that runs across the board is reused as the site's
connective element — it divides sections and draws itself on scroll
([`src/components/Ecg.tsx`](src/components/Ecg.tsx)).

Type is Fraunces (headings) + Inter Tight (body) + Noto Sans Bengali.

Verified in both languages at 360, 375, 390, 412, 768, 820, 1024 and 1440px
wide: WCAG 2.1 AA contrast, no horizontal overflow, 44px touch targets, and
the WhatsApp booking button on the first screen. The floating WhatsApp button
appears only when the page's own booking button is off screen.

## Commands

```sh
pnpm --filter dr-zaid-site dev      # dev server
pnpm --filter dr-zaid-site build    # production build -> site/dist
pnpm --filter dr-zaid-site preview  # preview the build
```

## Deployment

Pushing to `main` with changes under `site/**` triggers
[`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml),
which builds with `BASE_PATH=/<repo-name>/`, verifies the asset prefix and
images, then publishes `site/dist`.

## Images

`public/img/` holds the doctor's photos (background-removed, responsive WebP)
and the signboard logo (transparent PNG). They are generated assets — the
originals are not in the repo.
