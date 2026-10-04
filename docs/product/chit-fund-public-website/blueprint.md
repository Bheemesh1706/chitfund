# UI blueprint — public chit-fund website

Status: implementation contract. All application paths named below are **future paths**; this repository has documentation only. The approved structure/content in `ux-notes.md` is retained. Theme and font refinement is intentionally a bounded final implementation pass before QA, not a structural redesign.

## Stack Summary (with evidence)

This is a greenfield Next.js App Router interface using integrated Payload, PostgreSQL, Tailwind CSS and selectively vendored shadcn/ui primitives. `README.md:1-14` and `spec.md:21-24` establish the stack; no `package.json`, source route, Tailwind configuration, component inventory or e2e harness exists. Therefore reuse-first is suspended: this blueprint establishes the future conventions. Backend DTOs and endpoint behavior are authoritative in `blueprint-be.md:21-58` and its Read-Write Path Map.

Use `pnpm` as the new package manager (create `package.json` and `pnpm-lock.yaml` in the implementation phase). Use `src/app` App Router, Tailwind semantic CSS variables in `src/app/globals.css`, and colocated feature folders under `src/features`. Components are server components unless they need browser event handling, local input state, focus management, URL mutation or asynchronous submission.

Future conventions:

- Route modules compose server-side DTO reads. They do not query Payload directly except through the named server ports in `blueprint-be.md`.
- `src/components/ui/*` contains only shadcn-generated primitives; `src/components/site/*` contains reusable public shell/presentation components; `src/features/*` owns feature-specific server/client pairs and tests.
- Add a primitive only when browser behavior warrants it. Exact initial commands: `pnpm dlx shadcn@latest init -t next`; `pnpm dlx shadcn@latest add button badge card input label select textarea alert alert-dialog sheet accordion skeleton separator`. Do not add DataTable, Chart, Carousel, Command or DatePicker for this scope.
- Direct imports only (for example `@/components/ui/button`), never a UI barrel. Use native `<details>` for FAQ disclosure and native `<form>`/URL search parameters for filters.
- Future e2e harness: Playwright under `e2e/`, using data attributes named in this blueprint. There is no existing e2e test to reuse; each implementation step below introduces its own test/specification.

## Component Mapping

`mockup.html` generates identifiers from route/region templates rather than listing every concrete ID statically. Its default live-DOM scan is recorded as 13 regions in `.state.md` (UX outcome), but the implementation must preserve all **30 data-qa identifier families** exposed by its route/state generators. The table has **30 mapping rows**, one per family; brace expansions name every future concrete ID in that family. This is the complete mapping of live review regions, including state-only regions.

