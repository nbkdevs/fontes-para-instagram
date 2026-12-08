# fontes-para-instagram

Offline web tool for writing a profile **name and bio** with Unicode fancy fonts and checking that they fit before saving. Runs on `nginx-unprivileged` (non-root), port 8080, no external requests.

Want more styles and a full guide in Portuguese? See [Fontes para Instagram](https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/).

## Run

```bash
docker run --rm -p 8080:8080 iamnazzal/fontes-para-instagram:1.0.0
# open http://localhost:8080
```

Compose:

```yaml
services:
  fontes:
    image: iamnazzal/fontes-para-instagram:1.0.0
    ports: ["8080:8080"]
    restart: unless-stopped
```

## Features

- 20 Unicode styles: script, bold, italic, fraktur, double-struck, bubble, squared, fullwidth, small caps, upside-down
- Accents stay on their letters (ç, ã, é)
- Name (30) and bio (150) counters that count like the app (styled letters count 2), live profile preview, overflow warning
- Styled-to-plain converter ("Normal" tab), automatic dark mode
- Strict CSP (`connect-src 'none'`), no cookies, no analytics; `GET /healthz` returns `ok`

## Tags

`1.0.0`, `latest`. Interface in Brazilian Portuguese. Source: https://github.com/nbkdevs/fontes-para-instagram (MIT).

Not affiliated with Instagram or Meta.
