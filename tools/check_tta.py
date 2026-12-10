#!/usr/bin/env python3
"""TTA reeglite masinlik kontroll (vt claude/SISU-REEGLID.md).

Käivita enne iga zip-i, kui data/tta.js või data/i18n-en.js muutus:
    python3 tools/check_tta.py            # kogu fail
    python3 tools/check_tta.py CAT1 CAT2  # ainult need kirjed (cat)

VIGA  = reegli rikkumine, tuleb parandada enne zip-i.
HOIATUS = vaata üle ja küsi vajadusel kasutajalt.
Väljumiskood 1, kui leiti VIGU.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TTA = ROOT / "data" / "tta.js"

# Vene/Valgevene allikad: neile ei viidata (sources, märkused, tekst).
RU_TLD = re.compile(r"https?://[^/\s\"]*\.(ru|by|su|xn--p1ai)(?=[/:\s\"]|$)", re.I)
RU_SITES = re.compile(
    r"https?://[^/\s\"]*(tass\.com|tass\.ru|rt\.com|sputnik|rostec|roe\.ru|armstrade\.org|"
    r"bmpd\.livejournal|livejournal\.com|vk\.com|ok\.ru|t\.me|dzen\.ru|vpk\.name|topwar|"
    r"militaryrussia|arms-expo|rusarmy|mil\.ru|function\.mil\.ru|ria\.ru|rg\.ru|izvestia|"
    r"kommersant|zvezdaweekly|tvzvezda|belta\.by|mil\.by)", re.I)
RU_WIKI = re.compile(r"https?://ru\.wikipedia\.org", re.I)
# Vene allika nimi väärtuses/märkuses (allikaloendi pealkirjades võib olla lääne artikli pealkiri).
RU_NAMES = re.compile(r"\b(TASS|Rostec|Rosoboronexport|РИА|ТАСС|Ростех|RIA Novosti|"
                      r"Vene kaitseministeerium|Russian MoD|Минобороны)\b", re.I)
COMPOUND_TT = re.compile(r"tankitõrjeraketi(patarei|pataljon|rood|kompleks|rühm|divisjon|seade|süsteem|masin|soomuk)", re.I)

BANNED_WORDS = ["õhust toimetatav", "õhust heidetav", "jalaväeosakond", "jõe-mere tüüpi",
                "roomikvedur", "mitmesildeline", "sadulveduk", "kahurmiinipilduja",
                "kahur-miinipilduja", "trellissoomus", "põhitank", "relvastatud kopter",
                "lahingukopter", "kvaasiballistiline", "mobiilne",
                "kompanii", "vastupatarei", "reaktiivsoomus", "Hrizantema"]
WARN_WORDS = ["saadaval", "võimalik", "valikuline", "lisavarustus", "sarnaneb", "eristab",
              "divisjon", "Wikipedia:", "ODIN", "Army Guide:", "USA luure", "stealth", " EW"]
UNIT_NOSPACE = re.compile(r"\d(km|mm|cm|kg|t|m|s|min|h|kW|hj|km/h)\b")
OLD_STATUS = {"upgrade", "storage", "ended"}
NO_STATUS_GROUP_HINT = "raketigruppidel, relvadel, miinidel, auastmetel ja väeliikidel productionStatus-t ei ole (smoke-test kontrollib grupi)"


def load():
    s = TTA.read_text(encoding="utf-8")
    return json.loads(s[s.index("{"): s.rstrip().rstrip(";").rindex("}") + 1])


def strings(obj, path=""):
    if isinstance(obj, str):
        yield path, obj
    elif isinstance(obj, dict):
        for k, v in obj.items():
            yield from strings(v, f"{path}.{k}" if path else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from strings(v, f"{path}[{i}]")


def main():
    data = load()
    only = set(sys.argv[1:])
    errors, warns = [], []
    items = [("models", k, v) for k, v in data["models"].items()] + \
            [("systems", k, v) for k, v in data.get("systems", {}).items()]
    for kind, cat, rec in items:
        if only and cat not in only:
            continue
        where = cat if kind == "models" else f"systems/{cat}"
        for path, text in strings(rec):
            for rx, msg in ((RU_TLD, "vene/valgevene domeen"), (RU_SITES, "vene sait")):
                m = rx.search(text)
                if m:
                    errors.append(f"{where} {path}: {msg}: {m.group(0)}")
            if RU_WIKI.search(text):
                warns.append(f"{where} {path}: ru.wikipedia (kas lubatud? küsi kasutajalt)")
            if path.startswith(("values", "notes")):
                m = RU_NAMES.search(text)
                if m:
                    errors.append(f"{where} {path}: vene allika nimi: {m.group(0)}")
                m = COMPOUND_TT.search(text)
                if m:
                    errors.append(f"{where} {path}: „tankitõrjeraketi-“ liitsõnas → „tankitõrje-“: {m.group(0)}")
                low = text.lower()
                for w in BANNED_WORDS:
                    if w.lower() in low:
                        errors.append(f"{where} {path}: keelatud sõna „{w}“: {text[:80]}")
                for w in WARN_WORDS:
                    if w.lower() in low:
                        warns.append(f"{where} {path}: „{w.strip()}“: {text[:80]}")
                if UNIT_NOSPACE.search(text) and not path.endswith(("driveConfig",)):
                    warns.append(f"{where} {path}: arv ja ühik ilma tühikuta: {text[:80]}")
        if kind == "models":
            ps = rec.get("values", {}).get("productionStatus")
            if ps:
                st = ps.get("status", [])
                if len(st) != 1:
                    errors.append(f"{cat}: productionStatus peab olema täpselt 1 väärtus: {st}")
                if OLD_STATUS & set(st):
                    errors.append(f"{cat}: vana productionStatus väärtus: {st}")
                if rec.get("notes", {}).get("productionStatus"):
                    errors.append(f"{cat}: notes.productionStatus ei lisata")
            crew = rec.get("values", {}).get("crew")
            if isinstance(crew, str) and re.search(r"[a-zõäöüš]{3,}", crew, re.I):
                errors.append(f"{cat}: crew peab olema ainult arvud: {crew}")
            if not rec.get("sources"):
                warns.append(f"{cat}: allikad puuduvad")
    for e in errors:
        print("VIGA    ", e)
    for w in warns:
        print("HOIATUS ", w)
    print(f"\nKokku: {len(errors)} viga, {len(warns)} hoiatust")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