| Mockup data-qa id / family | Mockup element | Future component path | Props + variants | Verdict | Design Scale values the region uses |
| --- | --- | --- | --- | --- | --- |
| `review-toolbar` | Offline-only review toolbar | Not shipped; retain only at `docs/.../mockup.html` | N/A | existing (review artifact) | N/A |
| `review-{route,locale,state,auction-scenario,variant}` | Offline-only selectors | Not shipped | N/A | existing (review artifact) | N/A |
| `review-header-strip` | Offline-only review provenance | Not shipped | N/A | existing (review artifact) | N/A |
| `shell-demo-banner` | Persistent sample/preview warning | `src/components/site/demo-banner.tsx` | `message`, `isPreview` | new — governed preview state needs a reusable shell surface | `--sand --gold --small --s2 --s4 --rule` |
| `shell-identity` | Supplied company logo/name/locality home link | `src/components/site/site-identity.tsx` | `locale`, `siteName`, `locality`, `logo: PublicMedia`; responsive `<Image>` with intrinsic dimensions | new — no component inventory exists | `--control --r-pill --gold --maroon --s2` |
| `shell-navigation` | Desktop primary/help navigation and active route | `src/components/site/site-navigation.tsx` | `items`, `activeRoute`, `locale` | new | `--target --small --s2 --line --maroon` |
| `shell-mobile-menu` | Open/close mobile navigation | `src/components/site/mobile-navigation.tsx` | `items`, `activeRoute`, `locale`; client leaf | add-primitive — `pnpm dlx shadcn@latest add sheet` | `--target --r-control --s2 --bp-mobile` |
| `shell-language-switch` | Equivalent English/Tamil page link | `src/components/site/language-switch.tsx` | `locale`, `routeKey`, `searchParams`; server link | new — preserves counterpart route/query | `--target --r-control --maroon --paper` |
| `shell-enquire` | Header enquiry link | `src/components/site/enquire-link.tsx` | `locale`, `planStableKey?` | new — contextual URL construction | `--target --small --maroon` |
| `review-annotations` | Offline-only annotation rail | Not shipped | N/A | existing (review artifact) | N/A |
| `shell-footer` | Sitemap/legal/recovery footer | `src/components/site/site-footer.tsx` | `items`, `locale` | new | `--s7 --s8 --line --small` |
| `screen-{home,about,how,plans,why,auctions,current,upcoming,branch,faqs,contact,privacy,terms,grievance,accessibility,regulatory,not-found}-frame` | Route frame | `src/components/site/page-frame.tsx` | `children`, `pageKey`, `status?` | new — one semantic main/page boundary | `--shell --prose --s10 --s4` |
| `screen-{same route keys}-label` | Mockup-only screen label | Not shipped | N/A | existing (review artifact) | N/A |
| `screen-home-{hero,process-preview,plan-preview,auction-preview,evidence-note}` | Home education/preview regions | `src/features/content/home-page.tsx` | `page`, `plans`, `auctions`; server | new — combines Page/Plan/Auction DTOs | `--display --h2 --lead --s8 --s10 --card-min` |
| `screen-about-{introduction,evidence-register,location-context}` | About/evidence/locality regions | `src/features/content/about-page.tsx` | `page`, `branches` | new | `--h1 --h2 --prose --s5 --line` |
| `screen-how-{process,glossary,obligations,worked-example}` | Process and risk/example regions | `src/features/content/how-chits-page.tsx` | `page` typed blocks | new | `--h1 --h2 --lead --s4 --s6 --cream` |
| `screen-plans-{goal-filter,comfort-filter,comparison,terms-panel}` | Plan discovery and disclosure regions | `src/features/plans/plans-page.tsx` | `plans`, `filters`, `locale`; server | new | `--card-min --s4 --s6 --r-card --paper` |
| `screen-why-{checklist,pending-evidence,questions}` | Due-diligence regions | `src/features/content/why-us-page.tsx` | `page` | new | `--h1 --h2 --s4 --cream --line` |
| `screen-auctions-{overview,current-link,upcoming-link,privacy-note}` | Auction landing regions | `src/features/auctions/auction-overview-page.tsx` | `result`, `locale` | new | `--h1 --h2 --s4 --s6 --paper` |
| `screen-{current,upcoming}-{freshness,filters,results,pagination}` | Current/upcoming notices | `src/features/auctions/auction-list-page.tsx` plus `auction-filter-form.tsx` | `scope`, `result`, `filters`, `locale`; form is client leaf only if progressive navigation is retained | new — server list with URL state | `--s3 --s4 --s5 --r-card --danger --gold` |
| `screen-auction-{filter-error,empty}` | Filter error and zero-result states | `src/features/auctions/auction-list-state.tsx` | `kind: 'invalid-filter'|'empty'`, `resetHref` | add-primitive — `pnpm dlx shadcn@latest add alert` | `--danger --rule --s3 --s4 --r-card` |
| `screen-branch-{details,contact-status,directions-status}` | Branch and inert contact/directions state | `src/features/support/branch-page.tsx` | `branches`, `locale` | new | `--h1 --s4 --s6 --line --disabled-opacity` |
| `screen-faqs-{search,faq-list,unanswered}` | FAQ search, disclosures, recovery | `src/features/support/faq-page.tsx` and `faq-search.tsx` | `faqs`, `initialQuery`, `locale`; search client leaf | add-primitive — `pnpm dlx shadcn@latest add accordion` (native details remains acceptable) | `--h1 --s3 --s4 --target --paper` |
| `screen-contact-{context,form,consent,feedback}` | Contextual enquiry form and outcomes | `src/features/enquiry/enquiry-form.tsx` | `locale`, `selectedPlan?`, `consentVersion`; client leaf | add-primitive — `pnpm dlx shadcn@latest add input label select textarea alert` | `--control --textarea --target --s3 --s4 --success-bg --danger` |
| `screen-contact-error-summary` | Linked field-error summary | `src/features/enquiry/enquiry-error-summary.tsx` | `errors`, `focusTarget` | add-primitive — `pnpm dlx shadcn@latest add alert` | `--danger --rule --s3 --r-card` |
| `screen-{privacy,terms,grievance,accessibility,regulatory}-{review-status,document,related}` | Legal pending/document/recovery | `src/features/support/legal-page.tsx` | `document`, `kind`, `locale` | new | `--h1 --h2 --s4 --cream --line` |
| `screen-not-found-{explanation,recovery}` | Unknown locale/path recovery | `src/app/not-found.tsx` and `src/components/site/not-found-content.tsx` | `locale?` | new | `--h1 --lead --s4 --target --maroon` |
| `screen-tamil-approval` | No-fallback Tamil pending panel | `src/components/site/tamil-approval-pending.tsx` | `contentKind` | add-primitive — `pnpm dlx shadcn@latest add alert` | `--cream --gold --s4 --r-card` |
| `screen-{home,about,how,plans,why,auctions,current,upcoming,branch,faqs,contact,privacy,terms,grievance,accessibility,regulatory,not-found}-state` | Loading/empty/error/success state container | `src/components/site/route-state.tsx`; plus route `loading.tsx`/`error.tsx` | `kind`, `retryHref`, `children` | add-primitive — `pnpm dlx shadcn@latest add skeleton alert` | `--s4 --s5 --r-card --paper --sand --danger` |
| `screen-staff-{frame,collection-nav,editor,approvals,publication,versions,enquiry-sink}` | Governance demonstration | Not in public UI; Payload Admin implements staff surfaces | Payload Admin configuration, no public route | existing (review evidence only) | N/A |

