# STATUS: fontes-para-instagram (Fonte de Letra softrank, page C)

Target page: https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/ · Client sheet: "Softrank For Itezaz" (Sheet1).
State: PUBLISHED 8 Dec 2026 (PKT). Re-checked 11 Dec 2026: GitHub, Docker Hub, Edge and Firefox (AMO) Live.

| Sheet row | Platform | Item | Link type | Site link placement | Anchor | Item URL | Status |
|---|---|---|---|---|---|---|---|
| 3 | Edge Addons | extension "Fontes para Bio – Letras e Contador de Limite" | Dofollow | manifest homepage_url + website/support fields | (bare URL) | https://microsoftedge.microsoft.com/addons/detail/hogemfadlpnghofibkneeeciilimjkpo | Live |
| 4 | Mozilla Addons | same extension, Firefox build | Nofollow | manifest homepage_url + AMO homepage/support | (bare URL) | https://addons.mozilla.org/en-US/firefox/addon/fontes-para-bio/ | Live |
| 9 | Docker Hub | image iamnazzal/fontes-para-instagram:1.0.0 | Nofollow | OCI image.url label + Docker Hub README (1 link) | Fontes para Instagram | https://hub.docker.com/r/iamnazzal/fontes-para-instagram | Live (1.0.0 + latest, overview set) |
| (GitHub-C, not a sheet row) | GitHub | repo nbkdevs/fontes-para-instagram | Nofollow | README bare URL + brand | Fonte de Letra / bare URL | https://github.com/nbkdevs/fontes-para-instagram | Live (tag v1.0.0) |

Local checks: `node --test` 5 pass (manifests, no site mention in code, no remote code, core); web-ext lint 0 errors/warnings;
Chrome UI test of the packaged extension (Edge and Firefox builds) 9/9 checks, no console errors; docker build + run: /healthz ok, CSP header, page 200, UI test 2/2.
Listing copy: listings/EXTENSION_STORES.md · Privacy: PRIVACY.md · Graphics: store-graphics/.
Rebuild: `python3 tools/build.py`, screenshots `node ../_tools/ext-test.mjs && python3 tools/store_shots.py`.

## Store/registry submissions (Dec 8, 2026)
- RubyGems: https://rubygems.org/gems/espaco-invisivel (Live)
- Packagist: https://packagist.org/packages/fontedeletra/nomes-personalizados (Live)
- Firefox Add-ons: https://addons.mozilla.org/en-US/firefox/addon/fontes-para-bio/ (Live since 11 Dec 2026)
- Edge Add-ons: https://microsoftedge.microsoft.com/addons/detail/hogemfadlpnghofibkneeeciilimjkpo (Live, store ID 0RDCK9GPR27J)
- Chrome Web Store theme: https://chromewebstore.google.com/detail/haeihemkpabhadkelpcggfoaahanmkec (Live)

## Re-check (9 Dec 2026, PKT)
- Row 3 Edge Add-ons: Live. Public URL https://microsoftedge.microsoft.com/addons/detail/hogemfadlpnghofibkneeeciilimjkpo (from Microsoft's "successfully published" email of 8 Dec, 1:45 PM PKT). Site links: publisher "NBK Apps" -> /fontes-de-letras/fontes-para-instagram/ (no rel = dofollow); "privacy policy" -> /sobre-nos/politica-de-privacidade/ (rel="noopener noreferrer"). Client sheet F3/G3 updated.
- Row 4 Firefox (AMO): still Pending Review. Public page returns 404 and there is no approval email yet (only the submission email).
Client sheet totals: 12 Live, 2 Pending Review (Firefox, Libraries.io).

## Auto-indexed pages added (9 Dec 2026, PKT)
| Sheet row | Platform | Item URL | Site link -> /fontes-de-letras/fontes-para-instagram/ | rel |
|---|---|---|---|---|
| 18 | jsDelivr (GitHub) | https://www.jsdelivr.com/package/gh/nbkdevs/fontes-para-instagram | yes | nofollow |

