/* Übungsblätter. Pro Blatt:
     n, themen[], abgabe ("" = freiwillig), stoff[] (Themen-IDs aus stoff.js),
     haus[]     ausgearbeitete Hausaufgaben (zulassungsrelevant):  { id, nr, t, p, auf, idee, teile:[{ k, auf, b, merk? }], merk?, stoff[], rez[] }
     bonus      optional eine Bonusaufgabe im selben Format
     praesenz[] / zusatz[]   Kurzform:  { nr, t, h }  (h = Ansatz und Ergebnis)
   Aufgabentexte sind sinngemäß wiedergegeben; das Original ist auf der Seite verlinkt.
   id-Schema: h<Blatt>a<Aufgabe>, z. B. h3a4 = Aufgabe 3.4. Schreibregeln wie in stoff.js. */
(function(){
const r = String.raw;

window.UEB = [
/* ------------------------------------------------ Blatt 0 ------------------------------------------------ */
{ n:0, themen:["Aussagenlogik", "Quantoren"], abgabe:"", stoff:["A1"],
  lead:r`Freiwilliges Blatt zum Üben der Notation — keine Abgabe, keine Punkte. Alle Aufgaben mit Ergebnis zum Vergleichen.`,
  praesenz:[
    { nr:"0.1", t:r`Wahrheitswerte von Verknüpfungen`,
      h:r`\(A\) wahr, \(B\) falsch, \(C\) wahr. Damit: (i) f · (ii) w · (iii) w · (iv) f · (v) w (falsche Voraussetzung) · (vi) f · (vii) w · (viii) f · (ix) w.` },
    { nr:"0.2", t:r`Wahrheitstabellen aufstellen`,
      h:r`(i) und (ii) sind genau dann wahr, wenn \(A\) falsch und \(B\) wahr ist. (iii) genau dann, wenn \(A\) und \(B\) wahr sind. (iv) ist immer wahr. \(A\Rightarrow B\) und \(B\Rightarrow A\) sind <b>nicht</b> äquivalent: Sie unterscheiden sich, wenn genau eine der beiden Aussagen wahr ist.` },
    { nr:"0.3", t:r`Umkehrung und Kontraposition formulieren`,
      h:r`Die Kontraposition ist stets so wahr wie das Original. (i) wahr; Umkehrung falsch (\(3\)). (ii) falsch (\(x=-2\)); Umkehrung wahr. (iii) wahr; Umkehrung falsch (surjektiv, aber nicht injektiv). (iv) wahr; Umkehrung falsch (\(x=1\)).` },
    { nr:"0.4", t:r`Quantorenaussagen: wahr oder falsch?`,
      h:r`(i) w · (ii) f · (iii) w (\(y=-x\)) · (iv) f (ein \(x\) kann nicht zu jedem \(y\) passen) · (v) w (\(y=x^2+1\)) · (vi) f · (vii) f (für \(x=0\) gibt es kein \(y\)) · (viii) w (\(x=0\)).` },
    { nr:"0.5", t:r`Aussagen verneinen`,
      h:r`(i) \(\exists n\in\N\): \(n\) ungerade. (ii) \(\forall x\in\R: x^2\ge0\). (iii) \(\exists x\ \forall y: x\ge y\). (iv) \(\forall n\ \exists m\neq n: m\ge n\). (v) \(\exists x,y: x+y\neq y+x\). (vi) Kein \(x\) erfüllt \(x^2=9\), oder mindestens zwei verschiedene tun es.` },
    { nr:"0.6", t:r`Drei Türen, zwei Drachen`,
      h:r`Die Zettel an Tür 2 und Tür 3 sagen dasselbe, sind also beide wahr oder beide falsch. Freiheit hinter 1: alle drei wahr — verboten. Freiheit hinter 2: alle drei falsch — verboten. Bleibt <b>Tür 3</b> (Zettel 1 falsch, Zettel 2 und 3 wahr).` }
  ] },

/* ------------------------------------------------ Blatt 1 ------------------------------------------------ */
{ n:1, themen:["Mengen", "Abbildungen"], abgabe:"26.10.2026", stoff:["A2","A3"],
  haus:[
  { id:"h1a5", nr:"1.5", t:r`Urbilder und Bilder vertragen sich mit \(\cup\), \(\cap\), \(\subseteq\)`, p:"3+2+3+2 P", stoff:["A3","A2"], rez:["mengen"],
    auf:r`Sei \(f:X\to Y\) eine Abbildung, \(M_1,M_2\subseteq X\) und \(N_1,N_2\subseteq Y\). Zeige die vier Aussagen.`,
    idee:r`Alles elementweise mit der Übersetzung \(x\in f^{-1}(N)\Leftrightarrow f(x)\in N\). Bei Urbildern sind alle Schritte Äquivalenzen, also genügt eine Kette.`,
    teile:[
      { k:"(a)", auf:r`\(f^{-1}(N_1\cup N_2)=f^{-1}(N_1)\cup f^{-1}(N_2)\)`,
        b:r`Für \(x\in X\) gilt
          \[x\in f^{-1}(N_1\cup N_2)\Leftrightarrow f(x)\in N_1\cup N_2\Leftrightarrow f(x)\in N_1\ \lor\ f(x)\in N_2\]
          \[\Leftrightarrow x\in f^{-1}(N_1)\ \lor\ x\in f^{-1}(N_2)\Leftrightarrow x\in f^{-1}(N_1)\cup f^{-1}(N_2).\]
          Beide Mengen haben dieselben Elemente, sind also gleich.` },
      { k:"(b)", auf:r`\(f^{-1}(N_1\cap N_2)=f^{-1}(N_1)\cap f^{-1}(N_2)\)`,
        b:r`Wörtlich wie (a), mit „und“ statt „oder“:
          \[x\in f^{-1}(N_1\cap N_2)\Leftrightarrow f(x)\in N_1\ \land\ f(x)\in N_2\Leftrightarrow x\in f^{-1}(N_1)\cap f^{-1}(N_2).\]` },
      { k:"(c)", auf:r`\(N_1\subseteq N_2\Rightarrow f^{-1}(N_1)\subseteq f^{-1}(N_2)\)`,
        b:r`Sei \(N_1\subseteq N_2\) und \(x\in f^{-1}(N_1)\). Dann ist \(f(x)\in N_1\subseteq N_2\), also \(x\in f^{-1}(N_2)\).` },
      { k:"(d)", auf:r`\(M_1\subseteq M_2\Rightarrow f(M_1)\subseteq f(M_2)\)`,
        b:r`Sei \(M_1\subseteq M_2\) und \(y\in f(M_1)\). Dann gibt es ein \(x\in M_1\) mit \(f(x)=y\). Wegen \(x\in M_2\) ist \(y=f(x)\in f(M_2)\).` }
    ],
    merk:r`Urbilder vertragen sich mit allen Mengenoperationen. Bilder nur mit \(\cup\) und \(\subseteq\) — beim Schnitt gilt bloß \(f(M_1\cap M_2)\subseteq f(M_1)\cap f(M_2)\).` },

  { id:"h1a6", nr:"1.6", t:r`Einseitige Umkehrung; injektiv und surjektiv an Beispielen`, p:"4+1+1+4 P", stoff:["A3"], rez:["injsurj"],
    auf:r`Gegeben sind Abbildungen \(X\xrightarrow{\ f\ }Y\xrightarrow{\ g\ }X\) mit \(g\circ f=\id_X\).`,
    idee:r`\(g\) macht \(f\) rückgängig. Dann kann \(f\) nichts zusammenwerfen (sonst wüsste \(g\) nicht, wohin zurück), und \(g\) erreicht jedes \(x\).`,
    teile:[
      { k:"(a)", auf:r`Zeige: \(f\) ist injektiv und \(g\) ist surjektiv.`,
        b:r`<p><b>\(f\) injektiv:</b> Sei \(f(x)=f(x')\). Anwenden von \(g\) gibt \(x=g(f(x))=g(f(x'))=x'\).</p>
          <p><b>\(g\) surjektiv:</b> Sei \(x\in X\) beliebig. Dann ist \(y:=f(x)\in Y\) ein Urbild, denn \(g(y)=g(f(x))=x\).</p>` },
      { k:"(b)", auf:r`Eine injektive, nicht surjektive Abbildung \(\R\to\R\) angeben.`,
        b:r`Zum Beispiel \(f(x)=e^x\): streng monoton wachsend, also injektiv; alle Werte sind positiv, also wird \(-1\) nicht getroffen.` },
      { k:"(c)", auf:r`Eine surjektive, nicht injektive Abbildung \(\R\to\R\) angeben.`,
        b:r`Zum Beispiel \(g(x)=x\) für \(x\le0\) und \(g(x)=x-1\) für \(x > 0\). Jedes \(y\le0\) wird von \(x=y\) getroffen, jedes \(y > 0\) von \(x=y+1\): surjektiv. Aber \(g(-\tfrac12)=-\tfrac12=g(\tfrac12)\): nicht injektiv. (Auch \(x\mapsto x^3-x\) funktioniert.)` },
      { k:"(d)", auf:r`\(f_1:\N\to\N,\ n\mapsto n^2\); \(\ f_2:\Z\to\Z,\ k\mapsto k^2\); \(\ f_3:\R_{\ge0}\to\R_{\ge0},\ x\mapsto x^2\); \(\ f_4:\Q\to\Q\) mit \(x\mapsto x+2\) für \(x < -1\), \(x\mapsto-x\) für \(-1\le x\le1\), \(x\mapsto x-2\) für \(x > 1\).`,
        b:r`<p><b>\(f_1\):</b> injektiv (aus \(n^2=m^2\) und \(n,m\ge0\) folgt \(n=m\)), nicht surjektiv (\(2\) ist keine Quadratzahl).</p>
          <p><b>\(f_2\):</b> nicht injektiv (\(f_2(-1)=f_2(1)\)), nicht surjektiv (\(2\) bzw. \(-1\) wird nicht getroffen).</p>
          <p><b>\(f_3\):</b> bijektiv — die Umkehrabbildung ist \(y\mapsto\sqrt y\).</p>
          <p><b>\(f_4\):</b> nicht injektiv, denn \(f_4(-2)=0=f_4(0)\). Surjektiv: Für \(y < 1\) ist \(x=y-2 < -1\) und \(f_4(x)=y\); für \(y\ge1\) ist \(x=y+2 > 1\) und \(f_4(x)=y\).</p>` }
    ],
    merk:r`Aus \(g\circ f=\id\) folgt: der <i>innere</i> Faktor ist injektiv, der <i>äußere</i> surjektiv. Bijektiv ist \(f\) erst, wenn auch \(f\circ g=\id\) gilt.` }
  ],
  praesenz:[
    { nr:"1.1", t:r`Drei Mengen ganzer Zahlen explizit angeben`,
      h:r`\(x-7\) muss ein Teiler von 12 sein: \(A=\{-5,1,3,4,5,6,8,9,10,11,13,19\}\), 12 Elemente. \(B\): alle \(\pm p\) mit \(p\) prim unter 35, 22 Elemente. \(C=\{0,\pm1,\pm2,\pm7,\pm8,\pm9,\pm16,\pm19,\pm26,\pm27,\pm28\}\), 21 Elemente. \(|A\cap B|=6\), \(|A\cup B|=28\), \(A\cap B\cap C=\{19\}\). \(A\) hat \(2^{12}=4096\) Teilmengen, davon 12 mit elf Elementen. Wahr sind nur (i), (iv), (vii).` },
    { nr:"1.2", t:r`Distributivgesetze und Regeln für die Differenz`,
      h:r`Elementweise mit den Regeln für und / oder. (c) und (d) sind die de-morganschen Gesetze: Aus „nicht (in \(B\) oder in \(C\))“ wird „nicht in \(B\) und nicht in \(C\)“.` },
    { nr:"1.3", t:r`Zwei Abbildungen auf injektiv und surjektiv prüfen`,
      h:r`\(f_1(k)=\tfrac12k(k+1)\): nicht injektiv (\(f_1(0)=f_1(-1)=0\)), nicht surjektiv (nur Dreieckszahlen \(0,1,3,6,\dots\); etwa \(2\) fehlt). \(f_2(x)=\sqrt x\): injektiv, nicht surjektiv (keine negativen Werte).` },
    { nr:"1.4", t:r`Bilder von Vereinigung und Schnitt`,
      h:r`(a) elementweise in beide Richtungen. (b) nur „\(\subseteq\)“; Gegenbeispiel zur Gleichheit: \(f(x)=x^2\), \(M_1=\{-1\}\), \(M_2=\{1\}\). Gleichheit gilt, wenn \(f\) injektiv ist.` }
  ],
  zusatz:[
    { nr:"1.7", t:r`Komplement und de-morgansche Gesetze`, h:r`Elementweise; der Kern ist \(\neg(a\lor b)\Leftrightarrow\neg a\land\neg b\).` },
    { nr:"1.8", t:r`Symmetrische Differenz und Schnitt bzw. Vereinigung`,
      h:r`(a) \(\cap\) verteilt sich auf \(\cup\) und auf \(\setminus\). (b) Gegenbeispiel: \(X=A=\{1\}\), \(B=C=\emptyset\): links \(\{1\}\), rechts \(\{1\}\triangle\{1\}=\emptyset\).` },
    { nr:"1.9", t:r`Bijektionen von \(\N\) auf größere Mengen`,
      h:r`Dreimal ja. (a) Division mit Rest: \(k=qn+s\mapsto(q,s+1)\). (b) Diagonal abzählen, oder \((a,b)\mapsto2^a(2b+1)-1\) umkehren. (c) Brüche in einem Schema anordnen, diagonal durchlaufen und Wiederholungen überspringen.` }
  ] },

/* ------------------------------------------------ Blatt 2 ------------------------------------------------ */
{ n:2, themen:["Gruppen", "Induktion", "Komplexe Zahlen"], abgabe:"02.11.2026", stoff:["B1","B2","B4","A4"],
  haus:[
  { id:"h2a3", nr:"2.3", t:r`Die bijektiven Abbildungen einer Menge bilden eine Gruppe`, p:"2+4+4 P", stoff:["B1","A3"], rez:["gruppe"],
    auf:r`Sei \(X\neq\emptyset\), \(A=\Abb(X,X)\) die Menge aller Abbildungen \(X\to X\) und \(S=\Bij(X,X)\) die Menge der bijektiven. Verknüpfung ist die Komposition \((f,g)\mapsto f\circ g\); das neutrale Element ist \(\id_X\).`,
    idee:r`Zwei Abbildungen sind gleich, wenn sie an jeder Stelle denselben Wert haben — also alles an einem beliebigen \(x\) nachrechnen. Für (c) genügen zwei Vertauschungen auf drei Elementen.`,
    teile:[
      { k:"(a)", auf:r`Die Komposition auf \(A\) ist assoziativ.`,
        b:r`Für \(f,g,h\in A\) und jedes \(x\in X\):
          \[((f\circ g)\circ h)(x)=(f\circ g)(h(x))=f(g(h(x)))=f((g\circ h)(x))=(f\circ(g\circ h))(x).\]
          Also \((f\circ g)\circ h=f\circ(g\circ h)\).` },
      { k:"(b)", auf:r`Mit \(f,g\in S\) ist auch \(f\circ g\in S\), und \((S,\circ)\) ist eine Gruppe.`,
        b:r`<p><b>Injektiv:</b> Aus \(f(g(x))=f(g(x'))\) folgt \(g(x)=g(x')\) (\(f\) injektiv) und dann \(x=x'\) (\(g\) injektiv).</p>
          <p><b>Surjektiv:</b> Zu \(z\in X\) gibt es \(y\) mit \(f(y)=z\) und dazu \(x\) mit \(g(x)=y\); dann \((f\circ g)(x)=z\).</p>
          <p><b>Gruppe:</b> Die Komposition ist damit eine Verknüpfung \(S\times S\to S\). Sie ist assoziativ nach (a). \(\id_X\) ist bijektiv, liegt also in \(S\), und ist neutral. Zu \(f\in S\) existiert die Umkehrabbildung \(f^{-1}\); sie ist bijektiv und erfüllt \(f\circ f^{-1}=f^{-1}\circ f=\id_X\).</p>` },
      { k:"(c)", auf:r`Hat \(X\) mindestens 3 Elemente, ist \((S,\circ)\) nicht kommutativ. Was passiert bei genau 1 oder 2 Elementen?`,
        b:r`<p>Wähle drei verschiedene \(a,b,c\in X\). Sei \(\sigma\) die Abbildung, die \(a\) und \(b\) vertauscht, und \(\tau\) die, die \(b\) und \(c\) vertauscht (alles andere bleibt fest). Beide sind bijektiv. Dann
          \[(\sigma\circ\tau)(c)=\sigma(b)=a,\qquad(\tau\circ\sigma)(c)=\tau(c)=b\neq a.\]
          Also \(\sigma\circ\tau\neq\tau\circ\sigma\).</p>
          <p><b>\(|X|=1\):</b> \(S=\{\id\}\), kommutativ. <b>\(|X|=2\):</b> \(S\) besteht aus \(\id\) und der Vertauschung \(s\); \(\id\) vertauscht mit allem und \(s\circ s=s\circ s\). Also kommutativ.</p>` }
    ],
    merk:r`Die Gruppe der Bijektionen ist das Urbeispiel einer nicht kommutativen Gruppe. Für \(|X|=n\) hat sie \(n!\) Elemente.` },

  { id:"h2a4", nr:"2.4", t:r`Die komplexen Zahlen sind ein Körper; zwei Induktionen`, p:"4+3+3 P", stoff:["B4","B2","A4"], rez:["gruppe","induktion"],
    auf:r`\(\C=\{a+bi\mid a,b\in\R\}\) mit \((a_1+b_1i)+(a_2+b_2i)=(a_1+a_2)+(b_1+b_2)i\) und \((a_1+b_1i)(a_2+b_2i)=(a_1a_2-b_1b_2)+(a_1b_2+a_2b_1)i\).`,
    idee:r`Für den Körper die drei Blöcke abarbeiten: Addition, Multiplikation, Distributivgesetz. Der einzige Schritt mit Idee ist das Inverse — erweitern mit \(a-bi\).`,
    teile:[
      { k:"(a)", auf:r`\(\C\) ist mit diesen Verknüpfungen ein Körper.`,
        b:r`<p><b>Addition:</b> Sie ist die komponentenweise Addition in \(\R^2\); Assoziativität und Kommutativität erben sich von \(\R\). Neutral: \(0=0+0i\). Invers zu \(a+bi\): \(-a-bi\).</p>
          <p><b>Multiplikation:</b> Kommutativ, weil die Formel symmetrisch in beiden Faktoren ist. Neutral: \(1=1+0i\), denn \((a+bi)(1+0i)=a+bi\). Assoziativ: Beide Klammerungen von \((a_1+b_1i)(a_2+b_2i)(a_3+b_3i)\) ergeben
          \[(a_1a_2a_3-a_1b_2b_3-b_1a_2b_3-b_1b_2a_3)+(a_1a_2b_3+a_1b_2a_3+b_1a_2a_3-b_1b_2b_3)\,i.\]
          Inverses: Für \(a+bi\neq0\) ist \(a^2+b^2 > 0\) und
          \[(a+bi)\cdot\frac{a-bi}{a^2+b^2}=\frac{a^2+b^2+(-ab+ab)\,i}{a^2+b^2}=1.\]</p>
          <p><b>Distributivgesetz:</b> \((a_1+b_1i)\big((a_2+a_3)+(b_2+b_3)i\big)\) ausmultiplizieren; Real- und Imaginärteil sind jeweils die Summe der entsprechenden Teile von \((a_1+b_1i)(a_2+b_2i)\) und \((a_1+b_1i)(a_3+b_3i)\).</p>
          <p>Außerdem ist \(1\neq0\). Damit sind alle Körperaxiome erfüllt.</p>` },
      { k:"(b)", auf:r`\(\displaystyle\sum_{k=0}^nk^3=\frac{n^2(n+1)^2}4\) für alle \(n\in\N\).`,
        b:r`<p><b>Anfang \(n=0\):</b> beide Seiten sind \(0\).</p>
          <p><b>Schritt:</b> Die Formel gelte für \(n\). Dann
          \[\sum_{k=0}^{n+1}k^3=\frac{n^2(n+1)^2}4+(n+1)^3=\frac{(n+1)^2\,(n^2+4n+4)}4=\frac{(n+1)^2(n+2)^2}4.\]
          Das ist die Formel für \(n+1\).</p>` },
      { k:"(c)", auf:r`\(n! > 2^n\) für alle \(n\ge4\).`,
        b:r`<p><b>Anfang \(n=4\):</b> \(24 > 16\).</p>
          <p><b>Schritt:</b> Gelte \(n! > 2^n\) für ein \(n\ge4\). Dann \((n+1)!=(n+1)\cdot n! > (n+1)\cdot2^n > 2\cdot2^n=2^{n+1}\), weil \(n+1 > 2\).</p>` }
    ],
    merk:r`Das Inverse in \(\C\): mit der konjugierten Zahl erweitern, \(\dfrac1{a+bi}=\dfrac{a-bi}{a^2+b^2}\).` }
  ],
  praesenz:[
    { nr:"2.1", t:r`Fünf Verknüpfungen: Gruppe oder nicht? Kürzungsregel`,
      h:r`(i) \((\C,+)\): ja, abelsch. (ii) nein, nicht abgeschlossen: \(0\star2=-1\notin\N\). (iii) nein, nicht assoziativ: \((1\star1)\star2=4\), \(1\star(1\star2)=16\). (iv) nein, nicht assoziativ: \((\pi\star0)\star0=\tfrac1\pi\), \(\pi\star(0\star0)=1\). (v) nein, nicht assoziativ: \(9a+3b+c\) gegen \(3a+3b+c\). — Kürzen: von rechts bzw. links mit \(c^{-1}\) verknüpfen. — \(a^2=e\) für alle \(a\): \(ab=(ab)^{-1}=b^{-1}a^{-1}=ba\).` },
    { nr:"2.2", t:r`Drei Induktionsbeweise`,
      h:r`Gauß: \(\tfrac{n(n+1)}2+(n+1)=\tfrac{(n+1)(n+2)}2\). Geometrische Summe: \(\tfrac{1-q^{n+1}}{1-q}+q^{n+1}=\tfrac{1-q^{n+2}}{1-q}\). \(2^n\ge n^2\) ab \(n=4\): \(2^{n+1}\ge2n^2\ge(n+1)^2\), weil \(n^2\ge2n+1\) für \(n\ge3\).` }
  ],
  zusatz:[
    { nr:"2.5", t:r`Die Potenzmenge mit \(\triangle\) ist eine Gruppe`, h:r`Neutral ist \(\emptyset\); jedes \(A\) ist zu sich selbst invers (\(A\triangle A=\emptyset\)); assoziativ nach Vortragsübung 1.1; abelsch, weil die Definition symmetrisch ist.` },
    { nr:"2.6", t:r`Einen Körper mit 4 Elementen bauen`, h:r`\(\{0,1,a,b\}\) mit \(1+1=0\), \(b=a+1\), \(a^2=b\), \(ab=1\), \(b^2=a\). Die Tafeln stehen ausgefüllt bei <a href="#/testat/1/a-t1a1">Testat 1, Aufgabe 1</a>.` },
    { nr:"2.7", t:r`\(\sqrt n < \sum_{k=1}^n\tfrac1{\sqrt k} < 2\sqrt n\) für \(n\ge2\)`, h:r`Induktion ab \(n=2\). Für den Schritt braucht man \(\sqrt n+\tfrac1{\sqrt{n+1}} > \sqrt{n+1}\) (gleichwertig zu \(\sqrt{n(n+1)} > n\)) und \(2\sqrt n+\tfrac1{\sqrt{n+1}} < 2\sqrt{n+1}\) (gleichwertig zu \(2\sqrt{n(n+1)} < 2n+1\)).` },
    { nr:"2.8", t:r`\(\R^2\) mit komponentenweiser Multiplikation ist kein Körper`, h:r`\((1,0)\cdot(0,1)=(0,0)\): Nullteiler. Gleichwertig: \((1,0)\neq0\) hat kein Inverses.` }
  ] },

/* ------------------------------------------------ Blatt 3 ------------------------------------------------ */
{ n:3, themen:["Vektorräume", "Untervektorräume", "Lineare Hülle"], abgabe:"09.11.2026", stoff:["C1","C2","C3","B3"],
  haus:[
  { id:"h3a3", nr:"3.3", t:r`Polynomabbildungen als Vektorraum — und ein Vektorraum mit 9 Elementen`, p:"3+3+1+1+2 P", stoff:["C1","C2","C3","B3"], rez:["uvr","modp"],
    auf:r`Für einen Körper \(K\) sei \(P_n(K)=\{x\mapsto\sum_{k=0}^na_kx^k\mid a_k\in K\}\subseteq\Abb(K,K)\) die Menge der Polynomabbildungen vom Grad höchstens \(n\) und \(Q_n(K)=\{f\in P_n(K)\mid f(0)=0\}\).`,
    idee:r`Nicht alle Vektorraumaxiome nachrechnen: \(P_n(\R)\) liegt im Vektorraum \(\Abb(\R,\R)\), also genügt das Untervektorraum-Kriterium. In (d) und (e) wird gezählt.`,
    teile:[
      { k:"(a)", auf:r`\(P_n(\R)\) ist ein \(\R\)-Vektorraum.`,
        b:r`Wir zeigen \(P_n(\R)\le\Abb(\R,\R)\). Die Nullabbildung liegt in \(P_n(\R)\) (alle \(a_k=0\)). Für \(f=\sum a_kx^k\), \(g=\sum b_kx^k\) und \(\lambda\in\R\) ist
          \[(f+g)(x)=\sum_{k=0}^n(a_k+b_k)x^k,\qquad(\lambda f)(x)=\sum_{k=0}^n(\lambda a_k)x^k,\]
          beides wieder Polynomabbildungen vom Grad \(\le n\). Als Untervektorraum ist \(P_n(\R)\) selbst ein Vektorraum.` },
      { k:"(b)", auf:r`Ist \(Q_n(\R)\) ein Untervektorraum von \(P_n(\R)\)?`,
        b:r`Ja. Die Nullabbildung erfüllt \(f(0)=0\). Für \(f,g\in Q_n(\R)\), \(\lambda\in\R\): \((f+g)(0)=f(0)+g(0)=0\) und \((\lambda f)(0)=\lambda\cdot0=0\). (Es ist \(Q_n\) genau die Menge der Polynome ohne konstanten Term.)` },
      { k:"(c)", auf:r`Zwei verschiedene endliche Mengen \(E,F\) mit \(P_4(\R)=\lh{E}=\lh{F}\).`,
        b:r`\(E=\{1,x,x^2,x^3,x^4\}\) erzeugt nach Definition. \(F=\{1,\,1+x,\,x^2,x^3,x^4\}\): Wegen \(x=(1+x)-1\in\lh{F}\) ist \(E\subseteq\lh{F}\), also \(P_4(\R)=\lh{E}\subseteq\lh{F}\subseteq P_4(\R)\).` },
      { k:"(d)", auf:r`Wie viele Elemente hat \(Q_2(\F_3)\)?`,
        b:r`Jedes Element hat die Form \(f=ax+bx^2\) mit \(a,b\in\F_3\). Die Wertetabelle ist \((f(0),f(1),f(2))=(0,\ a+b,\ 2a+b)\). Verschiedene Paare \((a,b)\) geben verschiedene Abbildungen, denn \(a=(2a+b)-(a+b)\) und danach \(b\) lassen sich aus den Werten zurückgewinnen. Also \(3\cdot3=\mathbf 9\) Elemente.` },
      { k:"(e)", auf:r`Alle Untervektorräume von \(Q_2(\F_3)\) angeben.`,
        b:r`\(Q_2(\F_3)\) hat die Basis \(x,x^2\), also Dimension 2. Untervektorräume haben Dimension 0, 1 oder 2:
          <ul><li>\(\{0\}\) und \(Q_2(\F_3)\) selbst;</li>
          <li>die eindimensionalen \(\lh{f}=\{0,f,2f\}\) für \(f\neq0\). Die 8 Elemente \(\neq0\) verteilen sich zu je zweien (\(f\) und \(2f\)) auf 4 Unterräume: \(\lh{x},\ \lh{x^2},\ \lh{x+x^2},\ \lh{x+2x^2}\).</li></ul>
          Insgesamt <b>6</b> Untervektorräume.` }
    ],
    merk:r`Über einem Körper mit \(q\) Elementen hat ein \(d\)-dimensionaler Raum \(q^d\) Elemente und \(\frac{q^d-1}{q-1}\) eindimensionale Unterräume.` },

  { id:"h3a4", nr:"3.4", t:r`Hülle des Schnitts gegen Schnitt der Hüllen`, p:"2+2+3+3 P", stoff:["C3","B3"], rez:["inhuelle","modp"],
    auf:r`In \(V=\R^2\) seien \(M=\{(1,0),(0,1)\}\) und \(N=\{(1,1),(1,-1)\}\).`,
    idee:r`Beide Mengen spannen die ganze Ebene auf, haben aber kein gemeinsames Element — also kann „Hülle des Schnitts“ nicht dasselbe sein wie „Schnitt der Hüllen“.`,
    teile:[
      { k:"(a)", auf:r`Bestimme \(\lh{M}\) und \(\lh{N}\).`,
        b:r`\(\lh{M}=\R^2\), denn \((x,y)=x(1,0)+y(0,1)\). Auch \(\lh{N}=\R^2\): Es ist \((1,0)=\tfrac12\big((1,1)+(1,-1)\big)\) und \((0,1)=\tfrac12\big((1,1)-(1,-1)\big)\), also \(M\subseteq\lh{N}\) und damit \(\R^2=\lh{M}\subseteq\lh{N}\).` },
      { k:"(b)", auf:r`Vergleiche \(\lh{M\cap N}\) mit \(\lh{M}\cap\lh{N}\).`,
        b:r`\(M\cap N=\emptyset\), also \(\lh{M\cap N}=\{0\}\). Dagegen \(\lh{M}\cap\lh{N}=\R^2\). Die Hülle des Schnitts ist echt kleiner.` },
      { k:"(c)", auf:r`Allgemeine Aussage für \(A,B\subseteq W\) formulieren und beweisen.`,
        b:r`<b>Aussage:</b> \(\lh{A\cap B}\subseteq\lh{A}\cap\lh{B}\); Gleichheit gilt im Allgemeinen nicht (Beispiel aus (b)).<br>
          <b>Beweis:</b> Aus \(A\cap B\subseteq A\) folgt \(\lh{A\cap B}\subseteq\lh{A}\) (größere Menge, größere Hülle), ebenso \(\lh{A\cap B}\subseteq\lh{B}\). Also liegt \(\lh{A\cap B}\) im Schnitt.` },
      { k:"(d)", auf:r`Dieselben \(M,N\) in \(\F_2^2\): \(\lh{M}\), \(\lh{N}\) und ihre Verknüpfungstabellen. Vergleich mit \(\F_2\)?`,
        b:r`<p>In \(\F_2\) ist \(-1=1\), also fallen die beiden Vektoren von \(N\) zusammen: \(N=\{(1,1)\}\). Damit \(\lh{N}=\{(0,0),(1,1)\}\) und \(\lh{M}=\F_2^2=\{(0,0),(1,0),(0,1),(1,1)\}\).</p>
          <p>Skalarmultiplikation in beiden: \(0\cdot v=(0,0)\), \(1\cdot v=v\). Addition (kurz \(00,10,01,11\)):</p>
          <div class="tabrow">
          <table class="wt"><tr><th>+</th><th>00</th><th>10</th><th>01</th><th>11</th></tr>
            <tr><th>00</th><td>00</td><td>10</td><td>01</td><td>11</td></tr><tr><th>10</th><td>10</td><td>00</td><td>11</td><td>01</td></tr>
            <tr><th>01</th><td>01</td><td>11</td><td>00</td><td>10</td></tr><tr><th>11</th><td>11</td><td>01</td><td>10</td><td>00</td></tr></table>
          <table class="wt"><tr><th>+</th><th>00</th><th>11</th></tr><tr><th>00</th><td>00</td><td>11</td></tr><tr><th>11</th><td>11</td><td>00</td></tr></table>
          </div>
          <p>Die Tabellen von \(\lh{N}\) sind genau die von \(\F_2\), wenn man \(00\) als \(0\) und \(11\) als \(1\) liest: \(\lh{N}\) ist eine Kopie von \(\F_2\), ein eindimensionaler Vektorraum.</p>` }
    ],
    merk:r`Dieselben „Formeln“ beschreiben über verschiedenen Körpern verschiedene Räume: Über \(\R\) spannen \((1,1),(1,-1)\) die Ebene auf, über \(\F_2\) nur zwei Punkte.` }
  ],
  praesenz:[
    { nr:"3.1", t:r`Fünf Aussagen: wahr oder falsch?`,
      h:r`(a) wahr (\(K=K^1\)). (b) wahr (\(3^3=27\)). (c) falsch (\(0\) liegt nicht auf dem Kreis). (d) falsch (die Nullfunktion fehlt). (e) wahr: \((3,-2)=\tfrac45(1,3)-\tfrac{11}5(-1,2)\) — zwei nicht parallele Vektoren spannen \(\R^2\) auf.` },
    { nr:"3.2", t:r`Ein-Zeilen-Kriterium für Untervektorräume; Rechnen mit Hüllen`,
      h:r`(a) „\(\Leftarrow\)“: \(b=a,\lambda=-1\) gibt \(0\in A\); \(a=0\) gibt Vielfache; \(\lambda=1\) gibt Summen. (b) Kombinationen aus \(A\) sind Kombinationen aus \(B\); die Rückrichtung ist falsch (\(A=\{2e_1\}\), \(B=\{e_1\}\)). (c) „\(\Leftarrow\)“: \(A\subseteq\lh{B}\Rightarrow\lh{A}\subseteq\lh{B}\), und symmetrisch.` }
  ],
  zusatz:[
    { nr:"3.5", t:r`Nur Summen oder nur Vielfache abgeschlossen`, h:r`Nur Summen: die Halbebene \(\{x\ge0\}\). Nur Vielfache: das Achsenkreuz \(\{xy=0\}\).` },
    { nr:"3.6", t:r`Vier Teilmengen: Untervektorraum?`, h:r`(a) nein (das Nullpolynom hat nicht genau zwei Nullstellen). (b) ja (gerade Funktionen). (c) nein: \((1,1,0)+(0,0,1)=(1,1,1)\). (d) nein (\(0\) erfüllt \(0 > 0\) nicht).` },
    { nr:"3.7", t:r`\(\R^2\) mit abgeänderten Verknüpfungen`, h:r`Dreimal nein. (a) \(1\cdot(x,y)=(y,0)\neq(x,y)\). (b) \(\lambda(a+b)\neq\lambda a+\lambda b\) wegen der \(+1\). (c) \(1\cdot(x,y)=(x,-y)\neq(x,y)\).` }
  ] },

/* ------------------------------------------------ Blatt 4 ------------------------------------------------ */
{ n:4, themen:["Lineare Unabhängigkeit", "Basis"], abgabe:"16.11.2026", stoff:["C3","C4","C5"],
  haus:[
  { id:"h4a3", nr:"4.3", t:r`Hülle und Unabhängigkeit im \(\R^4\) — und dasselbe modulo 3`, p:"3+4+3 P", stoff:["C3","C4","B3"], rez:["inhuelle","linunabh","modp"],
    auf:r`In \(V=\R^4\): \(u_1=(1,0,1,2)\), \(u_2=(3,4,2,1)\), \(u_3=(5,8,3,0)\), \(v=(1,0,0,0)\), \(w=(4,4,3,3)\), \(x_\lambda=(\lambda,\lambda,0,\lambda)\); \(U=\lh{u_1,u_2,u_3}\).`,
    idee:r`Zuerst sehen: \(u_3=2u_2-u_1\). Dann ist \(U=\lh{u_1,u_2}\), und jede Frage wird ein kleines Gleichungssystem mit zwei Unbekannten.`,
    teile:[
      { k:"(a)", auf:r`Gilt \(v\in U\)? \(w\in U\)? Für welche \(\lambda\) ist \(x_\lambda\in U\)?`,
        b:r`<p>\(2u_2-u_1=(6-1,\,8-0,\,4-1,\,2-2)=(5,8,3,0)=u_3\), also \(U=\lh{u_1,u_2}\). Ansatz:
          \[\alpha u_1+\beta u_2=(\alpha+3\beta,\ 4\beta,\ \alpha+2\beta,\ 2\alpha+\beta).\]</p>
          <p><b>\(v\):</b> 2. Komponente \(4\beta=0\Rightarrow\beta=0\); 1. Komponente \(\alpha=1\); 3. Komponente verlangt \(\alpha+2\beta=0\), es ist aber \(1\). Also \(v\notin U\).</p>
          <p><b>\(w\):</b> \(4\beta=4\Rightarrow\beta=1\); \(\alpha+3=4\Rightarrow\alpha=1\); Probe: \(1+2=3\) ✓, \(2+1=3\) ✓. Also \(w=u_1+u_2\in U\).</p>
          <p><b>\(x_\lambda\):</b> \(4\beta=\lambda\Rightarrow\beta=\tfrac\lambda4\); 3. Komponente \(\alpha+2\beta=0\Rightarrow\alpha=-\tfrac\lambda2\); 1. Komponente: \(-\tfrac\lambda2+\tfrac{3\lambda}4=\tfrac\lambda4\) soll \(\lambda\) sein, also \(\lambda=0\). Genau für \(\lambda=0\) ist \(x_\lambda\in U\).</p>` },
      { k:"(b)", auf:r`Sind \(\{u_1,u_2,u_3\}\) bzw. \(\{v,w\}\) linear unabhängig? Alle fünf zusammen? Erzeugen sie \(V\)?`,
        b:r`<p>\(\{u_1,u_2,u_3\}\): <b>abhängig</b>, denn \(u_1-2u_2+u_3=0\).</p>
          <p>\(\{v,w\}\): <b>unabhängig</b> — \(v\neq0\) und \(w\) ist kein Vielfaches von \(v\).</p>
          <p>Alle fünf: <b>abhängig</b> (sie enthalten das abhängige System der \(u_i\); außerdem sind fünf Vektoren im \(\R^4\) immer abhängig).</p>
          <p>Erzeugnis: \(u_3\) und \(w\) sind überflüssig, also \(\lh{u_1,u_2,u_3,v,w}=\lh{u_1,u_2,v}\). Drei Vektoren erzeugen höchstens einen 3-dimensionalen Raum, also <b>nicht</b> ganz \(\R^4\).</p>` },
      { k:"(c)", auf:r`Alle Einträge modulo 3 lesen (\(\F_3^4\)), \(U'=\lh{u_1,u_2,u_3}\): Gilt \(v\in U'\)? \(w\in U'\)?`,
        b:r`<p>Modulo 3: \(u_1=(1,0,1,2)\), \(u_2=(0,1,2,1)\), \(u_3=(2,2,0,0)\), \(v=(1,0,0,0)\), \(w=(1,1,0,0)\). Die Beziehung \(u_3=2u_2-u_1\) gilt weiter, also \(U'=\lh{u_1,u_2}\) mit
          \[\alpha u_1+\beta u_2=(\alpha,\ \beta,\ \alpha+2\beta,\ 2\alpha+\beta).\]</p>
          <p><b>\(v\):</b> \(\alpha=1,\beta=0\) erzwingt 3. Komponente \(1\neq0\). Also \(v\notin U'\).</p>
          <p><b>\(w\):</b> \(\alpha=\beta=1\): 3. Komponente \(1+2=3=0\) ✓, 4. Komponente \(2+1=0\) ✓. Also \(w=u_1+u_2\in U'\).</p>` }
    ],
    merk:r`Eine Beziehung mit ganzzahligen Koeffizienten (wie \(u_3=2u_2-u_1\)) überlebt das Reduzieren modulo \(p\). Unabhängigkeit dagegen kann beim Reduzieren verloren gehen.` },

  { id:"h4a4", nr:"4.4", t:r`Polynome: unabhängig, zur Basis ergänzen, Koordinaten bestimmen`, p:"2+4+2+2 P", stoff:["C4","C5"], rez:["linunabh","basis","inhuelle"],
    auf:r`In \(P_3(\R)\) seien \(p_1(x)=(x+1)(x-1)\), \(p_2(x)=(x+1)^2\), \(p_3(x)=x(x^2+x+1)\).`,
    idee:r`Ausmultiplizieren und Koeffizienten vergleichen: \(p_1=x^2-1\), \(p_2=x^2+2x+1\), \(p_3=x^3+x^2+x\). Am schnellsten von der höchsten Potenz her auflösen.`,
    teile:[
      { k:"(a)", auf:r`\(\{p_1,p_2,p_3\}\) ist linear unabhängig.`,
        b:r`Sei \(\alpha p_1+\beta p_2+\gamma p_3=0\). Koeffizientenvergleich: bei \(x^3\): \(\gamma=0\); bei \(x\): \(2\beta+\gamma=0\Rightarrow\beta=0\); bei \(x^2\): \(\alpha+\beta+\gamma=0\Rightarrow\alpha=0\).` },
      { k:"(b)", auf:r`Zu einer Basis von \(P_3(\R)\) ergänzen und nachweisen, dass es eine Basis ist.`,
        b:r`<p>Ergänze \(p_4=1\). <b>Unabhängig:</b> Aus \(\alpha p_1+\beta p_2+\gamma p_3+\delta\cdot1=0\) folgt wie in (a) \(\gamma=\beta=\alpha=0\) und dann beim konstanten Term \(-\alpha+\beta+\delta=0\Rightarrow\delta=0\).</p>
          <p><b>Erzeugend:</b> \(\dim P_3(\R)=4\) (Basis \(1,x,x^2,x^3\), siehe (d)); vier unabhängige Vektoren in einem 4-dimensionalen Raum bilden eine Basis. Direkt geht es auch: \(x^2=p_1+1\), \(x=\tfrac12(p_2-x^2-1)\), \(x^3=p_3-x^2-x\).</p>` },
      { k:"(c)", auf:r`\(p(x)=x(3x^2+x+1)\) in dieser Basis darstellen.`,
        b:r`\(p=3x^3+x^2+x=\alpha p_1+\beta p_2+\gamma p_3+\delta\). Bei \(x^3\): \(\gamma=3\); bei \(x\): \(2\beta+3=1\Rightarrow\beta=-1\); bei \(x^2\): \(\alpha-1+3=1\Rightarrow\alpha=-1\); konstant: \(1-1+\delta=0\Rightarrow\delta=0\).
          \[p=-p_1-p_2+3p_3.\]
          Probe: \(-(x^2-1)-(x^2+2x+1)+3(x^3+x^2+x)=3x^3+x^2+x\) ✓` },
      { k:"(d)", auf:r`Eine Basis von \(P_n(\R)\) angeben.`,
        b:r`\(\{1,x,x^2,\dots,x^n\}\). Erzeugend nach Definition von \(P_n(\R)\). Unabhängig: Ist \(\sum a_kx^k\) die Nullabbildung, so hat dieses Polynom unendlich viele Nullstellen, also sind alle \(a_k=0\) (Koeffizientenvergleich). Folglich \(\dim P_n(\R)=n+1\).` }
    ],
    merk:r`Bei Polynomen ist „linear unabhängig“ ein Koeffizientenvergleich. Kennt man die Dimension, muss man für eine Basis nur noch Unabhängigkeit zeigen.` }
  ],
  praesenz:[
    { nr:"4.1", t:r`Vier Systeme auf lineare Unabhängigkeit prüfen`,
      h:r`(a) abhängig (drei Vektoren im \(\R^2\)); je zwei davon sind unabhängig. (b) unabhängig (Gleichungssystem hat nur die Nulllösung). (c) abhängig, denn \((2,1,0)=2\cdot(1,2,0)\) in \(\F_3\); unabhängig bleibt \(\{(1,2,0),(0,0,1)\}\). (d) unabhängig: ausmultiplizieren zu \(x^2-2x+1,\ x^2+4x+4,\ x^2+3x+2\) und Koeffizienten vergleichen. Der Koeffizientenvergleich selbst: Ein Polynom vom Grad \(\le n\) mit mehr als \(n\) Nullstellen ist das Nullpolynom.` },
    { nr:"4.2", t:r`Basis = minimales Erzeugendensystem = maximales unabhängiges System`,
      h:r`Ringschluss. (a)⇒(b): Lässt man einen Basisvektor weg, ist er nicht mehr darstellbar. (b)⇒(c): Wäre das System abhängig, wäre ein Vektor überflüssig; jeder weitere Vektor ist darstellbar, macht das System also abhängig. (c)⇒(a): Für \(v\notin B\) ist \(B\cup\{v\}\) abhängig, und der Koeffizient von \(v\) ist nicht null — also \(v\in\lh{B}\).` }
  ],
  zusatz:[
    { nr:"4.5", t:r`Teilmengen des Polynomraums: Untervektorraum?`, h:r`(a) ja, (b) ja, (c) ja (die Bedingung ist linear in \(p\)), (d) nein (das Nullpolynom fehlt).` },
    { nr:"4.6", t:r`\(K^n\) erfüllt alle Vektorraumaxiome`, h:r`Jedes Axiom komponentenweise auf das entsprechende Körperaxiom zurückführen.` },
    { nr:"4.7", t:r`Erzeugendensystem, unabhängiges System, Basisergänzung im \(\R^4\)`, h:r`(a) Aus \(N\): \(e_1\) direkt, \(e_3=(1,0,1,0)-e_1\), \(e_4=(1,0,0,1)-e_1\), \(e_2=(0,1,1,0)-e_3\). (b) Keiner ist Vielfaches des anderen. (c) Zum Beispiel \(M\cup\{(1,0,0,0),(1,0,1,0)\}\).` },
    { nr:"4.8", t:r`Anzahl der Unterräume von \(\F_q^n\)`, h:r`\(k\)-dimensionale Unterräume zählen: (Anzahl unabhängiger \(k\)-Tupel in \(\F_q^n\)) geteilt durch (Anzahl der Basen eines \(k\)-dimensionalen Raums), also \(\frac{(q^n-1)(q^n-q)\cdots(q^n-q^{k-1})}{(q^k-1)(q^k-q)\cdots(q^k-q^{k-1})}\); über \(k=0,\dots,n\) summieren.` }
  ] },

/* ------------------------------------------------ Blatt 5 ------------------------------------------------ */
{ n:5, themen:["Summen", "Direkte Summen", "Dimensionsformel"], abgabe:"23.11.2026", stoff:["C6","C5","C2"],
  haus:[
  { id:"h5a3", nr:"5.3", t:r`Drei Unterräume des \(\R^3\): Basen, Schnitte, Summen`, p:"4+2+2+2 P", stoff:["C6","C5","C2"], rez:["uvr","basis","dimformel"],
    auf:r`\(U_1=\{(x,y,z)\in\R^3\mid x+y=0\}\), \(\ U_2=\{(x,y,z)\mid x=y=z\}\), \(\ U_3=\{(x,y,z)\mid x=0\}\).`,
    idee:r`Schnitte bestimmt man, indem man beide Bedingungen gleichzeitig stellt. Die Summen muss man dann gar nicht ausrechnen — die Dimensionsformel liefert ihre Dimension.`,
    teile:[
      { k:"(a)", auf:r`\(U_2\) und \(U_3\) sind Untervektorräume.`,
        b:r`<p><b>\(U_2\):</b> \((0,0,0)\) erfüllt \(x=y=z\). Aus \(x_1=y_1=z_1\) und \(x_2=y_2=z_2\) folgt \(x_1+x_2=y_1+y_2=z_1+z_2\). Aus \(x=y=z\) folgt \(\lambda x=\lambda y=\lambda z\).</p>
          <p><b>\(U_3\):</b> \((0,0,0)\) hat erste Komponente \(0\). Die Summe zweier Vektoren mit erster Komponente \(0\) hat erste Komponente \(0+0=0\); ein Vielfaches \(\lambda\cdot0=0\).</p>` },
      { k:"(b)", auf:r`Je eine Basis und die Dimension von \(U_2\) und \(U_3\).`,
        b:r`\(U_2=\{(x,x,x)\}=\lh{(1,1,1)}\): Basis \((1,1,1)\), \(\dim U_2=1\).<br>
          \(U_3=\{(0,y,z)\}=\{y(0,1,0)+z(0,0,1)\}\): Basis \((0,1,0),(0,0,1)\) (erzeugend, und keiner ist Vielfaches des anderen), \(\dim U_3=2\).<br>
          Für später: \(U_1=\{(x,-x,z)\}\) hat die Basis \((1,-1,0),(0,0,1)\), \(\dim U_1=2\).` },
      { k:"(c)", auf:r`Dimensionen von \(U_1\cap U_2\), \(U_2\cap U_3\), \(U_1\cap U_3\).`,
        b:r`\(U_1\cap U_2\): \(x=y=z\) und \(x+y=0\) geben \(2x=0\), also nur der Nullvektor: Dimension \(0\).<br>
          \(U_2\cap U_3\): \(x=y=z\) und \(x=0\): nur der Nullvektor, Dimension \(0\).<br>
          \(U_1\cap U_3\): \(x=0\) und \(x+y=0\) geben \(x=y=0\), also \(\lh{(0,0,1)}\): Dimension \(1\).` },
      { k:"(d)", auf:r`Dimensionen der Summen mit der Dimensionsformel. Welche sind direkt?`,
        b:r`\(\dim(U_1+U_2)=2+1-0=3\), \(\ \dim(U_2+U_3)=1+2-0=3\), \(\ \dim(U_1+U_3)=2+2-1=3\). Alle drei Summen sind also ganz \(\R^3\).<br>
          Direkt sind \(U_1\oplus U_2\) und \(U_2\oplus U_3\) (Schnitt \(\{0\}\)). \(U_1+U_3\) ist nicht direkt.` }
    ],
    merk:r`Zwei Ebenen durch \(0\) im \(\R^3\) können nie eine direkte Summe bilden: \(2+2 > 3\) erzwingt eine gemeinsame Gerade.` },

  { id:"h5a4", nr:"5.4", t:r`Gerade und ungerade Funktionen zerlegen den Funktionenraum`, p:"4+2+1+3 P", stoff:["C6","C2","C5"], rez:["uvr","dimformel"],
    auf:r`\(V=\Abb(\R,\R)\), \(\ U_1=\{f\in V\mid f(-x)=f(x)\}\) (gerade), \(\ U_2=\{f\in V\mid f(-x)=-f(x)\}\) (ungerade).`,
    idee:r`In unendlicher Dimension hilft keine Dimensionsformel. Man zeigt die direkte Summe von Hand: Schnitt trivial, und jede Funktion wird ausdrücklich in einen geraden und einen ungeraden Teil zerlegt.`,
    teile:[
      { k:"(a)", auf:r`\(U_1\) und \(U_2\) sind Untervektorräume.`,
        b:r`<p><b>\(U_1\):</b> Die Nullfunktion ist gerade. Für \(f,g\in U_1\), \(\lambda\in\R\): \((f+g)(-x)=f(-x)+g(-x)=f(x)+g(x)=(f+g)(x)\) und \((\lambda f)(-x)=\lambda f(-x)=\lambda f(x)\).</p>
          <p><b>\(U_2\):</b> genauso: \((f+g)(-x)=-f(x)-g(x)=-(f+g)(x)\) und \((\lambda f)(-x)=-\lambda f(x)\); die Nullfunktion ist auch ungerade.</p>` },
      { k:"(b)", auf:r`\(U_1\) und \(U_2\) sind unendlichdimensional.`,
        b:r`Die Funktionen \(f_n(x)=x^{2n}\) (\(n\in\N\)) sind gerade. Je endlich viele von ihnen sind linear unabhängig (verschiedene Monome, Koeffizientenvergleich). Also gibt es in \(U_1\) beliebig lange unabhängige Systeme: \(\dim U_1=\infty\). Ebenso mit \(g_n(x)=x^{2n+1}\) für \(U_2\).` },
      { k:"(c)", auf:r`\(U_1\cap U_2=\{0\}\).`,
        b:r`Für \(f\in U_1\cap U_2\) und jedes \(x\) gilt \(f(x)=f(-x)=-f(x)\), also \(2f(x)=0\) und \(f=0\).` },
      { k:"(d)", auf:r`\(V=U_1\oplus U_2\).`,
        b:r`Zu \(f\in V\) setze
          \[g(x)=\frac{f(x)+f(-x)}2,\qquad h(x)=\frac{f(x)-f(-x)}2.\]
          Dann ist \(g(-x)=g(x)\), \(h(-x)=-h(x)\) und \(g+h=f\). Also \(V=U_1+U_2\), und wegen (c) ist die Summe direkt.` }
    ],
    merk:r`Beispiel für die Zerlegung: \(e^x=\cosh x+\sinh x\).` }
  ],
  bonus:
  { id:"h5a5", nr:"5.5", t:r`Ein Komplement, das von einem Parameter abhängt`, p:"2+3+2+3 Bonuspunkte", stoff:["C6","C5"], rez:["dimformel","inhuelle"],
    auf:r`In \(V=\R^3\) seien \(U=\lh{(1,0,1),(0,1,1)}\) und \(W_\alpha=\lh{(1,1,\alpha)}\) für \(\alpha\in\R\). (Bonusaufgabe: laut Blatt für alle, die bisher unter 50 % der Punkte liegen.)`,
    idee:r`\(W_\alpha\) ist eine Gerade. Sie liegt entweder ganz in der Ebene \(U\) oder trifft sie nur in \(0\) — entscheidend ist allein, ob \((1,1,\alpha)\in U\).`,
    teile:[
      { k:"(a)", auf:r`\(\dim U\) und \(\dim W_\alpha\).`, b:r`Die beiden Erzeuger von \(U\) sind keine Vielfachen voneinander: \(\dim U=2\). \((1,1,\alpha)\neq0\): \(\dim W_\alpha=1\).` },
      { k:"(b)", auf:r`\(\dim(U\cap W_\alpha)\) in Abhängigkeit von \(\alpha\).`,
        b:r`\(U\cap W_\alpha\) ist ein Unterraum der Geraden \(W_\alpha\), also \(\{0\}\) oder \(W_\alpha\). Es ist \((1,1,\alpha)=a(1,0,1)+b(0,1,1)=(a,b,a+b)\) genau für \(a=b=1\) und \(\alpha=2\). Also Dimension \(1\) für \(\alpha=2\) und \(0\) sonst.` },
      { k:"(c)", auf:r`\(M=\{\alpha\mid V=U\oplus W_\alpha\}\).`, b:r`Für \(\alpha\neq2\): \(\dim(U+W_\alpha)=2+1-0=3\), also \(U+W_\alpha=\R^3\) und der Schnitt ist \(\{0\}\). Für \(\alpha=2\) ist \(W_2\subseteq U\). Also \(M=\R\setminus\{2\}\).` },
      { k:"(d)", auf:r`Für \(\alpha\in M\) die eindeutige Zerlegung von \(v=(x,y,z)\).`,
        b:r`Ansatz \((x,y,z)=a(1,0,1)+b(0,1,1)+c(1,1,\alpha)\): \(a+c=x\), \(b+c=y\), \(a+b+\alpha c=z\). Einsetzen: \((x-c)+(y-c)+\alpha c=z\), also
          \[c=\frac{z-x-y}{\alpha-2},\qquad a=x-c,\qquad b=y-c.\]
          Anteil in \(U\): \((a,b,a+b)\); Anteil in \(W_\alpha\): \(c\,(1,1,\alpha)\).` }
    ] },
  praesenz:[
    { nr:"5.1", t:r`Schnitt und Summe von Unterräumen; verschiedene Komplemente`,
      h:r`(a) Kriterium im Schnitt prüfen. (b) \(U+U'\) ist ein Unterraum, der \(U\cup U'\) enthält, also \(\lh{U\cup U'}\subseteq U+U'\); umgekehrt ist jedes \(u+u'\) eine Linearkombination aus \(U\cup U'\). (c) \(V=\R^2\), \(U\) die \(x\)-Achse, \(W\) die \(y\)-Achse, \(W'=\lh{(1,1)}\).` },
    { nr:"5.2", t:r`Zwei Unterräume des \(\R^3\) und die Dimensionsformel`,
      h:r`\(U_1\): Basis \((1,-1,0),(0,0,1)\), Dimension 2. \(U_2=\lh{(1,0,0)}\), Dimension 1. \(U_1\cap U_2=\{0\}\), \(U_1+U_2=\R^3\); Formel: \(3=2+1-0\), die Summe ist direkt.` }
  ],
  zusatz:[
    { nr:"5.6", t:r`Mindestgröße eines Schnitts`, h:r`\(\dim(U\cap W)=4+5-\dim(U+W)\ge9-7=2\).` },
    { nr:"5.7", t:r`Dimensionsformel für drei Unterräume`, h:r`Die Formel zweimal anwenden: erst auf \(U+W\) und \(X\), dann auf \(U\) und \(W\).` },
    { nr:"5.8", t:r`Affin unabhängig`, h:r`Aus \(\sum t_i=0\) folgt \(t_0=-\sum_{i\ge1}t_i\), also \(\sum t_iv_i=\sum_{i\ge1}t_i(v_i-v_0)\). Damit übersetzen sich die beiden Bedingungen ineinander.` }
  ] },

/* ------------------------------------------------ Blatt 6 ------------------------------------------------ */
{ n:6, themen:["Lineare Abbildungen", "Mono, Epi, Iso"], abgabe:"30.11.2026", stoff:["D1","D2"],
  haus:[
  { id:"h6a3", nr:"6.3", t:r`Projektionen auf Koordinaten; Linearität komponentenweise`, p:"2+3+5 P", stoff:["D1"], rez:["linear"],
    auf:r`Für \(i\in\{1,\dots,n\}\) sei \(p_i:K^n\to K,\ (x_1,\dots,x_n)\mapsto x_i\) die Projektion auf die \(i\)-te Komponente.`,
    idee:r`Zwei Vektoren in \(K^n\) sind gleich, wenn alle Komponenten gleich sind — und die \(i\)-te Komponente liest man mit \(p_i\) ab.`,
    teile:[
      { k:"(a)", auf:r`Für \(K=\R\), \(n=4\): \(p_2((2,\pi,3,e))\), \(\ 4p_3((0,-\tfrac13,1,1))\), \(\ p_1((2,\tfrac23,0,0))+2p_1((3\pi,2,-1,1))\).`,
        b:r`\(p_2((2,\pi,3,e))=\pi\). \(\ 4\cdot1=4\). \(\ 2+2\cdot3\pi=2+6\pi\).` },
      { k:"(b)", auf:r`Die Abbildungen \(p_i\) sind \(K\)-linear.`,
        b:r`Für \(x,y\in K^n\) und \(\alpha\in K\) ist die \(i\)-te Komponente von \(\alpha x+y\) gleich \(\alpha x_i+y_i\), also
          \[p_i(\alpha x+y)=\alpha x_i+y_i=\alpha\,p_i(x)+p_i(y).\]` },
      { k:"(c)", auf:r`\(f:V\to K^n\) ist genau dann linear, wenn alle \(p_i\circ f\) linear sind.`,
        b:r`<p><b>„\(\Rightarrow\)“:</b> Kompositionen linearer Abbildungen sind linear, und \(p_i\) ist linear nach (b).</p>
          <p><b>„\(\Leftarrow\)“:</b> Seien alle \(p_i\circ f\) linear, \(a,b\in V\), \(\alpha\in K\). Für jedes \(i\):
          \[p_i\big(f(\alpha a+b)\big)=\alpha\,p_i(f(a))+p_i(f(b))=p_i\big(\alpha f(a)+f(b)\big),\]
          wobei das letzte Gleichheitszeichen die Linearität von \(p_i\) ist. Die Vektoren \(f(\alpha a+b)\) und \(\alpha f(a)+f(b)\) stimmen also in jeder Komponente überein und sind gleich.</p>` }
    ],
    merk:r`Eine Abbildung nach \(K^n\) ist genau dann linear, wenn jede ihrer Komponentenfunktionen linear ist.` },

  { id:"h6a4", nr:"6.4", t:r`Die Bilder einer Basis entscheiden über injektiv, surjektiv, bijektiv`, p:"4+4+2 P", stoff:["D1","D2"], rez:["kernbild"],
    auf:r`Seien \(V,W\) Vektorräume über \(K\), \(f:V\to W\) linear und \(v_1,\dots,v_n\) eine Basis von \(V\).`,
    idee:r`Linearkombinationen der \(f(v_i)\) sind genau die Bilder von Linearkombinationen der \(v_i\): \(\sum\alpha_if(v_i)=f\big(\sum\alpha_iv_i\big)\). Damit übersetzt sich „unabhängig“ in „Kern trivial“ und „erzeugend“ in „Bild ist alles“.`,
    teile:[
      { k:"(a)", auf:r`\(f(v_1),\dots,f(v_n)\) linear unabhängig \(\Leftrightarrow\) \(f\) injektiv.`,
        b:r`<p><b>„\(\Leftarrow\)“:</b> Sei \(f\) injektiv und \(\sum\alpha_if(v_i)=0\). Dann \(f\big(\sum\alpha_iv_i\big)=0\), also \(\sum\alpha_iv_i\in\ker f=\{0\}\). Da die \(v_i\) unabhängig sind, sind alle \(\alpha_i=0\).</p>
          <p><b>„\(\Rightarrow\)“:</b> Seien die \(f(v_i)\) unabhängig und \(a\in\ker f\). Schreibe \(a=\sum\alpha_iv_i\). Dann \(0=f(a)=\sum\alpha_if(v_i)\), also alle \(\alpha_i=0\) und \(a=0\). Somit \(\ker f=\{0\}\), und \(f\) ist injektiv.</p>` },
      { k:"(b)", auf:r`\(\lh{f(v_1),\dots,f(v_n)}=W\) \(\Leftrightarrow\) \(f\) surjektiv.`,
        b:r`Jedes \(a\in V\) ist \(a=\sum\alpha_iv_i\), also \(f(a)=\sum\alpha_if(v_i)\); umgekehrt ist jede solche Kombination ein Bild. Daher
          \[\im f=\lh{f(v_1),\dots,f(v_n)}.\]
          Also: Die \(f(v_i)\) erzeugen \(W\) \(\Leftrightarrow\im f=W\Leftrightarrow f\) surjektiv.` },
      { k:"(c)", auf:r`\(f(v_1),\dots,f(v_n)\) Basis von \(W\) \(\Leftrightarrow\) \(f\) bijektiv.`,
        b:r`Basis heißt unabhängig und erzeugend; nach (a) und (b) ist das gleichwertig zu injektiv und surjektiv.` }
    ],
    merk:r`Isomorphismen sind genau die linearen Abbildungen, die Basen auf Basen abbilden.` }
  ],
  praesenz:[
    { nr:"6.1", t:r`Vier Abbildungen: Homo-, Mono-, Epi-, Isomorphismus?`,
      h:r`Alle vier sind linear. \(f_1\) (Nullabbildung): weder mono noch epi. \(f_2\): epi, nicht mono (\(\ker f_2=\lh{(0,0,1)}\)). \(f_3\): Isomorphismus (Umkehrung \((a,b)\mapsto(-b,a)\)). \(f_4\): mono, nicht epi (dritte Komponente immer \(0\)).` },
    { nr:"6.2", t:r`Vier gleichwertige Beschreibungen von „linear“`,
      h:r`Ringschluss: (a)⇒(b) Induktion nach \(n\); (b)⇒(c) Fall \(n=2\); (c)⇒(d) mit \(\alpha=1\) bzw. \(x=0\) (vorher \(f(0)=0\) herleiten); (d)⇒(a) ist die Definition.` }
  ],
  zusatz:[
    { nr:"6.5", t:r`Welche Abbildungen \(\R\to\R\) sind linear?`, h:r`Genau die der Form \(x\mapsto c\cdot x\), also \(\sqrt2\,x\) und \(x/\sqrt2\). Alles mit Wurzel aus \(x\), mit \(1/x\) oder mit konstantem Summanden ist nicht linear.` },
    { nr:"6.6", t:r`Noch vier Abbildungen einordnen`, h:r`\(x\mapsto(x,x)\): mono, nicht epi. \((x^2-y^2,\sqrt z)\): nicht linear. \((x+y,x-y)\): Isomorphismus. \((y,x,\tfrac{x+y}2)\): mono, nicht epi.` },
    { nr:"6.7", t:r`Gibt es eine lineare Abbildung mit vorgegebenen Bildern?`,
      h:r`(a) ja, genau eine — \(a_1,\dots,a_4\) sind eine Basis. (b) ja — \(a_1,a_2,a_3\) sind unabhängig. (c) nein: \(a_4=a_1-a_2\), aber \(b_1-b_2=(-1,-1,2)\neq b_4\). (d) ja: \(a_4=a_1-a_2+a_3\) und \(b_1-b_2+b_3=(2,0,4)=b_4\).` },
    { nr:"6.8", t:r`Additiv über \(\Q\) heißt schon linear`, h:r`Aus der Additivität: \(f(nx)=nf(x)\), \(f(-x)=-f(x)\) und \(f(x)=q\,f(x/q)\); zusammen \(f(\tfrac pq x)=\tfrac pq f(x)\).` },
    { nr:"6.9", t:r`Körperhomomorphismen von \(\Q(\sqrt2)\)`, h:r`\(f(1)=1\) und \(f(\sqrt2)^2=f(2)=2\), also \(f(\sqrt2)=\pm\sqrt2\): die Identität und \(a+b\sqrt2\mapsto a-b\sqrt2\).` }
  ] },

/* ------------------------------------------------ Blatt 7 ------------------------------------------------ */
{ n:7, themen:["Äquivalenzrelationen", "Quotientenraum", "Affine Unterräume"], abgabe:"07.12.2026", stoff:["A5","D3","D2"],
  haus:[
  { id:"h7a3", nr:"7.3", t:r`Vier Relationen: Äquivalenzrelation? Welche Klassen?`, p:"2+3+2+3 P", stoff:["A5","B3"], rez:["aequiv"],
    auf:r`Prüfe jeweils, ob \(\sim\) eine Äquivalenzrelation auf \(M\) ist, und gib gegebenenfalls die Klassen an.`,
    idee:r`Immer die drei Eigenschaften der Reihe nach. Sobald eine scheitert: Gegenbeispiel mit Zahlen, fertig.`,
    teile:[
      { k:"(a)", auf:r`\(M=\R\), \(a\sim b:\Leftrightarrow a+b=0\)`,
        b:r`<b>Keine</b> Äquivalenzrelation: nicht reflexiv, denn \(1+1\neq0\).` },
      { k:"(b)", auf:r`\(M=\R\), \(a\sim b:\Leftrightarrow a-b\in\Z\)`,
        b:r`<p><b>Äquivalenzrelation.</b> Reflexiv: \(a-a=0\in\Z\). Symmetrisch: \(b-a=-(a-b)\in\Z\). Transitiv: \(a-c=(a-b)+(b-c)\in\Z\).</p>
          <p><b>Klassen:</b> \([a]=a+\Z=\{a+k\mid k\in\Z\}\). Jede Klasse enthält genau eine Zahl aus \([0,1)\) (den Nachkommaanteil); die Klassen entsprechen also den Punkten von \([0,1)\).</p>` },
      { k:"(c)", auf:r`\(M=\R\), \(a\sim b:\Leftrightarrow ab\ge0\)`,
        b:r`<b>Keine</b> Äquivalenzrelation. Reflexiv (\(a^2\ge0\)) und symmetrisch ist sie, aber nicht transitiv: \(1\sim0\) und \(0\sim-1\), jedoch \(1\cdot(-1) < 0\).` },
      { k:"(d)", auf:r`\(M=\Z\), \(a\sim b:\Leftrightarrow p\mid a-b\) für ein festes \(p\in\N\setminus\{0\}\)`,
        b:r`<p><b>Äquivalenzrelation.</b> Reflexiv: \(a-a=0\cdot p\). Symmetrisch: \(a-b=kp\Rightarrow b-a=(-k)p\). Transitiv: \(a-b=kp\), \(b-c=lp\Rightarrow a-c=(k+l)p\).</p>
          <p><b>Klassen:</b> \([a]=a+p\Z\). Es gibt genau \(p\) Klassen \([0],[1],\dots,[p-1]\) — die möglichen Reste bei Division durch \(p\). Für \(p=1\) ist alles eine einzige Klasse.</p>` }
    ],
    merk:r`(b) und (d) haben dieselbe Bauart „\(a-b\) liegt in einer Untergruppe“ — genau so entsteht auch \(V/U\) mit \(a-b\in U\).` },

  { id:"h7a4", nr:"7.4", t:r`Zwei Projektionen gleichzeitig: wann injektiv, surjektiv, bijektiv?`, p:"2+3+3+2 P", stoff:["D3","D2","C6"], rez:["kernbild","linear"],
    auf:r`Für Unterräume \(U_1,U_2\le V\) seien \(\pi_i:V\to V/U_i,\ x\mapsto x+U_i\) die Projektionen und \(\Phi=(\pi_1,\pi_2):V\to V/U_1\times V/U_2,\ x\mapsto(\pi_1(x),\pi_2(x))\).`,
    idee:r`Der Kern ist sofort da: \(\ker\Phi=U_1\cap U_2\). Für die Surjektivität baut man zu \((a+U_1,\ b+U_2)\) ein Urbild, indem man \(a-b\) in \(U_1+U_2\) zerlegt.`,
    teile:[
      { k:"(a)", auf:r`\(\Phi\) ist linear.`,
        b:r`Im Produkt wird komponentenweise gerechnet, und \(\pi_1,\pi_2\) sind linear:
          \[\Phi(\alpha x+y)=\big(\alpha\pi_1(x)+\pi_1(y),\ \alpha\pi_2(x)+\pi_2(y)\big)=\alpha\,\Phi(x)+\Phi(y).\]` },
      { k:"(b)", auf:r`\(\Phi\) injektiv \(\Leftrightarrow U_1\cap U_2=\{0\}\).`,
        b:r`\(\Phi(x)=0\) heißt \(x+U_1=U_1\) und \(x+U_2=U_2\), also \(x\in U_1\) und \(x\in U_2\). Somit \(\ker\Phi=U_1\cap U_2\), und eine lineare Abbildung ist genau dann injektiv, wenn ihr Kern \(\{0\}\) ist.` },
      { k:"(c)", auf:r`\(\Phi\) surjektiv \(\Leftrightarrow V=U_1+U_2\).`,
        b:r`<p><b>„\(\Leftarrow\)“:</b> Sei \(V=U_1+U_2\) und \((a+U_1,\ b+U_2)\) gegeben. Schreibe \(a-b=u_1+u_2\) mit \(u_i\in U_i\) und setze \(x:=a-u_1=b+u_2\). Dann \(x-a=-u_1\in U_1\) und \(x-b=u_2\in U_2\), also \(\Phi(x)=(a+U_1,\ b+U_2)\).</p>
          <p><b>„\(\Rightarrow\)“:</b> Sei \(\Phi\) surjektiv und \(v\in V\). Wähle \(x\) mit \(\Phi(x)=(v+U_1,\ 0+U_2)\). Dann \(x-v\in U_1\) und \(x\in U_2\), also \(v=(v-x)+x\in U_1+U_2\).</p>` },
      { k:"(d)", auf:r`\(\Phi\) bijektiv \(\Leftrightarrow V=U_1\oplus U_2\).`,
        b:r`Bijektiv heißt injektiv und surjektiv; nach (b) und (c) also \(U_1\cap U_2=\{0\}\) und \(V=U_1+U_2\) — das ist die Definition von \(V=U_1\oplus U_2\).` }
    ],
    merk:r`Für \(V=U_1\oplus U_2\) ist also \(V\cong V/U_1\times V/U_2\); dabei ist \(V/U_1\cong U_2\) und \(V/U_2\cong U_1\).` }
  ],
  praesenz:[
    { nr:"7.1", t:r`Vier Relationen prüfen`,
      h:r`(a) \(|a|=|b|\): Äquivalenzrelation, Klassen \(\{a,-a\}\). (b) \(|a-b| < 1\): nicht transitiv (\(0\sim0{,}6\sim1{,}2\)). (c) \(a\le b\): nicht symmetrisch. (d) \(a+b=1\) auf \(\Z\): nicht reflexiv (\(2a=1\) ist unlösbar).` },
    { nr:"7.2", t:r`Affiner und linearer Unterraum zu denselben Punkten`,
      h:r`(a) \(a_0+\sum\lambda_i(a_i-a_0)=(1-\sum\lambda_i)a_0+\sum\lambda_ia_i\in U\). (b) Mit \(U_0=\lh{a_i-a_0}\) ist \(U=U_0+Ka_0\). Liegt \(0\) in \(A\), so ist \(a_0\in U_0\) und \(U=U_0\); sonst kommt mit \(a_0\) genau eine Dimension dazu.` }
  ],
  zusatz:[
    { nr:"7.5", t:r`Dimension des Raums der linearen Abbildungen`, h:r`\(\dim\Hom_K(V,W)=\dim V\cdot\dim W\): Eine Basis bilden die Abbildungen, die einen Basisvektor von \(V\) auf einen Basisvektor von \(W\) schicken und alle anderen auf \(0\).` },
    { nr:"7.6", t:r`Rangabschätzung für eine Komposition`, h:r`Dimensionsformel für \(g\) eingeschränkt auf \(\im f\): \(\rg(g\circ f)=\rg f-\dim(\ker g\cap\im f)\ge\rg f-(\dim V_2-\rg g)\).` },
    { nr:"7.7", t:r`Wann ist die Vereinigung zweier affiner Unterräume affin?`, h:r`(a) Mit \(x\in A_1\setminus A_2\), \(y\in A_2\setminus A_1\) läge \(z=(1-t)x+ty\) in einem der beiden; dann ließe sich \(y\) bzw. \(x\) als affine Kombination zurückgewinnen — Widerspruch. (b) \(V=\F_2\), \(A_1=\{0\}\), \(A_2=\{1\}\).` },
    { nr:"7.8", t:r`Komplexe Konjugation und lineare Abbildungen \(\C\to\C\)`, h:r`(a) \(\overline{i\cdot1}=-i\neq i\cdot\bar1\). (b) \(\R\)-linear: \(z\mapsto\alpha z+\beta\bar z\) mit \(\alpha,\beta\in\C\). (c) \(\C\)-linear: \(z\mapsto cz\).` }
  ] }
];
})();
