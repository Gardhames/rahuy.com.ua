# Builds the two web fonts in src/static/ from the upstream variable fonts (Google Fonts repo, SIL OFL 1.1, no
# Reserved Font Names, so subsetting keeps the names). One file per family = one request each, both preloaded.
#
#   python3 fonts/subset.py            (needs: pip install fonttools brotli)
#
# What is kept and why:
# - characters: printable ASCII, Latin-1 punctuation/symbols (« » × ÷ ° ² ³ · NBSP …), Cyrillic incl. Ukrainian
#   (Ґґ Єє Іі Її), general punctuation (– — ’ “ ” … • thin spaces), ₴ € № ™, arrows, − ≈ ≠ ≤ ≥.
#   Accented Latin letters are dropped (the site never uses them; a missing glyph falls back to the system font).
#   Before adding a new symbol to the site, check it is in UNICODES (or add it and rerun).
# - weight axis: Unbounded 500–700, Golos Text 400–700 (the only weights style.css uses; @font-face says the same).
# - OpenType features: kerning, marks, locl, calt/liga, tnum/pnum (tables use tabular figures).
# - all name records (copyright + license text stay inside the font files).
import os, subprocess, sys, tempfile, urllib.request
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "src", "static")
SOURCES = {  # upstream file, output name, weight range
    "Unbounded": ("https://raw.githubusercontent.com/google/fonts/main/ofl/unbounded/Unbounded%5Bwght%5D.ttf", "unbounded.woff2", (500, 700)),
    "GolosText": ("https://raw.githubusercontent.com/google/fonts/main/ofl/golostext/GolosText%5Bwght%5D.ttf", "golos-text.woff2", (400, 700)),
}
UNICODES = ("U+0020-007E,U+00A0-00BF,U+00D6-00D7,U+00F6-00F7,U+0301,U+0400-045F,U+0490-0491,U+2000-200B,U+2010-2027,U+202F,"
            "U+2030,U+2032-2033,U+2039-203A,U+2044,U+2060,U+20AC,U+20B4,U+2116,U+2122,U+2190-2193,U+21C4,U+2212,"
            "U+2248,U+2260,U+2264-2265,U+22EE,U+FEFF,U+FFFD")
FEATURES = "kern,mark,mkmk,ccmp,locl,calt,liga,clig,rlig,rvrn,tnum,pnum"

with tempfile.TemporaryDirectory() as tmp:
    for fam, (url, out, (lo, hi)) in SOURCES.items():
        src = os.path.join(tmp, fam + ".ttf")
        local = os.path.join(HERE, fam + ".ttf")  # optional local copy (same upstream file) to work offline
        if os.path.exists(local): src = local
        else: urllib.request.urlretrieve(url, src)
        font = instancer.instantiateVariableFont(TTFont(src), {"wght": (lo, hi)})
        lim = os.path.join(tmp, fam + "-lim.ttf"); font.save(lim)
        dst = os.path.join(OUT, out)
        subprocess.run([sys.executable, "-m", "fontTools.subset", lim, "--unicodes=" + UNICODES, "--layout-features=" + FEATURES,
                        "--name-IDs=*", "--name-languages=*", "--flavor=woff2", "--output-file=" + dst], check=True)
        print(out, os.path.getsize(dst), "bytes,", fam, TTFont(dst)["name"].getDebugName(5))
