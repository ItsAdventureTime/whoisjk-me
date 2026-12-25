"""Fetch the display faces from Google Fonts, cut to the letters this site needs.

Usage: python3 scripts/fetch-fonts.py [name ...]

Every face is under the SIL Open Font License. A face that sets running text
keeps basic Latin. A face that only sets one title keeps that title's letters,
so change its row here, and run this again, when you change the title.
"""
import pathlib
import re
import subprocess
import sys
import urllib.parse

OUT = pathlib.Path(__file__).resolve().parent.parent / "app" / "fonts"
AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36"
LATIN = "".join(chr(code) for code in range(32, 127)) + "\u2019\u00e9"
IPA = "\u0251\u0259\u02c8"

FACES = {
    "press-start": ("Press Start 2P", LATIN),
    "fell": ("IM Fell DW Pica", LATIN),
    "hanken": ("Hanken Grotesk:wght@300..600", LATIN),
    "andika": ("Andika", LATIN + IPA),
    "jersey": ("Jersey 10", LATIN),
    "shantell": ("Shantell Sans:wght@400..700", LATIN),
    "domine": ("Domine:wght@400..700", LATIN),
    "franklin": ("Libre Franklin:wght@500..900", LATIN),
    "rokkitt": ("Rokkitt:wght@700..900", LATIN),
    "saira": ("Saira Condensed:wght@500", LATIN),
    "barlow": ("Barlow Semi Condensed:wght@600", LATIN),
    "marker": ("Permanent Marker", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"),
    "josefin": ("Josefin Sans:wght@200..400", "0123456789 DARK"),
    "gloock": ("Gloock", "Stranger Things"),
    "almendra": ("Almendra:wght@700", "Avatar: The Last Airbender"),
    "cinzel": ("Cinzel:wght@700", "House of Cards Angels & Demons"),
    "lexend": ("Lexend:wght@600", "The Morning Show"),
    "rubik": ("Rubik:wght@800", "Silicon Valley"),
    "yellowtail": ("Yellowtail", "The Wonder Years"),
    "bowlby": ("Bowlby One", "The Adventures of Pete & Pete"),
    "titan": ("Titan One", "All That"),
    "londrina": ("Londrina Solid:wght@900", "BEAVIS AND BUTT-HEAD"),
    "pirata": ("Pirata One", "Pirates of Silicon Valley"),
    "overpass": ("Overpass:wght@600..800", "Tschick Berlin"),
    "oxanium": ("Oxanium:wght@700", "Crater"),
    "sorts": ("Sorts Mill Goudy", "The Goldfinch"),
    "metamorphous": ("Metamorphous", "Harry Potter"),
    "schoolbell": ("Schoolbell", "Jack, age 0123456789"),
    "fondamento": ("Fondamento", "Peter Pan"),
}


def curl(*args):
    return subprocess.run(["curl", "-fsS", "-A", AGENT, *args], capture_output=True, check=True).stdout


for name in sys.argv[1:] or FACES:
    family, letters = FACES[name]
    query = urllib.parse.urlencode({"family": family, "display": "swap", "text": "".join(sorted(set(letters)))}, safe=":@.,")
    urls = re.findall(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", curl(f"https://fonts.googleapis.com/css2?{query}").decode())
    if len(urls) != 1:
        sys.exit(f"{name}: expected one file, got {len(urls)}")
    data = curl(urls[0])
    if data[:4] != b"wOF2":
        sys.exit(f"{name}: not a WOFF2 file")
    (OUT / f"{name}.woff2").write_bytes(data)
    print(f"{name:14}{len(data):>8}")