Checked, nothing for this page: Artifact Hub (no results), Ecosyste.ms Repos (404 for nbkdevs/fontes-para-instagram).
Removed (9 Dec 2026, PKT, approved by Nazzal): the auto-indexed rows that did not link to fontedeletra.com (piwheels, Snyk, pepy.tech, BestGems, Bundlephobia, npmgraph, Aikido Intel, Ecosyste.ms Repos) were deleted from the client sheet.
Client sheet totals: 38 platform rows = 36 Live, 2 Pending Review (Firefox row 4, Libraries.io row 14). Auto-indexed entries kept: 25 (rows 15-39, including lib.rs).

## Re-check (10 Dec 2026, 9:34 AM PKT)
- Row 4 Firefox (AMO): still Pending Review. Public page still shows "We can't find that page", AMO search does not list it, and there is no approval email (only the 8 Dec submission email).
Client sheet totals: 38 platform rows = 36 Live, 2 Pending Review (Firefox row 4, Libraries.io row 14).

## Re-check (10 Dec 2026, 4:23 PM PKT)
- Row 4 Firefox (AMO): still Pending Review. Public page still shows "We can't find that page", AMO search does not list it, and there is no approval email for it (the latest Mozilla email, 10 Dec 3:50 PM PKT, is about the Massar extension).
- Row 9 Docker Hub: the page loads, but the site link "Fontes para Instagram" now has rel="nofollow noopener" (on 9 Dec it was rel="noopener noreferrer"). The sheet's Link Type says Dofollow; not changed.
Client sheet totals: 38 platform rows = 36 Live, 2 Pending Review (Firefox row 4, Libraries.io row 14).

## Change (10 Dec 2026, 4:51 PM PKT, approved by Nazzal)
- Row 9 Docker Hub: Link Type changed from Dofollow to Nofollow in the client sheet (site link rel="nofollow noopener").

## Re-check (11 Dec 2026, 11:14 AM PKT)
- Row 4 Firefox (AMO): Live. Mozilla emailed on 11 Dec at 11:10 AM PKT: "passed our automated screening and is tentatively approved", version 1.0.0. The public page loads ("Fontes para Bio by NBK Apps") and AMO search lists fontes-para-bio as public. Site links "Homepage" and "Support site" -> /fontes-de-letras/fontes-para-instagram/ via AMO's outgoing redirect, rel="nofollow" (matches sheet Nofollow). Client sheet G4 set to Live.
- Row 9 Docker Hub: loads, site link rel="nofollow noopener" (sheet says Nofollow).
- All other Live rows in the client sheet load and still link to the site; no rel changes against the sheet.
Client sheet totals: 38 platform rows = 37 Live, 1 Pending Review (Libraries.io row 14, still 403 to automated checks).

## Libraries.io row removed + link diversity audit (11 Dec 2026, 11:23 AM PKT)
- Libraries.io (was row 14, Pending Review) deleted from the client sheet at Nazzal's request. Rows below moved up one: PyPI Stats is now row 14, auto-indexed rows are 15-39.
- Client sheet now: 37 platform rows, all Live, 0 Pending Review.

Audit of the live site links (target page and anchor), read from each live page (npm from the registry README, since npmjs.com shows a bot check). Pages: A /letras-diferentes/, B /espaco-invisivel/, C /fontes-de-letras/fontes-para-instagram/, D /letras-diferentes/nomes-personalizados/.

| Row | Platform | Sheet link type | Page | Anchors on the live page (rel) |
|---|---|---|---|---|
| 3 | Edge Addons | Dofollow | C | "NBK Apps" (dofollow); "privacy policy" -> /sobre-nos/politica-de-privacidade/ (dofollow) |
| 4 | Mozilla Addons | Nofollow | C | "Homepage", "Support site" (nofollow) |
| 9 | Docker Hub | Nofollow | C | "Fontes para Instagram" (nofollow) |
| 18 | jsDelivr (GitHub) | Nofollow | C | bare URL (nofollow) |

Distribution by page (rows): A 11, B 13, C 4, D 9 (37 rows). Dofollow rows: A 4, B 5, C 1, D 3.
Site links by anchor type (69 links): exact main anchor 20 (5 dofollow / 15 nofollow); partial/variation 21 (6 df / 15 nf); brand 2 (1 df / 1 nf); bare URL 10 (3 df / 7 nf); generic label such as "Homepage" 16 (4 df / 12 nf). Plus 1 dofollow "privacy policy" link to /sobre-nos/politica-de-privacidade/ on Edge.
Most repeated anchors: "Homepage" 10, "Letras Diferentes" 8, "Fontes de letras" 8, bare URL 8 (+1 repo homepage), "Espaco Invisivel" 7, "Nomes personalizados" 7, "Nome personalizado" 6, "Espaço Invisível" 4.

