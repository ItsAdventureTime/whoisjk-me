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
# Ephesians 2:8 and the end of Psalm 27:10, the two verses that open the faith section.
GREEK = "\u03c4\u1fc7 \u03b3\u1f70\u03c1 \u03c7\u03ac\u03c1\u03b9\u03c4\u03af \u1f10\u03c3\u03c4\u03b5 \u03c3\u03b5\u03c3\u1ff3\u03c3\u03bc\u03ad\u03bd\u03bf\u03b9 \u03b4\u03b9\u1f70 \u03c0\u03af\u03c3\u03c4\u03b5\u03c9\u03c2"
HEBREW = "\u05d5\u05b7\u05d9\u05d4\u05d5\u05b8\u05d4 \u05d9\u05b7\u05d0\u05b7\u05e1\u05b0\u05e4\u05b5\u05e0\u05b4\u05d9"

CAPITALS = "".join(char for char in PLAIN if not char.islower() and char != "\u00e9")

# Accents in the names on the credits page. They have a file of their own, so the main page doesn't load them.
ACCENTS = "".join(chr(code) for code in range(0xC0, 0x100) if code != 0xE9)
# No signs that only code needs. Recursive draws arrows and other joined shapes for them, which weigh 6 KB.
SPEECH = "".join(char for char in LATIN if char not in "<=>\\^_`{|}~#*") + "\u00a9\u00ae"
VOICE = "Recursive:slnt,wght,CASL,CRSV,MONO@0,300..800,1,0,0"

FACES = {
    # My speaking voice: Recursive with its Casual axis all the way up, which is built from strokes of a sign painter's brush.
    "recursive": (VOICE, SPEECH),
    "recursive-accents": (VOICE, ACCENTS),
    # My own lettering: my name, the painted boards, and the two endings. It was drawn for signs, and only ever set in capitals here.
    "bungee": ("Bungee", CAPITALS),
    "press-start": ("Press Start 2P", LATIN),
    # The faith section: a book face that also speaks Greek, Roman capitals for the Latin, and a Hebrew face with vowel points.
    "garamond": ("EB Garamond:wght@400..600", LATIN + GREEK),
    "cinzel": ("Cinzel:wght@500", "Sola Scriptura Sola gratia Sola fide Solus Christus Soli Deo gloria TULIP"),
    "hebrew": ("Frank Ruhl Libre:wght@500", HEBREW),
    "plex": ("IBM Plex Sans:wght@600", PLAIN + "-"),
    "hanken": ("Hanken Grotesk:wght@300..600", LATIN),
    "andika": ("Andika", LATIN + IPA),
    "jersey": ("Jersey 10", LATIN),
    "young": ("Young Serif", "The small stuff counts"),
    "franklin": ("Libre Franklin:wght@900", "\"One episode,\" I said. 2016 Born again"),
    "rokkitt": ("Rokkitt:wght@700..800", PLAIN + "&"),
    "schoolbell": ("Schoolbell", "looks 0123456789"),
    "petit": ("Petit Formal Script", "Childhood Raised Roman Catholic Serve at Mass Say my prayers Be good Get my wish"),
    "overpass": ("Overpass:wght@700", "Berlin"),
    # Title faces: the closest open face to the lettering on each title's own poster or title card.
    "raleway": ("Raleway:wght@300", "The Newsroom THE NEWSROOM"),
    "luckiest": ("Luckiest Guy", "All That ALL THAT"),
    "orbitron": ("Orbitron:wght@800", "Pirates of Silicon Valley PIRATES SILICON VALLEY"),
    "michroma": ("Michroma", "AntiTRUST"),
    "yellowtail": ("Yellowtail", "tschick"),
    "alfa": ("Alfa Slab One", "Stand by Me STAND BY ME"),
    "montserrat": ("Montserrat:wght@500", "Crater CRATER"),
    "rock-salt": ("Rock Salt", "The Goldfinch THE GOLDFINCH"),
    "marcellus": ("Marcellus SC", "Peter Pan 2022 to 2023 Reformed, and a Calvinist"),
    "archivo": ("Archivo Black", "Inception INCEPTION"),
    "cormorant": ("Cormorant SC:wght@600", "Angels & Demons Earth Air Fire Water"),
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
