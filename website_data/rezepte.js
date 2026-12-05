/* Schnellzugriff: Rezepte — das Vorgehen für die Standard-Aufgabentypen in wenigen Schritten.
   g = Index in RGRUPPEN (Farbe). Aufgaben verweisen mit rez:["key"] auf ein Rezept und erscheinen dann automatisch auf dessen Seite.
   Schreibregeln wie in stoff.js. */
(function(){
const r = String.raw;

window.RGRUPPEN = [["Beweisen", "#4f46e5"], ["Gruppen, Körper, Klassen", "#0d9488"], ["Vektorräume", "#b45309"], ["Lineare Abbildungen", "#be185d"]];

window.REZEPTE = [
  { key:"mengen", g:0, icon:"⊆", title:"Mengengleichheit zeigen", tag:"zwei Inklusionen, elementweise", themen:["A2","A3"],
    wann:r`Immer wenn „\(=\)“ zwischen zwei Mengen steht — auch bei Bildern, Urbildern, linearen Hüllen und Unterräumen.`,
    schritte:[
      r`<b>„\(\subseteq\)“:</b> „Sei \(x\) aus der linken Menge.“ Definition der linken Seite ausschreiben.`,
      r`Mit Logik (und / oder / nicht) umformen, bis die Definition der rechten Seite dasteht. Also liegt \(x\) rechts.`,
      r`<b>„\(\supseteq\)“:</b> dasselbe in der anderen Richtung. Sind alle Schritte Äquivalenzen, genügt eine Kette mit \(\Leftrightarrow\).`
    ],
    muster:r`\(x\in f^{-1}(N_1\cap N_2)\Leftrightarrow f(x)\in N_1\cap N_2\Leftrightarrow f(x)\in N_1\land f(x)\in N_2\Leftrightarrow x\in f^{-1}(N_1)\cap f^{-1}(N_2)\).`,
    fallen:[r`Bei Bildern \(f(M)\) geht es oft nur in eine Richtung: \(y\in f(M)\) heißt „es gibt ein \(x\in M\) mit \(f(x)=y\)“ — dieses \(x\) muss man benennen.`,
            r`Ungleichheit zeigt man mit einem konkreten Gegenbeispiel, am besten mit sehr kleinen Mengen.`] },

  { key:"injsurj", g:0, icon:"↦", title:"Injektiv und surjektiv prüfen", tag:"auflösen, Urbild angeben, Gegenbeispiel", themen:["A3"],
    wann:r`Bei jeder Frage „Ist \(f\) injektiv / surjektiv / bijektiv?“ — für lineare Abbildungen gibt es das schnellere Rezept über Kern und Bild.`,
    schritte:[
      r`Definitions- und Zielmenge genau lesen — an ihnen hängt die Antwort.`,
      r`<b>Injektiv zeigen:</b> \(f(x)=f(x')\) ansetzen und zu \(x=x'\) umformen. <b>Widerlegen:</b> zwei verschiedene Stellen mit gleichem Bild nennen.`,
      r`<b>Surjektiv zeigen:</b> beliebiges \(y\) der Zielmenge nehmen, \(f(x)=y\) nach \(x\) auflösen und prüfen, dass \(x\) in der Definitionsmenge liegt. <b>Widerlegen:</b> ein \(y\) nennen, das nicht getroffen wird.`,
      r`Bijektiv = beides; alternativ eine Umkehrabbildung angeben.`
    ],
    muster:r`\(f:\N\to\N,\ n\mapsto n^2\): injektiv, denn \(n^2=m^2\) mit \(n,m\ge0\) gibt \(n=m\). Nicht surjektiv, denn \(2\) ist keine Quadratzahl.`,
    fallen:[r`Dieselbe Formel kann je nach Mengen alles sein: \(x\mapsto x^2\) auf \(\Z\) ist nicht injektiv, auf \(\N\) schon.`,
            r`Bei stückweise definierten Abbildungen die Bildbereiche der Stücke vergleichen: Überlappen sie, ist die Abbildung nicht injektiv.`] },

  { key:"induktion", g:0, icon:"n+1", title:"Induktionsbeweis führen", tag:"Anfang · Voraussetzung · Schritt", themen:["A4"],
    wann:r`Aussagen „für alle \(n\ge n_0\)“: Summenformeln, Ungleichungen, Teilbarkeit.`,
    schritte:[
      r`<b>Anfang:</b> Aussage für den Startwert \(n_0\) nachrechnen (beide Seiten getrennt ausrechnen).`,
      r`<b>Voraussetzung:</b> „Die Aussage gelte für ein festes \(n\ge n_0\).“ Wörtlich hinschreiben.`,
      r`<b>Schritt:</b> Die Aussage für \(n+1\) hinschreiben. Die linke Seite so zerlegen, dass der Ausdruck für \(n\) erscheint, Voraussetzung einsetzen (kennzeichnen!), zum Ziel umformen.`
    ],
    muster:r`\(\displaystyle\sum_{k=0}^{n+1}k^3=\sum_{k=0}^{n}k^3+(n+1)^3\overset{\text{IV}}{=}\frac{n^2(n+1)^2}4+(n+1)^3=\frac{(n+1)^2(n^2+4n+4)}4=\frac{(n+1)^2(n+2)^2}4\).`,
    fallen:[r`Startwert der Aufgabe beachten (oft \(n\ge4\)); der Anfang wird dann bei \(4\) geprüft, nicht bei \(0\).`,
            r`Bei Ungleichungen braucht der Schritt meist eine kleine Zusatzabschätzung, die erst ab dem Startwert gilt (etwa \(n+1 > 2\)).`] },

  { key:"gruppe", g:1, icon:"∘", title:"Gruppe oder Körper nachprüfen", tag:"Axiome der Reihe nach", themen:["B1","B2"],
    wann:r`„Ist \((M,\star)\) eine Gruppe?“ bzw. „Ist das ein Körper?“ — meist scheitert es an einem einzigen Axiom.`,
    schritte:[
      r`<b>Abgeschlossen?</b> Liegt \(a\star b\) wieder in \(M\)? (Häufigster Grund fürs Scheitern.)`,
      r`<b>Assoziativ?</b> \((a\star b)\star c\) und \(a\star(b\star c)\) allgemein ausrechnen und vergleichen.`,
      r`<b>Neutrales Element?</b> \(e\star a=a\) für alle \(a\) nach \(e\) auflösen; prüfen, dass \(e\) nicht von \(a\) abhängt und auch \(a\star e=a\) gilt.`,
      r`<b>Inverse?</b> \(a\star b=e\) nach \(b\) auflösen; liegt \(b\) in \(M\)?`,
      r`<b>Körper:</b> \((K,+)\) abelsche Gruppe, \((K\setminus\{0\},\cdot)\) abelsche Gruppe, Distributivgesetz. Schnelltest gegen Körper: Nullteiler suchen.`
    ],
    muster:r`\(\N\) mit \(a\star b=a-b+1\): \(0\star2=-1\notin\N\) — nicht abgeschlossen, keine Gruppe. \(\ \R^2\) komponentenweise: \((1,0)\cdot(0,1)=(0,0)\) — Nullteiler, kein Körper.`,
    fallen:[r`Zum Widerlegen genügt <i>ein</i> verletztes Axiom mit konkreten Zahlen; dann sofort aufhören.`,
            r`Ist die Struktur Teilmenge einer bekannten Gruppe mit derselben Verknüpfung, reicht das Untergruppenkriterium.`] },

  { key:"modp", g:1, icon:"mod", title:"Rechnen modulo p", tag:"reduzieren, Inverse finden", themen:["B3"],
    wann:r`Vektoren und Gleichungssysteme über \(\F_p\), Verknüpfungstafeln, „lesen Sie die Einträge in \(\F_3\)“.`,
    schritte:[
      r`Jeden Eintrag durch seinen Rest in \(\{0,\dots,p-1\}\) ersetzen (negative Zahlen: so oft \(p\) addieren, bis der Rest passt).`,
      r`Normal rechnen und nach jedem Schritt wieder reduzieren.`,
      r`„Teilen durch \(a\)“ heißt: mit \(a^{-1}\) multiplizieren. Das Inverse findet man für kleine \(p\) durch Probieren: \(a\cdot{?}\equiv1\).`
    ],
    muster:r`In \(\F_3\): \(4\equiv1\), \(5\equiv2\), \(-1\equiv2\), \(2^{-1}=2\) (denn \(2\cdot2=4\equiv1\)). In \(\F_5\): \(2^{-1}=3\), \(3^{-1}=2\), \(4^{-1}=4\).`,
    fallen:[r`\(\tfrac12\) gibt es in \(\F_2\) nicht; in \(\F_3\) ist \(\tfrac12=2\).`,
            r`Vektoren, die über \(\R\) verschieden sind, können modulo \(p\) zusammenfallen oder Vielfache voneinander werden.`] },

  { key:"aequiv", g:1, icon:"∼", title:"Äquivalenzrelation prüfen, Klassen angeben", tag:"reflexiv · symmetrisch · transitiv", themen:["A5"],
    wann:r`„Ist \(\sim\) eine Äquivalenzrelation? Geben Sie die Klassen an.“`,
    schritte:[
      r`<b>Reflexiv:</b> Gilt \(a\sim a\) für <i>alle</i> \(a\)? (Mit \(a=1\) oder \(a=0\) testen.)`,
      r`<b>Symmetrisch:</b> Aus \(a\sim b\) die Aussage \(b\sim a\) herleiten.`,
      r`<b>Transitiv:</b> \(a\sim b\) und \(b\sim c\) kombinieren (oft: die beiden Bedingungen addieren).`,
      r`<b>Klassen:</b> \([a]=\{b\mid b\sim a\}\) ausschreiben und ein Repräsentantensystem nennen (aus jeder Klasse genau ein Element).`
    ],
    muster:r`\(a\sim b:\Leftrightarrow a-b\in\Z\) auf \(\R\): \(a-a=0\in\Z\); \(b-a=-(a-b)\in\Z\); \(a-c=(a-b)+(b-c)\in\Z\). Klassen: \([a]=a+\Z\), Repräsentanten: \([0,1)\).`,
    fallen:[r`Scheitert eine Eigenschaft, ein Gegenbeispiel mit Zahlen angeben — dann sind keine Klassen anzugeben.`,
            r`Transitivität scheitert gern an der Null oder an „fast gleich“-Bedingungen wie \(|a-b| < 1\).`] },

  { key:"wohldef", g:1, icon:"[a]", title:"Wohldefiniertheit zeigen", tag:"unabhängig vom Repräsentanten", themen:["A5","D3","D4"],
    wann:r`Sobald eine Abbildung oder Verknüpfung auf Klassen über Repräsentanten erklärt wird: Restklassen, \(V/U\), induzierte Abbildungen.`,
    schritte:[
      r`Zwei Repräsentanten derselben Klasse nehmen: \([a]=[a']\), das heißt \(a-a'\in U\) (bzw. \(n\mid a-a'\)).`,
      r`Zeigen, dass das Ergebnis dasselbe ist: Differenz der beiden Ergebnisse bilden und nachweisen, dass sie in \(U\) liegt bzw. null ist.`,
      r`Bei Abbildungen aus \(V/U\) heraus genügt nach dem Homomorphiesatz: \(U\subseteq\ker f\).`
    ],
    muster:r`\(\bar f:V/U\to W,\ [a]\mapsto f(a)\): Ist \(a-a'\in U\subseteq\ker f\), so \(f(a)-f(a')=f(a-a')=0\).`,
    fallen:[r`Wohldefiniertheit ist keine Formsache: \([a]\mapsto a^2\) ist auf Restklassen in Ordnung, „\([a]\mapsto\) kleinste Ziffer von \(a\)“ nicht.`] },

  { key:"uvr", g:2, icon:"U≤V", title:"Untervektorraum nachweisen oder widerlegen", tag:"Null · Summe · Vielfaches", themen:["C2"],
    wann:r`„Zeigen Sie, dass \(U\) ein Untervektorraum ist“ oder „Prüfen Sie, ob …“.`,
    schritte:[
      r`<b>Null:</b> Erfüllt der Nullvektor die Bedingung? Wenn nein: kein Untervektorraum, fertig.`,
      r`<b>Summe:</b> Seien \(a,b\in U\) (Bedingung für beide hinschreiben). Zeigen: \(a+b\) erfüllt die Bedingung.`,
      r`<b>Vielfaches:</b> Sei \(a\in U\), \(\lambda\in K\). Zeigen: \(\lambda a\) erfüllt die Bedingung.`,
      r`<b>Widerlegen:</b> konkrete Elemente angeben, deren Summe oder Vielfaches herausfällt.`
    ],
    muster:r`\(U=\{(x,y,z)\mid x=y\}\): \(0=0\) ✓. Aus \(x_1=y_1\), \(x_2=y_2\) folgt \(x_1+x_2=y_1+y_2\) ✓. Aus \(x=y\) folgt \(\lambda x=\lambda y\) ✓.`,
    fallen:[r`Die Null zu enthalten reicht nicht: Die Parabel \(y=x^2\) enthält \(0\), aber \((1,1)+(1,1)=(2,2)\) liegt nicht darauf.`,
            r`Bei Funktionenräumen ist der Nullvektor die Nullfunktion, und die Bedingung muss für alle \(x\) geprüft werden.`,
            r`Abkürzung: Kern oder Bild einer linearen Abbildung und jede lineare Hülle sind automatisch Untervektorräume.`] },

  { key:"linunabh", g:2, icon:"l.u.", title:"Lineare Unabhängigkeit prüfen", tag:"Ansatz = 0, Gleichungssystem lösen", themen:["C4"],
    wann:r`„Sind die Vektoren linear unabhängig?“ — in \(K^n\), über \(\F_p\) oder für Polynome und Funktionen.`,
    schritte:[
      r`<b>Vorab zählen:</b> Mehr als \(\dim V\) Vektoren sind immer abhängig. Zwei Vektoren: abhängig genau dann, wenn einer Vielfaches des anderen ist.`,
      r`<b>Ansatz:</b> \(\alpha_1a_1+\dots+\alpha_na_n=0\) komponentenweise als Gleichungssystem schreiben.`,
      r`<b>Lösen:</b> Folgt \(\alpha_1=\dots=\alpha_n=0\), sind die Vektoren unabhängig. Gibt es eine andere Lösung, sind sie abhängig — die Lösung als Abhängigkeitsgleichung hinschreiben.`,
      r`<b>Polynome:</b> ausmultiplizieren und Koeffizienten vergleichen (über \(\R\) erlaubt).`
    ],
    muster:r`\(u_1=(1,0,1,2),\ u_2=(3,4,2,1),\ u_3=(5,8,3,0)\): Es ist \(u_3=2u_2-u_1\), also \(u_1-2u_2+u_3=0\) — linear abhängig.`,
    fallen:[r`Über \(\F_p\) modulo \(p\) rechnen: \((2,1,0)=2\cdot(1,2,0)\) in \(\F_3^3\).`,
            r`Paarweise unabhängig genügt nicht.`,
            r`Soll ein möglichst großes unabhängiges Teilsystem angegeben werden: den Vektor streichen, der in der Abhängigkeitsgleichung einen Koeffizienten \(\neq0\) hat.`] },

  { key:"inhuelle", g:2, icon:"⟨ ⟩", title:"Liegt ein Vektor in der linearen Hülle?", tag:"Gleichungssystem mit rechter Seite", themen:["C3"],
    wann:r`„Gilt \(v\in\lh{u_1,\dots,u_k}\)?“, „Für welche \(\lambda\) …?“, „Stellen Sie \(p\) als Linearkombination dar“.`,
    schritte:[
      r`Ansatz \(\alpha_1u_1+\dots+\alpha_ku_k=v\), komponentenweise aufschreiben. Überflüssige \(u_i\) vorher streichen.`,
      r`Aus den einfachsten Gleichungen die \(\alpha_i\) bestimmen.`,
      r`<b>In die übrigen Gleichungen einsetzen:</b> Stimmen alle, liegt \(v\) in der Hülle (Koeffizienten angeben). Gibt es einen Widerspruch, nicht.`
    ],
    muster:r`\(w=(4,4,3,3)\) in \(\lh{u_1,u_2}\) mit \(u_1=(1,0,1,2)\), \(u_2=(3,4,2,1)\): 2. Komponente \(4\beta=4\Rightarrow\beta=1\); 1. Komponente \(\alpha+3=4\Rightarrow\alpha=1\); Probe: \(1+2=3\) ✓, \(2+1=3\) ✓. Also \(w=u_1+u_2\).`,
    fallen:[r`Die Probe in <i>allen</i> Komponenten ist der eigentliche Beweis — zwei Gleichungen zu lösen reicht bei vier Komponenten nicht.`,
            r`Mit Parameter \(\lambda\): Die Probe-Gleichungen liefern die Bedingung an \(\lambda\).`] },

  { key:"basis", g:2, icon:"dim", title:"Basis und Dimension bestimmen", tag:"parametrisieren, ausdünnen, ergänzen", themen:["C5"],
    wann:r`„Bestimmen Sie eine Basis und die Dimension von \(U\)“, „Ergänzen Sie zu einer Basis“.`,
    schritte:[
      r`<b>\(U\) durch Gleichungen gegeben:</b> Gleichungen nach einigen Variablen auflösen, die übrigen sind freie Parameter. Den allgemeinen Vektor als Summe „Parameter mal fester Vektor“ schreiben — die festen Vektoren erzeugen \(U\).`,
      r`<b>\(U\) als Hülle gegeben:</b> abhängige Vektoren streichen, bis das System unabhängig ist.`,
      r`<b>Unabhängigkeit prüfen</b> (bei der Parametrisierung meist sofort sichtbar). Dimension = Anzahl der Basisvektoren.`,
      r`<b>Ergänzen:</b> der Reihe nach Standardbasisvektoren hinzunehmen, solange das System unabhängig bleibt, bis \(\dim V\) Vektoren erreicht sind.`
    ],
    muster:r`\(U=\{(x,y,z)\mid x+y=0\}\): \((x,-x,z)=x\,(1,-1,0)+z\,(0,0,1)\). Basis \((1,-1,0),(0,0,1)\), \(\dim U=2\).`,
    fallen:[r`Faustregel: Jede unabhängige lineare Gleichung senkt die Dimension um 1.`,
            r`Kennt man \(\dim V=n\), genügt für eine Basis: \(n\) Vektoren und <i>eine</i> der beiden Eigenschaften (unabhängig oder erzeugend).`] },

  { key:"dimformel", g:2, icon:"⊕", title:"Schnitt, Summe und direkte Summe", tag:"Dimensionsformel benutzen", themen:["C6"],
    wann:r`„Bestimmen Sie \(\dim(U_1\cap U_2)\) und \(\dim(U_1+U_2)\). Ist die Summe direkt?“`,
    schritte:[
      r`<b>Schnitt:</b> alle Bedingungen beider Unterräume gleichzeitig stellen und lösen (Basis und Dimension ablesen).`,
      r`<b>Summe:</b> \(\dim(U_1+U_2)=\dim U_1+\dim U_2-\dim(U_1\cap U_2)\).`,
      r`<b>Direkt?</b> Genau dann, wenn \(U_1\cap U_2=\{0\}\), also wenn sich die Dimensionen einfach addieren.`,
      r`Ist \(\dim(U_1+U_2)=\dim V\), dann ist \(U_1+U_2=V\).`
    ],
    muster:r`\(U_1=\{x+y=0\}\), \(U_3=\{x=0\}\) im \(\R^3\): Schnitt \(\{x=0,y=0\}=\lh{(0,0,1)}\), Dimension 1. Summe: \(2+2-1=3\), also \(U_1+U_3=\R^3\), aber nicht direkt.`,
    fallen:[r`\(V=U_1\oplus U_2\) zeigen heißt zwei Dinge: \(U_1\cap U_2=\{0\}\) <i>und</i> \(U_1+U_2=V\). In unendlicher Dimension gibt es keine Formel — dann eine Zerlegung explizit angeben.`] },

  { key:"linear", g:3, icon:"lin", title:"Linearität nachweisen oder widerlegen", tag:"eine Zeile genügt", themen:["D1"],
    wann:r`„Zeigen Sie, dass \(f\) linear ist“ bzw. „Welche der Abbildungen sind linear?“`,
    schritte:[
      r`<b>Schnelltest:</b> \(f(0)\neq0\)? Dann nicht linear.`,
      r`<b>Nachweis:</b> Für beliebige \(a,b\in V\), \(\alpha\in K\) nachrechnen: \(f(\alpha a+b)=\alpha f(a)+f(b)\). (Oder Additivität und Homogenität getrennt.)`,
      r`<b>Widerlegen:</b> konkrete Vektoren und Skalare mit \(f(a+b)\neq f(a)+f(b)\) oder \(f(\alpha a)\neq\alpha f(a)\) angeben.`,
      r`<b>Abkürzung:</b> Summen, Vielfache und Kompositionen linearer Abbildungen sind linear; \(f:V\to K^n\) ist linear genau dann, wenn jede Komponente linear ist.`
    ],
    muster:r`\(p_i:K^n\to K,\ x\mapsto x_i\): \(p_i(\alpha x+y)=\alpha x_i+y_i=\alpha p_i(x)+p_i(y)\).`,
    fallen:[r`Verdächtig: Quadrate, Wurzeln, Beträge, Produkte von Koordinaten, konstante Summanden.`,
            r`Auf den Körper achten: \(\R\)-linear ist schwächer als \(\C\)-linear.`] },

  { key:"kernbild", g:3, icon:"ker", title:"Kern, Bild, mono / epi / iso", tag:"f(x) = 0 lösen, Dimensionsformel", themen:["D1","D2"],
    wann:r`„Bestimmen Sie Kern und Bild“, „Ist \(f\) ein Mono-, Epi- oder Isomorphismus?“`,
    schritte:[
      r`<b>Kern:</b> \(f(x)=0\) als Gleichungssystem lösen. \(\ker f=\{0\}\) bedeutet injektiv.`,
      r`<b>Rang:</b> \(\rg f=\dim V-\dim\ker f\).`,
      r`<b>Surjektiv</b> genau dann, wenn \(\rg f=\dim W\). <b>Bild:</b> von den Bildern der Basisvektoren erzeugt.`,
      r`<b>Schnellschlüsse:</b> \(\dim V > \dim W\) — nie injektiv. \(\dim V < \dim W\) — nie surjektiv. \(\dim V=\dim W\) — injektiv und surjektiv sind gleichwertig.`
    ],
    muster:r`\(f(x,y,z)=(x+y,x)\): \(f=0\Leftrightarrow x=0,\ y=0\), also \(\ker f=\lh{(0,0,1)}\), \(\rg f=3-1=2=\dim\R^2\): epi, nicht mono.`,
    fallen:[r`Die Schnellschlüsse gelten nur für lineare Abbildungen zwischen endlichdimensionalen Räumen.`] }
];
})();