## Layout & Composition

**Shared route layout.** Future `src/app/[locale]/layout.tsx` validates locale and reads `getSiteShell(locale)` from backend Step 4. It renders skip link → `DemoBanner` → header (`SiteIdentity`, `SiteNavigation`, `LanguageSwitch`, `EnquireLink`) → one `<main>` page frame → `SiteFooter`. `SiteIdentity` uses the owner-supplied logo as the preview identity source, copied at implementation time to future `src/assets/brand/sri-karumari-amman-logo-preview.jpeg` (then optimized/transcoded with intrinsic dimensions). It keeps aspect ratio and is constrained to `--control` high on compact/header surfaces; it may appear once more in the footer at a smaller responsive size. Header text contains the corrected Sri Devi Karumari Amman Chit Funds business name/locality in HTML, so the raster is never the sole readable company text. Use meaningful alt text such as “Sri Devi Karumari Amman Chit Funds logo” when it is the linked identity; use empty alt only for a truly adjacent duplicate logo. The same approved preview asset may provide favicon/social-preview source material where the framework format permits. Desktop has a centered `--shell` 1120px container; at `--bp-mobile` (760px) mobile navigation moves into a Sheet, content becomes one column, and the 16px gutter (`--s4`) is used. No fixed footer and no horizontal data table.

**Pages.** Use `src/app/[locale]/(public)/.../page.tsx` route modules for the M01 matrix. Home uses education-first hero then three previews. About/how/why/legal use a max `--prose` content column. Plans displays three equal-width cards above or beside filters; at 760px cards stack. Auction current/upcoming remain vertical notice cards at every width, with the filters stacked under 760px. Branch keeps disabled fake-contact actions visibly inert. FAQ uses a compact search followed by content-height disclosures. Contact is one column at narrow width and two-column only above 760px; it never hides required labels.

**Locale.** Every page has exactly one `h1`; `html lang` comes from the route locale. Tamil body text uses `--lh-ta`, zero letter-spacing and content-driven height. Legal/financial content with missing Tamil renders `TamilApprovalPending`, never English fallback. The language switch maps the current route key and carries only safe search parameters (`group`, `from`, `to`, `page`, `plan`).

**Theme/font polish boundary.** Before QA, a dedicated final step may adjust only semantic token values and the font stack in `src/app/globals.css`. It may not reorder content, alter controls/actions or change information hierarchy. The supplied official logo is used only as contained business identity in header/footer/favicon/social preview, preserving its aspect ratio; it is not a decorative background, financial illustration, trust proof, donation cue or repeated ornament. Recheck 320px Tamil wrapping, contrast, keyboard focus, logo crop/alt behavior and visual-diff states after that token-only change.

## State & Data

All data sources below are contracts from `blueprint-be.md`; UI never fabricates a fallback claim.

