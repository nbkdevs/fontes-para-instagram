# Browser extension listings: Fontes para Bio – Letras e Contador de Limite

NOT SUBMITTED. Packages (MV3, `"permissions": []`, no host access, no content/background scripts, no remote code):
`release/fontes-para-bio-edge-1.0.0.zip`, `release/fontes-para-bio-firefox-1.0.0.zip` (rebuild: `python3 tools/build.py`).
Code, popup, name and description do not mention any website or brand (checked by `test/build.test.mjs`).
The only site link is the manifest `homepage_url` and the store homepage/support fields.

| Field | Value |
|---|---|
| Name (45 chars) | Fontes para Bio – Letras e Contador de Limite |
| Short name | Fontes para Bio |
| Version | 1.0.0 |
| Category | Edge: Productivity (alt. Social & communication) · Firefox: Social & Communication |
| Homepage / website URL | https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/ |
| Support URL | https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/ |
| Support email | nbkdevs@gmail.com |
| Privacy policy URL | https://github.com/nbkdevs/fontes-para-instagram/blob/main/PRIVACY.md (alt: https://fontedeletra.com/sobre-nos/politica-de-privacidade/ — site policy, not extension-specific) |
| Language | Português (Brasil) |
| Icon 128 | store-graphics/icon-128.png |
| Edge logo 300x300 | store-graphics/logo-300x300.png |
| Small promo tile 440x280 (Edge, optional) | store-graphics/promo-small-440x280.png |
| Screenshots 1280x800 | store-graphics/screenshot-{1-estilos,2-perfil,3-limite,4-normal,5-escuro}-1280x800.png |
| Search terms (Edge, max 7) | fontes para bio · letras diferentes · fontes instagram · letras para nome · contador de caracteres · letras bonitas · fancy text |
| Firefox add-on slug | fontes-para-bio |
| Firefox gecko id | fontes-para-bio@nbkdevs (strict_min_version 142.0, data_collection_permissions: none) |
| Firefox license | MIT |
| Data collection | None |

## Summary (132 max; same text as manifest description)

Letras diferentes para nome e bio: 20 estilos Unicode, contador de 30/150 caracteres e prévia do perfil. Offline, sem permissões.

## Description (pt-BR)

Escreva o nome e a bio do seu perfil com letras diferentes e veja se cabe antes de salvar.

O que você encontra no popup:
• 20 estilos de letras: cursiva, negrito, itálico, gótica, contorno, bolha, quadrada, larga, pequenas maiúsculas, invertida e mais
• Acentos no lugar: ç, ã, é e outras letras acentuadas continuam acentuadas
• Contador de limite: o nome aceita 30 caracteres e a bio 150, e letras estilizadas contam 2. A extensão conta do mesmo jeito e avisa quantos caracteres passaram
• Prévia do perfil: veja nome e bio montados antes de copiar
• Use no nome ou na bio com um clique, e copie tudo pronto
• Voltar ao normal: cole um texto estilizado e receba as letras comuns de volta (opção para remover símbolos e emojis)
• Modo escuro automático

Privacidade: funciona 100% offline, não pede nenhuma permissão, não lê páginas, não salva nada e não envia nada.

Dica: o nome de usuário (@) não aceita letras diferentes; use os estilos no nome e na bio.

Extensão independente, não afiliada ao Instagram nem à Meta.

## Description (English, optional second language)

Write your profile name and bio in Unicode fancy fonts and check that they fit before saving: 20 styles (script, bold, fraktur, bubble, small caps...), accents kept, 30/150 character counters that count styled letters as 2, a live profile preview and a styled-to-plain converter. Fully offline, no permissions, no data collected. Independent; not affiliated with Instagram or Meta.

## Single purpose (Edge)

Convert text the user types into Unicode font styles and check whether a profile name (30) and bio (150) fit the character limits, all inside the popup.

## Permission justification

The extension requests no permissions and no host permissions. It has no background service worker, no content scripts and no remote code; all JavaScript is packaged. Copy buttons use the Clipboard API (navigator.clipboard.writeText) from a user click inside the popup, which needs no permission.

- Remote code: No. Data collection/usage disclosures: does not collect any user data.

## Edge certification notes (notes for testers)

No login or test account needed. Click the toolbar icon to open the popup.
1. "Estilos" tab: type any text (e.g. "Ana Clara"); 20 styled versions appear. Click "Copiar" to copy, "→ Nome" / "→ Bio" to send a style to the profile tab. Category chips filter styles.
2. "Perfil" tab: name and bio fields with 30/150 counters (styled letters count 2), a live profile preview and a fit message; the tab badge turns red ("!") when over the limit. Paste a long styled name to see the warning.
3. "Normal" tab: paste styled text such as ꧁𝓐𝓷𝓪꧂; plain text appears; tick "Remover símbolos e emojis" to strip decorations.
The extension works offline, makes no network requests and stores nothing. The homepage URL points to a related Portuguese guide about Unicode fonts.

## Firefox (AMO) reviewer notes

Same as above. Source is the submitted files (no minification, no bundler, no build step besides copying files: tools/build.py). No data collection (data_collection_permissions: none).

## Chrome Web Store

Not used for this extension (standing rule: CWS gets only the theme from the letras-diferentes repo).
