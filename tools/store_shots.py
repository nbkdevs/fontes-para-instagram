"""Composes 1280x800 store screenshots (+ 440x280 promo tile) from raw popup captures.
Run after: node ../_tools/ext-test.mjs   ->  python3 tools/store_shots.py"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "store-graphics", "raw")
OUT = os.path.join(ROOT, "store-graphics")
G = "/usr/share/fonts/truetype/sand-box/google/"
BOLD = G + "Inter/Inter-VariableFont_opsz,wght.ttf"


def font(size, weight=700):
    f = ImageFont.truetype(BOLD, size)
    try:
        f.set_variation_by_axes([min(32, max(14, size)), weight])
    except Exception:
        pass
    return f


def bg(w, h):
    img = Image.new("RGB", (w, h))
    px = img.load()
    c1, c2, c3 = (230, 252, 245), (237, 242, 255), (248, 240, 252)
    for y in range(h):
        for x in range(w):
            t = (x / w * 0.7 + y / h * 0.3)
            a, b, u = (c1, c2, t / 0.5) if t < 0.5 else (c2, c3, (t - 0.5) / 0.5)
            px[x, y] = tuple(round(a[i] + (b[i] - a[i]) * u) for i in range(3))
    return img


def shot(raw, title, lines, name):
    W, H = 1280, 800
    img = bg(W, H)
    pop = Image.open(os.path.join(RAW, raw)).convert("RGB")
    ph = 700
    pw = round(pop.width * ph / pop.height)
    pop = pop.resize((pw, ph), Image.LANCZOS)
    x0, y0 = W - pw - 110, (H - ph) // 2
    sh = Image.new("RGBA", (pw + 80, ph + 80), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([40, 48, pw + 40, ph + 48], radius=28, fill=(40, 30, 80, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    img.paste(sh, (x0 - 40, y0 - 40), sh)
    m = Image.new("L", (pw, ph), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=22, fill=255)
    img.paste(pop, (x0, y0), m)
    d = ImageDraw.Draw(img)
    y = 230
    for i, line in enumerate(title.split("\n")):
        d.text((90, y), line, font=font(50, 800), fill=(31, 26, 46))
        y += 62
    y += 20
    for ln in lines:
        d.ellipse([92, y + 11, 104, y + 23], fill=(76, 110, 245))
        d.text((120, y), ln, font=font(24, 500), fill=(70, 64, 90))
        y += 44
    img.save(os.path.join(OUT, name))
    print(name, img.size)


def main():
    shot("popup-estilos.png", "20 estilos de letras\npara nome e bio",
         ["Cursiva, negrito, gótica, bolha e mais", "Acentos ficam no lugar (ç, ã, é)", "Toque para copiar"],
         "screenshot-1-estilos-1280x800.png")
    shot("popup-perfil-ok.png", "Veja se cabe\nantes de salvar",
         ["Contador de nome (30) e bio (150)", "Letras estilizadas contam 2", "Prévia do perfil em tempo real"],
         "screenshot-2-perfil-1280x800.png")
    shot("popup-perfil-limite.png", "Aviso quando\npassa do limite",
         ["Mostra quantos caracteres sobram", "Sugere encurtar ou trocar o estilo", "Copie nome e bio prontos"],
         "screenshot-3-limite-1280x800.png")
    shot("popup-normal.png", "Volte ao\ntexto normal",
         ["Cole um nome estilizado", "Receba as letras comuns de volta", "Remove símbolos e emojis"],
         "screenshot-4-normal-1280x800.png")
    shot("popup-dark.png", "Modo escuro\nautomático",
         ["Segue o tema do sistema", "100% offline, sem permissões", "Nada é enviado ou salvo"],
         "screenshot-5-escuro-1280x800.png")
    # promo tile 440x280
    t = bg(440, 280)
    logo = Image.open(os.path.join(OUT, "logo-300x300.png")).convert("RGBA").resize((96, 96), Image.LANCZOS)
    t.paste(logo, (30, 92), logo)
    d = ImageDraw.Draw(t)
    d.text((144, 100), "Fontes para Bio", font=font(30, 800), fill=(31, 26, 46))
    d.text((144, 142), "Letras + contador de limite", font=font(17, 500), fill=(76, 110, 245))
    t.save(os.path.join(OUT, "promo-small-440x280.png"))


if __name__ == "__main__":
    main()