| UI concern | Contract / future server path | UI state and named action/effect |
| --- | --- | --- |
| Shell/nav/metadata | `getSiteShell(locale)`, BE Step 4 | Server layout reads locale-specific navigation. Navigation/link click changes route; language link changes only locale while retaining route/query; invalid locale invokes `notFound()`. |
| Education/trust pages | `getPublishedPage(locale, slug)`, BE Step 4 | Server page reads typed blocks. Missing approved content renders `RouteState(kind='empty')`; failure renders retryable unavailable state, never replacement copy. |
| Plans and selection | `getPublishedPlans(locale, {goal?, comfort?})`, BE Step 5 | Goal/comfort form GET changes query and server list. `PlanCard` “Enquire” links to `/[locale]/contact?plan=<stableKey>`; contact server read validates/discards unknown plan. Remove context removes `plan` from URL. No recommendation or eligibility effect. |
| Auction overview/list | `listPublicAuctions(...)`, BE Step 6 | Server route parses/bounds `group,from,to,page`; Apply writes validated query and resets page=1; Reset removes filters/page to page=1; pagination changes only page. Invalid range shows `filter-error`; empty keeps Reset; `availability='unavailable'` shows no prior record; stale/expired never appears confirmed. |
| FAQ | `getPublishedFaqs(locale, query?)`, BE Step 7 | Initial search is server query (`?q=`); optional client input only filters already returned matching text and announces count. Disclosure toggle expands/collapses one answer; it does not navigate. |
| Branch/legal | `getPublicBranches`, `getLegalDocument`, BE Step 7 | Unverified contact/directions render inert buttons/text with reason. Missing legal/Tamil document uses approval-pending panel. Related link changes route only. |
| Enquiry | `POST /api/enquiries`, `CreatePreviewEnquiry`, BE Step 9 | `EnquiryForm` client leaf posts JSON. Submit disables duplicate submit and shows pending; 201 replaces form region with reference/sink-only success; 422 focuses linked error summary; 429 shows no-countdown rate message; 400/403 generic spam message; 503 retry preserves valid values. Edit restores saved values; Start new clears all including consent. |
| Staff review frame | Payload Admin / authenticated Local API, BE Steps 3, 8 | Not implemented in public routes. Mock is evidence only. Payload action effects: editor saves/request review; unauthorized publish remains denied; publisher valid transition triggers revalidation; restore creates new draft. |

Client boundaries: `MobileNavigation`, optionally `AuctionFilterForm` (only to preserve enhanced query navigation), `FaqSearch`, and `EnquiryForm` are client leaves. Shell/page/cards/legal/auction result rendering stay server components. Do not put `use client` in `[locale]/layout.tsx`, public pages or data-bearing list components.

## Implementation Steps

