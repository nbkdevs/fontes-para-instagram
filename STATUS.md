# STATUS: fontes-para-instagram (Fonte de Letra softrank, page C)

Target page: https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/ · Client sheet: "Softrank For Itezaz" (Sheet1).
State: PUBLISHED 8 Dec 2026 (PKT): GitHub and Docker Hub live. Edge and AMO to be submitted in the browser.

| Sheet row | Platform | Item | Link type | Site link placement | Anchor | Item URL | Status |
|---|---|---|---|---|---|---|---|
| 3 | Edge Addons | extension "Fontes para Bio – Letras e Contador de Limite" | Dofollow | manifest homepage_url + website/support fields | (bare URL) | (after submit) | Not submitted |
| 4 | Mozilla Addons | same extension, Firefox build | Nofollow | manifest homepage_url + AMO homepage/support | (bare URL) | (after submit) https://addons.mozilla.org/firefox/addon/fontes-para-bio/ | Not submitted |
| 9 | Docker Hub | image iamnazzal/fontes-para-instagram:1.0.0 | Dofollow | OCI image.url label + Docker Hub README (1 link) | Fontes para Instagram | https://hub.docker.com/r/iamnazzal/fontes-para-instagram | Live (1.0.0 + latest, overview set) |
| (GitHub-C, not a sheet row) | GitHub | repo nbkdevs/fontes-para-instagram | Nofollow | README bare URL + brand | Fonte de Letra / bare URL | https://github.com/nbkdevs/fontes-para-instagram | Live (tag v1.0.0) |

Local checks: `node --test` 5 pass (manifests, no site mention in code, no remote code, core); web-ext lint 0 errors/warnings;
Chrome UI test of the packaged extension (Edge and Firefox builds) 9/9 checks, no console errors; docker build + run: /healthz ok, CSP header, page 200, UI test 2/2.
Listing copy: listings/EXTENSION_STORES.md · Privacy: PRIVACY.md · Graphics: store-graphics/.
Rebuild: `python3 tools/build.py`, screenshots `node ../_tools/ext-test.mjs && python3 tools/store_shots.py`.

## Store/registry submissions (Dec 8, 2026)
- RubyGems: https://rubygems.org/gems/espaco-invisivel (Live)
- Packagist: https://packagist.org/packages/fontedeletra/nomes-personalizados (Live)
- Firefox Add-ons: https://addons.mozilla.org/en-US/firefox/addon/fontes-para-bio/ (Pending Review)
- Edge Add-ons: store ID 0RDCK9GPR27J (Pending Review)
- Chrome Web Store theme: https://chromewebstore.google.com/detail/haeihemkpabhadkelpcggfoaahanmkec (Pending Review)
