/* Besondere Operatoren und Zeichen — wird auf Zuruf erweitert.
   Ziel: erst intuitiv („salopp gesagt macht das …“), so kurz und genau wie möglich; darunter Beispiele in sauberer Notation.
   Keine Alltagsvergleiche. Pro Zeichen:
     key, g (Index in OPGRUPPEN), sym (Unicode für Kachel und Titel), name, lies (so spricht man es),
     tag     ein Halbsatz für die Kachel
     kurz    salopp: was macht das Zeichen?                     ┐
     schreib so sieht es aus, Varianten                         ├ Kurzkarte (wie die Stoff-Karten)
     wozu    wofür man es braucht                               ┘
     fig, figc   Skizze aus figs.js + Bildunterschrift
     zeile   eine typische Zeile (TeX, ohne Klammern)  +  teile:[[TeX-Stück, Bedeutung], …]  +  fazit
     genau   die Definition in genauer Notation
     konkretLead, konkret:[{ id, rating, notiz?, t, schritte:[{ l:Label, x:Text, fig? }] }]
             „Ganz konkret“: kleine Menge, alles ausgeschrieben — steht direkt unter der Kurzkarte, mit viel Platz
     bsp:[{ id, rating, notiz?, t:Titel, f:Formelzeile (TeX, ohne Klammern), x:Erklärung }]
     Jedes Beispiel hat einen Tag (id, eindeutig, <Zeichen>-<Stichwort>) und ein Userrating:
       rating: null (noch kein Userrating) | 0 bis 5 (Sterne);  notiz: was der Nutzer dazu gesagt hat / Idee zur Verbesserung.
       Bewertungen nur eintragen, wenn der Nutzer sie nennt. Überarbeitet wird gesammelt auf Ansage (siehe WORKFLOW.md).
     achtung?    typische Verwechslung
     stoff[], rez[], aufg[]   Verweise (Themen-IDs, Rezept-Schlüssel, Aufgaben-IDs)
   Neue Zeichen: Block anhängen; Reihenfolge innerhalb einer Gruppe = Reihenfolge in dieser Datei. Schreibregeln wie in stoff.js. */