1. **Foundation — future `package.json`.** Create the pnpm scripts (`dev`, `build`, `lint`, `typecheck`, `test`, `test:e2e`) and install Next/React, Tailwind, Payload dependencies, Playwright and shadcn CLI-compatible setup. Done when `pnpm install --frozen-lockfile` succeeds after lockfile creation and `pnpm exec next --version` reports the pinned runtime. No screen delivered; no e2e ID applies.
2. **Token system — future `src/app/globals.css`.** Define every semantic token in the UX Design Scale (`--s1`…`--s12`, type, color, radius, control, shell, breakpoint and motion variables) and Tailwind mappings; no component stylesheet may contain a hex literal or an arbitrary spacing/size value outside the documented semantic exceptions. Done when `e2e/ui-01-token-contract.spec.ts` (`E2E-UI-01`) asserts computed demo banner, control and focus styles use CSS variables at 320px and desktop.
3. **App shell — future `src/app/[locale]/layout.tsx`.** Validate `en|ta`, server-read shell DTO, set language/metadata and render skip link, banner, header and footer. Done when `e2e/ui-02-shell-locale.spec.ts` (`E2E-UI-02`) visits `/en/` and `/ta/`, verifies active nav, `lang`, demo banner, counterpart language URL and unknown-locale recovery.
4. **Responsive navigation — future `src/components/site/mobile-navigation.tsx`.** Add the shadcn Sheet using `pnpm dlx shadcn@latest add sheet`; isolate menu open/close/focus-return behavior here. Done when `e2e/ui-03-mobile-menu.spec.ts` (`E2E-UI-03`) at 320px opens the menu, follows Plans, closes with Escape and returns focus to its toggle.
5. **Content route frame — future `src/components/site/route-state.tsx`.** Add route state rendering, Skeleton/Alert primitives (`pnpm dlx shadcn@latest add skeleton alert`) and Tamil approval panel mapping. Done when `e2e/ui-04-content-states.spec.ts` (`E2E-UI-04`) pins loading, empty, unavailable, and Tamil-no-fallback states without a raw placeholder or English regulated paragraph.
6. **Home route — future `src/app/[locale]/page.tsx`.** Compose server home content, three sample plan previews and auction preview with only DTO allowlists. Done when `e2e/ui-05-home.spec.ts` (`E2E-UI-05`) confirms education-first CTA reaches How, sample labels remain visible and any missing highlight produces the honest empty state.
7. **Education/trust routes — future `src/app/[locale]/(public)/how-chits-work/page.tsx`.** Establish the server page pattern for How; duplicate it for About and Why-us only after the pattern is accepted. Done when `e2e/ui-06-education.spec.ts` (`E2E-UI-06`) confirms process/obligation/worked-example order, illustrative label and unavailable-state recovery. (Subsequent route modules share this tested pattern.)
8. **Plans route — future `src/app/[locale]/plans/page.tsx`.** Render server-filtered demo cards/disclosures and safe GET filter/query behavior. Done when `e2e/ui-07-plans-context.spec.ts` (`E2E-UI-07`) applies goal/comfort filters, sees no eligibility language, selects a demo plan and arrives at Contact with its context; unknown context is discarded.
9. **Auction list route — future `src/app/[locale]/auctions/[scope]/page.tsx`.** Implement the unified current/upcoming server page; its sibling scope route only passes `scope`. Done when `e2e/ui-08-auctions.spec.ts` (`E2E-UI-08`) pins Apply/reset/pagination URL effects, current/upcoming distinction, invalid dates, empty, unavailable, in-progress, stale/expired, postponed and cancelled copy at fixed time.
10. **Support routes — future `src/app/[locale]/(public)/faqs/page.tsx`.** Build FAQ page with native details (or shadcn Accordion using the listed install command) and progressive search. Done when `e2e/ui-09-support.spec.ts` (`E2E-UI-09`) filters questions, expands an answer via keyboard and verifies branch/contact recovery uses no actionable fake link. Branch and legal route modules consume the same server-state pattern.
11. **Enquiry form — future `src/features/enquiry/enquiry-form.tsx`.** Add Input/Label/Select/Textarea/Alert primitives with the exact command in the mapping; retain values across 422/429/503 and move focus to success or error summary. Done when `e2e/ui-10-enquiry.spec.ts` (`E2E-UI-10`) covers consent/field validation, pending duplicate prevention, protected-sink success text, rate/spam/network errors, Edit and Start-new effects.
12. **Route modules and metadata — future `src/app/[locale]/(public)/legal/[kind]/page.tsx`.** Add legal, branch, FAQ, About, Why-us, auctions overview and Contact modules, all using named BE ports; implement `not-found.tsx`, canonical/hreflang and noindex preview metadata. Done when `e2e/ui-11-route-parity.spec.ts` (`E2E-UI-11`) visits the complete M01 route matrix in both locales, asserts noindex, unique title, matching language counterpart and useful 404.
13. **Staff boundary — future `src/app/[locale]/(public)/layout.tsx`.** Explicitly ensure public shell/navigation has no staff route/control; document Payload Admin as the staff surface. Done when `e2e/ui-12-public-boundary.spec.ts` (`E2E-UI-12`) confirms no public staff/enquiry-sink link or private auction/staff field appears in rendered output.
14. **Final theme/font refinement — future `src/app/globals.css`.** Apply approved token/font adjustments only; preserve all component contracts. Use the supplied official logo as the preview identity asset in the contained header/footer/favicon/social-preview surfaces, preserving aspect ratio and readable adjacent HTML identity text; do not use its deity imagery as background, financial illustration, trust proof, donation cue or repeated ornament. Done when `e2e/ui-13-polish-accessibility.spec.ts` (`E2E-UI-13`) verifies 320px/760px/desktop layout, long Tamil wrapping, focus visibility, contrast audit, reduced motion, no horizontal overflow, logo aspect ratio/no crop and meaningful identity accessible name after the token change.

## Requirements Coverage

