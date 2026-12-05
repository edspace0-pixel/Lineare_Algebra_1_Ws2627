/* Stoff der Lineare Algebra 1 — eigene Gliederung in vier Teilen, eigene Formulierungen.
   Jede KARTE ist eine eigenständige Erklärung:
     Kurzform (immer sichtbar):  idee · def · Skizze (fig = Name in figs.js, figc = Bildunterschrift) oder mini (Mini-Beispiel) · wozu
     Langform (auf Klick):       lang = [[Label, Text], ...]   Labels: Genau · Warum · Beispiele · Typisch · Achtung
   y: def | satz | technik | bsp.   id: innerhalb eines Themas eindeutig (Sprungmarke #/stoff/<Thema>/k-<id>).
   Schreibregeln: Texte als r`...` (String.raw); keine Backticks und kein Dollar-Klammer im Text; in Formeln nach < immer ein Leerzeichen. */
(function(){
const r = String.raw;

window.TEILE = [
  { id:"A", t:"Grundlagen",              col:"var(--ch1)", themen:["A1","A2","A3","A4","A5"] },
  { id:"B", t:"Gruppen und Körper",      col:"var(--ch2)", themen:["B1","B2","B3","B4"] },
  { id:"C", t:"Vektorräume",             col:"var(--ch3)", themen:["C1","C2","C3","C4","C5","C6"] },
  { id:"D", t:"Lineare Abbildungen",     col:"var(--ch4)", themen:["D1","D2","D3","D4","D5"] }
];

window.STOFF = {

/* ============================== A  Grundlagen ============================== */
A1: { t:"Logik und Beweisen",
  kern:r`Mathematik besteht aus Aussagen, die wahr oder falsch sind. Wer „wenn … dann“, „genau dann, wenn“, „für alle“ und „es gibt“ sicher lesen und verneinen kann, kann jeden Beweis der Vorlesung nachvollziehen.`,
  karten:[
  { id:"impl", y:"def", n:"Implikation und Äquivalenz", such:"folgt hinreichend notwendig wahrheitstafel",
    idee:r`„Wenn \(A\), dann \(B\)“ ist ein Versprechen für den Fall, dass \(A\) gilt. Ist \(A\) falsch, wurde nichts versprochen — also auch nichts gebrochen.`,
    def:r`\(A\Rightarrow B\) ist nur dann falsch, wenn \(A\) wahr und \(B\) falsch ist. \(A\Leftrightarrow B\) bedeutet \(A\Rightarrow B\) und \(B\Rightarrow A\).`,
    fig:"wtafel", figc:"Nur die zweite Zeile bricht das Versprechen.",
    wozu:r`Jeder Satz hat die Form „Voraussetzung \(\Rightarrow\) Behauptung“. Ein „genau dann, wenn“ verlangt immer zwei Beweisrichtungen.`,
    lang:[
      ["Genau", r`Sprechweisen für \(A\Rightarrow B\): \(A\) ist <b>hinreichend</b> für \(B\), \(B\) ist <b>notwendig</b> für \(A\). Gleichwertig ist \(\neg A\lor B\). Die <b>Umkehrung</b> \(B\Rightarrow A\) ist eine andere Aussage und kann falsch sein, obwohl \(A\Rightarrow B\) stimmt.`],
      ["Beispiele", r`„\(n\) durch 4 teilbar \(\Rightarrow\) \(n\) gerade“ ist wahr, die Umkehrung ist falsch (\(n=2\)). „\(n\) gerade \(\Leftrightarrow\) \(n^2\) gerade“ ist wahr in beiden Richtungen.`],
      ["Achtung", r`Aus Falschem folgt Beliebiges: „\(1=2\Rightarrow 5\) ist gerade“ ist eine wahre Aussage. Deshalb beweist eine Rechnung, die bei \(0=0\) endet, nichts — man muss von Wahrem zur Behauptung gelangen, nicht umgekehrt.`]
    ] },
  { id:"kontra", y:"technik", n:"Kontraposition und Widerspruch", such:"indirekter beweis",
    idee:r`Statt „aus \(A\) folgt \(B\)“ direkt zu zeigen, zeigt man: Wenn \(B\) nicht gilt, kann auch \(A\) nicht gelten.`,
    def:r`<b>Kontraposition:</b> \((A\Rightarrow B)\Leftrightarrow(\neg B\Rightarrow\neg A)\). <b>Widerspruch:</b> \(A\) und \(\neg B\) annehmen und daraus eine falsche Aussage herleiten.`,
    mini:r`<b>Beispiel.</b> „\(n^2\) gerade \(\Rightarrow\) \(n\) gerade“ zeigt man als „\(n\) ungerade \(\Rightarrow\) \(n^2\) ungerade“: \((2k+1)^2=2(2k^2+2k)+1\).`,
    wozu:r`Der bequeme Weg, sobald die Behauptung eine Verneinung enthält: „es gibt kein …“, „ist nicht surjektiv“, „\(=0\) oder \(=0\)“.`,
    lang:[
      ["Beispiele", r`\(\sqrt2\notin\Q\): Angenommen \(\sqrt2=\tfrac pq\) gekürzt. Dann \(p^2=2q^2\), also \(p\) gerade, \(p=2k\), also \(q^2=2k^2\) und \(q\) gerade — Widerspruch zu „gekürzt“.<br>Im Körper: \(ab=0\Rightarrow a=0\) oder \(b=0\). Annahme \(a\neq0\); dann \(b=a^{-1}ab=0\).`],
      ["Typisch", r`Injektivität zeigt man fast immer in der Form \(f(x)=f(x')\Rightarrow x=x'\) — das ist die Kontraposition von „verschiedene Punkte haben verschiedene Bilder“.`],
      ["Achtung", r`Kontraposition ist nicht die Umkehrung: \(\neg B\Rightarrow\neg A\) ist gleichwertig zu \(A\Rightarrow B\), aber \(B\Rightarrow A\) nicht.`]
    ] },
  { id:"quant", y:"def", n:"Quantoren und ihre Verneinung", such:"für alle es gibt existenz negation gegenbeispiel",
    idee:r`\(\forall\) behauptet etwas über <i>jedes</i> Element, \(\exists\) über <i>mindestens eines</i>. Beim Verneinen tauschen die beiden die Rollen.`,
    def:r`\(\neg(\forall x: A(x))\Leftrightarrow\exists x:\neg A(x)\) und \(\neg(\exists x: A(x))\Leftrightarrow\forall x:\neg A(x)\). \(\exists!\) heißt „es gibt genau ein“.`,
    mini:r`<b>Beispiel.</b> „Alle Schwäne sind weiß“ widerlegt man mit <i>einem</i> schwarzen Schwan. „Es gibt einen grünen Schwan“ widerlegt man nur, indem man <i>alle</i> prüft.`,
    wozu:r`Definitionen richtig lesen (surjektiv: \(\forall y\,\exists x\)) und wissen, was zu tun ist: \(\forall\) beweisen = beliebiges Element nehmen, \(\exists\) beweisen = eines angeben.`,
    lang:[
      ["Genau", r`Die Reihenfolge zählt: \(\forall x\in\N\ \exists y\in\N: y > x\) ist wahr, \(\exists y\in\N\ \forall x\in\N: y > x\) ist falsch. Verneint wird von links nach rechts: jeden Quantor umdrehen, am Ende die Aussage verneinen. Dazu die Regeln \(\neg(A\land B)\Leftrightarrow\neg A\lor\neg B\), \(\neg(A\lor B)\Leftrightarrow\neg A\land\neg B\), \(\neg(A\Rightarrow B)\Leftrightarrow A\land\neg B\).`],
      ["Beispiele", r`Nicht injektiv heißt: \(\exists x\neq x': f(x)=f(x')\). Nicht surjektiv heißt: \(\exists y\ \forall x: f(x)\neq y\). Linear abhängig heißt: es gibt Koeffizienten, <i>nicht alle null</i>, mit \(\sum\alpha_ia_i=0\).`],
      ["Achtung", r`Ein Beispiel beweist nie eine \(\forall\)-Aussage, aber ein einziges Gegenbeispiel widerlegt sie.`]
    ] }
  ] },

A2: { t:"Mengen",
  kern:r`Eine Menge ist durch ihre Elemente festgelegt. Fast jeder Beweis über Mengen läuft deshalb elementweise: Nimm ein \(x\), und verfolge, wo es liegt.`,
  karten:[
  { id:"teil", y:"def", n:"Teilmenge und Gleichheit", such:"inklusion leere menge",
    idee:r`\(A\) ist Teilmenge von \(B\), wenn alles aus \(A\) auch in \(B\) liegt. Zwei Mengen sind gleich, wenn jede in der anderen steckt.`,
    def:r`\(A\subseteq B:\Leftrightarrow(x\in A\Rightarrow x\in B)\). \(A=B\Leftrightarrow A\subseteq B\) und \(B\subseteq A\).`,
    fig:"teilmenge", figc:"A ⊆ B",
    wozu:r`Jede Mengengleichheit beweist man als zwei Inklusionen — das Standardmuster von Blatt 1 bis zur Klausur.`,
    lang:[
      ["Genau", r`\(\emptyset\subseteq A\) gilt für jede Menge. In der Vorlesung bedeutet \(\subset\) dasselbe wie \(\subseteq\); echte Teilmenge: \(\subsetneq\). \(\N=\{0,1,2,\dots\}\) enthält die Null. Beschreibende Schreibweise: \(\{x\in X\mid E(x)\}\).`],
      ["Beispiele", r`\(\{x\in\Z\mid x^2=4\}=\{-2,2\}\). \(\N\subsetneq\Z\subsetneq\Q\subsetneq\R\).`],
      ["Achtung", r`\(\in\) und \(\subseteq\) nicht verwechseln: \(1\in\{1,2\}\), aber \(\{1\}\subseteq\{1,2\}\). Mengen kennen weder Reihenfolge noch Vielfachheit: \(\{1,2\}=\{2,1,1\}\). Nicht jede „Ansammlung“ ist eine Menge — die Menge aller Mengen, die sich nicht selbst enthalten, führt zum Widerspruch.`]
    ] },
  { id:"ops", y:"def", n:"Vereinigung, Durchschnitt, Differenz", such:"de morgan distributiv komplement symmetrische differenz disjunkt",
    idee:r`\(\cup\) heißt „oder“, \(\cap\) heißt „und“, \(\setminus\) heißt „und nicht“. Mengenoperationen sind Logik in anderer Schreibweise.`,
    def:r`\(A\cup B=\{x\mid x\in A\lor x\in B\}\), \(A\cap B=\{x\mid x\in A\land x\in B\}\), \(A\setminus B=\{x\in A\mid x\notin B\}\).`,
    fig:"venn3",
    wozu:r`Alle Rechenregeln für Mengen folgen direkt aus den Regeln für und / oder / nicht.`,
    lang:[
      ["Genau", r`Für Familien: \(\bigcup_{i\in I}X_i\) = Elemente, die in mindestens einem \(X_i\) liegen; \(\bigcap_{i\in I}X_i\) = Elemente, die in allen liegen. <b>Disjunkt</b>: \(A\cap B=\emptyset\). <b>Symmetrische Differenz</b>: \(A\triangle B=(A\setminus B)\cup(B\setminus A)=(A\cup B)\setminus(A\cap B)\).`],
      ["Typisch", r`Distributivgesetze \(A\cap(B\cup C)=(A\cap B)\cup(A\cap C)\) und \(A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\); de Morgan \(X\setminus(A\cup B)=(X\setminus A)\cap(X\setminus B)\) und \(X\setminus(A\cap B)=(X\setminus A)\cup(X\setminus B)\). Beweis jeweils elementweise.`],
      ["Achtung", r`Bei der Differenz dreht sich \(\cup\) zu \(\cap\) um (und umgekehrt) — das ist die Verneinung von „oder“.`]
    ] },
  { id:"pot", y:"def", n:"Potenzmenge und kartesisches Produkt", such:"tupel paar",
    idee:r`Die Potenzmenge sammelt alle Teilmengen; das kartesische Produkt alle geordneten Paare.`,
    def:r`\(\Pot(X)=\{A\mid A\subseteq X\}\) und \(X\times Y=\{(x,y)\mid x\in X,\ y\in Y\}\).`,
    fig:"kart", figc:"X × Y: jeder Gitterpunkt ist ein Paar",
    wozu:r`\(K^n=K\times\dots\times K\) ist der wichtigste Vektorraum; Verknüpfungen sind Abbildungen \(G\times G\to G\).`,
    lang:[
      ["Genau", r`Für endliche Mengen: \(|\Pot(X)|=2^{|X|}\) und \(|X\times Y|=|X|\cdot|Y|\). Tupel \((x_1,\dots,x_n)\) sind genau dann gleich, wenn alle Komponenten übereinstimmen.`],
      ["Beispiele", r`\(\Pot(\{1,2\})=\{\emptyset,\{1\},\{2\},\{1,2\}\}\). Eine Menge mit 12 Elementen hat \(2^{12}=4096\) Teilmengen.`],
      ["Achtung", r`\((1,2)\neq(2,1)\), aber \(\{1,2\}=\{2,1\}\). Immer gilt \(\emptyset\in\Pot(X)\) und \(X\in\Pot(X)\). Es gibt nie eine surjektive Abbildung \(X\to\Pot(X)\): die Potenzmenge ist echt „größer“.`]
    ] }
  ] },

A3: { t:"Abbildungen",
  kern:r`Eine Abbildung ordnet jedem Element genau ein Bild zu. Injektiv und surjektiv beschreiben, ob dabei etwas zusammenfällt bzw. ob alles erreicht wird — dieselben zwei Fragen beantworten später Kern und Bild.`,
  karten:[
  { id:"abb", y:"def", n:"Abbildung, Bild und Urbild", such:"funktion faser definitionsmenge zielmenge",
    idee:r`Jedes \(x\in X\) bekommt genau ein \(f(x)\in Y\). Das Bild sagt, was getroffen wird; das Urbild, was in einer vorgegebenen Zielmenge landet.`,
    def:r`\(f(M)=\{f(x)\mid x\in M\}\subseteq Y\) für \(M\subseteq X\), \(\ f^{-1}(N)=\{x\in X\mid f(x)\in N\}\subseteq X\) für \(N\subseteq Y\).`,
    fig:"bildurbild", figc:"blau: M und sein Bild f(M) · orange: N und sein Urbild f⁻¹(N)",
    wozu:r`Kern = Urbild der Null, Bild = \(f(V)\). Urbilder vertragen sich mit \(\cup\) und \(\cap\), Bilder nur mit \(\cup\).`,
    lang:[
      ["Genau", r`Zu einer Abbildung gehören Definitionsmenge \(X\), Zielmenge \(Y\) und Vorschrift. \(\im f=f(X)\). Das Urbild \(f^{-1}(N)\) ist für <i>jede</i> Abbildung erklärt — dafür muss \(f\) nicht umkehrbar sein.`],
      ["Typisch", r`\(f^{-1}(N_1\cup N_2)=f^{-1}(N_1)\cup f^{-1}(N_2)\), \(f^{-1}(N_1\cap N_2)=f^{-1}(N_1)\cap f^{-1}(N_2)\), \(f(M_1\cup M_2)=f(M_1)\cup f(M_2)\), aber nur \(f(M_1\cap M_2)\subseteq f(M_1)\cap f(M_2)\).`],
      ["Achtung", r`Gegenbeispiel zur Gleichheit beim Schnitt: \(f(x)=x^2\), \(M_1=\{-1\}\), \(M_2=\{1\}\): \(f(M_1\cap M_2)=\emptyset\), aber \(f(M_1)\cap f(M_2)=\{1\}\). Das Urbild eines Punktes, \(f^{-1}(\{y\})\), ist eine Menge (die <b>Faser</b>) und kann leer sein.`]
    ] },
  { id:"inj", y:"def", n:"Injektiv, surjektiv, bijektiv", such:"eineindeutig umkehrbar",
    idee:r`Injektiv: nichts fällt zusammen. Surjektiv: alles wird getroffen. Bijektiv: eine perfekte Paarung.`,
    def:r`<b>injektiv:</b> \(f(x)=f(x')\Rightarrow x=x'\). <b>surjektiv:</b> \(\forall y\in Y\ \exists x\in X: f(x)=y\). <b>bijektiv:</b> beides, also \(\forall y\ \exists!\,x: f(x)=y\).`,
    fig:"maps3", figc:"roter Ring: wird nicht getroffen",
    wozu:r`Bijektionen bedeuten „gleich viele Elemente“. Für lineare Abbildungen heißen die drei Eigenschaften Mono-, Epi- und Isomorphismus.`,
    lang:[
      ["Genau", r`Jede Faser \(f^{-1}(\{y\})\) hat höchstens ein Element (injektiv), mindestens eines (surjektiv), genau eines (bijektiv). Die Eigenschaften hängen von \(X\) und \(Y\) ab: \(x\mapsto x^2\) ist als Abbildung \(\R\to\R\) weder injektiv noch surjektiv, als Abbildung \(\R_{\ge0}\to\R_{\ge0}\) bijektiv.`],
      ["Typisch", r`Injektiv zeigen: \(f(x)=f(x')\) ansetzen und nach \(x=x'\) auflösen. Surjektiv zeigen: zu beliebigem \(y\) ein Urbild angeben. Widerlegen: ein konkretes Gegenbeispiel nennen.`],
      ["Achtung", r`Zwischen endlichen Mengen gleicher Größe gilt injektiv \(\Leftrightarrow\) surjektiv. Für unendliche Mengen nicht: \(n\mapsto n+1\) auf \(\N\) ist injektiv, aber nicht surjektiv.`]
    ] },
  { id:"komp", y:"satz", n:"Komposition und Umkehrabbildung", such:"hintereinanderausführung verkettung invers identität",
    idee:r`Abbildungen kann man hintereinander ausführen. Rückgängig machen lässt sich \(f\) genau dann, wenn \(f\) bijektiv ist.`,
    def:r`\((g\circ f)(x)=g(f(x))\). \(f:X\to Y\) ist bijektiv \(\Leftrightarrow\) es gibt \(g:Y\to X\) mit \(g\circ f=\id_X\) und \(f\circ g=\id_Y\); dann ist \(g=f^{-1}\).`,
    fig:"kompo", figc:"g ∘ f: erst f, dann g",
    wozu:r`Die bijektiven Abbildungen \(X\to X\) bilden mit \(\circ\) eine Gruppe; Isomorphismen sind die umkehrbaren linearen Abbildungen.`,
    lang:[
      ["Genau", r`\(\circ\) ist assoziativ, aber nicht kommutativ. Kompositionen injektiver (surjektiver, bijektiver) Abbildungen sind wieder injektiv (surjektiv, bijektiv). Einschränkung auf \(M\subseteq X\): \(f|_M\).`],
      ["Warum", r`Aus \(g\circ f=\id_X\) allein folgt schon: \(f\) ist injektiv (aus \(f(x)=f(x')\) folgt \(x=g(f(x))=g(f(x'))=x'\)) und \(g\) ist surjektiv (\(x=g(f(x))\) für jedes \(x\)).`],
      ["Achtung", r`Eine einseitige Umkehrung genügt nicht: \(f:\N\to\N,\ n\mapsto n+1\) und \(g(n)=\max(n-1,0)\) erfüllen \(g\circ f=\id\), aber \(f\) ist nicht bijektiv.`]
    ] }
  ] },

A4: { t:"Vollständige Induktion",
  kern:r`Eine Aussage für alle natürlichen Zahlen beweist man wie eine Reihe Dominosteine: Der erste fällt, und jeder Stein stößt den nächsten um.`,
  karten:[
  { id:"ind", y:"technik", n:"Induktionsprinzip", such:"induktionsanfang induktionsschritt induktionsvoraussetzung",
    idee:r`Zeige die Aussage für den Startwert und zeige, dass sie sich von \(n\) auf \(n+1\) vererbt. Dann gilt sie für alle.`,
    def:r`<b>Anfang:</b> \(A(n_0)\) gilt. <b>Schritt:</b> für jedes \(n\ge n_0\) gilt \(A(n)\Rightarrow A(n+1)\). <b>Folgerung:</b> \(A(n)\) gilt für alle \(n\ge n_0\).`,
    fig:"domino", figc:"Stein n stößt Stein n+1 um",
    wozu:r`Summenformeln, Ungleichungen wie \(2^n\ge n^2\), Aussagen über „\(n\) Vektoren“ oder „Dimension \(n\)“.`,
    lang:[
      ["Typisch", r`Bei Summen: letzten Summanden abspalten, auf den Rest die Induktionsvoraussetzung anwenden, zusammenfassen. Bei Ungleichungen: Voraussetzung einsetzen und den Rest abschätzen.`],
      ["Beispiele", r`\(\sum_{k=0}^{n}k=\tfrac{n(n+1)}2\). Schritt: \(\sum_{k=0}^{n+1}k=\tfrac{n(n+1)}2+(n+1)=\tfrac{(n+1)(n+2)}2\).<br>\(n! > 2^n\) für \(n\ge4\): \(24 > 16\), und \((n+1)!=(n+1)\,n! > (n+1)\,2^n > 2^{n+1}\).`],
      ["Achtung", r`Den Anfang nicht vergessen und den Startwert beachten: \(2^n\ge n^2\) stimmt für \(n=3\) nicht (\(8 < 9\)), erst ab \(n=4\). Im Schritt muss sichtbar sein, wo die Voraussetzung benutzt wird.`]
    ] },
  { id:"binom", y:"satz", n:"Binomische Formel", such:"binomialkoeffizient fakultät pascal summe produkt",
    idee:r`Beim Ausmultiplizieren von \((a+b)^n\) zählt \(\binom nk\), auf wie viele Arten man aus den \(n\) Klammern genau \(k\)-mal das \(b\) wählt.`,
    def:r`\((a+b)^n=\sum_{k=0}^n\binom nk a^{n-k}b^k\) mit \(\binom nk=\dfrac{n!}{k!\,(n-k)!}\) und \(0!=1\).`,
    fig:"pascal", figc:"Jede Zahl ist die Summe der beiden darüber.",
    wozu:r`Gilt in jedem Körper. In \(\F_2\) wird daraus \((a+b)^2=a^2+b^2\), weil \(2=0\) ist.`,
    lang:[
      ["Genau", r`Vereinbarung: Die leere Summe ist \(0\), das leere Produkt ist \(1\) (daher \(a^0=1\), \(0!=1\)). In einem Körper bedeutet \(n\cdot a\) die \(n\)-fache Summe \(a+\dots+a\).`],
      ["Warum", r`Induktion nach \(n\); getragen wird der Schritt von \(\binom{n}{k-1}+\binom nk=\binom{n+1}k\).`],
      ["Beispiele", r`\((a+b)^3=a^3+3a^2b+3ab^2+b^3\). Geometrische Summe (ebenfalls per Induktion): \(\sum_{k=0}^nq^k=\dfrac{1-q^{n+1}}{1-q}\) für \(q\neq1\).`]
    ] }
  ] },

A5: { t:"Äquivalenzrelationen",
  kern:r`Eine Äquivalenzrelation legt fest, welche Elemente als „gleichwertig“ gelten sollen. Sie zerlegt die Menge lückenlos in Klassen — und mit den Klassen rechnet man dann wie mit neuen Elementen.`,
  karten:[
  { id:"aeq", y:"def", n:"Äquivalenzrelation", such:"reflexiv symmetrisch transitiv relation",
    idee:r`Eine verallgemeinerte Gleichheit: Jedes Element ist zu sich selbst äquivalent, die Beziehung gilt in beide Richtungen, und sie lässt sich verketten.`,
    def:r`<b>reflexiv:</b> \(a\sim a\). <b>symmetrisch:</b> \(a\sim b\Rightarrow b\sim a\). <b>transitiv:</b> \(a\sim b\) und \(b\sim c\Rightarrow a\sim c\).`,
    mini:r`<b>Ja:</b> „gleicher Rest bei Division durch \(n\)“, „\(|a|=|b|\)“.<br><b>Nein:</b> „\(a\le b\)“ (nicht symmetrisch), „\(|a-b| < 1\)“ (nicht transitiv), „\(a+b=0\)“ (nicht reflexiv).`,
    wozu:r`Grundlage für Restklassen \(\Z/n\) und für den Quotientenraum \(V/U\) (dort: \(a\sim b\Leftrightarrow a-b\in U\)).`,
    lang:[
      ["Genau", r`Eine Relation ist formal eine Teilmenge von \(M\times M\). Die wichtigste Quelle: Für jede Abbildung \(f\) ist \(a\sim_f b:\Leftrightarrow f(a)=f(b)\) eine Äquivalenzrelation — und jede Äquivalenzrelation entsteht so.`],
      ["Typisch", r`Alle drei Eigenschaften einzeln prüfen. Zum Widerlegen genügt ein Zahlenbeispiel für eine der drei.`],
      ["Achtung", r`Die Null ist ein beliebter Stolperstein: „\(ab\ge0\)“ auf \(\R\) ist nicht transitiv, denn \(1\sim0\) und \(0\sim-1\), aber \(1\not\sim-1\).`]
    ] },
  { id:"klassen", y:"satz", n:"Äquivalenzklassen und Quotientenmenge", such:"partition repräsentant wohldefiniert projektion",
    idee:r`Alles, was zueinander äquivalent ist, kommt in denselben Topf. Die Töpfe überlappen nicht und lassen nichts übrig.`,
    def:r`\([a]=\{b\in M\mid b\sim a\}\). Es gilt \(a\sim b\Leftrightarrow[a]=[b]\Leftrightarrow[a]\cap[b]\neq\emptyset\). \(M/{\sim}=\{[a]\mid a\in M\}\); \(\pi:M\to M/{\sim},\ a\mapsto[a]\) ist surjektiv.`,
    fig:"klassen", figc:"M zerfällt in disjunkte Klassen",
    wozu:r`So baut man neue Objekte: \(\Z/n\), \(V/U\), später auch Räume von Richtungen.`,
    lang:[
      ["Genau", r`\(M\) ist die disjunkte Vereinigung der Klassen. Jedes Element einer Klasse heißt <b>Repräsentant</b>; eine Klasse hat meist viele.`],
      ["Warum", r`Liegt \(c\) in \([a]\cap[b]\), so ist \(a\sim c\sim b\), also \(a\sim b\) (symmetrisch, transitiv), und dann liegen in \([a]\) und \([b]\) dieselben Elemente.`],
      ["Typisch", r`<b>Wohldefiniertheit:</b> Will man auf Klassen rechnen, etwa \([a]+[b]:=[a+b]\), muss das Ergebnis unabhängig von den gewählten Repräsentanten sein. Zu zeigen ist also: \(a\sim a'\) und \(b\sim b'\Rightarrow a+b\sim a'+b'\).`]
    ] }
  ] },

/* ============================== B  Gruppen und Körper ============================== */
B1: { t:"Gruppen",
  kern:r`Eine Gruppe ist eine Menge mit einer Verknüpfung, in der sich jede Gleichung \(a\cdot x=b\) eindeutig lösen lässt. Das ist das Minimum an Struktur, um „rechnen“ zu können.`,
  karten:[
  { id:"gruppe", y:"def", n:"Gruppe", such:"assoziativ neutrales element inverses abelsch kommutativ verknüpfung",
    idee:r`Man kann verknüpfen, ohne die Menge zu verlassen; es gibt ein Element, das nichts tut; und jedes Element lässt sich rückgängig machen.`,
    def:r`\((G,\cdot)\) mit \(\cdot:G\times G\to G\) und: \((ab)c=a(bc)\); es gibt \(e\) mit \(ea=ae=a\); zu jedem \(a\) gibt es \(a^{-1}\) mit \(aa^{-1}=a^{-1}a=e\). <b>Abelsch:</b> zusätzlich \(ab=ba\).`,
    fig:"z3", figc:"Reste modulo 3 mit +: in jeder Zeile und Spalte steht jedes Element genau einmal",
    wozu:r`\((K,+)\), \((K\setminus\{0\},\cdot)\), \((V,+)\) und die bijektiven Abbildungen sind Gruppen — Körper und Vektorräume bauen darauf auf.`,
    lang:[
      ["Genau", r`Dass man in \(G\) bleibt, steckt im Wort „Verknüpfung“. Es genügt sogar, ein links-neutrales Element und Links-Inverse zu fordern. Schreibweisen: multiplikativ (\(e=1\), Inverses \(a^{-1}\)) oder additiv (\(e=0\), Inverses \(-a\); nur für abelsche Gruppen üblich).`],
      ["Beispiele", r`\((\Z,+)\), \((\Q\setminus\{0\},\cdot)\), \((\C,+)\). Die bijektiven Abbildungen \(X\to X\) mit \(\circ\): neutral ist \(\id_X\), invers ist \(f^{-1}\); für \(|X|\ge3\) nicht abelsch.`],
      ["Achtung", r`Keine Gruppen: \((\N,+)\) (keine Inversen), \((\Z,\cdot)\) und \((\Q,\cdot)\) (\(0\) bzw. \(2\) hat kein Inverses), \((\Z,-)\) (nicht assoziativ). Zum Prüfen der Reihe nach: abgeschlossen? assoziativ? neutral? invers?`]
    ] },
  { id:"greg", y:"satz", n:"Eindeutigkeit und Rechenregeln", such:"kürzungsregel kürzen gleichung lösen",
    idee:r`In einer Gruppe darf man kürzen. Deshalb gibt es nur ein neutrales Element und zu jedem \(a\) nur ein Inverses.`,
    def:r`\(e\) und \(a^{-1}\) sind eindeutig. \(ac=bc\Rightarrow a=b\) (ebenso von links). \((a^{-1})^{-1}=a\) und \((ab)^{-1}=b^{-1}a^{-1}\). Die Gleichungen \(ax=b\) und \(ya=b\) haben je genau eine Lösung.`,
    mini:r`<b>Merkbild.</b> Erst Socken, dann Schuhe anziehen — ausziehen in umgekehrter Reihenfolge: \((ab)^{-1}=b^{-1}a^{-1}\).`,
    wozu:r`Rechtfertigt jedes „beide Seiten mit \(a^{-1}\) multiplizieren“ — später genauso bei Matrizen und Abbildungen.`,
    lang:[
      ["Warum", r`\(e=e\cdot e'=e'\). Sind \(b,b'\) invers zu \(a\): \(b=b(ab')=(ba)b'=b'\). Kürzen: von rechts mit \(c^{-1}\) multiplizieren. Lösung von \(ax=b\): \(x=a^{-1}b\).`],
      ["Genau", r`Umgekehrt: Eine assoziative Verknüpfung auf einer nichtleeren Menge, für die \(ax=b\) und \(ya=b\) stets lösbar sind, ist eine Gruppe.`],
      ["Beispiele", r`Gilt \(a^2=e\) für alle \(a\), so ist die Gruppe abelsch: \(ab=(ab)^{-1}=b^{-1}a^{-1}=ba\).`]
    ] },
  { id:"ugr", y:"def", n:"Untergruppe", such:"teilgruppe",
    idee:r`Eine Teilmenge, die mit derselben Verknüpfung selbst wieder eine Gruppe ist.`,
    def:r`\(H\subseteq G\) mit \(e\in H\), \(\ a,b\in H\Rightarrow ab\in H\) und \(a\in H\Rightarrow a^{-1}\in H\). Kurz: \(H\neq\emptyset\) und \(ab^{-1}\in H\) für alle \(a,b\in H\).`,
    fig:"untergruppe", figc:"H enthält e und ist unter Verknüpfen und Invertieren abgeschlossen",
    wozu:r`Dasselbe Muster wie beim Unterkörper und beim Untervektorraum: nicht alle Axiome neu prüfen, nur die Abgeschlossenheit.`,
    lang:[
      ["Beispiele", r`\(n\Z=\{nk\mid k\in\Z\}\) in \((\Z,+)\). \(\{1,-1\}\) in \((\Q\setminus\{0\},\cdot)\). \((\Z,+)\subseteq(\Q,+)\subseteq(\R,+)\).`],
      ["Genau", r`Die Assoziativität vererbt sich von selbst, weil sie für alle Elemente von \(G\) gilt.`],
      ["Achtung", r`\((\N,+)\) ist keine Untergruppe von \((\Z,+)\): abgeschlossen unter \(+\), aber die Inversen fehlen.`]
    ] }
  ] },

B2: { t:"Körper",
  kern:r`Ein Körper ist ein Zahlbereich, in dem die vier Grundrechenarten uneingeschränkt funktionieren (außer Teilen durch null). Lineare Algebra funktioniert über jedem Körper — welcher es ist, spielt meist keine Rolle.`,
  karten:[
  { id:"koerper", y:"def", n:"Körper", such:"körperaxiome distributivgesetz unterkörper teilkörper",
    idee:r`Plus und Mal wie bei \(\Q\) oder \(\R\): zwei abelsche Gruppen, verbunden durch das Distributivgesetz.`,
    def:r`\((K,+,\cdot)\) mit: \((K,+)\) abelsche Gruppe (neutral \(0\)); \((K^*,\cdot)\) abelsche Gruppe (neutral \(1\)), wobei \(K^*=K\setminus\{0\}\); \(a(b+c)=ab+ac\). Insbesondere \(1\neq0\).`,
    fig:"f2", figc:"Der kleinste Körper: {0, 1} mit 1 + 1 = 0",
    wozu:r`Die Skalare eines Vektorraums. Was nur die Körperaxiome benutzt, gilt für \(\Q,\R,\C\) und endliche Körper gleichzeitig.`,
    lang:[
      ["Beispiele", r`\(\Q\), \(\R\), \(\C\), \(\F_p\) für Primzahlen \(p\). <b>Unterkörper</b> (Teilkörper): Teilmenge mit \(0,1\), abgeschlossen unter \(+,-,\cdot\) und Inversen. Etwa \(\Q\subset\Q(\sqrt2)=\{a+b\sqrt2\mid a,b\in\Q\}\subset\R\subset\C\).`],
      ["Achtung", r`Keine Körper: \(\Z\) (\(2\) hat kein Inverses), die Reste modulo \(6\) (\(2\cdot3=0\)), \(\R^2\) mit komponentenweiser Multiplikation (\((1,0)\cdot(0,1)=(0,0)\)). Ein Inverses \(a^{-1}\) gibt es nur für \(a\neq0\).`]
    ] },
  { id:"kreg", y:"satz", n:"Rechenregeln und Nullteilerfreiheit", such:"vorzeichen null produkt charakteristik",
    idee:r`Die vertrauten Vorzeichenregeln sind keine Zusatzannahmen, sondern folgen aus den Axiomen. Wichtigste Folge: Ein Produkt ist nur null, wenn ein Faktor null ist.`,
    def:r`\(0\cdot a=0\), \(\ (-1)\,a=-a\), \(\ (-a)(-b)=ab\), und \(ab=0\Rightarrow a=0\) oder \(b=0\).`,
    mini:r`<b>Gegenprobe.</b> Bei den Resten modulo \(6\) ist \(2\cdot3=0\), obwohl kein Faktor null ist — deshalb ist das kein Körper.`,
    wozu:r`Gleichungen lösen („Produkt null, also Faktor null“); im Vektorraum wird daraus \(\alpha v=0\Rightarrow\alpha=0\) oder \(v=0\).`,
    lang:[
      ["Warum", r`\(0\cdot a=(0+0)\,a=0a+0a\); Kürzen in \((K,+)\) gibt \(0a=0\). Nullteilerfrei: Ist \(ab=0\) und \(a\neq0\), dann \(b=a^{-1}(ab)=0\).`],
      ["Genau", r`Potenzen: \(a^n\) mit \(a^0=1\). Vielfache: \(n\cdot a=a+\dots+a\) für \(n\in\N\). Die binomische Formel gilt in jedem Körper.`],
      ["Achtung", r`In \(\F_p\) ist \(p\cdot1=0\). Formeln mit „\(\tfrac12\)“ gibt es in \(\F_2\) nicht, weil dort \(2=0\) kein Inverses hat.`]
    ] }
  ] },

B3: { t:"Restklassen und endliche Körper",
  kern:r`Rechnet man nur mit Resten modulo \(n\), entsteht ein endlicher Zahlbereich. Genau für Primzahlen \(p\) ist er ein Körper \(\F_p\) — das Standardbeispiel dafür, dass lineare Algebra nicht nur über \(\R\) funktioniert.`,
  karten:[
  { id:"mod", y:"def", n:"Kongruenz und Restklassen", such:"modulo teilbar rest zn",
    idee:r`Zwei Zahlen gelten als gleich, wenn sie bei Division durch \(n\) denselben Rest lassen — wie Stunden auf einem Zifferblatt.`,
    def:r`\(a\equiv b\pmod n:\Leftrightarrow n\mid a-b\). Restklasse \(\bar a=a+n\Z\). \(\Z/n=\{\bar0,\dots,\overline{n-1}\}\) mit \(\bar a+\bar b:=\overline{a+b}\) und \(\bar a\cdot\bar b:=\overline{ab}\).`,
    fig:"uhr", figc:"modulo 5: 3 + 4 = 7 ≡ 2 (von der 3 vier Schritte weiter)",
    wozu:r`Erst reduzieren, dann rechnen: \(17\cdot8\equiv2\cdot3=6\equiv1\pmod5\).`,
    lang:[
      ["Genau", r`Die Verknüpfungen sind <b>wohldefiniert</b>: Aus \(a\equiv a'\) und \(b\equiv b'\) folgt \(a+b\equiv a'+b'\) und \(ab\equiv a'b'\), denn \(ab-a'b'=a(b-b')+(a-a')b'\). \((\Z/n,+)\) ist eine abelsche Gruppe. Auf den Übungsblättern steht \(\F_p=\{0,1,\dots,p-1\}\) ohne Querstriche.`],
      ["Beispiele", r`Modulo 3 ist \(4\equiv1\), \(5\equiv2\), \(-1\equiv2\). Einen Vektor „in \(\F_3^4\) lesen“ heißt: jeden Eintrag durch seinen Rest ersetzen.`],
      ["Achtung", r`Kürzen ist modulo \(n\) nicht immer erlaubt: \(2\cdot3\equiv2\cdot0\pmod6\), aber \(3\not\equiv0\).`]
    ] },
  { id:"fp", y:"satz", n:"Reste modulo einer Primzahl bilden einen Körper", such:"fp endlicher körper inverses bezout ggt vier elemente",
    idee:r`Modulo einer Primzahl \(p\) hat jeder Rest außer \(0\) ein Inverses, weil er zu \(p\) teilerfremd ist.`,
    def:r`\(\Z/n\) ist genau dann ein Körper, wenn \(n=p\) eine Primzahl ist. Für \(p\nmid a\) gibt es \(b,d\in\Z\) mit \(ab+pd=1\), also \(\bar a^{-1}=\bar b\).`,
    fig:"f5", figc:"Multiplikation modulo 5 (ohne 0): in jeder Zeile steht eine 1",
    wozu:r`Endliche Vektorräume \(\F_p^n\) mit \(p^n\) Elementen — dort lässt sich alles abzählen und nachprüfen.`,
    lang:[
      ["Warum", r`Für ganze Zahlen \(a,b\) gibt es stets \(c,d\) mit \(ac+bd=\ggT(a,b)\). Ist \(p\) prim und \(p\nmid a\), so ist \(\ggT(a,p)=1\), also \(ab+pd=1\) und \(ab\equiv1\). Ist dagegen \(n=k\cdot l\) zusammengesetzt, so ist \(\bar k\cdot\bar l=\bar0\) mit \(\bar k,\bar l\neq\bar0\).`],
      ["Beispiele", r`In \(\F_5\): \(2^{-1}=3\), \(4^{-1}=4\). In \(\F_3\): \(2^{-1}=2\) und \(-1=2\). In \(\F_2\): \(-1=1\).`],
      ["Achtung", r`Es gibt auch einen Körper mit 4 Elementen \(\{0,1,a,b\}\) — aber das ist <i>nicht</i> \(\Z/4\) (dort ist \(2\cdot2=0\)). In ihm gilt \(1+1=0\), \(a+1=b\), \(a^2=b\), \(ab=1\).`]
    ] }
  ] },

B4: { t:"Komplexe Zahlen",
  kern:r`\(\C\) entsteht, indem man \(\R\) um eine Zahl \(i\) mit \(i^2=-1\) erweitert. Gerechnet wird wie gewohnt, nur \(i^2\) wird durch \(-1\) ersetzt; geometrisch sind es die Punkte der Ebene.`,
  karten:[
  { id:"cplx", y:"def", n:"Der Körper der komplexen Zahlen", such:"imaginär konjugation gaußsche zahlenebene",
    idee:r`Paare reeller Zahlen \((a,b)\), geschrieben \(a+bi\). Die Multiplikation ist genau so gemacht, dass \(i^2=-1\) herauskommt.`,
    def:r`\(\C=\R\times\R\) mit \((a,b)+(a',b')=(a+a',b+b')\) und \((a,b)\cdot(a',b')=(aa'-bb',\ ab'+a'b)\). Dabei \(i:=(0,1)\), \(a+bi:=(a,b)\).`,
    fig:"gauss", figc:"Multiplikation mit i dreht um 90°; Konjugation spiegelt an der reellen Achse",
    wozu:r`\(\C\) ist als \(\R\)-Vektorraum 2-dimensional (Basis \(1,i\)), als \(\C\)-Vektorraum 1-dimensional — das Standardbeispiel für „der Körper zählt mit“.`,
    lang:[
      ["Genau", r`Inverses für \(a+bi\neq0\): \((a+bi)^{-1}=\dfrac{a-bi}{a^2+b^2}\). Konjugation: \(\overline{a+bi}=a-bi\), und \(z\bar z=a^2+b^2\). \(\R\) liegt als Teilkörper in \(\C\) über \(a\mapsto(a,0)\).`],
      ["Beispiele", r`\((1+2i)(3-i)=3-i+6i-2i^2=5+5i\). \(\ \dfrac1{1+i}=\dfrac{1-i}2\).`],
      ["Typisch", r`Die Konjugation \(z\mapsto\bar z\) ist \(\R\)-linear, aber nicht \(\C\)-linear: \(\overline{i\cdot1}=-i\neq i\cdot\bar1\).`]
    ] }
  ] },

/* ============================== C  Vektorräume ============================== */
C1: { t:"Vektorraum",
  kern:r`Ein Vektorraum ist eine Menge, in der man addieren und mit Skalaren strecken kann — mehr nicht. Pfeile, Tupel, Polynome und Funktionen sind alle „Vektoren“, weil sie diese beiden Operationen haben.`,
  karten:[
  { id:"vr", y:"def", n:"Vektorraum über einem Körper", such:"skalar skalarmultiplikation vektorraumaxiome",
    idee:r`Addieren und Skalieren mit den gewohnten Rechenregeln — und nichts, was darüber hinausgeht.`,
    def:r`\((V,+)\) abelsche Gruppe und \(\cdot:K\times V\to V\) mit \((\alpha+\beta)a=\alpha a+\beta a\), \(\ \alpha(a+b)=\alpha a+\alpha b\), \(\ (\alpha\beta)a=\alpha(\beta a)\), \(\ 1\cdot a=a\).`,
    fig:"vektor", figc:"die zwei Operationen: addieren und strecken",
    wozu:r`Der gemeinsame Rahmen für Gleichungssysteme, Funktionenräume und lineare Abbildungen.`,
    lang:[
      ["Genau", r`Skalare kommen aus \(K\), Vektoren aus \(V\); es gibt zwei Nullen (\(0\in K\) und \(0\in V\)). Rechenregeln: \(\alpha\cdot0=0\), \(\ 0\cdot a=0\), \(\ (-1)a=-a\), und \(\alpha a=0\Rightarrow\alpha=0\) oder \(a=0\).`],
      ["Warum", r`Letzte Regel: Ist \(\alpha a=0\) und \(\alpha\neq0\), dann \(a=1\cdot a=\alpha^{-1}(\alpha a)=0\).`],
      ["Achtung", r`Vektoren kann man nicht miteinander multiplizieren. Der Körper gehört zur Struktur: \(\C\) ist ein anderer Vektorraum, je nachdem ob man mit reellen oder komplexen Skalaren arbeitet.`]
    ] },
  { id:"vrbsp", y:"bsp", n:"Standardbeispiele", such:"kn tupel funktionenraum abb polynom polynomabbildung",
    idee:r`Fast alle Vektorräume der Vorlesung bestehen aus Tupeln oder Funktionen — gerechnet wird komponentenweise bzw. punktweise.`,
    def:r`\(K^n\): \((a_i)+(b_i)=(a_i+b_i)\), \(\alpha(a_i)=(\alpha a_i)\). \(\ \Abb(X,K)\): \((f+g)(x)=f(x)+g(x)\), \((\alpha f)(x)=\alpha f(x)\).`,
    mini:r`<b>Liste.</b> \(\{0\}\) · \(K=K^1\) · \(\R^2,\R^3\) · \(\F_2^n\) (Bitfolgen) · Polynomabbildungen vom Grad \(\le n\) · \(\C\) über \(\R\) · \(\R\) über \(\Q\).`,
    wozu:r`Jeder endlichdimensionale Vektorraum „ist“ nach Wahl einer Basis ein \(K^n\).`,
    lang:[
      ["Genau", r`\(K^n=\Abb(\{1,\dots,n\},K)\). Polynomabbildungen vom Grad \(\le n\): \(P_n(K)=\{x\mapsto\sum_{k=0}^na_kx^k\}\subseteq\Abb(K,K)\). Produkte \(V_1\times\dots\times V_n\) mit komponentenweisen Operationen. Jeder Körper \(L\) ist ein Vektorraum über jedem Teilkörper \(K\).`],
      ["Beispiele", r`\(\F_p^n\) hat \(p^n\) Elemente. \(\F_3^3\) hat 27 Elemente.`],
      ["Achtung", r`Über endlichen Körpern können verschiedene Formeln dieselbe Abbildung geben: Auf \(\F_3\) ist \(x^3=x\) für alle \(x\). Über unendlichen Körpern bestimmt die Abbildung ihre Koeffizienten eindeutig (Koeffizientenvergleich).`]
    ] }
  ] },

C2: { t:"Untervektorraum",
  kern:r`Ein Untervektorraum ist eine Teilmenge, aus der man durch Addieren und Skalieren nicht herausfällt. Geometrisch: der Ursprung, Geraden und Ebenen durch den Ursprung.`,
  karten:[
  { id:"uvr", y:"def", n:"Untervektorraum", such:"unterraum teilraum linearer unterraum kriterium",
    idee:r`Eine Teilmenge, die selbst wieder ein Vektorraum ist. Drei Dinge prüfen: Null drin, Summen drin, Vielfache drin.`,
    def:r`\(U\subseteq V\) mit \(U\neq\emptyset\) (praktisch: \(0\in U\)), \(\ a,b\in U\Rightarrow a+b\in U\), \(\ \alpha\in K,\ a\in U\Rightarrow\alpha a\in U\). Schreibweise \(U\le V\).`,
    fig:"uvr", figc:"Gerade durch 0: ja · verschobene Gerade: nein",
    wozu:r`Lösungsmengen homogener linearer Gleichungen, Kern und Bild, lineare Hüllen — alles Untervektorräume.`,
    lang:[
      ["Genau", r`Kompakt: \(U\neq\emptyset\) und \(a+\lambda b\in U\) für alle \(a,b\in U\), \(\lambda\in K\). Die Rechenregeln erben sich von \(V\); zu prüfen ist nur die Abgeschlossenheit.`],
      ["Beispiele", r`\(\{0\}\) und \(V\). Die Gerade \(K\cdot a\). \(\{x\in K^n\mid a_1x_1+\dots+a_nx_n=0\}\). Gerade Funktionen in \(\Abb(\R,\R)\). In \(\R^2\) gibt es genau: \(\{0\}\), die Geraden durch den Ursprung, \(\R^2\).`],
      ["Achtung", r`Keine Untervektorräume: Geraden, die nicht durch \(0\) gehen; Kreis \(x^2+y^2=1\); Parabel \(y=x^2\); \(\{f\mid f(1)=1\}\). Verdächtig ist jede Bedingung mit Quadraten, Produkten, Beträgen, „\(\ge\)“ oder einer Konstanten \(\neq0\).`]
    ] },
  { id:"uvrops", y:"satz", n:"Schnitt ja, Vereinigung nein", such:"durchschnitt vereinigung unterräume",
    idee:r`Der Schnitt von Untervektorräumen ist wieder einer. Die Vereinigung fast nie — dafür gibt es die Summe.`,
    def:r`\(\bigcap_{i\in I}U_i\le V\) für beliebig viele \(U_i\le V\). Dagegen: \(U_1\cup U_2\le V\Leftrightarrow U_1\subseteq U_2\) oder \(U_2\subseteq U_1\).`,
    fig:"achsen", figc:"Achsenkreuz: die Summe zweier Elemente fällt heraus",
    wozu:r`Der Schnitt macht „kleinster Untervektorraum, der \(A\) enthält“ sinnvoll; die Vereinigung motiviert \(U_1+U_2\).`,
    lang:[
      ["Warum", r`Schnitt: Die drei Bedingungen gelten in jedem \(U_i\), also im Schnitt. Vereinigung: Wähle \(u_1\in U_1\setminus U_2\) und \(u_2\in U_2\setminus U_1\). Läge \(u_1+u_2\) in \(U_1\), so auch \(u_2=(u_1+u_2)-u_1\); läge es in \(U_2\), so auch \(u_1\). Beides ist ausgeschlossen.`],
      ["Beispiele", r`Zwei verschiedene Ebenen durch \(0\) im \(\R^3\) schneiden sich in einer Geraden durch \(0\).`]
    ] }
  ] },

C3: { t:"Lineare Hülle und Erzeugendensystem",
  kern:r`Aus wenigen Vektoren alles herstellen, was durch Addieren und Skalieren erreichbar ist: Das ist die lineare Hülle. Erreicht man so den ganzen Raum, hat man ein Erzeugendensystem.`,
  karten:[
  { id:"lk", y:"def", n:"Linearkombination und lineare Hülle", such:"spann span erzeugnis aufspann",
    idee:r`Alle Punkte, die man vom Ursprung aus erreicht, wenn man nur in den gegebenen Richtungen laufen darf.`,
    def:r`\(\lh{A}=\{\alpha_1a_1+\dots+\alpha_na_n\mid n\in\N,\ a_i\in A,\ \alpha_i\in K\}\) — der kleinste Untervektorraum, der \(A\) enthält.`,
    fig:"span", figc:"v und w spannen die ganze Ebene auf",
    wozu:r`Beschreibt Untervektorräume durch endlich viele Daten. Die Frage „liegt \(v\) in \(\lh{A}\)?“ ist ein lineares Gleichungssystem.`,
    lang:[
      ["Genau", r`Summen sind immer endlich. \(\lh{\emptyset}=\{0\}\); \(A\subseteq\lh{A}\); \(\lh{U}=U\) für \(U\le V\); \(A\subseteq B\Rightarrow\lh{A}\subseteq\lh{B}\). Außerdem \(\lh{A}=\lh{B}\Leftrightarrow A\subseteq\lh{B}\) und \(B\subseteq\lh{A}\). Die Hülle ist der Schnitt aller Untervektorräume, die \(A\) enthalten.`],
      ["Beispiele", r`\(\lh{a}=K\cdot a\). \(\lh{(1,1),(1,-1)}=\R^2\), denn \((1,0)=\tfrac12\big((1,1)+(1,-1)\big)\) und \((0,1)=\tfrac12\big((1,1)-(1,-1)\big)\).`],
      ["Achtung", r`\(\lh{A\cap B}\subseteq\lh{A}\cap\lh{B}\), meist echt kleiner. Und der Körper zählt: In \(\F_2^2\) ist \((1,-1)=(1,1)\), dort spannen die beiden Vektoren nur eine „Gerade“ mit zwei Elementen auf.`]
    ] },
  { id:"ezs", y:"def", n:"Erzeugendensystem", such:"endlich erzeugt einheitsvektoren kronecker",
    idee:r`Eine Menge von Vektoren, aus der sich jeder Vektor des Raums kombinieren lässt — eventuell auf mehrere Arten.`,
    def:r`\(A\subseteq V\) mit \(\lh{A}=V\). Der Raum \(V\) heißt <b>endlich erzeugt</b>, wenn es ein endliches Erzeugendensystem gibt.`,
    mini:r`<b>Beispiel.</b> \(K^n=\lh{e_1,\dots,e_n}\) mit \(e_i=(0,\dots,1,\dots,0)\), denn \((a_1,\dots,a_n)=a_1e_1+\dots+a_ne_n\).`,
    wozu:r`Die erste Hälfte einer Basis. Eine lineare Abbildung ist durch ihre Werte auf einem Erzeugendensystem festgelegt.`,
    lang:[
      ["Genau", r`Mit dem Kronecker-Symbol (\(\delta_{ij}=1\) für \(i=j\), sonst \(0\)) ist \(e_i=(\delta_{i1},\dots,\delta_{in})\).`],
      ["Beispiele", r`\(P_n(\R)=\lh{1,x,\dots,x^n}\). Der Raum <i>aller</i> Polynome ist nicht endlich erzeugt. \(V\) selbst ist immer ein (nutzloses) Erzeugendensystem von \(V\).`],
      ["Typisch", r`Um \(\lh{A}=V\) zu zeigen, genügt es, ein bekanntes Erzeugendensystem (meist die \(e_i\)) aus \(A\) zu kombinieren.`]
    ] }
  ] },

C4: { t:"Lineare Unabhängigkeit",
  kern:r`Linear unabhängig heißt: Keiner der Vektoren ist überflüssig, jeder bringt eine neue Richtung mit. Rechnerisch: Die Null lässt sich nur auf die triviale Weise kombinieren.`,
  karten:[
  { id:"lu", y:"def", n:"Linear unabhängig", such:"linear abhängig triviale linearkombination",
    idee:r`Keine der Richtungen lässt sich aus den anderen zusammensetzen.`,
    def:r`\(a_1,\dots,a_n\) heißen linear unabhängig, wenn aus \(\alpha_1a_1+\dots+\alpha_na_n=0\) folgt: \(\alpha_1=\dots=\alpha_n=0\). Andernfalls: linear abhängig.`,
    fig:"linabh",
    wozu:r`Garantiert eindeutige Koeffizienten, ist die zweite Hälfte einer Basis und zählt Dimensionen.`,
    lang:[
      ["Genau", r`Gleichwertig: Jeder Vektor aus \(\lh{a_1,\dots,a_n}\) hat <i>genau eine</i> Darstellung als Linearkombination. Das leere System gilt als linear unabhängig. Ein unendliches System heißt linear unabhängig, wenn jedes endliche Teilsystem es ist.`],
      ["Beispiele", r`Ein einzelner Vektor: unabhängig \(\Leftrightarrow\neq0\). Zwei Vektoren: unabhängig \(\Leftrightarrow\) keiner ist Vielfaches des anderen. \(e_1,\dots,e_n\) in \(K^n\). \(1,x,x^2,\dots\) in \(\Abb(\R,\R)\).`],
      ["Achtung", r`Paarweise unabhängig genügt nicht: \((1,0),(0,1),(1,1)\). Enthält ein System die Null oder denselben Vektor zweimal, ist es abhängig. Der Körper zählt: \(1,i\) sind über \(\R\) unabhängig, über \(\C\) abhängig. In \(K^n\) sind mehr als \(n\) Vektoren immer abhängig.`]
    ] },
  { id:"la", y:"satz", n:"Abhängig heißt: einer ist überflüssig", such:"weglassen redundant",
    idee:r`Ein System ist genau dann linear abhängig, wenn man einen Vektor weglassen kann, ohne dass die Hülle kleiner wird.`,
    def:r`\(a_1,\dots,a_n\) linear abhängig \(\Leftrightarrow\) es gibt ein \(p\) mit \(a_p\in\lh{a_i\mid i\neq p}\) \(\Leftrightarrow\) es gibt ein \(p\) mit \(\lh{a_1,\dots,a_n}=\lh{a_i\mid i\neq p}\).`,
    mini:r`<b>Beispiel.</b> Aus \(u_3=2u_2-u_1\) folgt \(\lh{u_1,u_2,u_3}=\lh{u_1,u_2}\).`,
    wozu:r`So dünnt man ein Erzeugendensystem aus, bis eine Basis übrig bleibt.`,
    lang:[
      ["Warum", r`Ist \(\sum\alpha_ia_i=0\) mit \(\alpha_p\neq0\), dann \(a_p=-\alpha_p^{-1}\sum_{i\neq p}\alpha_ia_i\). Umgekehrt liefert \(a_p=\sum_{i\neq p}\beta_ia_i\) eine nichttriviale Kombination der Null.`],
      ["Achtung", r`Nicht <i>jeder</i> Vektor eines abhängigen Systems ist überflüssig, sondern nur einer mit Koeffizient \(\neq0\): In \((1,0),(2,0),(0,1)\) lässt sich \((0,1)\) nicht aus den anderen kombinieren.`]
    ] }
  ] },

C5: { t:"Basis und Dimension",
  kern:r`Eine Basis ist ein Erzeugendensystem ohne Überflüssiges: Jeder Vektor hat genau eine Koordinatendarstellung. Alle Basen sind gleich lang — diese Zahl ist die Dimension, die Anzahl der Freiheitsgrade.`,
  karten:[
  { id:"basis", y:"def", n:"Basis", such:"standardbasis koordinaten eindeutige darstellung minimal maximal",
    idee:r`Ein Koordinatensystem: genug Vektoren, um alles zu erreichen, und keiner zu viel.`,
    def:r`\(a_1,\dots,a_n\) ist eine Basis von \(V\), wenn es ein linear unabhängiges Erzeugendensystem ist \(\Leftrightarrow\) jedes \(v\in V\) hat genau eine Darstellung \(v=\alpha_1a_1+\dots+\alpha_na_n\).`,
    fig:"basis", figc:"v = 2·b₁ + 1·b₂, Koordinaten (2, 1)",
    wozu:r`Macht aus abstrakten Vektoren Zahlentupel \((\alpha_1,\dots,\alpha_n)\in K^n\). Lineare Abbildungen muss man nur auf Basisvektoren kennen.`,
    lang:[
      ["Genau", r`Gleichwertig: <b>minimales</b> Erzeugendensystem (kein Vektor weglassbar) und <b>maximales</b> linear unabhängiges System (kein Vektor hinzufügbar).`],
      ["Beispiele", r`Standardbasis \(e_1,\dots,e_n\) von \(K^n\). \(1,x,\dots,x^n\) für \(P_n(\R)\). \(1,i\) für \(\C\) über \(\R\). Die leere Menge ist Basis von \(\{0\}\).`],
      ["Achtung", r`Basen sind nicht eindeutig — je zwei nicht parallele Vektoren bilden eine Basis von \(\R^2\). Die Koordinaten eines Vektors hängen von der gewählten Basis ab.`]
    ] },
  { id:"erg", y:"satz", n:"Existenz und Basisergänzung", such:"basisergänzungssatz austausch ergänzen",
    idee:r`Jedes Erzeugendensystem lässt sich zu einer Basis ausdünnen, jedes unabhängige System zu einer Basis auffüllen.`,
    def:r`Jeder endlich erzeugte Vektorraum hat eine Basis. Sind \(a_1,\dots,a_r\) linear unabhängig und \(b_1,\dots,b_m\) ein Erzeugendensystem, so ergänzen geeignete \(b_j\) die \(a_i\) zu einer Basis.`,
    mini:r`<b>Beispiel.</b> \((1,1,0)\) in \(\R^3\): mit \(e_1\) und \(e_3\) ergänzt entsteht eine Basis (mit \(e_2,e_3\) ginge es auch).`,
    wozu:r`Die Basis eines Unterraums zu einer Basis des ganzen Raums fortsetzen — der Kern der Beweise von Komplement und Dimensionsformeln.`,
    lang:[
      ["Warum", r`Solange die \(a_i\) noch nicht alles erzeugen, liegt ein \(b_j\) außerhalb ihrer Hülle; nimmt man es hinzu, bleibt das System unabhängig. Das endet nach höchstens \(m\) Schritten.`],
      ["Typisch", r`Kandidaten aus der Standardbasis der Reihe nach testen: aufnehmen, wenn das System unabhängig bleibt.`],
      ["Genau", r`Auch nicht endlich erzeugte Vektorräume haben eine Basis; der Beweis braucht aber ein Auswahlprinzip der Mengenlehre und liefert keine konkrete Basis.`]
    ] },
  { id:"dim", y:"satz", n:"Dimension", such:"dim freiheitsgrade endlichdimensional unendlichdimensional",
    idee:r`Die Anzahl der Basisvektoren hängt nicht von der Basis ab. Sie misst die Größe des Raums: die Zahl der frei wählbaren Parameter.`,
    def:r`Je zwei Basen von \(V\) haben gleich viele Elemente; \(\dim_KV\) ist diese Anzahl (und \(\infty\), wenn \(V\) nicht endlich erzeugt ist).`,
    fig:"dim",
    wozu:r`Dimensionen vergleichen statt Räume: Aus \(U\le V\) und \(\dim U=\dim V < \infty\) folgt \(U=V\).`,
    lang:[
      ["Genau", r`Schlüssel: Sind \(a_1,\dots,a_n\) linear unabhängig und \(b_1,\dots,b_m\) erzeugend, so ist \(n\le m\). Folgen für \(\dim V=n\): je \(n+1\) Vektoren sind abhängig; \(n\) unabhängige Vektoren bilden schon eine Basis; \(n\) erzeugende ebenso. \(U\le V\Rightarrow\dim U\le\dim V\).`],
      ["Beispiele", r`\(\dim K^n=n\), \(\ \dim P_n(\R)=n+1\), \(\ \dim_\R\C=2\), \(\ \dim_\C\C=1\), \(\ \dim\Abb(X,K)=|X|\) für endliches \(X\). Ein \(n\)-dimensionaler Vektorraum über einem Körper mit \(q\) Elementen hat \(q^n\) Elemente.`],
      ["Achtung", r`Die Dimension hängt vom Körper ab. \(\dim V=\infty\) zeigt man, indem man beliebig lange linear unabhängige Systeme angibt (etwa \(1,x,x^2,\dots\)).`]
    ] }
  ] },

C6: { t:"Summen und direkte Summen",
  kern:r`Zwei Unterräume kann man zusammenlegen (Summe). Überlappen sie nur in der Null, zerfällt jeder Vektor eindeutig in zwei Anteile (direkte Summe) — und die Dimensionen addieren sich.`,
  karten:[
  { id:"sum", y:"def", n:"Summe von Unterräumen", such:"u1+u2",
    idee:r`Alles, was sich als „etwas aus \(U\) plus etwas aus \(U'\)“ schreiben lässt — der kleinste Unterraum, der beide enthält.`,
    def:r`\(U+U'=\{u+u'\mid u\in U,\ u'\in U'\}=\lh{U\cup U'}\).`,
    mini:r`<b>Im \(\R^3\).</b> \(x\)-Achse \(+\) \(y\)-Achse \(=\) \(xy\)-Ebene. &nbsp; \(xy\)-Ebene \(+\) \(xz\)-Ebene \(=\R^3\) (Überlappung: die \(x\)-Achse).`,
    wozu:r`Der richtige Ersatz für die Vereinigung, die kein Unterraum ist.`,
    lang:[
      ["Genau", r`Allgemein besteht \(\sum_iU_i\) aus allen endlichen Summen von Elementen der \(U_i\). Erzeugendensysteme darf man zusammenwerfen: \(\lh{A}+\lh{B}=\lh{A\cup B}\).`],
      ["Typisch", r`Eine Basis von \(U+U'\) findet man, indem man Basen von \(U\) und \(U'\) zusammenlegt und Überflüssiges streicht.`]
    ] },
  { id:"dsum", y:"def", n:"Direkte Summe", such:"eindeutige zerlegung",
    idee:r`Die Zerlegung \(v=u+u'\) ist eindeutig: \(U\) und \(U'\) teilen sich keine Richtung.`,
    def:r`\(V=U\oplus U'\) heißt: \(V=U+U'\) und \(U\cap U'=\{0\}\) \(\Leftrightarrow\) jedes \(v\in V\) lässt sich eindeutig als \(v=u+u'\) schreiben.`,
    fig:"direkt", figc:"jeder Vektor zerfällt eindeutig in u ∈ U und u′ ∈ U′",
    wozu:r`Räume in einfachere Stücke zerlegen: gerade \(\oplus\) ungerade Funktionen, Kern \(\oplus\) Bild einer Projektion.`,
    lang:[
      ["Warum", r`Aus \(u+u'=w+w'\) folgt \(u-w=w'-u'\in U\cap U'=\{0\}\), also \(u=w\) und \(u'=w'\).`],
      ["Genau", r`Für mehrere Summanden: Die Summe ist direkt, wenn aus \(\sum b_i=0\) mit \(b_i\in U_i\) folgt, dass alle \(b_i=0\) sind; gleichwertig \(U_p\cap\sum_{i\neq p}U_i=\{0\}\) für jedes \(p\).`],
      ["Beispiele", r`Jede Funktion \(\R\to\R\) ist eindeutig gerade plus ungerade: \(f(x)=\tfrac{f(x)+f(-x)}2+\tfrac{f(x)-f(-x)}2\).`],
      ["Achtung", r`Bei drei oder mehr Unterräumen genügt „paarweise Schnitt \(=\{0\}\)“ nicht: drei verschiedene Geraden durch \(0\) im \(\R^2\).`]
    ] },
  { id:"kompl", y:"satz", n:"Komplement und Dimensionsformel", such:"dimensionssatz dim summe schnitt",
    idee:r`Jeder Unterraum lässt sich zum ganzen Raum ergänzen. Und bei einer Summe zählt man die gemeinsamen Richtungen nur einmal.`,
    def:r`Zu \(U\le V\) gibt es \(U'\le V\) mit \(V=U\oplus U'\). Für endlichdimensionale \(U,U'\le V\): \(\dim(U+U')=\dim U+\dim U'-\dim(U\cap U')\).`,
    fig:"dimformel", figc:"gemeinsame Basisvektoren (Mitte) nur einmal zählen: 5 = 3 + 3 − 1",
    wozu:r`Die Dimension von Schnitt oder Summe ausrechnen, ohne den Raum zu bestimmen. Und: Summe direkt \(\Leftrightarrow\) Dimensionen addieren sich.`,
    lang:[
      ["Warum", r`Eine Basis von \(U\cap U'\) zu Basen von \(U\) und von \(U'\) ergänzen; alle zusammen bilden eine Basis von \(U+U'\). Komplement: Basis von \(U\) zu einer Basis von \(V\) ergänzen, \(U'\) ist die Hülle der neuen Vektoren.`],
      ["Beispiele", r`Zwei verschiedene Ebenen durch \(0\) im \(\R^3\): \(3=2+2-\dim(U\cap U')\), also schneiden sie sich in einer Geraden. In einem 7-dimensionalen Raum haben Unterräume der Dimension 4 und 5 mindestens einen 2-dimensionalen Schnitt.`],
      ["Achtung", r`Komplemente sind nicht eindeutig: Zu einer Geraden im \(\R^2\) ist <i>jede</i> andere Gerade durch \(0\) ein Komplement.`]
    ] }
  ] },

/* ============================== D  Lineare Abbildungen ============================== */
D1: { t:"Lineare Abbildungen",
  kern:r`Lineare Abbildungen sind die Abbildungen, die Addieren und Skalieren respektieren. Deshalb genügt es, sie auf einer Basis zu kennen — alles Weitere ist dadurch erzwungen.`,
  karten:[
  { id:"lin", y:"def", n:"Lineare Abbildung", such:"homomorphismus k-linear linearität",
    idee:r`Erst rechnen, dann abbilden ergibt dasselbe wie erst abbilden, dann rechnen. Der Ursprung bleibt fest, das Gitter bleibt ein Gitter.`,
    def:r`\(f:V\to W\) mit \(f(a+b)=f(a)+f(b)\) und \(f(\alpha a)=\alpha f(a)\); in einer Zeile: \(f(\alpha a+b)=\alpha f(a)+f(b)\).`,
    fig:"linabb", figc:"gerade, parallele Gitterlinien bleiben gerade und parallel",
    wozu:r`Die strukturerhaltenden Abbildungen zwischen Vektorräumen — später werden sie durch Matrizen beschrieben.`,
    lang:[
      ["Genau", r`Folgerungen: \(f(0)=0\), \(f(-a)=-f(a)\), \(f\big(\sum\alpha_ia_i\big)=\sum\alpha_if(a_i)\). Kompositionen linearer Abbildungen sind linear; die Umkehrabbildung einer bijektiven linearen Abbildung ist linear.`],
      ["Beispiele", r`Identität, Nullabbildung, Inklusion \(U\to V\), Projektion \(p_i:K^n\to K,\ x\mapsto x_i\). Die linearen Abbildungen \(\R\to\R\) sind genau \(x\mapsto cx\).`],
      ["Achtung", r`Schnelltest: \(f(0)\neq0\) bedeutet nicht linear (\(x\mapsto x+1\)). Aber \(f(0)=0\) genügt nicht (\(x\mapsto x^2\)). Der Körper zählt: Die komplexe Konjugation ist \(\R\)-linear, nicht \(\C\)-linear.`]
    ] },
  { id:"fort", y:"satz", n:"Festlegung durch die Bilder einer Basis", such:"lineare fortsetzung basisbilder hom",
    idee:r`Sag mir, wohin die Basisvektoren gehen, und ich kenne die ganze Abbildung. Die Bilder darf man frei wählen.`,
    def:r`Ist \(a_1,\dots,a_n\) eine Basis von \(V\) und sind \(b_1,\dots,b_n\in W\) beliebig, so gibt es genau eine lineare Abbildung \(f\) mit \(f(a_i)=b_i\): \(\ f\big(\sum\alpha_ia_i\big)=\sum\alpha_ib_i\).`,
    mini:r`<b>Beispiel.</b> \(f:\R^2\to\R^2\) mit \(f(e_1)=(1,1)\), \(f(e_2)=(0,2)\) ist \(f(x,y)=x\,(1,1)+y\,(0,2)=(x,\ x+2y)\).`,
    wozu:r`So konstruiert man lineare Abbildungen — und deshalb enthält eine Matrix (Spalten = Bilder der Basisvektoren) die ganze Abbildung.`,
    lang:[
      ["Genau", r`Auf einem bloßen Erzeugendensystem ist \(f\) zwar eindeutig bestimmt, aber die Bilder sind nicht frei wählbar: Jede lineare Beziehung zwischen den \(a_i\) muss auch für die \(b_i\) gelten. \(\Hom_K(V,W)\), die Menge aller linearen Abbildungen, ist mit punktweisen Operationen selbst ein Vektorraum der Dimension \(\dim V\cdot\dim W\).`],
      ["Typisch", r`Frage „Gibt es ein lineares \(f\) mit \(f(a_i)=b_i\)?“: Sind die \(a_i\) linear unabhängig, ja (zur Basis ergänzen). Sonst jede Abhängigkeit der \(a_i\) an den \(b_i\) nachprüfen.`]
    ] },
  { id:"iso", y:"def", n:"Mono-, Epi-, Isomorphismus", such:"isomorph endomorphismus automorphismus",
    idee:r`Isomorphe Vektorräume sind dieselben bis auf Umbenennung der Vektoren.`,
    def:r`Monomorphismus: injektiv und linear. Epimorphismus: surjektiv und linear. Isomorphismus: bijektiv und linear, Schreibweise \(V\cong W\). Endomorphismus: \(V\to V\) linear; Automorphismus: bijektiver Endomorphismus.`,
    mini:r`<b>Test mit einer Basis \(v_1,\dots,v_n\).</b> Bilder linear unabhängig \(\Leftrightarrow\) mono. Bilder erzeugen \(W\) \(\Leftrightarrow\) epi. Bilder sind Basis von \(W\) \(\Leftrightarrow\) iso.`,
    wozu:r`Endlichdimensionale Vektorräume sind genau dann isomorph, wenn sie dieselbe Dimension haben; insbesondere \(V\cong K^{\dim V}\).`,
    lang:[
      ["Genau", r`Für eine Basis \(a_1,\dots,a_n\) von \(V\) ist \(K^n\to V,\ (\alpha_i)\mapsto\sum\alpha_ia_i\) ein Isomorphismus (Koordinaten). Jede lineare Abbildung zerfällt in einen Epimorphismus gefolgt von einem Monomorphismus: \(V\to\im f\to W\).`],
      ["Beispiele", r`\((x,y)\mapsto(y,-x)\): Isomorphismus (Drehung). \((x,y,z)\mapsto(x+y,x)\): epi, nicht mono. \((x,y)\mapsto(2y,\tfrac x2,0)\): mono, nicht epi. \(x\mapsto(0,0)\): keines von beiden.`]
    ] }
  ] },

D2: { t:"Kern, Bild und Rang",
  kern:r`Der Kern sammelt, was \(f\) vernichtet; das Bild, was \(f\) erreicht. Die Dimensionsformel sagt: Was im Kern verloren geht, fehlt im Bild — zusammen ergibt es immer \(\dim V\).`,
  karten:[
  { id:"kern", y:"def", n:"Kern und Bild", such:"ker im injektiv kriterium faser",
    idee:r`Der Kern ist der Informationsverlust (alles, was auf \(0\) fällt). Das Bild ist, was ankommt.`,
    def:r`\(\ker f=\{a\in V\mid f(a)=0\}\le V\) und \(\im f=f(V)\le W\). Es gilt: \(f\) injektiv \(\Leftrightarrow\ker f=\{0\}\).`,
    fig:"projektion", figc:"f(x, y) = (x, 0): Kern = y-Achse, Bild = x-Achse",
    wozu:r`Injektivität prüfen, indem man eine einzige Gleichung \(f(a)=0\) löst. Lösungsmengen linearer Gleichungssysteme sind Kerne bzw. Fasern.`,
    lang:[
      ["Warum", r`\(f(a)=f(b)\Leftrightarrow f(a-b)=0\Leftrightarrow a-b\in\ker f\). Zwei Vektoren haben also genau dann dasselbe Bild, wenn sie sich um ein Element des Kerns unterscheiden: \(f^{-1}(f(a))=a+\ker f\).`],
      ["Genau", r`\(f(\lh{A})=\lh{f(A)}\); insbesondere wird \(\im f\) von den Bildern einer Basis erzeugt. Lineare Abhängigkeit bleibt unter \(f\) erhalten; lineare Unabhängigkeit nur, wenn \(f\) injektiv ist.`],
      ["Typisch", r`Kern bestimmen: \(f(x)=0\) als Gleichungssystem lösen. Bild bestimmen: Bilder der Basisvektoren hinschreiben und ausdünnen.`]
    ] },
  { id:"rang", y:"satz", n:"Dimensionsformel für lineare Abbildungen", such:"rangsatz rang rg dimensionssatz",
    idee:r`Jede Dimension von \(V\) wird entweder vernichtet oder kommt im Bild an.`,
    def:r`Für \(f:V\to W\) linear mit \(\dim V < \infty\): \(\ \dim V=\dim\ker f+\dim\im f\). Der <b>Rang</b> ist \(\rg f:=\dim\im f\).`,
    fig:"rangbar",
    wozu:r`Eine der beiden Dimensionen ablesen, wenn man die andere kennt — und schnelle Unmöglichkeitsbeweise.`,
    lang:[
      ["Warum", r`Eine Basis von \(\ker f\) zu einer Basis von \(V\) ergänzen; die Bilder der hinzugenommenen Vektoren bilden eine Basis von \(\im f\).`],
      ["Beispiele", r`Eine lineare Abbildung \(\R^3\to\R^2\) ist nie injektiv (\(\dim\ker f\ge1\)); eine lineare Abbildung \(\R^2\to\R^3\) nie surjektiv (\(\rg f\le2\)). Für \(f(x,y,z)=(x+y,x)\): \(\rg f=2\), also \(\dim\ker f=1\), nämlich \(\ker f=\lh{(0,0,1)}\).`],
      ["Achtung", r`Stets \(\rg f\le\min(\dim V,\dim W)\).`]
    ] },
  { id:"mei", y:"satz", n:"Gleiche Dimension: injektiv genau dann, wenn surjektiv", such:"mono epi iso endomorphismus",
    idee:r`Zwischen gleich großen endlichdimensionalen Räumen kann nichts verloren gehen, ohne dass am Ziel etwas fehlt.`,
    def:r`Für \(f:V\to W\) linear mit \(\dim V=\dim W < \infty\): \(\ f\) mono \(\Leftrightarrow f\) epi \(\Leftrightarrow f\) iso.`,
    mini:r`<b>Unendlichdimensional falsch.</b> Auf Folgen ist \((a_0,a_1,\dots)\mapsto(0,a_0,a_1,\dots)\) injektiv, aber nicht surjektiv.`,
    wozu:r`Halbe Arbeit: Für einen Endomorphismus genügt es, den Kern zu bestimmen.`,
    lang:[
      ["Warum", r`mono \(\Rightarrow\dim\im f=\dim V=\dim W\Rightarrow\im f=W\). Umgekehrt epi \(\Rightarrow\dim\ker f=\dim V-\dim W=0\).`],
      ["Achtung", r`Nur bei gleicher, endlicher Dimension. Das ist das Gegenstück zu: Zwischen endlichen Mengen gleicher Größe ist injektiv gleichbedeutend mit surjektiv.`]
    ] }
  ] },

D3: { t:"Affine Unterräume und Quotientenraum",
  kern:r`Verschiebt man einen Unterraum \(U\), entsteht ein affiner Unterraum \(a+U\). Alle Verschiebungen von \(U\) zusammen bilden selbst wieder einen Vektorraum \(V/U\): Man rechnet „bis auf \(U\)“.`,
  karten:[
  { id:"aff", y:"def", n:"Affiner Unterraum", such:"nebenklasse aufpunkt affine kombination",
    idee:r`Ein Unterraum, der nicht durch den Ursprung gehen muss: ein Aufpunkt plus Richtungen.`,
    def:r`\(A\subseteq V\) mit \(A=\emptyset\) oder \(A=a+U=\{a+u\mid u\in U\}\) für ein \(a\in V\) und ein \(U\le V\). Man setzt \(\dim A:=\dim U\).`,
    fig:"affin", figc:"a + U: der Unterraum U, um a verschoben",
    wozu:r`Lösungsmengen inhomogener linearer Gleichungen haben die Form „eine Lösung plus Kern“: \(f^{-1}(w)=a+\ker f\).`,
    lang:[
      ["Genau", r`\(U\) ist durch \(A\) eindeutig bestimmt, nämlich \(U=\{x-y\mid x,y\in A\}\); der Aufpunkt nicht: \(a+U=b+U\Leftrightarrow a-b\in U\). Gleichwertige Beschreibungen: \(A\) ist Faser einer linearen Abbildung; \(A\) ist abgeschlossen unter <b>affinen Kombinationen</b> \(\sum\alpha_iv_i\) mit \(\sum\alpha_i=1\).`],
      ["Beispiele", r`Die Gerade durch zwei Punkte \(x\neq y\): \(\{(1-t)x+ty\mid t\in K\}=x+K(y-x)\).`],
      ["Achtung", r`\(a+U\) ist nur dann ein Untervektorraum, wenn \(a\in U\) ist (dann ist \(a+U=U\)).`]
    ] },
  { id:"quot", y:"def", n:"Quotientenvektorraum", such:"v/u faktorraum kanonische projektion kongruenz modulo",
    idee:r`Vektoren, die sich nur um etwas aus \(U\) unterscheiden, werden gleichgesetzt. \(U\) wird „zu null gemacht“.`,
    def:r`\(a\sim b:\Leftrightarrow a-b\in U\), Klassen \([a]=a+U\). \(V/U=\{a+U\mid a\in V\}\) mit \([a]+[b]:=[a+b]\) und \(\alpha[a]:=[\alpha a]\).`,
    fig:"quot", figc:"Jede Parallele zu U ist ein Element von V/U; ein Komplement U′ trifft jede genau einmal.",
    wozu:r`Die kanonische Art, einen Unterraum „herauszuteilen“ — ohne ein Komplement wählen zu müssen.`,
    lang:[
      ["Genau", r`Wohldefiniert: Aus \(a-a'\in U\) und \(b-b'\in U\) folgt \((a+b)-(a'+b')\in U\) und \(\alpha a-\alpha a'\in U\). Nullvektor ist \([0]=U\). Die Projektion \(\pi:V\to V/U,\ a\mapsto[a]\) ist ein Epimorphismus mit \(\ker\pi=U\); jeder Unterraum ist also Kern einer linearen Abbildung. \(\dim V/U=\dim V-\dim U\).`],
      ["Beispiele", r`\(\R^2/U\) mit \(U\) = \(x\)-Achse: Die Klassen sind die waagrechten Geraden, jede ist durch ihre Höhe \(y\) festgelegt — also \(\R^2/U\cong\R\).`],
      ["Achtung", r`Die Elemente von \(V/U\) sind Mengen (Nebenklassen), keine Vektoren aus \(V\); \(V/U\) ist kein Unterraum von \(V\). Es gilt \([a]=[b]\) genau dann, wenn \(a-b\in U\).`]
    ] }
  ] },

D4: { t:"Homomorphiesatz",
  kern:r`Jede lineare Abbildung zerfällt in drei Schritte: den Kern herausteilen, isomorph übertragen, ins Ziel einbetten. Der Homomorphiesatz ist das Rezept für Abbildungen, die auf einem Quotienten definiert werden sollen.`,
  karten:[
  { id:"hom", y:"satz", n:"Homomorphiesatz", such:"induzierte abbildung universelle eigenschaft faktorisiert",
    idee:r`Eine lineare Abbildung, die \(U\) auf null schickt, „sieht“ von einem Vektor nur seine Klasse modulo \(U\) — sie lässt sich also auf \(V/U\) definieren.`,
    def:r`Sei \(f:V\to V'\) linear und \(U\le\ker f\). Dann gibt es genau eine lineare Abbildung \(\bar f:V/U\to V'\) mit \(f=\bar f\circ\pi\), nämlich \(\bar f([a])=f(a)\). Es ist \(\im\bar f=\im f\), und \(\bar f\) ist injektiv \(\Leftrightarrow U=\ker f\).`,
    fig:"homsatz", figc:"Das Dreieck kommutiert.",
    wozu:r`Abbildungen aus einem Quotienten heraus definieren: Formel auf Repräsentanten hinschreiben und \(U\subseteq\ker f\) prüfen.`,
    lang:[
      ["Warum", r`Wohldefiniert: \([a]=[a']\Rightarrow a-a'\in U\subseteq\ker f\Rightarrow f(a)=f(a')\). Linear, weil \(f\) linear ist. Injektiv: \(\bar f([a])=0\Leftrightarrow a\in\ker f\); das erzwingt \([a]=0\) genau dann, wenn \(\ker f\subseteq U\).`],
      ["Genau", r`Diese Eigenschaft legt \(V/U\) fest: Jeder Vektorraum mit Projektion, der dasselbe leistet, ist auf eindeutige Weise isomorph zu \(V/U\) (universelle Eigenschaft).`],
      ["Achtung", r`Ohne \(U\subseteq\ker f\) ist \(\bar f([a]):=f(a)\) nicht wohldefiniert — das ist der Punkt, den man in Aufgaben ausdrücklich nachweisen muss.`]
    ] },
  { id:"isosatz", y:"satz", n:"Isomorphiesatz", such:"v/ker f im f erster isomorphiesatz",
    idee:r`Teilt man genau das heraus, was \(f\) vernichtet, bleibt genau das übrig, was \(f\) erreicht.`,
    def:r`\(V/\ker f\cong\im f\) über \([a]\mapsto f(a)\). Folgerung für \(U_1,U_2\le V\): \(\ U_1/(U_1\cap U_2)\cong(U_1+U_2)/U_2\).`,
    fig:"kette", figc:"jede lineare Abbildung: surjektiv, dann isomorph, dann injektiv",
    wozu:r`Liefert die Dimensionsformeln neu: \(\dim V-\dim\ker f=\dim\im f\) und daraus die Formel für \(\dim(U_1+U_2)\).`,
    lang:[
      ["Warum", r`Homomorphiesatz mit \(U=\ker f\) und Ziel \(\im f\): \(\bar f\) ist injektiv und surjektiv. Zweite Aussage: \(U_1\to(U_1+U_2)/U_2,\ u\mapsto u+U_2\) ist surjektiv mit Kern \(U_1\cap U_2\).`],
      ["Typisch", r`Um \(A/B\cong C\) zu zeigen: eine surjektive lineare Abbildung \(A\to C\) angeben und nachrechnen, dass ihr Kern genau \(B\) ist.`]
    ] }
  ] },

D5: { t:"Dualraum",
  kern:r`Eine Linearform misst Vektoren mit einer Zahl — und zwar linear. Alle Linearformen zusammen bilden den Dualraum \(V^*\). Lineare Abbildungen wirken auf Linearformen in umgekehrter Richtung.`,
  karten:[
  { id:"dual", y:"def", n:"Linearform und Dualraum", such:"funktional v* hom(v,k)",
    idee:r`Eine Linearform ist eine lineare „Messung“: eine Koordinate ablesen, Einträge gewichtet aufsummieren, eine Funktion an einer Stelle auswerten.`,
    def:r`\(V^*:=\Hom_K(V,K)\). Die Elemente \(\varphi:V\to K\) heißen Linearformen (oder Funktionale).`,
    fig:"linform", figc:"Eine Linearform auf der Ebene: parallele Höhenlinien, φ zählt, wie viele v überquert.",
    wozu:r`Gleichungen \(\varphi(x)=c\) beschreiben Hyperebenen; die Koordinaten bezüglich einer Basis sind Linearformen.`,
    lang:[
      ["Genau", r`Auf \(K^n\) hat jede Linearform die Gestalt \(\varphi(a_1,\dots,a_n)=\varphi_1a_1+\dots+\varphi_na_n\) mit \(\varphi_i=\varphi(e_i)\) — sie ist durch \(n\) Zahlen bestimmt. Allgemein ist für eine Basis \(a_1,\dots,a_n\) die Zuordnung \(\varphi\mapsto(\varphi(a_1),\dots,\varphi(a_n))\) ein Isomorphismus \(V^*\cong K^n\); also \(\dim V^*=\dim V\) für \(\dim V < \infty\).`],
      ["Beispiele", r`Die Projektionen \(p_i:K^n\to K\). Die Auswertung \(f\mapsto f(x_0)\) auf \(\Abb(X,K)\). Auf \(\R^n\): \(x\mapsto\sum_ix_iy_i\) für festes \(y\).`],
      ["Achtung", r`\(V\) und \(V^*\) sind (endlichdimensional) isomorph, aber der Isomorphismus hängt von der gewählten Basis ab.`]
    ] },
  { id:"dualabb", y:"satz", n:"Duale Abbildung", such:"pull-back zurückziehen f* transponiert",
    idee:r`Schaltet man \(f\) vor eine Messung auf \(V\), entsteht eine Messung auf \(U\): Linearformen werden „zurückgezogen“.`,
    def:r`Für \(f:U\to V\) linear ist \(f^*:V^*\to U^*,\ f^*(\varphi)=\varphi\circ f\) linear, und \((g\circ f)^*=f^*\circ g^*\). Endlichdimensional: \(f\) mono \(\Rightarrow f^*\) epi, \(\ f\) epi \(\Rightarrow f^*\) mono.`,
    fig:"dualtri", figc:"f* dreht die Pfeilrichtung um",
    wozu:r`Das abstrakte Gegenstück zur transponierten Matrix.`,
    lang:[
      ["Warum", r`\((g\circ f)^*(\varphi)=\varphi\circ g\circ f=f^*(g^*(\varphi))\). Ist \(f\) surjektiv und \(\varphi\circ f=\varphi'\circ f\), so stimmen \(\varphi,\varphi'\) auf allen \(f(u)\), also überall überein: \(f^*\) ist injektiv. Ist \(f\) injektiv, definiert man zu \(\varphi\in U^*\) eine Linearform auf \(\im f\cong U\) und setzt sie über ein Komplement von \(\im f\) durch \(0\) auf ganz \(V\) fort: \(f^*\) ist surjektiv.`],
      ["Achtung", r`Die Reihenfolge dreht sich um, und \(f^*\) läuft von \(V^*\) nach \(U^*\) — entgegen der Richtung von \(f\).`]
    ] }
  ] }
};
})();
