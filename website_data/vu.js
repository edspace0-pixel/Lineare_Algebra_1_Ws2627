/* Vortragsübungen. Pro Termin:
     n, datum, themen[], stoff[] (Themen-IDs aus stoff.js), vorab? (Definitionen, die das Blatt voranstellt),
     aufgaben[]:  { id, nr, t, auf, idee, teile:[{ k, auf, b }] | b, merk?, stoff[], rez[] }
   Aufgabentexte sind sinngemäß wiedergegeben; das Original ist auf der Seite verlinkt.
   id-Schema: v<Termin>a<Aufgabe>, z. B. v2a3 = Aufgabe 2.3. Schreibregeln wie in stoff.js. */
(function(){
const r = String.raw;

window.VUE = [
/* ------------------------------------------------ VÜ 1 ------------------------------------------------ */
{ n:1, datum:"22.10.2026", themen:["Symmetrische Differenz", "Abzählen", "Cantors Diagonalargument"], stoff:["A2","A3"],
  aufgaben:[
  { id:"v1a1", nr:"1.1", t:r`Rechenregeln der symmetrischen Differenz`, stoff:["A2"], rez:["mengen"],
    auf:r`Für \(A,B\subseteq X\) ist \(A\triangle B:=(A\setminus B)\cup(B\setminus A)\). Zeige die drei Regeln für beliebige \(A,B,C\subseteq X\).`,
    idee:r`\(x\in A\triangle B\) heißt: \(x\) liegt in <b>genau einer</b> der beiden Mengen. Mit diesem Satz im Kopf wird alles zum Abzählen.`,
    teile:[
      { k:"(a)", auf:r`\(A\triangle A=\emptyset\) und \(A\triangle\emptyset=A\)`,
        b:r`\(A\triangle A=(A\setminus A)\cup(A\setminus A)=\emptyset\). \(\ A\triangle\emptyset=(A\setminus\emptyset)\cup(\emptyset\setminus A)=A\cup\emptyset=A\).` },
      { k:"(b)", auf:r`\(A\triangle B=(A\cup B)\setminus(A\cap B)\)`,
        b:r`\(x\in A\triangle B\) \(\Leftrightarrow\) (\(x\in A\) und \(x\notin B\)) oder (\(x\in B\) und \(x\notin A\)) \(\Leftrightarrow\) \(x\) liegt in mindestens einer, aber nicht in beiden Mengen \(\Leftrightarrow\) \(x\in A\cup B\) und \(x\notin A\cap B\).` },
      { k:"(c)", auf:r`\((A\triangle B)\triangle C=A\triangle(B\triangle C)\)`,
        b:r`<p><b>Behauptung:</b> \(x\in(A\triangle B)\triangle C\) \(\Leftrightarrow\) \(x\) liegt in einer <b>ungeraden</b> Anzahl der Mengen \(A,B,C\).</p>
          <p>Sei \(k\) die Anzahl der Mengen unter \(A,B\), die \(x\) enthalten.<br>
          Fall \(x\notin C\): \(x\in(A\triangle B)\triangle C\Leftrightarrow x\in A\triangle B\Leftrightarrow k=1\) — insgesamt eine Menge.<br>
          Fall \(x\in C\): \(x\in(A\triangle B)\triangle C\Leftrightarrow x\notin A\triangle B\Leftrightarrow k\in\{0,2\}\) — insgesamt eine oder drei Mengen.</p>
          <p>Die Beschreibung „ungerade Anzahl“ hängt nicht von der Reihenfolge von \(A,B,C\) ab. Da \(\triangle\) außerdem kommutativ ist, gilt sie genauso für \(A\triangle(B\triangle C)=(B\triangle C)\triangle A\). Beide Seiten haben also dieselben Elemente.</p>` }
    ],
    merk:r`Damit ist \((\Pot(X),\triangle)\) eine abelsche Gruppe: neutral ist \(\emptyset\), jede Menge ist ihr eigenes Inverses.` },

  { id:"v1a2", nr:"1.2", t:r`Unendliche Mengen verhalten sich anders als endliche`, stoff:["A3"], rez:["injsurj"],
    auf:r`(a) Gibt es eine injektive, nicht surjektive Abbildung \(\N\to\N\)? (b) Gibt es eine Bijektion \(\N\to\Z\)?`,
    idee:r`Bei endlichen Mengen gleicher Größe wäre (a) unmöglich. Bei \(\N\) kann man „alle um eins weiterschieben“.`,
    teile:[
      { k:"(a)", auf:r`injektiv, aber nicht surjektiv`,
        b:r`Ja: \(f(n)=n+1\). Injektiv, denn aus \(n+1=m+1\) folgt \(n=m\). Nicht surjektiv, denn \(0\) wird nicht getroffen.` },
      { k:"(b)", auf:r`Bijektion \(\N\to\Z\)`,
        b:r`Ja — abwechselnd nach rechts und links zählen: \(0,-1,1,-2,2,\dots\)
          \[f(n)=\begin{cases}\tfrac n2&n\text{ gerade}\\[2pt]-\tfrac{n+1}2&n\text{ ungerade}\end{cases}\]
          Umkehrabbildung: \(k\mapsto2k\) für \(k\ge0\) und \(k\mapsto-2k-1\) für \(k < 0\). Wer eine Umkehrabbildung hat, ist bijektiv.` }
    ] },

  { id:"v1a3", nr:"1.3", t:r`Cantor: Die Potenzmenge ist immer echt größer`, stoff:["A3","A2"], rez:["injsurj"],
    auf:r`Sei \(f:X\to\Pot(X)\) eine beliebige Abbildung. (a) Gib eine Teilmenge \(A\subseteq X\) an, die nicht im Bild von \(f\) liegt. (b) Folgere: Es gibt keine Bijektion \(\N\to\Pot(\N)\).`,
    idee:r`Jedes \(x\) bekommt eine Menge \(f(x)\) zugeordnet. Sammle alle \(x\), die <i>nicht</i> in ihrer eigenen Menge liegen — diese Sammlung widerspricht jedem \(f(y)\) genau an der Stelle \(y\).`,
    teile:[
      { k:"(a)", auf:r`\(f\) ist nicht surjektiv.`,
        b:r`<p>Setze \(A:=\{x\in X\mid x\notin f(x)\}\). Angenommen, es gäbe \(y\in X\) mit \(f(y)=A\).</p>
          <ul><li>Wäre \(y\in A\), so nach Definition von \(A\): \(y\notin f(y)=A\). Widerspruch.</li>
          <li>Wäre \(y\notin A\), so \(y\in f(y)=A\). Widerspruch.</li></ul>
          <p>Also gibt es kein solches \(y\): \(A\) liegt nicht im Bild.</p>` },
      { k:"(b)", auf:r`Keine Bijektion \(\N\to\Pot(\N)\).`,
        b:r`Eine Bijektion wäre insbesondere surjektiv; nach (a) mit \(X=\N\) gibt es keine surjektive Abbildung \(\N\to\Pot(\N)\).` }
    ],
    merk:r`\(\N\), \(\Z\), \(\Q\) lassen sich abzählen, \(\Pot(\N)\) nicht: Es gibt verschieden große Unendlichkeiten.` }
  ] },

/* ------------------------------------------------ VÜ 2 ------------------------------------------------ */
{ n:2, datum:"29.10.2026", themen:["Rechnen modulo n", "Restklassen", "Der Körper mit p Elementen"], stoff:["B3","A5","B2"],
  vorab:r`<b>Vorab auf dem Blatt:</b> \(b\mid a\) („\(b\) teilt \(a\)“) heißt \(a=bk\) für ein \(k\in\Z\). \(a\equiv b\pmod n\) heißt \(n\mid a-b\) (gleicher Rest bei Division durch \(n\)). Ohne Beweis benutzt wird das <b>Lemma von Bézout</b>: Zu \(a,b\in\Z\) gibt es \(c,d\in\Z\) mit \(ac+bd=\ggT(a,b)\).`,
  aufgaben:[
  { id:"v2a1", nr:"2.1", t:r`Kongruenzen vertragen sich mit \(+\) und \(\cdot\); \(\Z_n\) ist eine Gruppe`, stoff:["B3","A5","B1"], rez:["modp","wohldef","gruppe"],
    auf:r`Sei \(n\ge2\). Die Restklasse von \(a\) ist \(\overline a=\{m\in\Z\mid m\equiv a\pmod n\}\), und \(\Z_n=\{\overline0,\overline1,\dots,\overline{n-1}\}\).`,
    idee:r`Alles hängt an (a): Man darf in Summen und Produkten jede Zahl durch eine kongruente ersetzen. Genau das bedeutet „wohldefiniert“.`,
    teile:[
      { k:"(a)", auf:r`Aus \(a\equiv a'\) und \(b\equiv b'\pmod n\) folgt \(a+b\equiv a'+b'\) und \(ab\equiv a'b'\pmod n\).`,
        b:r`Schreibe \(a-a'=kn\), \(b-b'=ln\). Dann
          \[(a+b)-(a'+b')=(k+l)\,n,\qquad ab-a'b'=a(b-b')+(a-a')b'=(al+kb')\,n.\]
          Beide Differenzen sind durch \(n\) teilbar.` },
      { k:"(b)", auf:r`\(17\cdot8\equiv12\cdot13\pmod5\)`,
        b:r`Erst reduzieren, dann rechnen: \(17\equiv2\), \(8\equiv3\), also \(17\cdot8\equiv6\equiv1\). Ebenso \(12\equiv2\), \(13\equiv3\), also \(12\cdot13\equiv6\equiv1\). (Probe: \(136=27\cdot5+1\), \(156=31\cdot5+1\).)` },
      { k:"(c)", auf:r`\(\overline a+\overline b:=\overline{a+b}\) und \(\overline a\cdot\overline b:=\overline{ab}\) sind wohldefiniert.`,
        b:r`Zu zeigen: Das Ergebnis hängt nicht davon ab, welche Vertreter man wählt. Sei \(\overline a=\overline{a'}\) und \(\overline b=\overline{b'}\), also \(a\equiv a'\) und \(b\equiv b'\). Nach (a) ist \(a+b\equiv a'+b'\) und \(ab\equiv a'b'\), das heißt \(\overline{a+b}=\overline{a'+b'}\) und \(\overline{ab}=\overline{a'b'}\).` },
      { k:"(d)", auf:r`\((\Z_n,+)\) ist eine Gruppe.`,
        b:r`Die Rechenregeln werden von \(\Z\) geerbt, weil man mit Vertretern rechnet.<br>
          <b>Assoziativ:</b> \((\overline a+\overline b)+\overline c=\overline{(a+b)+c}=\overline{a+(b+c)}=\overline a+(\overline b+\overline c)\).<br>
          <b>Neutral:</b> \(\overline0\), denn \(\overline a+\overline0=\overline a\).<br>
          <b>Invers:</b> \(\overline{-a}=\overline{n-a}\), denn \(\overline a+\overline{-a}=\overline0\).<br>
          (Kommutativ ist sie auch.)` }
    ],
    merk:r`Wohldefiniertheit ist immer dann ein Thema, wenn man mit Klassen rechnet und dafür Vertreter auswählt.` },

  { id:"v2a2", nr:"2.2", t:r`Körper haben keine Nullteiler — \(\Z_6\) ist kein Körper`, stoff:["B2","B3"], rez:["modp"],
    auf:r`(a) In einem Körper \(K\) gilt \(ab=0\Leftrightarrow a=0\) oder \(b=0\). (b) \(\Z_6\) ist kein Körper.`,
    idee:r`Ein Element \(\neq0\) kann man in einem Körper „wegdividieren“. In \(\Z_6\) scheitert das an \(2\cdot3=6\).`,
    teile:[
      { k:"(a)", auf:r`Nullteilerfreiheit`,
        b:r`<p><b>„\(\Leftarrow\)“:</b> \(0\cdot b=(0+0)\cdot b=0\cdot b+0\cdot b\); Abziehen von \(0\cdot b\) gibt \(0\cdot b=0\).</p>
          <p><b>„\(\Rightarrow\)“:</b> Sei \(ab=0\) und \(a\neq0\). Dann \(b=a^{-1}(ab)=a^{-1}\cdot0=0\).</p>` },
      { k:"(b)", auf:r`\(\Z_6\) ist kein Körper.`,
        b:r`\(\overline2\cdot\overline3=\overline6=\overline0\), obwohl \(\overline2\neq\overline0\) und \(\overline3\neq\overline0\). Das widerspricht (a).` }
    ],
    merk:r`\(\Z_n\) hat Nullteiler, sobald \(n=k\cdot l\) zerlegbar ist. Körper kann \(\Z_n\) also höchstens für Primzahlen sein.` },

  { id:"v2a3", nr:"2.3", t:r`Inverse modulo \(p\): \(\Z_p\) ist ein Körper`, stoff:["B3","B2"], rez:["modp"],
    auf:r`Sei \(p\) eine Primzahl. (a) Zu jedem \(a\not\equiv0\pmod p\) gibt es \(b\in\Z\) mit \(ab\equiv1\pmod p\). (b) \(\Z_p\) ist ein Körper.`,
    idee:r`Bézout liefert \(ac+pd=1\). Modulo \(p\) verschwindet der Summand \(pd\) — übrig bleibt \(ac\equiv1\).`,
    teile:[
      { k:"(a)", auf:r`Existenz des Inversen`,
        b:r`Die einzigen positiven Teiler von \(p\) sind \(1\) und \(p\), und \(p\) teilt \(a\) nicht. Also \(\ggT(a,p)=1\). Nach Bézout gibt es \(c,d\in\Z\) mit \(ac+pd=1\), also \(ac-1=-pd\) und damit \(ac\equiv1\pmod p\). Setze \(b:=c\).` },
      { k:"(b)", auf:r`\(\Z_p\) ist ein Körper.`,
        b:r`\((\Z_p,+)\) ist eine abelsche Gruppe (Aufgabe 2.1). Die Multiplikation ist wohldefiniert; assoziativ, kommutativ und distributiv ist sie, weil diese Regeln in \(\Z\) gelten und mit Vertretern gerechnet wird. \(\overline1\) ist neutral und \(\overline1\neq\overline0\) wegen \(p > 1\). Zu \(\overline a\neq\overline0\) ist nach (a) \(\overline b\) invers.` }
    ],
    merk:r`In der Vorlesung heißt dieser Körper \(\F_p\). Beispiel in \(\F_7\): \(3^{-1}=5\), denn \(3\cdot5=15\equiv1\).` }
  ] },

/* ------------------------------------------------ VÜ 3 ------------------------------------------------ */
{ n:3, datum:"05.11.2026", themen:["Untervektorräume des ℝ²", "Vereinigung von Unterräumen"], stoff:["C2","C3"],
  aufgaben:[
  { id:"v3a1", nr:"3.1", t:r`Eine Parabel ist kein Unterraum; alle Unterräume der Ebene`, stoff:["C2","C5"], rez:["uvr"],
    auf:r`(a) Nenne zwei Gründe, warum \(A=\{(x,y)\in\R^2\mid y=x^2\}\) kein Untervektorraum ist. (b) Die Untervektorräume von \(\R^2\) sind genau \(\{0\}\), die Ursprungsgeraden \(\R v\) und \(\R^2\).`,
    idee:r`Unterräume sind „gerade“ und gehen durch \(0\). Für (b): Sobald ein Unterraum zwei Vektoren in verschiedene Richtungen enthält, enthält er schon die ganze Ebene.`,
    teile:[
      { k:"(a)", auf:r`Zwei Gründe gegen die Parabel`,
        b:r`\((1,1)\in A\), aber \(2\cdot(1,1)=(2,2)\notin A\) (\(2\neq4\)): nicht abgeschlossen unter Vielfachen. Und \((1,1)+(-1,1)=(0,2)\notin A\): nicht abgeschlossen unter Summen. (Der Nullvektor liegt in \(A\) — dieser Schnelltest schlägt hier nicht an.)` },
      { k:"(b)", auf:r`Klassifikation der Unterräume von \(\R^2\)`,
        b:r`<p><b>Das sind Unterräume:</b> \(\{0\}\) und \(\R^2\) sowieso; für \(\R v\): \(0=0v\), \(\alpha v+\beta v=(\alpha+\beta)v\), \(\lambda(\alpha v)=(\lambda\alpha)v\).</p>
          <p><b>Es gibt keine anderen:</b> Sei \(U\le\R^2\). Ist \(U=\{0\}\), fertig. Sonst wähle \(v\in U\) mit \(v\neq0\); dann \(\R v\subseteq U\). Ist \(U=\R v\), fertig. Sonst gibt es \(w\in U\setminus\R v\). Dann sind \(v,w\) linear unabhängig, bilden also eine Basis von \(\R^2\), und \(\R^2=\lh{v,w}\subseteq U\).</p>
          <p><i>Ohne Dimensionsbegriff:</i> Für \(v=(a,b)\), \(w=(c,d)\) nicht parallel ist \(ad-bc\neq0\), und \((x,y)=\alpha v+\beta w\) mit \(\alpha=\frac{xd-yc}{ad-bc}\), \(\beta=\frac{ya-xb}{ad-bc}\).</p>` }
    ],
    merk:r`Im \(\R^3\) genauso: \(\{0\}\), Ursprungsgeraden, Ursprungsebenen, \(\R^3\) — sortiert nach Dimension 0, 1, 2, 3.` },

  { id:"v3a2", nr:"3.2", t:r`Wann ist die Vereinigung zweier Unterräume ein Unterraum?`, stoff:["C2","C6"], rez:["uvr"],
    auf:r`(a) Zwei Unterräume \(U_1,U_2\le\R^2\) angeben, deren Vereinigung kein Unterraum ist. (b) Allgemein: \(U_1\cup U_2\) ist genau dann ein Unterraum, wenn \(U_1\subseteq U_2\) oder \(U_2\subseteq U_1\).`,
    idee:r`Nimm je einen Vektor, der nur in einem der beiden liegt. Ihre Summe passt in keinen von beiden.`,
    teile:[
      { k:"(a)", auf:r`Beispiel`,
        b:r`\(U_1\) die \(x\)-Achse, \(U_2\) die \(y\)-Achse: \((1,0)+(0,1)=(1,1)\) liegt auf keiner Achse.` },
      { k:"(b)", auf:r`Beweis der Äquivalenz`,
        b:r`<p><b>„\(\Leftarrow\)“:</b> Dann ist \(U_1\cup U_2\) gleich dem größeren der beiden, also ein Unterraum.</p>
          <p><b>„\(\Rightarrow\)“:</b> Sei \(U_1\cup U_2\) ein Unterraum. Angenommen, weder \(U_1\subseteq U_2\) noch \(U_2\subseteq U_1\). Wähle \(u_1\in U_1\setminus U_2\) und \(u_2\in U_2\setminus U_1\). Dann liegt \(u_1+u_2\) in \(U_1\cup U_2\).<br>
          Liegt es in \(U_1\), so auch \(u_2=(u_1+u_2)-u_1\in U_1\). Widerspruch.<br>
          Liegt es in \(U_2\), so auch \(u_1=(u_1+u_2)-u_2\in U_2\). Widerspruch.</p>` }
    ],
    merk:r`Der richtige Ersatz für die Vereinigung ist die Summe \(U_1+U_2=\lh{U_1\cup U_2}\).` }
  ] },

/* ------------------------------------------------ VÜ 4 ------------------------------------------------ */
{ n:4, datum:"12.11.2026", themen:["Paarweise unabhängig", "Basen zählen über endlichen Körpern"], stoff:["C4","C5","B3"],
  aufgaben:[
  { id:"v4a1", nr:"4.1", t:r`Unendlich viele Vektoren, je zwei linear unabhängig`, stoff:["C4"], rez:["linunabh"],
    auf:r`Gib eine unendliche Teilmenge \(M\subseteq\R^2\) an, sodass je zwei verschiedene Elemente von \(M\) linear unabhängig sind.`,
    idee:r`Zwei Vektoren im \(\R^2\) sind genau dann unabhängig, wenn sie in verschiedene Richtungen zeigen. Also: aus jeder von unendlich vielen Ursprungsgeraden einen Vektor nehmen.`,
    b:r`\(M=\{(1,t)\mid t\in\R\}\). Für \(s\neq t\) sei \(\alpha(1,s)+\beta(1,t)=0\). Dann \(\alpha+\beta=0\) und \(\alpha s+\beta t=0\); Einsetzen von \(\beta=-\alpha\) gibt \(\alpha(s-t)=0\), also \(\alpha=0\) und \(\beta=0\).`,
    merk:r`Paarweise unabhängig ist viel schwächer als unabhängig: Je <i>drei</i> Vektoren aus \(M\) sind abhängig, weil \(\dim\R^2=2\).` },

  { id:"v4a2", nr:"4.2", t:r`Wie viele Vektoren und wie viele Basen hat \(\F_q^n\)?`, stoff:["C5","B3","C4"], rez:["basis","modp"],
    auf:r`Sei \(\F_q\) ein Körper mit \(q\) Elementen und \(V\) ein \(\F_q\)-Vektorraum der Dimension \(n\). (a) Wie viele Elemente hat \(V\)? (b) Wie viele Teilmengen von \(V\) sind Basen?`,
    idee:r`Eine Basis baut man Vektor für Vektor: Der nächste darf nur nicht in der Hülle der bisherigen liegen — und die hat \(q^k\) Elemente.`,
    teile:[
      { k:"(a)", auf:r`Anzahl der Elemente`,
        b:r`Wähle eine Basis \(v_1,\dots,v_n\). Jeder Vektor hat genau eine Darstellung \(\alpha_1v_1+\dots+\alpha_nv_n\) mit \(\alpha_i\in\F_q\). Für jeden Koeffizienten gibt es \(q\) Möglichkeiten: \(|V|=q^n\).` },
      { k:"(b)", auf:r`Anzahl der Basen`,
        b:r`<p><b>Geordnete Basen zählen:</b> \(v_1\neq0\): \(q^n-1\) Möglichkeiten. \(v_2\notin\lh{v_1}\): \(q^n-q\). Allgemein \(v_{k+1}\notin\lh{v_1,\dots,v_k}\), und diese Hülle hat nach (a) \(q^k\) Elemente: \(q^n-q^k\) Möglichkeiten. Nach \(n\) Schritten hat man \(n\) unabhängige Vektoren im \(n\)-dimensionalen Raum, also eine Basis:
          \[(q^n-1)(q^n-q)(q^n-q^2)\cdots(q^n-q^{n-1}).\]</p>
          <p><b>Als Mengen:</b> Jede Basis kommt in \(n!\) Reihenfolgen vor, also
          \[\frac{(q^n-1)(q^n-q)\cdots(q^n-q^{n-1})}{n!}.\]</p>
          <p>Probe \(q=2,n=2\): \(\frac{3\cdot2}2=3\) — nämlich \(\{10,01\},\{10,11\},\{01,11\}\).</p>` }
    ],
    merk:r`Das Zählprinzip „nächster Vektor außerhalb der bisherigen Hülle“ beantwortet auch, wie viele Unterräume \(\F_q^n\) hat (Zusatzaufgabe 4.8).` }
  ] },

/* ------------------------------------------------ VÜ 5 ------------------------------------------------ */
{ n:5, datum:"19.11.2026", themen:["Standardskalarprodukt", "Orthogonales Komplement", "Direkte Summe"], stoff:["C6","C5","C2"],
  vorab:r`<b>Vorab auf dem Blatt:</b> Das Standardskalarprodukt auf \(\R^n\) ist \(\langle x,y\rangle:=\sum_{i=1}^nx_iy_i\). Zwei Vektoren heißen orthogonal, wenn \(\langle x,y\rangle=0\). Für \(y\in\R^n\) ist \(y^\perp:=\{x\in\R^n\mid\langle x,y\rangle=0\}\).`,
  aufgaben:[
  { id:"v5a1", nr:"5.1", t:r`Das Standardskalarprodukt: bilinear, symmetrisch, positiv definit`, stoff:["D1"], rez:["linear"],
    auf:r`Zeige die drei Eigenschaften von \(\langle x,y\rangle=\sum x_iy_i\).`,
    idee:r`Alles folgt aus den Rechenregeln in \(\R\), Summand für Summand.`,
    teile:[
      { k:"(a)", auf:r`bilinear`,
        b:r`\(\langle\alpha x+\beta y,z\rangle=\sum(\alpha x_i+\beta y_i)z_i=\alpha\sum x_iz_i+\beta\sum y_iz_i=\alpha\langle x,z\rangle+\beta\langle y,z\rangle\). Im zweiten Argument genauso (oder über die Symmetrie aus (b)).` },
      { k:"(b)", auf:r`symmetrisch`, b:r`\(x_iy_i=y_ix_i\) für jedes \(i\), also \(\langle x,y\rangle=\langle y,x\rangle\).` },
      { k:"(c)", auf:r`positiv definit`,
        b:r`\(\langle x,x\rangle=\sum x_i^2\ge0\). Eine Summe nichtnegativer reeller Zahlen ist genau dann \(0\), wenn jeder Summand \(0\) ist — also genau für \(x=0\).` }
    ],
    merk:r`„Bilinear“ heißt: linear in jedem Argument, wenn man das andere festhält. Insbesondere ist \(x\mapsto\langle x,y\rangle\) eine Linearform.` },

  { id:"v5a2", nr:"5.2", t:r`Das orthogonale Komplement einer Geraden`, stoff:["C6","C5","C2"], rez:["uvr","basis","dimformel"],
    auf:r`Für \(y\in\R^n\) sei \(y^\perp=\{x\mid\langle x,y\rangle=0\}\).`,
    idee:r`\(y^\perp\) ist die Lösungsmenge <b>einer</b> linearen Gleichung — eine Bedingung kostet eine Dimension. Zusammen mit der Geraden \(\R y\) füllt sie den ganzen Raum.`,
    teile:[
      { k:"(a)", auf:r`Für \(y=(1,1)\in\R^2\) ist \(y^\perp=\R\,(1,-1)\).`,
        b:r`\(x\in y^\perp\Leftrightarrow x_1+x_2=0\Leftrightarrow x=(x_1,-x_1)=x_1(1,-1)\).` },
      { k:"(b)", auf:r`\(y^\perp\) ist ein Untervektorraum.`,
        b:r`\(\langle0,y\rangle=0\). Für \(x,x'\in y^\perp\), \(\lambda\in\R\): \(\langle x+x',y\rangle=0+0=0\) und \(\langle\lambda x,y\rangle=\lambda\cdot0=0\) (Bilinearität).` },
      { k:"(c)", auf:r`Für \(y\neq0\) ist \(\dim y^\perp=n-1\).`,
        b:r`<p>Ohne Einschränkung \(y_n\neq0\) (sonst Koordinaten umnummerieren). Setze \(b_i:=e_i-\frac{y_i}{y_n}e_n\) für \(i=1,\dots,n-1\).</p>
          <p><b>In \(y^\perp\):</b> \(\langle b_i,y\rangle=y_i-\frac{y_i}{y_n}y_n=0\).<br>
          <b>Unabhängig:</b> \(\sum\alpha_ib_i\) hat die ersten \(n-1\) Komponenten \(\alpha_1,\dots,\alpha_{n-1}\); ist die Summe \(0\), sind alle \(\alpha_i=0\).<br>
          <b>Erzeugend:</b> Für \(x\in y^\perp\) ist \(x_n=-\frac1{y_n}\sum_{i < n}x_iy_i\), und das ist genau die letzte Komponente von \(\sum_{i < n}x_ib_i\). Also \(x=\sum_{i < n}x_ib_i\).</p>` },
      { k:"(d)", auf:r`\(\R^n=\R y\oplus y^\perp\)`,
        b:r`<p>Für \(y=0\): \(\R y=\{0\}\) und \(y^\perp=\R^n\).</p>
          <p>Für \(y\neq0\): <b>Schnitt.</b> Ist \(\alpha y\in y^\perp\), so \(\alpha\langle y,y\rangle=0\); wegen \(\langle y,y\rangle > 0\) folgt \(\alpha=0\). Also \(\R y\cap y^\perp=\{0\}\).<br>
          <b>Summe.</b> Dimensionsformel: \(\dim(\R y+y^\perp)=1+(n-1)-0=n\), also \(\R y+y^\perp=\R^n\).</p>
          <p>Die Zerlegung ausdrücklich: \(x=\frac{\langle x,y\rangle}{\langle y,y\rangle}\,y+\Big(x-\frac{\langle x,y\rangle}{\langle y,y\rangle}\,y\Big)\).</p>` }
    ],
    merk:r`\(y^\perp\) ist der Kern der Linearform \(x\mapsto\langle x,y\rangle\) — mit der Dimensionsformel für lineare Abbildungen folgt \(\dim y^\perp=n-1\) später in einer Zeile.` }
  ] },

/* ------------------------------------------------ VÜ 6 ------------------------------------------------ */
{ n:6, datum:"03.12.2026", themen:["Lineare Abbildungen ℝ→ℝ", "Projektionen (idempotent)", "Affine Unterräume"], stoff:["D1","D2","D3"],
  vorab:r`<b>Vorab auf dem Blatt:</b> Ein Endomorphismus \(f:V\to V\) heißt <b>idempotent</b>, wenn \(f\circ f=f\). Eine Teilmenge \(A\subseteq V\) heißt <b>affiner Unterraum</b>, wenn \(A=\emptyset\) oder \(A=a+U\) für ein \(a\in V\) und einen Untervektorraum \(U\le V\).`,
  aufgaben:[
  { id:"v6a1", nr:"6.1", t:r`Alle linearen Abbildungen \(\R\to\R\)`, stoff:["D1"], rez:["linear"],
    auf:r`Bestimme alle \(\R\)-linearen Abbildungen \(\R\to\R\).`,
    idee:r`\(1\) ist eine Basis von \(\R\). Eine lineare Abbildung ist durch das Bild der Basis festgelegt — hier durch die eine Zahl \(f(1)\).`,
    b:r`<p>Sei \(f\) linear und \(c:=f(1)\). Dann \(f(x)=f(x\cdot1)=x\cdot f(1)=cx\) für alle \(x\).</p>
      <p>Umgekehrt ist jedes \(x\mapsto cx\) linear: \(c(\alpha x+y)=\alpha\,cx+cy\).</p>
      <p>Also genau die Abbildungen \(x\mapsto cx\) mit \(c\in\R\).</p>`,
    merk:r`\(x\mapsto ax+b\) mit \(b\neq0\) heißt in der Schule „linear“, ist hier aber nur <i>affin</i>: Eine lineare Abbildung schickt \(0\) auf \(0\).` },

  { id:"v6a2", nr:"6.2", t:r`Idempotente Abbildungen sind Projektionen: \(V=\ker f\oplus\im f\)`, stoff:["D2","C6","D1"], rez:["kernbild","linear"],
    auf:r`(a) \(f:\R^2\to\R^2,\ (\alpha,\beta)\mapsto(\alpha,0)\) ist ein idempotenter Endomorphismus. (b) Für jeden idempotenten Endomorphismus gilt \(V=\ker f\oplus\im f\). (c) Gib einen Endomorphismus \(g\) von \(\R^2\) mit \(\R^2\neq\ker g+\im g\) an.`,
    idee:r`Zerlege \(v=(v-f(v))+f(v)\). Der zweite Teil liegt im Bild; der erste wird von \(f\) getötet, weil zweimal \(f\) dasselbe ist wie einmal.`,
    teile:[
      { k:"(a)", auf:r`Das Beispiel`,
        b:r`Linear: \(f(\lambda(\alpha,\beta)+(\alpha',\beta'))=(\lambda\alpha+\alpha',0)=\lambda(\alpha,0)+(\alpha',0)\). Idempotent: \(f(f(\alpha,\beta))=f(\alpha,0)=(\alpha,0)\).` },
      { k:"(b)", auf:r`\(V=\ker f\oplus\im f\)`,
        b:r`<p><b>Summe:</b> Für \(v\in V\) ist \(v=(v-f(v))+f(v)\). Dabei \(f(v)\in\im f\) und \(f(v-f(v))=f(v)-f(f(v))=f(v)-f(v)=0\), also \(v-f(v)\in\ker f\).</p>
          <p><b>Schnitt:</b> Sei \(v\in\ker f\cap\im f\), etwa \(v=f(w)\). Dann \(0=f(v)=f(f(w))=f(w)=v\).</p>` },
      { k:"(c)", auf:r`Gegenbeispiel ohne Idempotenz`,
        b:r`\(g(\alpha,\beta)=(\beta,0)\). Dann \(\ker g=\{(\alpha,0)\}=\im g\) — Kern und Bild sind dieselbe Gerade, ihre Summe ist nur die \(x\)-Achse. (Hier ist \(g\circ g=0\neq g\).)` }
    ],
    merk:r`Die Dimensionsformel sagt nur \(\dim\ker g+\dim\im g=\dim V\). Dass Kern und Bild sich zu \(V\) <i>ergänzen</i>, ist eine zusätzliche Eigenschaft — bei Projektionen erfüllt.` },

  { id:"v6a3", nr:"6.3", t:r`Die Richtung eines affinen Unterraums ist eindeutig`, stoff:["D3"],
    auf:r`Sei \(A=a+U\) ein nichtleerer affiner Unterraum. Zeige: \(U\) ist durch \(A\) eindeutig bestimmt.`,
    idee:r`Den Aufpunkt \(a\) kann man verschieben, die Richtung nicht. \(U\) lässt sich allein aus \(A\) ablesen: als Menge aller Differenzen.`,
    b:r`<p><b>Behauptung:</b> \(U=\{x-y\mid x,y\in A\}\).</p>
      <p>„\(\supseteq\)“: Für \(x=a+u\), \(y=a+u'\) ist \(x-y=u-u'\in U\).<br>
      „\(\subseteq\)“: Für \(u\in U\) ist \(u=(a+u)-a\), und beide liegen in \(A\) (\(a=a+0\)).</p>
      <p>Die rechte Seite hängt nur von der Menge \(A\) ab. Ist also \(A=a+U=a'+U'\), so \(U=\{x-y\mid x,y\in A\}=U'\).</p>`,
    merk:r`Als Aufpunkt taugt dagegen jeder Punkt von \(A\): \(a+U=a'+U\Leftrightarrow a-a'\in U\).` }
  ] },

/* ------------------------------------------------ VÜ 7 ------------------------------------------------ */
{ n:7, datum:"10.12.2026", themen:["Affine Unterräume als Fasern", "Erster Isomorphiesatz", "Dimensionsformel"], stoff:["D3","D4","C6"],
  vorab:r`<b>Vorab auf dem Blatt:</b> Eine <b>affine Kombination</b> von \(v_0,\dots,v_r\) ist eine Linearkombination \(\alpha_0v_0+\dots+\alpha_rv_r\) mit \(\alpha_0+\dots+\alpha_r=1\). Für \(f:V\to W\) linear und \(w\in W\) heißt \(f^{-1}(\{w\})=\{v\in V\mid f(v)=w\}\) die <b>Faser</b> von \(f\) über \(w\).`,
  aufgaben:[
  { id:"v7a1", nr:"7.1", t:r`Drei Beschreibungen affiner Unterräume`, stoff:["D3","D2"], rez:["kernbild"],
    auf:r`Für \(A\subseteq V\) sind äquivalent: (i) \(A\) ist ein affiner Unterraum. (ii) \(A\) ist eine Faser einer linearen Abbildung \(f:V\to W\). (iii) \(A\) ist unter affinen Kombinationen abgeschlossen.`,
    idee:r`Ringschluss. Die passende Abbildung für (i)⇒(ii) ist die Projektion \(V\to V/U\): Ihre Fasern sind genau die Nebenklassen \(a+U\).`,
    teile:[
      { k:"(i)⇒(ii)", auf:r`affiner Unterraum \(\Rightarrow\) Faser`,
        b:r`Ist \(A=\emptyset\): Nimm die Nullabbildung \(V\to K\); ihre Faser über \(1\) ist leer. Ist \(A=a+U\): Nimm \(\pi:V\to V/U\). Dann \(\pi(v)=\pi(a)\Leftrightarrow v-a\in U\Leftrightarrow v\in a+U\), also \(A=\pi^{-1}(\{\pi(a)\})\).` },
      { k:"(ii)⇒(iii)", auf:r`Faser \(\Rightarrow\) abgeschlossen unter affinen Kombinationen`,
        b:r`Sei \(A=f^{-1}(\{w\})\), \(v_0,\dots,v_r\in A\) und \(\sum\alpha_i=1\). Dann
          \[f\Big(\sum\alpha_iv_i\Big)=\sum\alpha_if(v_i)=\Big(\sum\alpha_i\Big)w=w,\]
          also \(\sum\alpha_iv_i\in A\).` },
      { k:"(iii)⇒(i)", auf:r`abgeschlossen \(\Rightarrow\) affiner Unterraum`,
        b:r`<p>Ist \(A=\emptyset\), fertig. Sonst wähle \(a\in A\) und setze \(U:=\{x-a\mid x\in A\}\); dann ist \(A=a+U\), und zu zeigen bleibt \(U\le V\).</p>
          <p>\(0=a-a\in U\). Für \(u=x-a\), \(u'=x'-a\) in \(U\) und \(\lambda\in K\) ist
          \[a+\lambda u+u'=\lambda x+x'-\lambda a\]
          eine affine Kombination von \(x,x',a\) (Koeffizientensumme \(\lambda+1-\lambda=1\)), liegt also in \(A\). Damit \(\lambda u+u'\in U\).</p>` }
    ],
    merk:r`Lösungsmengen linearer Gleichungssysteme sind Fasern — also affine Unterräume: „spezielle Lösung + Kern“.` },

  { id:"v7a2", nr:"7.2", t:r`Erster Isomorphiesatz und die Dimensionsformel für Summen`, stoff:["D4","D3","C6"], rez:["kernbild","wohldef","dimformel"],
    auf:r`Für \(U_1,U_2\le V\) betrachte \(f:U_1\to(U_1+U_2)/U_2,\ u\mapsto u+U_2\).`,
    idee:r`Kern und Bild von \(f\) bestimmen, dann den Homomorphiesatz anwenden: \(U_1/\ker f\cong\im f\).`,
    teile:[
      { k:"(a)", auf:r`\(f=\pi\circ i\) mit der Inklusion \(i:U_1\to U_1+U_2\) und der Projektion \(\pi:U_1+U_2\to(U_1+U_2)/U_2\).`,
        b:r`\(\pi(i(u))=\pi(u)=u+U_2=f(u)\). Insbesondere ist \(f\) als Komposition linearer Abbildungen linear.` },
      { k:"(b)", auf:r`\(f\) ist surjektiv und \(\ker f=U_1\cap U_2\).`,
        b:r`<b>Surjektiv:</b> Ein Element des Quotienten ist \((u_1+u_2)+U_2\) mit \(u_i\in U_i\). Wegen \(u_2\in U_2\) ist das gleich \(u_1+U_2=f(u_1)\).<br>
          <b>Kern:</b> Für \(u\in U_1\) gilt \(f(u)=0\Leftrightarrow u+U_2=U_2\Leftrightarrow u\in U_2\). Also \(\ker f=U_1\cap U_2\).` },
      { k:"(c)", auf:r`\(U_1/(U_1\cap U_2)\cong(U_1+U_2)/U_2\)`,
        b:r`Nach dem Homomorphiesatz induziert \(f\) einen Isomorphismus \(U_1/\ker f\to\im f\), \(u+\ker f\mapsto f(u)\). Mit (b) ist das
          \[\overline f:U_1/(U_1\cap U_2)\to(U_1+U_2)/U_2,\qquad u+(U_1\cap U_2)\mapsto u+U_2.\]` },
      { k:"(d)", auf:r`\(\dim(U_1+U_2)=\dim U_1+\dim U_2-\dim(U_1\cap U_2)\)`,
        b:r`Isomorphe Räume haben dieselbe Dimension, und \(\dim(V/U)=\dim V-\dim U\). Aus (c):
          \[\dim U_1-\dim(U_1\cap U_2)=\dim(U_1+U_2)-\dim U_2.\]
          Umstellen gibt die Formel.` }
    ],
    merk:r`So wird die Dimensionsformel für Summen zu einer Folgerung aus dem Homomorphiesatz — ganz ohne Basen zu ergänzen.` }
  ] }
];
})();
