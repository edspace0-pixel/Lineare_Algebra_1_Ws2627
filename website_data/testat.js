/* Testate — in Lineare Algebra 1 nur Selbsttest, NICHT zulassungsrelevant. Deshalb bewusst knapp.
     n, datum, dauer, punkte, themen[],
     aufgaben[]:  { id, nr, t, p, auf, idee, teile:[{ k, auf, b }] | b, merk?, stoff[], rez[] }
   id-Schema: t<Testat>a<Aufgabe>. Schreibregeln wie in stoff.js. */
(function(){
const r = String.raw;

window.TESTATE = [
{ n:1, datum:"26.11.2026", dauer:"45 Minuten", punkte:20, themen:["Körper", "Mengen", "Unterräume", "Konvexität"],
  aufgaben:[
  { id:"t1a1", nr:"1", t:r`Verknüpfungstafeln eines Körpers mit vier Elementen ergänzen`, p:"5 P", stoff:["B2","B1"], rez:["gruppe"],
    auf:r`\(K=\{0,1,a,b\}\) soll ein Körper werden. Vorgegeben sind nur \(1+1=0\), \(1+a=b\) und \(a\cdot a=b\). Fülle beide Tafeln aus.`,
    idee:r`Nicht raten, sondern Regeln abarbeiten: erst \(0\) und \(1\), dann \(x+x=0\), dann Symmetrie — und zum Schluss: In jeder Zeile kommt jedes Element genau einmal vor.`,
    b:r`<ol>
        <li><b>Neutrale Elemente:</b> \(x+0=x\), \(x\cdot0=0\), \(x\cdot1=x\) füllen die Zeilen und Spalten zu \(0\) und \(1\).</li>
        <li><b>\(x+x=0\):</b> \(a+a=(1+1)\cdot a=0\cdot a=0\), ebenso \(b+b=0\).</li>
        <li><b>Kommutativ:</b> Beide Tafeln sind symmetrisch zur Diagonale, also \(a+1=b\).</li>
        <li><b>Kürzen:</b> In jeder Zeile der Additionstafel steht jedes Element genau einmal; in der Multiplikationstafel gilt das für die Zeilen zu \(1,a,b\). Damit bleiben nur \(1+b=a\), \(a+b=1\), \(a\cdot b=1\), \(b\cdot b=a\).</li>
      </ol>
      <div class="tabrow">
      <table class="wt"><tr><th>+</th><th>0</th><th>1</th><th>a</th><th>b</th></tr>
        <tr><th>0</th><td>0</td><td>1</td><td>a</td><td>b</td></tr><tr><th>1</th><td>1</td><td>0</td><td>b</td><td>a</td></tr>
        <tr><th>a</th><td>a</td><td>b</td><td>0</td><td>1</td></tr><tr><th>b</th><td>b</td><td>a</td><td>1</td><td>0</td></tr></table>
      <table class="wt"><tr><th>·</th><th>0</th><th>1</th><th>a</th><th>b</th></tr>
        <tr><th>0</th><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>1</th><td>0</td><td>1</td><td>a</td><td>b</td></tr>
        <tr><th>a</th><td>0</td><td>a</td><td>b</td><td>1</td></tr><tr><th>b</th><td>0</td><td>b</td><td>1</td><td>a</td></tr></table>
      </div>`,
    merk:r`Das ist <b>nicht</b> \(\Z_4\) (dort wäre \(2\cdot2=0\)). Körper mit \(4\) Elementen gibt es trotzdem — hier ist \(b=a+1\) und \(a^2=a+1\).` },

  { id:"t1a2", nr:"2", t:r`Differenz verteilt sich auf die Vereinigung — die Umkehrung nicht`, p:"3+2 P", stoff:["A2"], rez:["mengen"],
    auf:r`(a) Zeige \((A\cup B)\setminus C=(A\setminus C)\cup(B\setminus C)\). (b) Finde in \(X=\{1,2\}\) Mengen mit \((A\setminus B)\cup C\neq(A\cup C)\setminus(B\cup C)\).`,
    idee:r`\(M\setminus C\) ist dasselbe wie \(M\cap C^c\). Dann ist (a) das Distributivgesetz. Für (b): Rechts wird \(C\) am Ende wieder weggenommen, links nicht.`,
    teile:[
      { k:"(a)", auf:r`Beweis der Gleichheit`,
        b:r`Mit \(C^c:=X\setminus C\):
          \[(A\cup B)\setminus C=(A\cup B)\cap C^c=(A\cap C^c)\cup(B\cap C^c)=(A\setminus C)\cup(B\setminus C).\]` },
      { k:"(b)", auf:r`Gegenbeispiel`,
        b:r`\(A=B=\emptyset\), \(C=\{1,2\}\): links \(\emptyset\cup\{1,2\}=\{1,2\}\), rechts \(\{1,2\}\setminus\{1,2\}=\emptyset\). (Jedes nichtleere \(C\) funktioniert.)` }
    ] },

  { id:"t1a3", nr:"3", t:r`Zwei Ebenen im \(\R^3\): Unterraum, Basen, Schnitt`, p:"2+2+1 P", stoff:["C2","C5","C6"], rez:["uvr","basis"],
    auf:r`\(U_1=\{(x,y,z)\in\R^3\mid x=y\}\), \(\ U_2=\{(x,y,z)\mid z=0\}\).`,
    idee:r`Standardprogramm: Kriterium mit drei Punkten; Basis durch „freie Variablen herausziehen“; Schnitt durch beide Bedingungen zugleich.`,
    teile:[
      { k:"(a)", auf:r`\(U_1\) ist ein Untervektorraum.`,
        b:r`\((0,0,0)\in U_1\), da \(0=0\). Aus \(x_1=y_1\) und \(x_2=y_2\) folgt \(x_1+x_2=y_1+y_2\). Aus \(x=y\) folgt \(\lambda x=\lambda y\).` },
      { k:"(b)", auf:r`Je eine Basis von \(U_1\) und \(U_2\).`,
        b:r`\(U_1=\{(x,x,z)\}=\{x(1,1,0)+z(0,0,1)\}\): Basis \((1,1,0),(0,0,1)\). \(\ U_2=\{(x,y,0)\}\): Basis \((1,0,0),(0,1,0)\). Jeweils erzeugend nach Konstruktion und unabhängig, weil keiner ein Vielfaches des anderen ist.` },
      { k:"(c)", auf:r`\(\dim(U_1\cap U_2)\)`,
        b:r`Beide Bedingungen: \(x=y\) und \(z=0\), also \(U_1\cap U_2=\{(x,x,0)\}=\lh{(1,1,0)}\). Dimension \(1\).` }
    ],
    merk:r`Passt zur Dimensionsformel: \(\dim(U_1+U_2)=2+2-1=3\) — zwei verschiedene Ebenen durch \(0\) schneiden sich in einer Geraden.` },

  { id:"t1a4", nr:"4", t:r`Konvexe Mengen: Halbebene und Unterräume`, p:"3+2 P", stoff:["C2"], rez:["uvr"],
    auf:r`\(A\subseteq V\) heißt <b>konvex</b>, wenn mit \(v,w\in A\) auch \((1-t)v+tw\in A\) für alle \(t\in[0,1]\) gilt (die ganze Verbindungsstrecke). (a) Die Halbebene \(\{(x,y)\in\R^2\mid x\ge0\}\) ist konvex. (b) Jeder Untervektorraum ist konvex.`,
    idee:r`Eine neue Definition — einfach einsetzen. Entscheidend ist nur, dass \(t\) und \(1-t\) beide \(\ge0\) sind.`,
    teile:[
      { k:"(a)", auf:r`Halbebene`,
        b:r`Seien \(v=(x_1,y_1)\), \(w=(x_2,y_2)\) mit \(x_1,x_2\ge0\) und \(t\in[0,1]\). Die erste Komponente von \((1-t)v+tw\) ist \((1-t)x_1+tx_2\ge0\), weil alle vier Zahlen \(\ge0\) sind.` },
      { k:"(b)", auf:r`Untervektorräume`,
        b:r`Sei \(U\le V\), \(v,w\in U\), \(t\in[0,1]\). \(U\) ist abgeschlossen unter Vielfachen, also \((1-t)v\in U\) und \(tw\in U\); und unter Summen, also \((1-t)v+tw\in U\).` }
    ],
    merk:r`\((1-t)v+tw\) ist eine affine Kombination (Koeffizientensumme 1) — deshalb sind auch alle affinen Unterräume konvex.` }
  ] }
];
})();