(function(){
const r = String.raw;

window.OPGRUPPEN = [
  ["Relationen und Klassen", "#0d9488"],
  ["Vektorräume", "#b45309"]
];

window.OPERATOREN = [
/* ------------------------------------------------ ∼ ------------------------------------------------ */
{ key:"sim", g:0, sym:"∼", name:"Tilde", lies:"a ist äquivalent zu b", tag:"ein selbst gebautes Gleichheitszeichen",
  such:"Tilde Relation Äquivalenzrelation äquivalent :⇔ definiert durch",
  kurz:r`\(\sim\) ist ein <b>selbst gebautes Gleichheitszeichen</b>. Eine Regel legt fest, welche Elemente als gleichwertig gelten sollen; danach ist \(a\sim b\) für je zwei Elemente einfach wahr oder falsch.`,
  schreib:r`\(a\sim b\) — immer zusammen mit einer Menge \(M\) und einer Regel hinter \(:\Leftrightarrow\). Verneint: \(a\not\sim b\).`,
  wozu:r`Unterschiede ausblenden, die gerade egal sind (Vielfache von \(p\), ganze Zahlen, Vektoren aus \(U\)). Erfüllt \(\sim\) drei Eigenschaften, zerfällt \(M\) in Klassen \([a]\).`,
  fig:"opsim", figc:r`\(M=\R\), Regel: Differenz ganzzahlig. Gleiche Farbe = äquivalent: \(0{,}3\sim1{,}3\sim2{,}3\), aber \(0{,}3\not\sim0{,}8\).`,
  konkretLead:r`Eine Relation festlegen heißt: für <b>jedes Paar</b> \((a,b)\) entscheiden, ob \(a\sim b\) gelten soll. Die Regel hinter \(:\Leftrightarrow\) trifft diese Entscheidung — und alle Paare, für die sie wahr ist, bilden zusammen eine Menge \(R\) von Paaren. Mehr ist \(\sim\) nicht.`,
  konkret:[
    { id:"sim-quadrat", rating:4, notiz:"Vom Nutzer als gut genannt (05.12.2026) — als 4 Sterne eingetragen, bis er eine Zahl nennt. Kleine endliche Menge, Regel, alle wahren Paare als Menge R ausgeschrieben.",
      t:r`Gleiches Quadrat`,
      schritte:[
        { l:"Menge", x:r`\[M=\{-2,\,-1,\,0,\,1,\,2\}\]` },
        { l:"Regel", x:r`\[a\sim b\ :\Longleftrightarrow\ a^2=b^2\]Das lege ich fest. Ab jetzt heißt „\(a\sim b\)“: Die Quadrate sind gleich.` },
        { l:"Durchtesten", fig:"opsimq", x:r`Für jedes der \(5\cdot5=25\) Paare \((a,b)\) die Regel prüfen; ✓ heißt wahr.<br>\(-2\sim2\) ist wahr, denn \((-2)^2=4=2^2\).<br>\(1\sim2\) ist falsch, denn \(1\neq4\).` },
        { l:"Als Menge", x:r`\[\begin{aligned}R=\{\,&(-2,-2),\ (-2,2),\ (-1,-1),\ (-1,1),\ (0,0),\\&(1,-1),\ (1,1),\ (2,-2),\ (2,2)\,\}\ \subseteq M\times M\end{aligned}\]Genau die 9 Paare mit ✓. <b>Diese Menge ist die Relation.</b> „\(a\sim b\)“ ist nur die bequemere Schreibweise für „\((a,b)\in R\)“.` },
        { l:"Was man sieht", x:r`Die Diagonale ist voll (jedes \(a\sim a\)) und die Tabelle ist spiegelsymmetrisch (aus \(a\sim b\) folgt \(b\sim a\)): \(\sim\) benimmt sich wie Gleichheit. Zusammen gehören \(\{-2,2\}\), \(\{-1,1\}\) und \(\{0\}\) — das sind die Klassen, siehe <a href="#/operator/klasse">[a]</a>.` }
      ] },
    { id:"sim-summe", rating:null,
      t:r`Andere Regel, andere Paare`,
      schritte:[
        { l:"Menge", x:r`\[M=\{-2,\,-1,\,0,\,1,\,2\}\]Dieselbe Menge wie in Beispiel 1.` },
        { l:"Regel", x:r`\[a\sim b\ :\Longleftrightarrow\ a+b=0\]` },
        { l:"Durchtesten", fig:"opsims", x:r`\(-2\sim2\) ist wahr, denn \(-2+2=0\).<br>\(1\sim1\) ist falsch, denn \(1+1=2\).` },
        { l:"Als Menge", x:r`\[R=\{\,(-2,2),\ (-1,1),\ (0,0),\ (1,-1),\ (2,-2)\,\}\ \subseteq M\times M\]` },
        { l:"Was man sieht", x:r`Wieder eine Relation — nur eine andere Menge von Paaren. Aber die Diagonale ist fast leer: \(1\not\sim1\). Als Gleichheitszeichen taugt diese Regel nicht; sie ist keine Äquivalenzrelation.` }
      ] }
  ],
  zeile:r`M=\R,\qquad a\sim b\ :\Longleftrightarrow\ a-b\in\Z`,
  teile:[
    [r`M=\R`, r`Die Menge, in der verglichen wird. \(a\) und \(b\) sind ab jetzt zwei <b>beliebige</b> reelle Zahlen.`],
    [r`a\sim b`, r`Die neue Schreibweise, die hier erst erfunden wird. Vorher bedeutet sie nichts.`],
    [r`:\Longleftrightarrow`, r`„bedeutet per Definition“. Der Doppelpunkt steht auf der Seite, die neu ist. Hier wird nichts behauptet und nichts bewiesen — nur festgelegt.`],
    [r`a-b\in\Z`, r`Die Regel: ein Test, den man mit \(a\) und \(b\) durchführt. Hier: Ist die Differenz eine ganze Zahl?`]
  ],
  fazit:r`<b>Als Satz:</b> „Zwei reelle Zahlen nenne ich äquivalent, wenn sie sich um eine ganze Zahl unterscheiden.“ Test: \(2{,}7\sim0{,}7\) (Differenz \(2\)), aber \(2{,}7\not\sim1\) (Differenz \(1{,}7\)).`,
  genau:r`Eine <b>Relation</b> auf \(M\) ist eine Teilmenge \(R\subseteq M\times M\); man schreibt \(a\sim b\) statt \((a,b)\in R\). Sie heißt <b>Äquivalenzrelation</b>, wenn für alle \(a,b,c\in M\) gilt:
    \[a\sim a\ \text{(reflexiv)},\qquad a\sim b\Rightarrow b\sim a\ \text{(symmetrisch)},\qquad a\sim b\ \text{und}\ b\sim c\Rightarrow a\sim c\ \text{(transitiv)}.\]
    Erst diese drei Eigenschaften sorgen dafür, dass sich das selbst gebaute Gleichheitszeichen auch wie Gleichheit benimmt.`,
  bsp:[
    { id:"sim-rest", rating:null, notiz:"Idee: nach Muster sim-quadrat klein machen — M = {0,…,5}, p = 3, Tabelle und Menge R ausschreiben.", t:r`Gleicher Rest`, f:r`M=\Z,\qquad a\sim b\ :\Longleftrightarrow\ p\mid a-b\quad(p\ge1\text{ fest})`,
      x:r`\(a\) und \(b\) lassen bei Division durch \(p\) denselben Rest. Für \(p=3\): \(7\sim1\) (Differenz \(6\)), aber \(7\not\sim2\). Äquivalenzrelation mit genau \(p\) Klassen.` },
    { id:"sim-nachkomma", rating:null, t:r`Gleicher Nachkommaanteil`, f:r`M=\R,\qquad a\sim b\ :\Longleftrightarrow\ a-b\in\Z`,
      x:r`Die Zeile von oben. Äquivalenzrelation: \(a-a=0\in\Z\); mit \(a-b\) ist auch \(b-a\) ganz; \(a-c=(a-b)+(b-c)\) ist als Summe ganzer Zahlen ganz.` },
    { id:"sim-unterraum", rating:null, notiz:"Idee: zuerst mit Zahlen — V = ℝ², U = x-Achse, vier Punkte durchtesten (gleiche Höhe = gleichwertig).", t:r`Gleich bis auf einen Unterraum`, f:r`M=V,\ U\le V,\qquad a\sim b\ :\Longleftrightarrow\ a-b\in U`,
      x:r`Die wichtigste Relation der Vorlesung. Zwei Vektoren gelten als gleichwertig, wenn sie sich nur um einen Vektor aus \(U\) unterscheiden. Die Klassen sind die verschobenen Unterräume \(a+U\); alle zusammen bilden \(V/U\).` },
    { id:"sim-produkt", rating:null, t:r`Eine Relation, aber keine Äquivalenzrelation`, f:r`M=\R,\qquad a\sim b\ :\Longleftrightarrow\ ab\ge0`,
      x:r`Das Zeichen \(\sim\) darf man für jede Regel hinschreiben — ob sie sich wie Gleichheit benimmt, muss man prüfen. Hier: \(1\sim0\) und \(0\sim-1\), aber \(1\not\sim-1\). Nicht transitiv, also keine Klasseneinteilung.` }
  ],
  achtung:r`\(a\sim b\) ist eine <b>Aussage</b> (wahr oder falsch), kein neues Element. Und: Dasselbe Zeichen \(\sim\) bedeutet in jeder Aufgabe etwas anderes — immer zuerst die Zeile mit \(:\Leftrightarrow\) suchen.`,
  stoff:["A5","D3"], rez:["aequiv"], aufg:["h7a3","v2a1"] },

/* ------------------------------------------------ [a] ------------------------------------------------ */
{ key:"klasse", g:0, sym:"[a]", name:"Klasse", lies:"die Klasse von a", tag:"alle, die zu a gleichwertig sind — als eine Menge",
  such:"eckige Klammer Äquivalenzklasse Restklasse Nebenklasse Vertreter Repräsentant a+U Querstrich",
  kurz:r`\([a]\) fasst <b>alle Elemente zusammen, die \(\sim\) für gleichwertig mit \(a\) erklärt</b>. Aus einem Element wird so eine ganze Menge — und mit diesen Mengen rechnet man dann, als wären sie einzelne Zahlen oder Vektoren.`,
  schreib:r`\([a]\); je nach Zusammenhang auch \(\overline a\) (Restklasse), \(a+n\Z\) oder \(a+U\) (Nebenklasse).`,
  wozu:r`Neue Rechenbereiche bauen: \(\Z_n\) und \(\F_p\) aus \(\Z\), den Quotientenraum \(V/U\) aus \(V\).`,
  fig:"opklasse", figc:r`\(M=\Z\), Regel \(3\mid a-b\). Jede Farbe ist eine Klasse; \([1]=[4]=[-2]\) sind drei Namen für dieselbe.`,
  konkretLead:r`Dieselbe kleine Menge und dieselbe Regel wie bei <a href="#/operator/sim">∼</a> — jetzt werden die gleichwertigen Elemente zusammengefasst.`,
  konkret:[
    { id:"klasse-quadrat", rating:null, notiz:"Fortsetzung von sim-quadrat.",
      t:r`Gleiches Quadrat: die Klassen`,
      schritte:[
        { l:"Ausgangspunkt", x:r`\[M=\{-2,\,-1,\,0,\,1,\,2\},\qquad a\sim b\ :\Longleftrightarrow\ a^2=b^2\]` },
        { l:"Eine Klasse", x:r`\[[2]=\{\,b\in M\mid b\sim2\,\}=\{\,b\in M\mid b^2=4\,\}=\{-2,\,2\}\]Alle fünf Elemente durchgehen und die behalten, die den Test gegen \(2\) bestehen.` },
        { l:"Alle Klassen", fig:"opklq", x:r`\[\begin{aligned}{}[-2]&=[2]=\{-2,\,2\}\\{}[-1]&=[1]=\{-1,\,1\}\\{}[0]&=\{0\}\end{aligned}\]Fünf Elemente, aber nur <b>drei</b> verschiedene Klassen. Jedes Element liegt in genau einer.` },
        { l:"Menge der Klassen", x:r`\[M/{\sim}=\big\{\,\{-2,2\},\ \{-1,1\},\ \{0\}\,\big\}\]Eine Menge mit drei Elementen — und jedes dieser Elemente ist selbst eine Menge.` }
      ] }
  ],
  zeile:r`[a]\ :=\ \{\,b\in M\mid b\sim a\,\}`,
  teile:[
    [r`[a]`, r`Der neue Name: „die Klasse von \(a\)“. Achtung, Typwechsel: \(a\) ist ein Element, \([a]\) eine <b>Menge</b> von Elementen.`],
    [r`:=`, r`„ist per Definition gleich“ — dasselbe wie \(:\Leftrightarrow\), nur für Objekte statt für Aussagen.`],
    [r`\{\,b\in M\mid b\sim a\,\}`, r`Alle \(b\) aus \(M\), die den Test \(b\sim a\) bestehen.`]
  ],
  fazit:r`\(a\) heißt <b>Vertreter</b> der Klasse. Jedes Element der Klasse taugt gleich gut als Name: \([a]=[b]\Leftrightarrow a\sim b\).`,
  genau:r`Sei \(\sim\) eine Äquivalenzrelation auf \(M\). Für \(a\in M\) ist \([a]:=\{b\in M\mid b\sim a\}\) die <b>Äquivalenzklasse</b> von \(a\). Je zwei Klassen sind gleich oder disjunkt, und jedes Element liegt in genau einer: \(M\) ist die disjunkte Vereinigung der Klassen. Die Menge aller Klassen ist
    \[M/{\sim}\ :=\ \{\,[a]\mid a\in M\,\}.\]`,
  bsp:[
    { id:"klasse-rest", rating:null, notiz:"Idee: n = 3 fest wählen und die drei Klassen als Listen ausschreiben.", t:r`Restklassen`, f:r`\Z,\ a\sim b:\Leftrightarrow n\mid a-b:\qquad[a]=a+n\Z=\{\,a+kn\mid k\in\Z\,\}`,
      x:r`Es gibt genau \(n\) Klassen \([0],[1],\dots,[n-1]\) — die möglichen Reste. Zusammen bilden sie \(\Z_n\). Auf den Blättern steht dafür auch \(\overline a\).` },
    { id:"klasse-neben", rating:null, notiz:"Idee: zuerst mit Zahlen — ℝ², U = x-Achse, [(1,2)] ist die waagerechte Gerade auf Höhe 2.", t:r`Nebenklassen eines Unterraums`, f:r`V,\ a\sim b:\Leftrightarrow a-b\in U:\qquad[a]=a+U=\{\,a+u\mid u\in U\,\}`,
      x:r`Geometrisch: \(U\), verschoben um \(a\) — ein affiner Unterraum parallel zu \(U\). Alle diese Parallelen zusammen: \(V/U=\{a+U\mid a\in V\}\).` },
    { id:"klasse-rechnen", rating:null, t:r`Rechnen mit Klassen`, f:r`[a]+[b]:=[a+b],\qquad[a]\cdot[b]:=[ab],\qquad\lambda\,(a+U):=\lambda a+U`,
      x:r`Man rechnet mit Vertretern und nimmt vom Ergebnis wieder die Klasse. Modulo 5: \([17]\cdot[8]=[2]\cdot[3]=[6]=[1]\). Das ist nur erlaubt, weil das Ergebnis nicht davon abhängt, welche Vertreter man wählt (<b>wohldefiniert</b>).` },
    { id:"klasse-vertreter", rating:null, t:r`Ein Vertreter pro Klasse`, f:r`\R,\ a\sim b:\Leftrightarrow a-b\in\Z:\qquad[a]=a+\Z`,
      x:r`Jede Klasse enthält genau eine Zahl aus \([0,1)\), den Nachkommaanteil. Die Klassen lassen sich also durch die Punkte von \([0,1)\) durchnummerieren — so beschreibt man \(M/{\sim}\) konkret.` }
  ],
  achtung:r`\([a]=[b]\) heißt <b>nicht</b> \(a=b\), sondern nur \(a\sim b\). Und eckige Klammern haben auch andere Bedeutungen, etwa das Intervall \([0,1]\) — der Zusammenhang entscheidet.`,
  stoff:["A5","B3","D3"], rez:["wohldef","modp"], aufg:["v2a1","h7a3","h7a4","v7a2"] },

/* ------------------------------------------------ ⊕ ------------------------------------------------ */
{ key:"oplus", g:1, sym:"⊕", name:"Direkte Summe", lies:"U direkt plus U′", tag:"Summe mit Garantie: jede Zerlegung ist eindeutig",
  such:"direkte Summe oplus Kreis plus Komplement eindeutige Zerlegung",
  kurz:r`\(U\oplus U'\) ist \(U+U'\) <b>mit Garantie</b>: Jeder Vektor der Summe zerfällt auf genau eine Art in einen Anteil aus \(U\) und einen aus \(U'\).`,
  schreib:r`\(V=U\oplus U'\) für Untervektorräume \(U,U'\le V\). Ohne die Garantie schreibt man nur \(V=U+U'\).`,
  wozu:r`Einen Raum in unabhängige Teile zerlegen: Dimensionen addieren sich, und jeder Vektor hat eindeutige „Koordinaten“ \((u,u')\).`,
  fig:"direkt", figc:r`\(v=u+u'\): Weil \(U\) und \(U'\) nur die \(0\) gemeinsam haben, gibt es genau ein solches Parallelogramm.`,
  zeile:r`V=U\oplus U'`,
  teile:[
    [r`U,\ U'`, r`Zwei Untervektorräume von \(V\).`],
    [r`+`, r`Das Plus im Zeichen: zusammenlegen. Jeder Vektor \(v\in V\) ist \(v=u+u'\) mit \(u\in U\), \(u'\in U'\). Das allein wäre \(V=U+U'\).`],
    [r`\bigcirc`, r`Der Kreis darum: ohne Überlappung, \(U\cap U'=\{0\}\). Genau dadurch wird die Zerlegung <b>eindeutig</b>.`]
  ],
  fazit:r`\(\oplus\) rechnet nichts Neues aus. Es ist die Summe \(U+U'\) plus die Zusage, dass sich die beiden Teile nicht in die Quere kommen.`,
  genau:r`Für \(U,U'\le V\):
    \[V=U\oplus U'\ :\Longleftrightarrow\ V=U+U'\ \text{und}\ U\cap U'=\{0\}.\]
    Gleichwertig: Jedes \(v\in V\) hat <b>genau eine</b> Darstellung \(v=u+u'\) mit \(u\in U\), \(u'\in U'\). Dann heißt \(U'\) ein Komplement von \(U\), und \(\dim V=\dim U+\dim U'\).`,
  bsp:[
    { id:"oplus-achsen", rating:null, notiz:"Idee: mit einem festen Vektor vorrechnen, z. B. (3,2) = (3,0) + (0,2).", t:r`Die Achsen der Ebene`, f:r`\R^2=\lh{(1,0)}\oplus\lh{(0,1)}`,
      x:r`\((x,y)=(x,0)+(0,y)\), und anders geht es nicht.` },
    { id:"oplus-schief", rating:null, t:r`Ein anderes Komplement`, f:r`\R^2=\lh{(1,0)}\oplus\lh{(1,1)}`,
      x:r`\((x,y)=(x-y)\,(1,0)+y\,(1,1)\). Zu \(U\) gibt es also viele Komplemente — „das“ Komplement gibt es nicht.` },
    { id:"oplus-ebenen", rating:null, t:r`Summe, aber nicht direkt`, f:r`U=\{z=0\},\ U'=\{y=0\}\le\R^3:\qquad U+U'=\R^3,\quad U\cap U'=\lh{(1,0,0)}`,
      x:r`Zwei Ebenen überlappen in einer Geraden. Die Zerlegung ist nicht eindeutig: \((1,0,0)=(1,0,0)+0=0+(1,0,0)\). Hier darf nur \(+\) stehen, nicht \(\oplus\).` },
    { id:"oplus-gerade", rating:null, t:r`Gerade und ungerade Funktionen`, f:r`\Abb(\R,\R)=U_{\text{gerade}}\oplus U_{\text{ungerade}},\qquad f(x)=\tfrac{f(x)+f(-x)}2+\tfrac{f(x)-f(-x)}2`,
      x:r`Auch in unendlicher Dimension: Jede Funktion ist auf genau eine Art Summe einer geraden und einer ungeraden. Beispiel: \(e^x=\cosh x+\sinh x\).` }
  ],
  achtung:r`In endlicher Dimension genügen <b>zwei von drei</b>: \(U\cap U'=\{0\}\), \(\ U+U'=V\), \(\ \dim U+\dim U'=\dim V\). Nur die Dimensionen zu zählen reicht nicht.`,
  stoff:["C6"], rez:["dimformel"], aufg:["h5a3","h5a4","h5a5","v5a2","v6a2","h7a4"] }
];
})();
