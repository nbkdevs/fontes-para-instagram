"""Builds icons, the Edge + Firefox extensions, the web tool (Docker) and zips.
Run: python3 tools/build.py"""
import json, os, shutil, zipfile
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
SHARED = SRC  # core.js + styles.json are vendored copies of ../_shared (sync with _shared/sync.sh)
VERSION = "1.0.0"
HOMEPAGE = "https://fontedeletra.com/fontes-de-letras/fontes-para-instagram/"
NAME = "Fontes para Bio – Letras e Contador de Limite"
SHORT = "Fontes para Bio"
DESC = ("Letras diferentes para nome e bio: 20 estilos Unicode, contador de 30/150 caracteres e prévia do perfil. "
        "Offline, sem permissões.")
SERIF_I = "/usr/share/fonts/truetype/sand-box/google/Fraunces/Fraunces-Italic-VariableFont_SOFT,WONK,opsz,wght.ttf"


def icon(size):
    s = 4 * size
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    grad = Image.new("RGBA", (s, s))
    px = grad.load()
    c1, c2, c3 = (18, 184, 134), (76, 110, 245), (174, 62, 201)
    for y in range(s):
        for x in range(s):
            t = (x + y) / (2 * s - 2)
            a, b, u = (c1, c2, t / 0.45) if t < 0.45 else (c2, c3, (t - 0.45) / 0.55)
            px[x, y] = tuple(round(a[i] + (b[i] - a[i]) * u) for i in range(3)) + (255,)
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.23), fill=255)
    img.paste(grad, (0, 0), mask)
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(SERIF_I, int(s * 0.62))
    try:
        f.set_variation_by_axes([144, 700, 100, 1])  # opsz, wght, SOFT, WONK
    except Exception:
        pass
    d.text((s * 0.5, s * 0.47), "Aa", font=f, fill="white", anchor="mm")
    # counter bar
    d.rounded_rectangle([s * 0.2, s * 0.76, s * 0.8, s * 0.83], radius=int(s * 0.035), fill=(255, 255, 255, 110))
    d.rounded_rectangle([s * 0.2, s * 0.76, s * 0.6, s * 0.83], radius=int(s * 0.035), fill=(255, 255, 255, 255))
    return img.resize((size, size), Image.LANCZOS)


def core_js():
    with open(os.path.join(SHARED, "core.js"), encoding="utf-8") as f:
        return f.read()


def build_app(dest, mode):
    os.makedirs(os.path.join(dest, "icons"), exist_ok=True)
    with open(os.path.join(SRC, "app.html"), encoding="utf-8") as f:
        html = f.read().replace("__MODE__", mode)
    name = "popup.html" if mode == "popup" else "index.html"
    with open(os.path.join(dest, name), "w", encoding="utf-8") as f:
        f.write(html)
    for n in ("app.js", "style.css"):
        shutil.copy(os.path.join(SRC, n), dest)
    with open(os.path.join(SHARED, "styles.json"), encoding="utf-8") as f:
        data = json.load(f)
    with open(os.path.join(dest, "styles-data.js"), "w", encoding="utf-8") as f:
        f.write("/* Generated from styles.json */\nvar FDL_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n")
    with open(os.path.join(dest, "core.js"), "w", encoding="utf-8") as f:
        f.write(core_js())
    for sz in (16, 32, 48, 128):
        shutil.copy(os.path.join(ROOT, "icons", f"icon{sz}.png"), os.path.join(dest, "icons"))


def manifest(browser):
    m = {
        "manifest_version": 3,
        "name": NAME,
        "short_name": SHORT,
        "version": VERSION,
        "description": DESC,
        "homepage_url": HOMEPAGE,
        "action": {"default_popup": "popup.html", "default_title": SHORT,
                   "default_icon": {str(s): f"icons/icon{s}.png" for s in (16, 32, 48, 128)}},
        "icons": {str(s): f"icons/icon{s}.png" for s in (16, 32, 48, 128)},
        "permissions": [],
        "offline_enabled": True,
    }
    if browser == "firefox":
        del m["offline_enabled"]
        m["browser_specific_settings"] = {"gecko": {"id": "fontes-para-bio@nbkdevs", "strict_min_version": "142.0",
                                                    "data_collection_permissions": {"required": ["none"]}}}
    return m


def zipdir(src, zp):
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for base, _, files in os.walk(src):
            for n in sorted(files):
                p = os.path.join(base, n)
                z.write(p, os.path.relpath(p, src))


def main():
    os.makedirs(os.path.join(ROOT, "icons"), exist_ok=True)
    for sz in (16, 32, 48, 128):
        icon(sz).save(os.path.join(ROOT, "icons", f"icon{sz}.png"))
    g = os.path.join(ROOT, "store-graphics")
    os.makedirs(g, exist_ok=True)
    big = icon(300)
    big.save(os.path.join(g, "logo-300x300.png"))
    icon(128).save(os.path.join(g, "icon-128.png"))
    rel = os.path.join(ROOT, "release")
    os.makedirs(rel, exist_ok=True)
    for b in ("edge", "firefox"):
        d = os.path.join(ROOT, "extension", b)
        shutil.rmtree(d, ignore_errors=True)
        build_app(d, "popup")
        with open(os.path.join(d, "manifest.json"), "w", encoding="utf-8") as f:
            json.dump(manifest(b), f, indent=2, ensure_ascii=False)
        zipdir(d, os.path.join(rel, f"fontes-para-bio-{b}-{VERSION}.zip"))
    w = os.path.join(ROOT, "web")
    shutil.rmtree(w, ignore_errors=True)
    build_app(w, "web")
    print("built extension/edge, extension/firefox, web/, release/*.zip")


if __name__ == "__main__":
    main()
