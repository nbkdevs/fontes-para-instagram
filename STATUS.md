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
| 19 | jsDelivr (GitHub) | https://www.jsdelivr.com/package/gh/nbkdevs/fontes-para-instagram | yes | nofollow |

Checked, nothing for this page: Artifact Hub (no results), Ecosyste.ms Repos (404 for nbkdevs/fontes-para-instagram).
Removed (9 Dec 2026, PKT, approved by Nazzal): the auto-indexed rows that did not link to fontedeletra.com (piwheels, Snyk, pepy.tech, BestGems, Bundlephobia, npmgraph, Aikido Intel, Ecosyste.ms Repos) were deleted from the client sheet.
Client sheet totals: 38 platform rows = 36 Live, 2 Pending Review (Firefox row 4, Libraries.io row 14). Auto-indexed entries kept: 25 (rows 16-40, including lib.rs).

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