| Must | Delivering steps | Screen/state e2e ID |
| --- | --- | --- |
| M01 | 3, 7, 9, 10, 12 | E2E-UI-02, E2E-UI-11 |
| M02 | 2–4, 12 | E2E-UI-02, E2E-UI-03, E2E-UI-11 |
| M03 | 5, 7, 8 | E2E-UI-04, E2E-UI-06, E2E-UI-07 |
| M04 | 6, 8, 11 | E2E-UI-05, E2E-UI-07, E2E-UI-10 |
| M05 | 5, 9 | E2E-UI-04, E2E-UI-08 |
| M06 | 6, 9, 13 | E2E-UI-05, E2E-UI-08, E2E-UI-12 |
| M07 | 11 | E2E-UI-10 |
| M08 | 11, 13 | E2E-UI-10, E2E-UI-12 |
| M09 | 3, 5, 12 | E2E-UI-02, E2E-UI-04, E2E-UI-11 |
| M10 | 13 | E2E-UI-12 |
| M11 | 5, 9 | E2E-UI-04, E2E-UI-08 |
| M12 | 6, 8, 9, 10 | E2E-UI-05, E2E-UI-07, E2E-UI-08, E2E-UI-09 |
| M13 | 3, 5, 6, 11 | E2E-UI-02, E2E-UI-04, E2E-UI-05, E2E-UI-10 |
| M14 | 2–5, 10, 14 | E2E-UI-01, E2E-UI-03, E2E-UI-04, E2E-UI-09, E2E-UI-13 |
| M15 | 1–14 | E2E-UI-01 through E2E-UI-13 |

## Mockup Divergences

| Mockup element | Implementation decision | Reason / feasibility verdict |
| --- | --- | --- |
| Hash-based route controls and review toolbar | Omit from production; use App Router URLs/search parameters | The toolbar is explicitly design-review-only in `ux-notes.md`; production route semantics in BE Read-Write map are server route modules. |
| Offline memory-only enquiry simulation | Replace with protected preview sink API | Required by M07–M08 and BE Step 9; success still truthfully says no branch message was sent. |
| Staff review workspace frame | Do not build as public page; configure Payload Admin separately | UX marks it review-only; authoritative roles/workflow are server-owned BE Steps 3/8. |
| Static copied fixture logic | Replace with Payload public DTO reads and injected-clock backend states | M05/M09 require governed, deterministic data; UI preserves the exact visitor-visible states. |
| Abstract mock crest | Replace with supplied official company logo in contained identity surfaces | The owner supplied `/Users/bheemesh/Downloads/WhatsApp Image 2026-09-09 at 12.42.08.jpeg` as the official preview identity source and requires a theme that matches it. Preview uses an optimized copy; production remains gated on confirmation of final high-resolution/transparent asset and usage rules. |

## Risks & Assumptions

- Payload package/version compatibility and exact PostgreSQL/object-storage adapters remain an implementation verification item, as recorded in `.state.md`; do not alter the public UI scope if a package mismatch occurs.
- No approved Tamil/legal/business/contact content exists. `TamilApprovalPending`, pending legal panels and inert contact states must remain until the production gates pass.
- Public data failure must never reuse stale DOM or cached text as a confirmed schedule. The DTO availability/freshness contract determines the state.
- The chosen no-heavy-widget approach assumes three plans and two auction records per preview page; introducing large datasets needs a new performance/review decision.
- The supplied logo is authorized as the preview identity source. Production still needs owner confirmation of the final transparent/high-resolution asset and usage rules. Preserve it without crop/distortion and never elevate its deity imagery into decorative, financial, trust-proof or donation content.
- The font/theme pass is permitted only after route behavior is complete. It is a visual refinement, not evidence of trust or compliance.

## Engineering Quality Gates

- **Determinism:** Fixed seed reference time and BE injected clock yield the same route/query/DTO state and DOM order; tests must not depend on wall-clock time.
- **Fault tolerance:** Each `[locale]` route owns `loading.tsx` and `error.tsx`; `RouteState` visibly distinguishes unavailable, empty, invalid filter and approval-pending states, while enquiry uses its response-specific state without clearing valid inputs.
- **Design-token sync:** No hardcoded hex, spacing, size, radius, breakpoint or motion duration in components; only `globals.css` owns the UX Design Scale variables, checked by E2E-UI-01 and lint/style scan.
- **Micro-optimizations:** Server-render cards/lists and legal content; client boundaries are only mobile menu, optional enhanced auction query form, FAQ input and enquiry form. Do not render hidden route frames, preload every locale, import a component barrel or add a client data-table/chart/carousel.
- **Asynchronous UX:** Route Skeletons correspond to shell/page/plan/auction/support server reads; auction unavailable replaces records; enquiry pending/success/422/429/spam/503 maps exactly to BE Step 9 response semantics; focus/announcements are part of each state.
