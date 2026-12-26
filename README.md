# OMKOM website

The reviewed mixed light/dark portfolio, built on Laravel 13, Inertia 3 and React 19. The only page is the home route, `resources/js/pages/welcome.tsx`. The site has **no database and no user accounts**: the starter kit's login, registration, settings and dashboard (Fortify) were removed. Sessions use cookies, the cache is in memory and queues run synchronously.

## Run locally

Requirements: PHP 8.4.1 or newer with XML, mbstring, curl, ZIP, intl and bcmath; Composer 2; Node 22 (the CI runtime) and npm. Install the locked dependencies rather than upgrading major versions.

```sh
composer install
npm ci
cp .env.example .env
php artisan key:generate
npm run build
php artisan serve
```

Copy `.env.example` only when `.env` does not already exist. For active frontend development use the starter's `composer dev`.

In an Amp orb, the executable `.agents/setup` prepares dependencies and builds assets without replacing existing environment settings or application keys. `amp orb services ensure` starts the supervised Laravel review service, verifies `/up`, and prints its HTTPS portal. The service sets `APP_URL` and `ASSET_URL` to that portal so built assets use HTTPS. This is a review environment, not production hosting.

## Checks

```sh
composer validate --no-check-publish
npm run build
composer ci:check
```

The initial CI failure was a PHP platform mismatch: the locked Symfony 8.2 packages require at least PHP 8.4.1, but the workflow selected PHP 8.3. The workflow now uses 8.4, the declared minimum matches the lock, and no dependency versions were upgraded.

## Page structure and interactions

- `welcome.tsx` owns the landing markup. Its styles are scoped under `.omkom-site` in `resources/css/omkom.css` so the shared Tailwind base styles do not leak into it.
- `lib/portfolio.ts` owns the reviewed project descriptions, categories, links and disclosure text. `ProjectPreview` shares screenshots (client sites, the TillKom landing page, the Botswana Civics home page, a PowerPau development build and the Sikalame sign-in page) between cards and modal details. The work explorer opens on Client websites, first in the service list.
- `usePortfolio` owns service selection, responsive carousel position, project navigation and menu state. Software leads: the menu, focus strip and service panel list OMKOM's own products first and client websites last, and the explorer opens on Business software. Desktop presents the selected work (two client websites at a time) next to an aligned service panel; narrow layouts use horizontal tabs and a one-card carousel.
- The header's sun/moon button toggles dark mode through the starter's `useAppearance` hook (saved per visitor, defaulting to the system preference). Dark mode keeps the dark bands and inverts the light sections and dialogs; project screenshots keep their colours. The header and hero switch between cream (with the original colour logo) and ink (with the white-lettered logo). On short desktop screens (900px tall or less) the hero headline and photo also scale with screen height, so the headline, intro and buttons fit on the first screen. The header sits in a sticky top bar that compacts after scrolling. On phones an orange hamburger opens a full-screen menu under the header; while it is open the page behind is scroll-locked and inert, and Escape, the close button, any menu link or widening the screen closes it. `OmkomLogo` draws the logo's hash symbol in bar by bar (as the OMKOM logo does in the Botswana Civics footer): in the header on load, in the footer when it scrolls into view. Hovering either logo with a mouse draws it in again. It overlays the brand file's own symbol geometry and colours, and visitors who prefer reduced motion see the static logo. The "From purpose to product" steps each carry a brand accent (cyan through orange to a cyan-orange blend); their bars draw in and the steps rise one after another when the section scrolls into view, a soft glow then runs along the bars, and hovering lifts a step. Reduced-motion visitors see them static.
- `PortfolioDialog` connects React state to native modal dialogs, preserving browser focus containment and Escape dismissal. Project details open in a dialog.
- Contact buttons (`enquiryEmail` in `lib/portfolio.ts`) open the visitor's email app with a new message to kenna@omkom.co.bw. **The site does not send or store enquiries.** No backend writes, migrations, production credentials or external form services were introduced.

Architecture: reviewed — the static prototype is now an Inertia home page with local React state and public assets. There is no authentication or persistence layer. No reusable engineering-framework policy change was introduced.

## Assets, provenance and launch boundaries

`public/omkom/brand` contains the owner-supplied vector exports and palette. The pack describes these as traced/reconstructed exports, not original designer masters. The original owner-supplied PNG is retained at `public/omkom/assets/omkom-logo-original.png` (SHA-256 `ac097b7b75a79acd0ec3f026ab2f7baa7cdd8a66dfd696254b82ecd0215a4aa0`).

The header/footer's `omkom-logo-horizontal-color-dark.svg` is a disclosed derived export: only the ink fill changes to white; the supplied cyan/orange paths and proportions are unchanged. It has no background plate. Root `favicon.svg` and the multi-resolution ICO use the original cyan/orange symbol with transparent padding, without a cream square. The Apple touch icon remains the supplied platform asset.

Client homepage captures were taken on 1 December 2026 from the owner-confirmed live sites: kwenasafaris.com, leafgoldtravel.com, roroil.com and trekbondbw.com. Content and photographs belong to their clients; approve public portfolio use before launch. Kwena, Leafgold and Trek-Bond build details came from their accessible project threads; ROR Oil has no verified stack claims.

Company/product context came from the accessible OMKOM brief, Botswana Civics and current TillKom decisions. TillKom supersedes the earlier Kompos name; planned wallet integrations are not represented as live. TillKom is shown by its OMKOM-designed landing page (sample figures), Botswana Civics by its home page captured on 26 December 2026, PowerPau by a development-build screen, and Sikalame by its sign-in page until a public landing page is ready. Public product-launch status and commercial outcomes are not asserted.

The hero photograph (`team-laptop.jpg`) is free-licence Pexels stock by Ninthgrid (photo 30689114), credited on the page as stock, not the OMKOM team. The additional retained studio image is stock (`photo-1522071820081-009f0129c71c`). Original team/product photography, client endorsements and original designer vector masters were not supplied.

Public contact details came from the owner's OMKOM letterhead. Confirm them, the proposed services/process copy, client permissions and product imagery before production. Production metadata/social image URLs, privacy/legal content, hosting and monitoring remain separate launch decisions. Nothing in this integration pushes, deploys or changes DNS.
