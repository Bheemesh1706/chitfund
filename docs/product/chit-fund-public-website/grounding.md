# Product grounding

Purpose: preserve the evidence for the public website specification and downstream UX without repeating research. Recorded 2026-09-19. This is a source digest, not approval of business or legal claims.

## Supplied evidence

The following named sources are authoritative project inputs. Their material requirements are retained here so this repository does not depend on files outside it. Original files remain provenance, not application dependencies.

| ID | Source and original location | Evidence carried into this specification |
| --- | --- | --- |
| U1 | User implementation request, preserved in `.state.md` | Build inside Documents; create `base`; use separate phase branches and merge after acceptance; record crucial implementation decisions. No push or deployment request. |
| W1 | `website-plan.md`, original `/Users/bheemesh/chit-fund-website/website-plan.md`, lines 9–24 | First official digital presence for Sri Devi Karumari Amman Chit Funds, Thiruverkadu. Jobs: prospect education/enquiry; family trust assessment; subscriber auction information; staff follow-up. Operational facts remain unverified; the corrected business name is recorded in decision D-043. |
| W2 | Same plan, lines 34–69 | Separate English/Tamil pages: home, about, how-chits-work, plans, why-us, auctions/current/upcoming, branch, FAQs, contact and legal. Equivalent-page switching, canonical/hreflang and native Tamil review. Plans must distinguish examples from open groups and disclose terms. |
| W3 | Same plan, lines 78–84 and auction publication rules | Minimal consented enquiry with server validation, rate limiting and spam protection; named follow-up owner and retention policy. Auction records require source, verifier, expiry, timestamp, controlled publication and stale fallback. No subscriber personal information. |
| I1 | `implementation-plan.md`, original `/Users/bheemesh/chit-fund-website/implementation-plan.md`, lines 9–49 | Next.js App Router, integrated Payload, PostgreSQL, production object storage, shadcn/ui. Guard mock seeding to local/preview; stable `seedKey`, `isMock`; production rejects mocks/placeholders. Do not render raw placeholder syntax or fake actionable contacts. |
| I2 | Same implementation plan, lines 118–178 | Localized structured CMS collections/globals, named roles, drafts/versions, legal-sensitive locale fallback disabled. Minimum seed: bilingual pages/navigation, six FAQs, three plans/groups, auction status examples, branch, legal and media. Fixed reference date for testable auctions; no committed admin password. |
| I3 | Same implementation plan, lines 180–282 | Route modules and empty/stale/error states; phase gates for foundation, schemas/roles/seed, all routes, auction/enquiry, preview verification, approved content replacement, then production launch. Preview enquiry sink must not contact real people. |
| I4 | Same implementation plan, verification and final implementation rules | Build/type/lint, role/seed/workflow/route checks, 320px-to-desktop responsive review, keyboard/screen-reader sampling, SEO, mock/privacy scans. Production requires approvals, migration, backup restoration, monitoring and rollback. |
| B1 | `research-brief.md`, original `/Users/bheemesh/chit-fund-website/research-brief.md`, user context | Owner reports approximately 25 years' experience and obtained licences; no exact documents, contacts, terms or staff details supplied. Maroon/gold/ivory logo and Thiruverkadu identity inform visual direction, not proof of credentials. |
| B2 | Same brief, competitor observations dated 2026-09-18 | Gokulam: separate education and trust/branch information. Muthoot: goal/amount discovery and worked examples, but observed empty ongoing-groups catalogue. These are supplied qualitative observations, not independently repeated competitor tests. Later website/implementation plans supersede this earlier brief's payment/login journey. |

## Industry and interaction research

One researcher assignment covered both product and UX. Follow-ups closed evidence gaps within that assignment; no second competitor research pass is required by UX.

| ID | Primary source | Verified finding and implication | Evidence limit |
| --- | --- | --- | --- |
| R1 | [India Code: Chit Funds Act, 1982](https://www.indiacode.nic.in/indiacode/handle/123456789/1797?col=123456789%2F1362&view_type=search) | Opened 2026-09-19. Identifies the law's regulatory purpose and Tamil Nadu enforcement date. The website needs document-backed review of claims. | Does not verify this business's registration, sanction, current agreement, legal wording or permitted advertising. |
| R2 | [W3C: Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) | Opened 2026-09-19. Form controls need labels/instructions; explain required inputs and expected format. | Implementation needs manual verification. |
| R3 | [W3C: Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) | Opened 2026-09-19. Identify invalid fields and describe errors in text; color alone is insufficient. | Does not select the product's form fields. |
| R4 | [W3C: Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html) | Opened 2026-09-19. Page language must be programmatically determinable. Set correct `lang` for English and Tamil. | Equivalent-route switching is a project requirement, not a claim this criterion alone mandates it. |
| R5 | [RBI publication supplied by brief](https://www.rbi.org.in/scripts/PublicationsView.aspx?Id=3291) | Supplied brief attributes chit model/state administration guidance to this page; direct fetch unavailable on 2026-09-19. | Retain for legal review; do not call it freshly verified or rely on it for exact legal copy. |

The researcher also found RBI FAQ/notification and disability-law search snippets. They were not opened and are excluded from verified requirement evidence. No fees, statutory caps, investment returns or specific regulatory status were established in this research.

## Repository reconnaissance

Read-only, bounded 30-row recon completed 2026-09-19. Evidence: `README.md:1`, `docs/decisions/decision-log.md:1`, and the initial `.state.md:5`. Repository contained project/decision/state documentation and no application implementation. Target `AGENTS.md` and `docs/product/personas.md` were absent. Classification: greenfield implementation based on existing product plans and visual concepts. The source HTML concepts are visual references, not application architecture.

## Open evidence and ownership

No direct customer interviews or usability tests have occurred. Native Tamil, legal/privacy, business-content and operations owners are unnamed. Production infrastructure and real enquiry delivery are unconfigured. These gaps block public launch, not the mock website implementation. All owner claims remain placeholders until documented approval.
