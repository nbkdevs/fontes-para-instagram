# fontes-para-instagram

Ferramenta offline para escrever o **nome e a bio do perfil** com letras diferentes e conferir se cabe antes de salvar. Vem em dois formatos com o mesmo código:

- **Extensão de navegador** (Microsoft Edge e Firefox, Manifest V3, sem permissões): *Fontes para Bio – Letras e Contador de Limite*
- **Imagem Docker** com a ferramenta web em nginx (porta 8080), para rodar na sua máquina ou intranet

![Prévia](store-graphics/screenshot-2-perfil-1280x800.png)

## O que faz

- 20 estilos Unicode: cursiva, negrito, itálico, gótica, contorno, bolha, quadrada, larga, pequenas maiúsculas, invertida...
- Acentos ficam no lugar (ç, ã, é)
- Contador do nome (30) e da bio (150) que conta como o app: letras estilizadas valem 2
- Prévia do perfil em tempo real e aviso de quantos caracteres passaram
- "Normal": cola um texto estilizado e devolve as letras comuns
- Modo escuro automático; nada é enviado, salvo ou rastreado

## Docker

```bash
docker run --rm -p 8080:8080 iamnazzal/fontes-para-instagram:1.0.0
# abra http://localhost:8080
```

Imagem `nginx-unprivileged` (usuário não-root), CSP restrita sem conexões externas, `/healthz` para health check.

## Extensão (carregar sem compactar)

```bash
python3 tools/build.py          # gera extension/edge, extension/firefox, web/ e release/*.zip
```

- Edge: `edge://extensions` → Modo de desenvolvedor → Carregar sem compactação → `extension/edge`
- Firefox: `about:debugging` → Carregar extensão temporária → `extension/firefox/manifest.json`

## Desenvolvimento

```text
src/            HTML, CSS e JS da interface (popup e web)
src/core.js, src/styles.json  núcleo Unicode e tabela de estilos
tools/build.py  ícones, extensões, web/ e zips
tools/store_shots.py  capturas 1280x800 para as lojas
test/           testes (node --test)
docker/         nginx.conf e README do Docker Hub
listings/       textos das lojas
```

```bash
python3 tools/build.py && node --test
web-ext lint -s extension/firefox
docker build -t iamnazzal/fontes-para-instagram:1.0.0 .
```

Guia de fontes e estilos: Fonte de Letra, https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/

Não afiliado ao Instagram nem à Meta.

## Licença

MIT © Fonte de Letra

## Também disponível

- Montador de bio (Hugging Face Space): https://huggingface.co/spaces/iamnazzal/montador-bio-instagram (fonte em `spaces/bio-builder/`)
- Skill para agentes (ClawHub): https://clawhub.ai/nbkdevs/skills/fontes-para-instagram (fonte em `skills/fontes-para-instagram/`)
