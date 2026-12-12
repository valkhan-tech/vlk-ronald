"""Processa as fotos de referência para o site.

Uso (na raiz do repositório):
    python tools/images.py <pasta-fotos-familia-55> <pasta-fotos-familia-52>

As pastas dos apartamentos do Condomínio Família contêm as imagens baixadas dos
anúncios (00.jpg, 01.jpg...). As fotos do Neo Milano e o retrato vêm de referencia/.
Gera WebP em 1600 px e 800 px em site/assets/img/<imovel>/.
"""
import glob
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "site", "assets", "img")

# Índice = posição na lista ordenada por nome de arquivo.
NEO = {
    24: "varanda-vista", 23: "varanda", 18: "sala-estar", 21: "sala-jantar",
    22: "sala-tv", 30: "sala-integrada", 19: "sala-ambientes", 25: "sala-buffet",
    1: "cozinha-bancada", 0: "cozinha", 2: "cozinha-gourmet", 3: "cozinha-churrasqueira",
    4: "cozinha-pia", 6: "cozinha-armarios", 28: "suite-principal", 29: "suite-principal-2",
    14: "closet-corredor", 20: "suite-banho-acesso", 16: "banheiro-suite", 17: "banheiro-bancada",
    8: "dormitorio-1", 11: "dormitorio-1-painel", 15: "dormitorio-1-tv", 9: "dormitorio-2",
    12: "dormitorio-3", 13: "dormitorio-3-armarios", 5: "banheiro-social", 7: "banheiro-2",
    10: "banheiro-2-pia", 27: "lavanderia", 26: "area-servico",
}
F55 = {
    0: "sala-sacada", 5: "vista", 4: "sacada", 7: "sacada-porta", 6: "sacada-pia",
    1: "sala", 3: "sala-entrada", 9: "cozinha", 8: "cozinha-2", 10: "cozinha-3",
    11: "corredor", 13: "dormitorio", 22: "dormitorio-2", 24: "suite", 16: "banheiro",
    23: "lavanderia", 26: "hall", 27: "garagem",
}
F52 = {
    0: "sala-sacada", 4: "sacada", 5: "sacada-pia", 2: "sala", 1: "cozinha-sala",
    7: "cozinha", 6: "cozinha-cooktop", 8: "lavanderia", 10: "dormitorio", 11: "suite",
    13: "armarios", 14: "armarios-2", 12: "banheiro", 16: "banheiro-2", 3: "corredor",
    19: "fachada", 21: "piscina", 29: "piscina-2", 20: "academia", 18: "salao-jogos",
    27: "jogos", 24: "espaco-gourmet", 25: "salao-festas", 17: "espaco-infantil",
    22: "playground", 23: "area-externa", 26: "hidromassagem", 28: "sauna",
}


def save(img, folder, name, widths=(1600, 800)):
    os.makedirs(folder, exist_ok=True)
    img = ImageOps.exif_transpose(img).convert("RGB")
    for w in widths:
        im = img.copy()
        if im.width > w:
            im.thumbnail((w, w * 4), Image.LANCZOS)
        im.save(os.path.join(folder, f"{name}-{w}.webp"), "WEBP", quality=80, method=6)
    print(folder, name, img.size)


def run(mapping, files, slug):
    for idx, name in mapping.items():
        save(Image.open(files[idx]), os.path.join(OUT, slug), name)


def main():
    neo = sorted(glob.glob(os.path.join(ROOT, "referencia", "foto-imovel-180000", "*.jpeg")))
    run(NEO, neo, "neo-milano")
    run(F55, sorted(glob.glob(os.path.join(sys.argv[1], "*.jpg"))), "familia-55")
    run(F52, sorted(glob.glob(os.path.join(sys.argv[2], "*.jpg"))), "familia-52")
    save(Image.open(os.path.join(ROOT, "referencia", "foto-ronald-bosco.png")),
         os.path.join(OUT, "ronald"), "ronald-bosco", widths=(800,))


if __name__ == "__main__":
    main()