Findings:
1. Page mapping is correct: every row links to its own asset's page. No link goes to the fontedeletra.com homepage. Only exception: Edge's "privacy policy" link goes to /sobre-nos/politica-de-privacidade/.
2. C (/fontes-de-letras/fontes-para-instagram/) has only 4 rows, and its only dofollow row (Edge, row 3) shows the publisher name "NBK Apps", not "Fontes para Instagram". "Fontes para Instagram" appears only once, on Docker Hub, which is now nofollow.
3. 8 of the 13 dofollow rows carry no dofollow link with the main anchor: Edge (3, "NBK Apps"), crates.io (11, bare URL dofollow; the keyword anchors are nofollow), PyPI Stats (14, "Home page"), UNPKG (20, bare URL), Ecosyste.ms RubyGems (34, "Espaco Invisivel"), Safety DB (36, "Package homepage"), RubyDoc.info (37, "Espaco Invisivel"), Ruby Toolbox (38, "Homepage").
4. Anchors repeat because the mirrors render the same README: "Letras Diferentes" + "Fontes de letras" on 8 rows, "Nomes personalizados" on 7, "Nome personalizado" on 6, "Espaco Invisivel" on 7. Client variations never used: "Letras bonitas", "Letras personalizadas", "Fontes Diferentes", "Letra diferente". The plan gave GitHub-A "Letras bonitas" + "Letras personalizadas", but it uses the npm README anchors.
5. Packagist (row 6) does not show the README, so "Nome personalizado" is not on the page; only "Homepage" and the author "Fonte de Letra" link to D.
6. Sheet Link Type differs from the live rel on crates.io (11: keyword anchors nofollow) and GitHub (13: repo homepage field is a bare URL). Left unchanged.

Proposed fixes (need Nazzal's approval; none done):
- GitHub nbkdevs/letras-diferentes README: change anchors to "Letras bonitas" and "Letras personalizadas" (nofollow, as planned). Affects only GitHub; npm keeps the published README.
- Docker Hub overview: keep anchor "Fontes para Instagram" (fine as the only C keyword) or switch to bare URL; optional.
- Edge: the publisher name "NBK Apps" is the account name and can't be changed per listing. Optionally set the privacy URL to the GitHub PRIVACY.md so the extra link doesn't go to /sobre-nos/.
- Packagist: nothing to change without a new release; README not displayed.
- Rows whose anchors are fixed labels (Homepage, Home page, Package homepage, Website, bare URL) can't be changed.

## New links for page C (11 Dec 2026, PKT, approved by Nazzal)
Page C was the weakest (4 rows, one dofollow link with anchor "NBK Apps"). Two new assets, distinct from the extension and Docker image, each with a single link to https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/.

| Sheet row | Platform | Item | Link type | Anchor | rel (verified) | Item URL | Status |
|---|---|---|---|---|---|---|---|
| 26 | Hugging Face Space (DA 85 / DR 91) | static Space "Montador de Bio para Instagram" (multi-line bio builder: 5 templates, per-line style and marker, 150-char counter with styled letters = 2). Source: spaces/bio-builder/ | Dofollow | "fontes para bio do Instagram" (page footer, inside the Space's iframe page; README Links section has the same anchor) | none (dofollow), checked on the rendered page | https://huggingface.co/spaces/iamnazzal/montador-bio-instagram | Live |
| 27 | ClawHub (DA 35 / DR 83) | instruction-only skill `fontes-para-instagram` 1.0.0 (Instagram bio/name writing with Unicode offset table and limit counting). Source: skills/fontes-para-instagram/ | Dofollow (same markup as the Massar skill: reference link, rel none) | "Fontes para Instagram" (Reference section; frontmatter homepage = same URL) | to verify once public | https://clawhub.ai/nbkdevs/skills/fontes-para-instagram | Pending Review (published, moderation CLEAN, "pending.publication": hidden until ClawHub's publication check finishes) |

Dofollow basis: the Massar listings on the same platforms (HF Space and ClawHub) render the site link with no rel (checked 11 Dec). Tested the Space with headless Chrome (templates, counter, 0 console errors, desktop + mobile layout).
