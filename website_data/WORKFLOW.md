# Übersicht Lineare Algebra 1 [W26/27] — Workflow & Doku

> **Zuerst lesen (für Claude):** Abschnitt 0. Danach nur gezielt die Stelle suchen, die geändert wird — nie die ganze
> `index.html` oder ganze Inhaltsdateien lesen.

Schwesterseite: `..\00_Analysis_1\` (gleiche Bauart, gleiche Design-Regeln). Diese Seite ist bewusst **schlanker**.

## 0. Das Wichtigste in Kürze

- **Eine Seite, offline lauffähig:** `index.html` (CSS + Engine) lädt die Inhalte aus `website_data/*.js`. Kein Build, kein Server nötig;
  KaTeX liegt lokal in `website_data/katex/`.
- **Zulassung läuft nur über die Übungsblätter.** Testate sind reiner Selbsttest → auf der Seite klein gehalten
  (Kachel „nur Selbsttest“, keine Statistik, kein Lernplan).
- **Leitidee der Erklärungen: Kurzform immer sichtbar, Langform auf Klick.**
  Kurzform = *Idee* · *Definition/Aussage/Vorgehen* · *Skizze oder Mini-Beispiel* · *Wozu*.
  Langform = skriptmäßig, höchstens fünf Zeilen aus *Genau · Warum · Beispiele · Typisch · Achtung*.
  **Übersichtlichkeit geht vor Fülle:** lieber eine Zeile streichen als eine hinzufügen. Eine Karte nur für echte neue Begriffe,
  Sätze oder Techniken — nicht für Rechenschritte.
- **Design-Wünsche** stehen nur in `DESIGN_NOTES` (index.html, Seite `#/notizen`). Neue Wünsche dort als `s:"offen"` eintragen,
  **erst auf Ansage umsetzen**, danach `s:"erledigt"` + Datum `e`. `s:"behalten"` = Leitlinie, nicht ändern.
- **Besondere Operatoren** (`operatoren.js`, erstes Feld im Schnellzugriff): Zeichen, die der Nutzer auf Zuruf nennt. Ton dort bewusst
  salopp und intuitiv („salopp gesagt macht das …“), so kurz und genau wie möglich, **keine Alltagsvergleiche**; darunter eine typische
  Zeile Stück für Stück gelesen, dann Definition und Beispiele in genauer Notation. Direkt unter der Kurzkarte steht „Ganz konkret“:
  kleine endliche Menge, Regel, alles ausgeschrieben.
- **Beispiele haben Tag und Userrating** (`#sim-quadrat`; `rating: null` oder 0 bis 5 Sterne) und sind **Klappkarten, standardmäßig
  zu**. Bewertungen **nur eintragen, wenn der Nutzer sie nennt**; Verbesserungsideen nur als `notiz` festhalten — **umgebaut wird erst auf Ansage, alle in einem Durchgang**.
  Vor jedem Commit den Erinnerungszähler prüfen (Abschnitt 9).
- **Nach jeder Änderung:** Seite laden, in der Konsole `await siteCheck()` — muss überall leere Listen liefern (Abschnitt 5).
- **Git:** Der Nutzer ist alleiniger Nutzer des Repositorys und hat am 05.12.2026 freigegeben, Änderungen an der Website **direkt auf `main`
  zu committen und zu pushen** — ohne Rückfrage, ohne Extra-Branch.

## 1. Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | CSS, Engine (Routing, Renderer, Suche, Mindmap), dazu die kleinen Tabellen `BEREICHE`, `VL`, `DESIGN_NOTES` |
| `website_data/stoff.js` | `TEILE` (4 Teile) und `STOFF` (20 Themen, 47 Karten mit Kurz- und Langform) |
| `website_data/figs.js` | `FIG`: alle Skizzen als kleine SVG-Funktionen bzw. HTML-Tabellen |
| `website_data/rezepte.js` | `RGRUPPEN`, `REZEPTE`: 14 Vorgehensweisen („Schnellzugriff“) |
| `website_data/operatoren.js` | `OPGRUPPEN`, `OPERATOREN`: besondere Zeichen (zum Start ∼, [a], ⊕), salopp und genau erklärt |
| `website_data/uebung.js` | `UEB`: Übungsblätter 0–7 (Hausaufgaben ausgearbeitet, Präsenz/Zusatz als Kurzlösung) |
| `website_data/vu.js` | `VUE`: Vortragsübungen 1–7, ausgearbeitet |
| `website_data/testat.js` | `TESTATE`: Testat 1, ausgearbeitet |
| `website_data/material.js` | **erzeugt** von `material_scan.py` — nie von Hand ändern |
| `website_data/material_scan.py` | durchsucht `Material/` und `Abgaben/`, schreibt `material.js` |
| `website_data/katex/` | KaTeX (lokal) |
| `.claude/launch.json` | Vorschau-Server `la1` (Port 8142) für die Prüfung im Browser |

Ordner mit Uni-Material (Struktur bleibt, Inhalt wächst): `Material/Uebungsblaetter`, `Material/Uebungsblaetter - Loesungen`,
`Material/Vortragsuebungsblaetter`, `Material/Vorlesung`, `Material/Testate`, `Abgaben/HA_NN`.

## 2. Aufbau der Seite (Routen)

| Route | Seite |
|---|---|
| `#/` | Start: Bereichs-Kacheln · Schnellzugriff (Feld „Besondere Operatoren“, dann Rezepte) · Mindmap · Stoff nach Themen |
| `#/bereich/vl` `vt` `ue` `te` `kl` | Vorlesung (Tafelbilder) · Vortragsübung · Übung (mit Punktestand) · Testate · Klausur (Merkzettel) — in dieser Reihenfolge (`BEREICHE`) |
| `#/operatoren`, `#/operator/<key>` | Übersicht der Zeichen (Kacheln nach Gebiet) und Einzelseite, z. B. `#/operator/sim` |
| `#/stoff/<ID>[/k-<karte>]` | Themenseite, z. B. `#/stoff/C4/k-lu` |
| `#/ue/<n>[/a-<id>]` | Übungsblatt, z. B. `#/ue/3/a-h3a4`; Präsenz/Zusatz: `#/ue/3/m-3-1` |
| `#/vu/<n>[/a-<id>]`, `#/testat/<n>[/a-<id>]` | Vortragsübung, Testat |
| `#/rezept/<key>` | Rezept mit Schritten, Muster, Fallen und allen passenden Aufgaben |
| `#/notizen` | Design-Notizen |

Querverweise entstehen **nur** aus den Feldern `stoff:[IDs]` und `rez:[keys]` an jeder Aufgabe. Themenseite („Aufgaben dazu“),
Rezeptseite, Suche, Mindmap und Merkzettel leiten alles daraus ab — nichts doppelt pflegen.

## 3. Datenformate

```js
// stoff.js
TEILE = [{ id:"A", t:"Grundlagen", col:"var(--ch1)", themen:["A1",…] }, …]
STOFF["C4"] = { t:"Lineare Unabhängigkeit", kern:"ein, zwei Sätze: worum geht es",
  karten:[{ id:"lu", y:"def|satz|technik|bsp", n:"Titel", such:"zusätzliche Suchwörter",
            idee, def, wozu,                 // Kurzform (def = Definition / Aussage / Vorgehen)
            fig:"linabh" | mini:"<html>",    // Skizze aus figs.js ODER Mini-Beispiel als Text
            figc:"Bildunterschrift",
            lang:[["Genau",…],["Warum",…],["Beispiele",…],["Typisch",…],["Achtung",…]] }] }   // Langform, nur was nötig ist

// rezepte.js
{ key, g:<Index in RGRUPPEN>, icon:"≤ 4 Zeichen", title, tag, themen:[IDs], wann, schritte:[…], muster, fallen:[…] }

// operatoren.js   (Reihenfolge in der Datei = Reihenfolge der Kacheln innerhalb einer Gruppe)
OPGRUPPEN = [["Relationen und Klassen", "#0d9488"], …]
{ key:"sim", g:<Index in OPGRUPPEN>, sym:"∼", name, lies:"so spricht man es", tag:"Halbsatz für die Kachel", such,
  kurz, schreib, wozu,            // Kurzkarte: salopp · Schreibweise · Wozu
  fig:"opsim", figc,              // Skizze aus figs.js
  konkretLead?, konkret?:[{ id:"sim-quadrat", rating, notiz?, t:"Titel",     // „Ganz konkret“, direkt unter der Kurzkarte
                            schritte:[{ l:"Menge", x:"Text mit Formeln", fig?:"opsimq" }] }],
  zeile:"TeX ohne Klammern", teile:[["TeX-Stück", "Bedeutung"], …], fazit,   // „So liest man die Zeile“
  genau,                          // Definition in genauer Notation
  bsp:[{ id:"sim-rest", rating, notiz?, t:"Titel", f:"Formelzeile (TeX ohne Klammern)", x:"Erklärung" }], achtung?,
  stoff:[IDs], rez:[keys], aufg:[Aufgaben-IDs] }

// uebung.js
{ n, themen:[…], abgabe:"26.10.2026" | "" (freiwillig), lead?, stoff:[IDs],
  haus:[AUFGABE], bonus?:AUFGABE, praesenz:[{ nr, t, h }], zusatz:[{ nr, t, h }] }

// vu.js                                      // testat.js
{ n, datum, themen, stoff, vorab?, aufgaben:[AUFGABE] }     { n, datum, dauer, punkte, themen, aufgaben:[AUFGABE] }

// AUFGABE
{ id:"h3a4", nr:"3.4", t:"Titel in eigenen Worten", p:"2+2+3+3 P", auf, idee,
  teile:[{ k:"(a)", auf, b, merk? }]   oder   b:"Lösung am Stück",
  merk?, stoff:[IDs], rez:[keys] }
```

IDs: `h<Blatt>a<Aufgabe>` (Hausaufgabe), `v<Termin>a<Aufgabe>` (Vortragsübung), `t<Testat>a<Aufgabe>`. Die Engine ergänzt
`kind`, `lab` („H 3.4“, „VÜ 2.1“, „T1 A3“, „Bonus 5.5“), `href`, `wo` selbst.

Vorlesungswochen stehen in `VL` (index.html): `{ n, th:[Themen in eigenen Worten], stoff:[IDs] }`.

## 4. Neues Material einpflegen

| Was kommt dazu | Was tun |
|---|---|
| Dateien (Blatt, Lösung, Abgabe, Korrektur, Tafelbild, Testat) | `py -I -X utf8 website_data/material_scan.py` → Links erscheinen von selbst |
| Neues Übungsblatt | Block in `uebung.js` anhängen (Hausaufgaben ausarbeiten, Präsenz/Zusatz als `{nr,t,h}`) |
| Neue Vortragsübung | Block in `vu.js` anhängen |
| Neues Testat | Block in `testat.js` anhängen (knapp halten) |
| Neue Vorlesungswoche | Zeile in `VL` (index.html); neuer Stoff → Karte(n) in `stoff.js`, evtl. Skizze in `figs.js` |
| Neues Rezept | Eintrag in `rezepte.js`, `rez:[key]` an die passenden Aufgaben |
| Neues Zeichen / neuer Operator (auf Zuruf) | Block in `operatoren.js` anhängen (ggf. neue Gruppe in `OPGRUPPEN`), Skizze `op…` in `figs.js`; Kachel, Suche und Selbstprüfung folgen von selbst |
| Klausurmaterial | Ordner mit „Klausur“ im Namen unter `Material/` anlegen, Scan laufen lassen → erscheint auf `#/bereich/kl` |

Zuordnung im Scan: Nummer im Dateinamen → Blatt/Termin/Woche. In `Abgaben/HA_NN` gilt jede PDF, die nicht mit „Gruppen“ beginnt,
als eigene Abgabe; Namen mit `korrektur|korrigiert|feedback|bewert` als Korrektur. Was der Scan nicht zuordnen kann, listet er am Ende auf.

**Punkte:** werden auf `#/bereich/ue` eingetragen und nur im Browser gespeichert (`localStorage "la1-punkte"`), nicht im Repository.
Pro Blatt 2 Hausaufgaben × 10 Punkte; die 50-%-Marke stammt aus dem Hinweis auf Blatt 5 (Bonusaufgabe) — das genaue
Zulassungskriterium steht in ILIAS.

## 5. Prüfen

Vorschau starten (`.claude/launch.json`, Name `la1`) oder `index.html` direkt öffnen. In der Konsole:

```js
await siteCheck()
// → { seiten, katexFehler:[], kaputteLinks:[], doppelteIds:[], fehlendeSkizzen:[], fehlendeDateien:[], dateien }
```

Die Funktion rendert alle Routen und meldet Formelfehler, tote interne Links, doppelte IDs (auch fehlende oder doppelte
Beispiel-Tags), fehlende `FIG`-Schlüssel und Dateien aus `material.js`, die es nicht (mehr) gibt. Nach Änderungen an Daten-Dateien mit **Strg+F5** neu laden (Browser-Cache).
Aussehen nur bei Layout-Änderungen ansehen: hell, dunkel, Handy-Breite (375 px, kein waagerechtes Scrollen).

## 6. Schreibregeln (Fallstricke)

- Texte als `` r`…` `` (`const r = String.raw`). **Im Text keine Backticks und kein `${`.**
- Formeln mit `\( … \)` und `\[ … \]`. **Nach `<` und vor `>` in Formeln immer ein Leerzeichen** (`x < 1`), sonst hält der Browser es für HTML.
- Makros (in `typeset`, index.html): `\R \N \Z \Q \C \F`, `\im`, `\rg`, `\id`, `\Abb`, `\Hom`, `\Bij`, `\ggT`, `\Pot` (Potenzmenge), `\lh{A}` (= ⟨A⟩).
- **Kein KaTeX in SVG-Text** — in Skizzen Unicode-Beschriftung verwenden.
- Skizzen: klein, flach, Farbklassen `ca cb cc cd ce cm` aus `figs.js`; eine Skizze zeigt **eine** Idee.
- Tabellen in Lösungen: `<table class="wt">`, mehrere nebeneinander in `<div class="tabrow">`.
- Dateipfade nie von Hand tippen — sie kommen aus `material.js` (Umlaute dort als ASCII-Escapes).
- Notation wie in der Vorlesung (Bosch): `\N` enthält 0, `U \le V`, `\lh{A}`, `K^*`, `\F_p`, Mono-/Epi-/Isomorphismus, `\rg f`.
- **Eigene Gliederung und eigene Worte**: keine Nummern, Überschriften oder Formulierungen aus Tafelbild, Skript oder Buch übernehmen.
  Aufgaben werden sinngemäß wiedergegeben, das Original ist verlinkt.
- Ton: kurz, direkt, ohne Füllsätze. Erst die Idee, dann die Formel.

## 7. Design (kurz)

Übernommen von Analysis 1 („DESIGN v2“): alles eckig (`*{border-radius:0 !important}`), Serifenschrift im LaTeX-Stil, flache
Farben, Felder mit farbiger linker Kante und einem Hauch Tönung, volle Breite am PC, am Handy alles untereinander,
Aufgaben als einklappbare Karten, Hinweiszeile unter der Kopfzeile. Bereichsfarben: `--c-vt` (Vortragsübung), `--c-ue` (Übung),
`--c-te` (Testate), `--c-kl` (Klausur), `--c-vl` (Vorlesung). Kartentypen: `--t-def`, `--t-satz`, `--t-technik`, `--t-bsp`.
Einstellungen im Browser: `localStorage "la1-theme"` (hell/dunkel).

## 8. Bewusste Unterschiede zu Analysis 1

- Kein Testat-Schwerpunkt (dort Kuchen, Hands-on-Seiten, Werkzeugkasten) — hier stehen die **Übungsblätter** im Mittelpunkt, mit Punktestand.
- Kein Prüfstand-System (`VERIF`, ✓/✓✓/?) — die Seite ist klein genug; geprüft wird mit `siteCheck()` und durch Gegenlesen.
- Inhalte liegen vollständig in `website_data/*.js`, nicht in `index.html`.
- Jede Erklärung hat genau zwei Stufen (Kurzform/Langform) statt langer Themenseiten.

## 9. Beispiele: Tag, Userrating, Erinnerung

Der Nutzer sagt von Zeit zu Zeit, welche Beispiele für ihn funktionieren. Das wird gesammelt und **nicht sofort umgebaut**.

- **Tag:** jedes Beispiel auf den Operator-Seiten hat eine `id` der Form `<zeichen>-<stichwort>` (eindeutig über alle Zeichen).
  Anker: `#/operator/<key>/x-<id>`. Auf der Seite steht der Tag als `#sim-quadrat` neben dem Titel.
- **Userrating:** `rating: null` (noch kein Userrating) oder eine ganze Zahl **0 bis 5** (Sterne; 0 ist eine echte Bewertung).
  Übersicht aller Beispiele mit Stand: `#/operatoren`, Block „Beispiele und Bewertungen“. `siteCheck()` meldet ungültige Werte.
- **Klappkarten:** alle Beispiele (`konkret` und `bsp`) sind `<details>`, standardmäßig zu; sichtbar bleiben Titel, Tag und Sterne.
  Pro Block ein Knopf „Alle aufklappen“ (ab zwei Beispielen); ein Link mit Anker öffnet das Beispiel von selbst.
- **Bewertungen kommen nur vom Nutzer** — er nennt den Tag oder beschreibt das Beispiel. Nie selbst eine Bewertung eintragen.
- **`notiz`:** was der Nutzer dazu gesagt hat (mit Datum) oder, mit „Idee:“ davor, ein eigener Vorschlag, wie man das Beispiel
  greifbarer machen könnte. Nur festhalten. Überarbeitet wird erst, wenn der Nutzer es ansagt — dann alle in einem Durchgang:
  niedrige Sterne zuerst (0 bis 3), danach die unbewerteten nach dem Muster der Beispiele mit 4 oder 5 Sternen.
- **Was bisher funktioniert** (Muster für neue Beispiele): kleine endliche Menge, Regel hinschreiben, **alles ausschreiben**
  (`sim-quadrat`: `a² = b²` auf `{−2,…,2}`, Tabelle aller Paare, Menge `R` der wahren Paare). So ein Beispiel gehört in `konkret`,
  also direkt unter die Kurzkarte, mit viel Platz — erst danach ℝ, ℤ und Vektorräume.
- **Erinnerung alle 5 Commits:** vor jedem Commit `git rev-list --count HEAD` ansehen. Ist dieser Wert + 1 (der neue Commit)
  mindestens **Zählerstand + 5**, dann den Zählerstand hier auf den neuen Wert setzen (im selben Commit) und in der
  Abschlussnachricht kurz erinnern: wie viele Beispiele noch kein Userrating haben, Verweis auf `#/operatoren`, Frage nach
  gut / nicht gut und ob überarbeitet werden soll.
  **Zählerstand der letzten Erinnerung: 4** (05.12.2026 — nächste Erinnerung beim 9. Commit).
- Beispiele in Stoff-Karten und Rezepten haben noch keine Tags; bei Bedarf dasselbe Schema (`id`, `rating`, `notiz`) übernehmen.

## 10. Stand und offene Punkte (05.12.2026)

- Stoff bis Vorlesungswoche 8: Grundlagen · Gruppen und Körper · Vektorräume · lineare Abbildungen bis Dualraum.
- Übungsblätter 0–7, Vortragsübungen 1–7, Testat 1 eingepflegt.
- Besondere Operatoren: ∼, [a], ⊕ mit 15 Beispielen; 1 bewertet (`sim-quadrat`: 4 Sterne — der Nutzer hatte „gut“ gesagt,
  eine Zahl hat er noch nicht genannt), 14 noch ohne Userrating.
- **Lösungen sind selbst hergeleitet.** Die Musterlösungen der Übungsblätter sind handschriftliche Scans (nicht maschinenlesbar) und
  wurden nicht Zeile für Zeile abgeglichen; Testat 1 und Vortragsübung 1.3 folgen der getippten Musterlösung.
  Bei Gelegenheit die Hausaufgaben-Lösungen gegen die Scans gegenlesen.
- Zu den Vortragsübungen gibt es bisher keine Lösungsdateien im Ordner (Kachel „Musterlösung: noch keine“).
- Korrekturen der Abgaben: sobald eine PDF mit „Korrektur“/„Feedback“ im Namen in `Abgaben/HA_NN` liegt, erscheint sie nach dem Scan.

## 11. Änderungsprotokoll

- **2026-12-05 (4)** — Userrating jetzt in Sternen (0 bis 5 statt gut / geht so / hilft nicht); alle Operator-Beispiele sind Klappkarten
  und standardmäßig zu, mit „Alle aufklappen“ pro Block. Inbox-Idee als offene Design-Notiz. `siteCheck()`: 61 Seiten, keine Fehler.
- **2026-12-05 (3)** — Operator-Seiten: Block „Ganz konkret“ direkt unter der Kurzkarte (`konkret`; ∼: `sim-quadrat`, `sim-summe`;
  [a]: `klasse-quadrat`; Tabellen `opsimq`, `opsims`, Skizze `opklq`). Alle 15 Beispiele haben Tag und Userrating, Übersicht auf
  `#/operatoren`; `sim-quadrat` vom Nutzer als gut genannt. Erinnerungsregel alle 5 Commits (Abschnitt 9).
  `siteCheck()`: 61 Seiten, keine Fehler; 375 px ohne waagerechtes Scrollen der Seite.
- **2026-12-05 (2)** — Bereiche umgeordnet (Vorlesung · Vortragsübung · Übung · Testate · Klausur). Neu: „Besondere Operatoren“ als erstes
  Feld im Schnellzugriff mit Übersicht `#/operatoren` und Einzelseiten für ∼, [a], ⊕ (`operatoren.js`, Skizzen `opsim`, `opklasse`).
  `siteCheck()`: 61 Seiten, keine Fehler; 375 px ohne waagerechtes Scrollen.
- **2026-12-05** — Seite angelegt: Engine, 20 Themen / 47 Karten, 30 Skizzen und 5 Tabellen, 14 Rezepte, Blätter 0–7, VÜ 1–7, Testat 1,
  Material-Scan, Design-Notizen, diese Doku. `siteCheck()`: 57 Seiten, keine Fehler; hell/dunkel und 375 px geprüft.
