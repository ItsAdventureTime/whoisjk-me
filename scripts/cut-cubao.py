"""Cut Cubao Free, the lettering of the signs, to the letters this site paints with it.

Usage, inside the project's container:
  python3 -m venv /tmp/fonts && /tmp/fonts/bin/pip install fonttools brotli
  /tmp/fonts/bin/python scripts/cut-cubao.py

The full font is by Aaron Amar, https://aaronamar.gumroad.com/l/cubaofreev2. Its page allows personal and
commercial use and doesn't mention sharing the file, so the original stays out of Git, in fonts-source/.
"""
import pathlib

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,.?'\u2019"

font = TTFont(ROOT / "fonts-source" / "CubaoFreeVariable.ttf")
missing = [letter for letter in LETTERS if ord(letter) not in font.getBestCmap()]
if missing:
    raise SystemExit(f"Cubao Free has no {missing}")
options = subset.Options(flavor="woff2", layout_features=["kern"], name_IDs=[0, 1, 2, 9, 11, 12])
cutter = subset.Subsetter(options)
cutter.populate(text=LETTERS)
cutter.subset(font)
font.flavor = "woff2"
out = ROOT / "app" / "fonts" / "cubao.woff2"
font.save(out)
print(out.name, out.stat().st_size, [(axis.axisTag, axis.minValue, axis.defaultValue, axis.maxValue) for axis in font["fvar"].axes])
