#!/usr/bin/env python3
"""
Genera imágenes placeholder para VANTA store.
Corré este script una sola vez para tener algo visual mientras subís tus propias fotos.
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Colores VANTA
NEGRO   = (10, 10, 10)
GRIS    = (26, 26, 26)
GRIS2   = (46, 46, 46)
GRIS3   = (68, 68, 68)
BLANCO  = (245, 245, 245)

def make_placeholder(path, label, sub="", is_hover=False):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    w, h = 600, 800
    img = Image.new('RGB', (w, h), GRIS if not is_hover else GRIS2)
    draw = ImageDraw.Draw(img)

    # Grid sutil
    for x in range(0, w, 40):
        draw.line([(x, 0), (x, h)], fill=GRIS3 if not is_hover else GRIS, width=1)
    for y in range(0, h, 40):
        draw.line([(0, y), (w, y)], fill=GRIS3 if not is_hover else GRIS, width=1)

    # Cruz central
    cx, cy = w//2, h//2
    draw.line([(cx-30, cy), (cx+30, cy)], fill=GRIS3, width=1)
    draw.line([(cx, cy-30), (cx, cy+30)], fill=GRIS3, width=1)

    # Nombre del producto
    try:
        font_big  = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
        font_small= ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 12)
    except:
        font_big  = ImageFont.load_default()
        font_small= ImageFont.load_default()

    # Texto principal
    bbox = draw.textbbox((0,0), label, font=font_big)
    tw = bbox[2]-bbox[0]
    draw.text(((w-tw)//2, cy-18), label, fill=BLANCO, font=font_big)

    # Subtexto
    if sub:
        bbox2 = draw.textbbox((0,0), sub, font=font_small)
        tw2 = bbox2[2]-bbox2[0]
        draw.text(((w-tw2)//2, cy+14), sub, fill=GRIS3, font=font_small)

    # Marca de agua VANTA
    try:
        font_vanta = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 11)
    except:
        font_vanta = ImageFont.load_default()

    draw.text((20, 20), "VANTA", fill=GRIS3, font=font_vanta)

    if is_hover:
        tag = "VISTA HOVER"
        bbox3 = draw.textbbox((0,0), tag, font=font_small)
        tw3 = bbox3[2]-bbox3[0]
        draw.text(((w-tw3)//2, h-40), tag, fill=GRIS3, font=font_small)

    img.save(path, 'JPEG', quality=85)
    print(f"  ✓ {path}")


# Definición de todos los productos
products = [
    # Calzados
    ("images/products/calzados/runner-x1-a.jpg",   "VANTA RUNNER X1",   "FOTO PRINCIPAL"),
    ("images/products/calzados/runner-x1-b.jpg",   "VANTA RUNNER X1",   "FOTO LATERAL",   True),
    ("images/products/calzados/shadow-hi-a.jpg",    "SHADOW HI-TOP",     "FOTO PRINCIPAL"),
    ("images/products/calzados/shadow-hi-b.jpg",    "SHADOW HI-TOP",     "FOTO LATERAL",   True),
    ("images/products/calzados/void-slip-a.jpg",    "VOID SLIP-ON",      "FOTO PRINCIPAL"),
    ("images/products/calzados/void-slip-b.jpg",    "VOID SLIP-ON",      "FOTO SUPERIOR",  True),
    ("images/products/calzados/matte-boot-a.jpg",   "MATTE BOOT V2",     "FOTO PRINCIPAL"),
    ("images/products/calzados/matte-boot-b.jpg",   "MATTE BOOT V2",     "FOTO SUELA",     True),

    # Pantalones
    ("images/products/pantalones/cargo-vanta-a.jpg","CARGO VANTA",       "FOTO PRINCIPAL"),
    ("images/products/pantalones/cargo-vanta-b.jpg","CARGO VANTA",       "FOTO DETALLE",   True),
    ("images/products/pantalones/wide-leg-a.jpg",   "WIDE LEG SHADOW",   "FOTO PRINCIPAL"),
    ("images/products/pantalones/wide-leg-b.jpg",   "WIDE LEG SHADOW",   "FOTO POSTERIOR", True),
    ("images/products/pantalones/tech-jogger-a.jpg","TECH JOGGER V3",    "FOTO PRINCIPAL"),
    ("images/products/pantalones/tech-jogger-b.jpg","TECH JOGGER V3",    "FOTO CINTURA",   True),
    ("images/products/pantalones/denim-void-a.jpg", "DENIM VOID",        "FOTO PRINCIPAL"),
    ("images/products/pantalones/denim-void-b.jpg", "DENIM VOID",        "FOTO DETALLE",   True),

    # Remeras
    ("images/products/remeras/core-tee-a.jpg",      "VANTA CORE TEE",   "FOTO PRINCIPAL"),
    ("images/products/remeras/core-tee-b.jpg",      "VANTA CORE TEE",   "FOTO POSTERIOR", True),
    ("images/products/remeras/oversized-void-a.jpg","OVERSIZED VOID",    "FOTO PRINCIPAL"),
    ("images/products/remeras/oversized-void-b.jpg","OVERSIZED VOID",    "FOTO DETALLE",   True),
    ("images/products/remeras/long-shadow-a.jpg",   "LONG SHADOW LS",   "FOTO PRINCIPAL"),
    ("images/products/remeras/long-shadow-b.jpg",   "LONG SHADOW LS",   "FOTO MANGA",     True),
    ("images/products/remeras/graphic-x-a.jpg",     "GRAPHIC VANTA X",  "FOTO PRINCIPAL"),
    ("images/products/remeras/graphic-x-b.jpg",     "GRAPHIC VANTA X",  "FOTO GRÁFICO",   True),
]

if __name__ == '__main__':
    try:
        from PIL import Image
    except ImportError:
        print("Instalando Pillow...")
        import subprocess
        subprocess.run(['pip', 'install', 'Pillow', '--break-system-packages', '-q'])
        from PIL import Image, ImageDraw, ImageFont

    print("\n🖤 Generando placeholders VANTA...\n")
    for item in products:
        path   = item[0]
        label  = item[1]
        sub    = item[2] if len(item) > 2 else ""
        hover  = item[3] if len(item) > 3 else False
        make_placeholder(path, label, sub, hover)

    print(f"\n✅ {len(products)} imágenes generadas.")
    print("   Reemplazalas con tus propias fotos cuando estés listo.\n")
