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
# Letters, numbers, and the few marks a heading needs.
PLAIN = "".join(char for char in LATIN if char.isalnum()) + " ,.?'\u2019"
IPA = "\u0251\u0259\u02c8"

FACES = {
    "press-start": ("Press Start 2P", LATIN),
    "fell": ("IM Fell DW Pica", PLAIN),
    "hanken": ("Hanken Grotesk:wght@300..600", LATIN),
    "andika": ("Andika", LATIN + IPA),
    "jersey": ("Jersey 10", LATIN),
    "shantell": ("Shantell Sans:wght@600..700", "The small stuff counts Maximizer Connectedness Input Belief Individualization"),
    "franklin": ("Libre Franklin:wght@900", "Tonight, my twelve favorite shows 2016 Born again"),
    "rokkitt": ("Rokkitt:wght@700..800", PLAIN + "&"),
    "schoolbell": ("Schoolbell", "Jack, age 0123456789"),
    "petit": ("Petit Formal Script", "Childhood Raised Roman Catholic"),
    "overpass": ("Overpass:wght@700", "Berlin"),
    # Title faces: the closest open face to the lettering on each title's own poster or title card.
    "raleway": ("Raleway:wght@300", "The Newsroom THE NEWSROOM"),
    "luckiest": ("Luckiest Guy", "All That ALL THAT"),
    "racing": ("Racing Sans One", "Pirates of Silicon Valley PIRATES SILICON VALLEY"),
    "michroma": ("Michroma", "AntiTRUST Cam 123456"),
    "yellowtail": ("Yellowtail", "tschick"),
    "podkova": ("Podkova:wght@800", "Stand by Me STAND BY ME"),
    "montserrat": ("Montserrat:wght@500", "Crater CRATER"),
    "rock-salt": ("Rock Salt", "The Goldfinch THE GOLDFINCH"),
    "marcellus": ("Marcellus SC", "Peter Pan 2022 to 2023 Reformed, and a Calvinist"),
    "cormorant": ("Cormorant SC:wght@600", "Angels & Demons"),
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
