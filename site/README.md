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
| `/consult` | Online consultation — how it works, fees, what it can cover     |

Routing uses `HashRouter`. GitHub Pages serves static files with no rewrite
rule, so a deep link like `/profile` would 404 on reload; the hash keeps
routing client-side.

## Before launch — fill in the unknowns

Four facts are not yet known and are rendered as **visible amber placeholders**
rather than guessed. All four live in one file, [`src/data/clinic.ts`](src/data/clinic.ts):

- `doctor.registrationNo` — state council registration number
- `fees.chamber`, `fees.online`, `fees.followUp` — consultation fees
- `chambers[].hours` — days and opening hours for both chambers
- the Akra chamber's full street address, if more precise than the signboard

Replace each `TODO(...)` call with the real string. Nothing else needs editing;
the placeholder styling disappears automatically once a value is no longer
wrapped in brackets (see `isPlaceholder`).

## Content

Site copy lives in [`src/data/content.ts`](src/data/content.ts). The wording
came from the static draft the clinic approved (`dr_zaids_homeo_care (4).html`)
— the *content* was signed off, the visual design of that draft was not.

## Design

The palette and logo are taken from the physical clinic signboard (red cross,
blue field, white) so the site and the board outside the chamber read as the
same practice. The ECG trace that runs across the board is reused as the site's
connective element — it divides sections and draws itself on scroll
([`src/components/Ecg.tsx`](src/components/Ecg.tsx)).

Type is Fraunces (headings) + Inter Tight (body) + Noto Sans Bengali.

All three pages pass WCAG 2.1 AA contrast; small text in brand red uses the
darker `--red-text` token, since `--red` falls below 4.5:1 on the paper
background.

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

`public/img/` holds the doctor's photos, background-removed and exported as
responsive WebP. They are generated assets — the originals are not in the repo.
