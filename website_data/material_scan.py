# -*- coding: utf-8 -*-
"""Scannt Material/ und Abgaben/ und schreibt website_data/material.js (alle Dateilinks der Website).

Aufruf im Projektordner:   py -I -X utf8 website_data/material_scan.py

Erwartete Ordner (Schema bleibt, nur der Inhalt waechst):
  Material/Uebungsblaetter/               Gruppenuebung NN.pdf
  Material/Uebungsblaetter - Loesungen/   Loesung NN.pdf
  Material/Vortragsuebungsblaetter/       Vortragsuebung N.pdf  (+ evtl. Loesung/Tafel dazu)
  Material/Vorlesung/                     Tafel_WocheN_LinA1.pdf
  Material/Testate/                       Testat N.pdf, Musterloesungen zu Testat N.pdf
  Material/<alles andere>/                landet unter "sonst" (z. B. Klausur, Skript)
  Abgaben/HA_NN/                          eigene Abgabe (+ evtl. Korrektur/Feedback)

Dateinamen werden NIE abgetippt: Umlaute koennen zerlegt gespeichert sein (u + Trema).
Die Pfade stehen deshalb als ASCII-Escapes in material.js.
"""
import datetime
import json
import os
import re
import sys
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "website_data", "material.js")


def ls(rel):
    p = os.path.join(ROOT, *rel.split("/"))
    if not os.path.isdir(p):
        return []
    return sorted(f for f in os.listdir(p) if os.path.isfile(os.path.join(p, f)))


def dirs(rel):
    p = os.path.join(ROOT, *rel.split("/"))
    if not os.path.isdir(p):
        return []
    return sorted(d for d in os.listdir(p) if os.path.isdir(os.path.join(p, d)))


def low(s):
    return unicodedata.normalize("NFC", s).lower()


def num(s):
    m = re.search(r"(\d+)", s)
    return int(m.group(1)) if m else None


def pages(rel):
    try:
        try:
            import pymupdf  # optional; nur für die Seitenzahl der Tafelbilder
        except ImportError:
            import fitz as pymupdf
        with pymupdf.open(os.path.join(ROOT, *rel.split("/"))) as d:
            return d.page_count
    except Exception:
        return None


def slot(table, n):
    return table.setdefault(n, {"n": n})


ue, vu, vl, te, sonst, rest = {}, {}, {}, {}, [], []

# --- Uebungsblaetter + offizielle Loesungen ---
D = "Material/Uebungsblaetter"
for f in ls(D):
    n = num(f)
    if n is None or not f.lower().endswith(".pdf"):
        rest.append(D + "/" + f)
        continue
    slot(ue, n)["blatt"] = D + "/" + f
D = "Material/Uebungsblaetter - Loesungen"
for f in ls(D):
    n = num(f)
    if n is None or not f.lower().endswith(".pdf"):
        rest.append(D + "/" + f)
        continue
    slot(ue, n)["loesung"] = D + "/" + f

# --- eigene Abgaben (+ Korrektur) ---
for d in dirs("Abgaben"):
    n = num(d)
    if n is None:
        continue
    for f in ls("Abgaben/" + d):
        name = low(f)
        rel = "Abgaben/" + d + "/" + f
        if not name.endswith(".pdf"):
            continue
        if name.startswith("gruppen") or name.startswith("uebungsblatt") or name.startswith("übungsblatt"):
            continue                                    # Kopie des Aufgabenblatts
        if re.search(r"korrektur|korrigiert|feedback|bewert", name):
            slot(ue, n)["feedback"] = rel
        else:
            slot(ue, n)["abgabe"] = rel

# --- Vortragsuebungen ---
D = "Material/Vortragsuebungsblaetter"
for f in ls(D):
    n = num(f)
    name = low(f)
    if n is None or not name.endswith(".pdf"):
        rest.append(D + "/" + f)
        continue
    s = slot(vu, n)
    if "sung" in name:                                  # Loesung / Musterloesung
        s["loesung"] = D + "/" + f
    elif "tafel" in name or "mitschrift" in name:
        s.setdefault("tafel", []).append(D + "/" + f)
    else:
        s["blatt"] = D + "/" + f

# --- Vorlesung (Tafelbilder je Woche) ---
D = "Material/Vorlesung"
for f in ls(D):
    n = num(f)
    if n is None or not f.lower().endswith(".pdf"):
        sonst.append({"ordner": "Vorlesung", "datei": D + "/" + f})
        continue
    s = slot(vl, n)
    s.setdefault("tafel", []).append(D + "/" + f)
    p = pages(D + "/" + f)
    if p:
        s["seiten"] = s.get("seiten", 0) + p

# --- Testate ---
D = "Material/Testate"
for f in ls(D):
    n = num(f)
    name = low(f)
    if n is None or not name.endswith(".pdf"):
        rest.append(D + "/" + f)
        continue
    s = slot(te, n)
    if "sung" in name:
        s["loesung"] = D + "/" + f
    else:
        s["blatt"] = D + "/" + f

# --- alles andere unter Material/ (z. B. Klausur, Skript) ---
KNOWN = {"Uebungsblaetter", "Uebungsblaetter - Loesungen", "Vortragsuebungsblaetter", "Vorlesung", "Testate"}
for d in dirs("Material"):
    if d in KNOWN:
        continue
    for f in ls("Material/" + d):
        sonst.append({"ordner": d, "datei": "Material/" + d + "/" + f})
for f in ls("Material"):
    sonst.append({"ordner": "", "datei": "Material/" + f})


def lst(t):
    return [t[k] for k in sorted(t)]


data = {
    "stand": datetime.date.today().isoformat(),
    "ue": lst(ue), "vu": lst(vu), "vl": lst(vl), "te": lst(te),
    "sonst": sonst,
}
js = ("/* Automatisch erzeugt von website_data/material_scan.py - nicht von Hand aendern. */\n"
      "window.MATERIAL = " + json.dumps(data, ensure_ascii=True, indent=1) + ";\n")
with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
    fh.write(js)

print("material.js geschrieben, Stand", data["stand"])
print("  Uebungsblaetter :", len(ue), " mit Loesung:", sum(1 for x in ue.values() if "loesung" in x),
      " mit Abgabe:", sum(1 for x in ue.values() if "abgabe" in x),
      " mit Feedback:", sum(1 for x in ue.values() if "feedback" in x))
print("  Vortragsuebungen:", len(vu), " mit Loesung:", sum(1 for x in vu.values() if "loesung" in x))
print("  Vorlesungswochen:", len(vl))
print("  Testate         :", len(te), " mit Loesung:", sum(1 for x in te.values() if "loesung" in x))
print("  Sonstiges       :", len(sonst))
if rest:
    print("NICHT zugeordnet (bitte ansehen):")
    for r in rest:
        sys.stdout.write("   " + r.encode("ascii", "backslashreplace").decode("ascii") + "\n")
