/* Abbildungen für die Kurzform-Karten: kleine, schlichte Skizzen (SVG) und Mini-Tabellen (HTML).
   Aufruf: FIG.<name>() liefert HTML. Farben laufen über Klassen (ca cb cc cd ce cm), hell/dunkel passt sich von selbst an.
   Regel: kein KaTeX im SVG — Beschriftungen sind einfacher Text (Unicode). */
window.FIG = (function(){
  const n = v => String(Math.round(v * 10) / 10);
  const S = (w, h, inner) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;
  const L = (x1, y1, x2, y2, c = "") => `<line class="l ${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const head = (x, y, a, c) => {                       /* Pfeilspitze bei (x,y), Richtung a */
    const s = 8, w = 0.4, p = d => `${n(x - s * Math.cos(a + d))},${n(y - s * Math.sin(a + d))}`;
    return `<polygon class="ff ${c}" points="${n(x)},${n(y)} ${p(w)} ${p(-w)}"/>`;
  };
  const A = (x1, y1, x2, y2, c = "") => {              /* gerader Pfeil */
    const a = Math.atan2(y2 - y1, x2 - x1);
    return L(x1, y1, x2 - 4 * Math.cos(a), y2 - 4 * Math.sin(a), c) + head(x2, y2, a, c);
  };
  const AQ = (x1, y1, cx, cy, x2, y2, c = "") =>       /* gebogener Pfeil (quadratische Kurve) */
    `<path class="l ${c}" d="M${n(x1)},${n(y1)} Q${n(cx)},${n(cy)} ${n(x2)},${n(y2)}"/>` + head(x2, y2, Math.atan2(y2 - cy, x2 - cx), c);
  const D = (x, y, c = "", r = 3.3) => `<circle class="ff ${c}" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
  const O = (x, y, c = "", r = 3.3) => `<circle class="l ${c}" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
  const E = (x, y, rx, ry, c = "") => `<ellipse class="l ${c}" cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}"/>`;
  const R = (x, y, w, h, c = "") => `<rect class="l ${c}" x="${n(x)}" y="${n(y)}" width="${w}" height="${h}"/>`;
  const T = (x, y, s, c = "") => `<text class="${c}" x="${n(x)}" y="${n(y)}">${s}</text>`;
  const tab = (head, rows, cls = "") => `<table class="wt ${cls}"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` +
    rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("") + `</table>`;
  const F = {};

  /* ---------- Mengen ---------- */
  const venn = (x, y, r, d, mode) => {
    const a = x - d / 2, b = x + d / 2, hh = Math.sqrt(r * r - d * d / 4);
    const cA = `<circle class="ff" cx="${n(a)}" cy="${y}" r="${r}"/>`, cB = `<circle class="ff" cx="${n(b)}" cy="${y}" r="${r}"/>`;
    const lens = c => `<path class="${c}" d="M${n(x)},${n(y - hh)} A${r},${r} 0 0 1 ${n(x)},${n(y + hh)} A${r},${r} 0 0 1 ${n(x)},${n(y - hh)} Z"/>`;
    let fill = "";
    if(mode === "cup") fill = `<g class="grp ca">${cA}${cB}</g>`;
    if(mode === "cap") fill = `<g class="grp ca">${lens("ff")}</g>`;
    if(mode === "diff") fill = `<g class="grp ca">${cA}</g><circle class="fp" cx="${n(b)}" cy="${y}" r="${r}"/>`;
    if(mode === "sym") fill = `<g class="grp ca">${cA}${cB}</g>` + lens("fp");
    return fill + O(a, y, "", r) + O(b, y, "", r) + T(a - r * 0.55, y - r - 5, "A", "ts") + T(b + r * 0.55, y - r - 5, "B", "ts");
  };
  F.venn3 = () => S(300, 104, venn(52, 50, 24, 26, "cup") + T(52, 98, "A ∪ B") + venn(150, 50, 24, 26, "cap") + T(150, 98, "A ∩ B") +
    venn(248, 50, 24, 26, "diff") + T(248, 98, "A ∖ B"));
  F.vennsym = () => S(200, 104, venn(100, 50, 30, 32, "sym") + T(100, 99, "A △ B"));
  const nest = (outer, inner, dot) => S(240, 132, E(120, 66, 106, 58) + E(98, 72, 52, 32, "f ca") + T(196, 40, outer) + T(98, 77, inner, "ca") +
    (dot ? D(98, 54, "ca") + T(110, 58, dot, "ts tl") : ""));
  F.teilmenge = () => nest("B", "A");
  F.untergruppe = () => nest("G", "H", "e");
  F.kart = () => {
    const xs = [84, 134, 184], ys = [84, 44];
    let s = L(60, 104, 214, 104, "cm") + L(60, 104, 60, 22, "cm");
    xs.forEach((x, i) => { s += T(x, 121, String(i + 1)); });
    s += T(44, 88, "a") + T(44, 48, "b") + T(226, 122, "X", "ti") + T(44, 22, "Y", "ti");
    xs.forEach(x => ys.forEach(y => { s += (x === 134 && y === 44) ? D(x, y, "ca", 4.4) : D(x, y, "cm"); }));
    return S(240, 128, s + T(142, 32, "(2, b)", "ca tl"));
  };

  /* ---------- Abbildungen ---------- */
  const mapd = (ox, ly, ry, pairs, c) => {                         /* Pfeildiagramm: links ly[], rechts ry[] */
    let s = E(ox + 22, 58, 15, 50, "cm") + E(ox + 78, 58, 15, 50, "cm");
    const hit = new Set(pairs.map(p => p[1]));
    ly.forEach(y => { s += D(ox + 22, y); });
    ry.forEach((y, i) => { s += hit.has(i) ? D(ox + 78, y) : O(ox + 78, y, "ce"); });
    pairs.forEach(p => { s += A(ox + 28, ly[p[0]], ox + 72, ry[p[1]], c); });
    return s;
  };
  F.maps3 = () => S(300, 128,
    mapd(0, [30, 58, 86], [22, 46, 70, 94], [[0, 0], [1, 1], [2, 3]], "ca") + T(50, 124, "injektiv") +
    mapd(100, [22, 46, 70, 94], [30, 58, 86], [[0, 0], [1, 0], [2, 1], [3, 2]], "cb") + T(150, 124, "surjektiv") +
    mapd(200, [30, 58, 86], [30, 58, 86], [[0, 1], [1, 0], [2, 2]], "cc") + T(250, 124, "bijektiv"));
  F.bildurbild = () => {
    const lx = 62, rx = 198, ly = [28, 54, 84, 110], ry = [34, 70, 104];
    let s = E(lx, 69, 40, 62) + E(rx, 69, 40, 62);
    s += E(lx, 41, 15, 26, "f ca") + O(rx, 34, "f ca", 12) + E(rx, 87, 15, 30, "f cb") + E(lx, 97, 15, 26, "f cb");
    ly.forEach(y => { s += D(lx, y); });
    ry.forEach(y => { s += D(rx, y); });
    [[0, 0], [1, 0], [2, 1], [3, 2]].forEach(p => { s += A(lx + 7, ly[p[0]], rx - 7, ry[p[1]], "cm"); });
    return S(260, 150, s + T(lx, 147, "X", "ti") + T(rx, 147, "Y", "ti") + T(130, 14, "f", "ti"));
  };
  F.kompo = () => S(260, 96, T(36, 70, "X", "ti tb") + T(130, 70, "Y", "ti tb") + T(224, 70, "Z", "ti tb") +
    A(50, 66, 114, 66, "ca") + A(146, 66, 208, 66, "cb") + T(82, 58, "f", "ti ca") + T(177, 58, "g", "ti cb") +
    AQ(40, 50, 130, 2, 218, 49, "cm da") + T(130, 20, "g ∘ f", "ti"));
  F.kette = () => S(300, 62, T(20, 40, "V", "ti tb") + T(104, 40, "V / ker f", "ti tb") + T(204, 40, "im f", "ti tb") + T(282, 40, "W", "ti tb") +
    A(32, 36, 64, 36, "ca") + A(144, 36, 180, 36, "cc") + A(228, 36, 268, 36, "cb") +
    T(48, 26, "π", "ti ca") + T(162, 26, "≅", "cc") + T(248, 26, "⊆", "cb") +
    T(48, 56, "surjektiv", "ts cm") + T(248, 56, "injektiv", "ts cm"));

  /* ---------- Induktion, Restklassen, komplexe Zahlen ---------- */
  F.domino = () => {
    const ang = [58, 38, 20, 6, 0, 0], lab = ["n₀", "", "", "n", "n+1", ""];
    let s = L(14, 104, 226, 104, "cm");
    ang.forEach((a, i) => {
      const x = 34 + 32 * i;
      s += `<rect class="l ${a ? "f ca" : ""}" x="${x}" y="58" width="9" height="46" transform="rotate(${a} ${x + 9} 104)"/>`;
      if(lab[i]) s += T(x + 5, 121, lab[i], "ts");
    });
    return S(240, 128, s + A(20, 52, 44, 60, "ca"));
  };
  F.uhr = () => {
    const cx = 120, cy = 72, r = 44, pt = k => [cx + r * Math.cos((-90 + 72 * k) * Math.PI / 180), cy + r * Math.sin((-90 + 72 * k) * Math.PI / 180)];
    let s = O(cx, cy, "cm", r);
    for(let k = 0; k < 5; k++){
      const [x, y] = pt(k), lx = cx + (r + 15) * Math.cos((-90 + 72 * k) * Math.PI / 180), ly = cy + (r + 15) * Math.sin((-90 + 72 * k) * Math.PI / 180) + 4;
      s += D(x, y, k === 3 ? "ca" : k === 2 ? "cb" : "", 4) + T(lx, ly, String(k), k === 3 ? "ca tb" : k === 2 ? "cb tb" : "");
    }
    [[3, 4], [4, 0], [0, 1], [1, 2]].forEach(([a, b]) => {
      const p = pt(a), q = pt(b), dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), u = 8 / len;
      s += A(p[0] + dx * u, p[1] + dy * u, q[0] - dx * u, q[1] - dy * u, "ca");
    });
    return S(240, 148, s);
  };
  F.gauss = () => {
    const ox = 112, oy = 92, u = 22;
    let s = A(18, oy, 232, oy, "cm") + A(ox, 142, ox, 8, "cm") + T(226, oy + 15, "Re", "ts") + T(ox + 15, 16, "Im", "ts");
    const zx = ox + 3 * u, zy = oy - 2 * u;
    s += L(zx, zy, zx, oy, "cm da") + L(zx, zy, ox, zy, "cm da") + T(zx, oy + 14, "a", "ti ts") + T(ox - 8, zy + 4, "b", "ti ts tr");
    s += A(ox, oy, zx, zy, "ca th") + T(zx + 4, zy - 7, "z = a + bi", "ca");
    s += A(ox, oy, ox - 2 * u, oy - 3 * u, "cb th") + T(ox - 2 * u - 4, oy - 3 * u - 6, "i · z", "cb");
    s += A(ox, oy, zx, oy + 2 * u, "cm da") + T(zx + 12, oy + 2 * u + 4, "z̄", "cm");
    s += `<path class="l cm" d="M${ox + 10},${n(oy - 6.7)} L${n(ox + 3.3)},${n(oy - 16.7)} L${n(ox - 6.7)},${oy - 10}"/>`;
    return S(250, 150, s);
  };

  /* ---------- Vektorräume ---------- */
  F.vektor = () => {
    const o = [38, 116], a = [112, -22], b = [34, -68];
    const pa = [o[0] + a[0], o[1] + a[1]], pb = [o[0] + b[0], o[1] + b[1]], ps = [pa[0] + b[0], pa[1] + b[1]];
    return S(250, 134, L(pa[0], pa[1], ps[0], ps[1], "cm da") + L(pb[0], pb[1], ps[0], ps[1], "cm da") +
      A(o[0], o[1], o[0] + 1.6 * a[0], o[1] + 1.6 * a[1], "ca da") + A(o[0], o[1], pa[0], pa[1], "ca th") + A(o[0], o[1], pb[0], pb[1], "cb th") +
      A(o[0], o[1], ps[0], ps[1], "th") + T(98, 122, "a", "ti ca") + T(42, 76, "b", "ti cb") + T(100, 60, "a + b", "ti") + T(224, 96, "λ a", "ti ca"));
  };
  F.uvr = () => S(240, 150, L(12, 80, 228, 80, "cm") + L(120, 142, 120, 8, "cm") +
    L(40, 128, 200, 32, "cc th") + L(84, 142, 228, 55.6, "ce da") + D(120, 80, "", 3.6) + T(110, 96, "0", "ts") +
    T(52, 104, "U", "ti cc tb") + T(232, 128, "a + U: kein UVR", "ce tr ts"));
  F.achsen = () => S(240, 140, L(14, 84, 226, 84, "ca th") + L(104, 132, 104, 10, "cb th") +
    L(164, 84, 164, 34, "cm da") + L(104, 34, 164, 34, "cm da") + A(104, 84, 164, 84, "ca") + A(104, 84, 104, 34, "cb") +
    D(164, 34, "ce", 4.2) + T(170, 28, "u₁ + u₂", "ce tl") + T(214, 100, "U₁", "ca") + T(88, 20, "U₂", "cb") + T(138, 100, "u₁", "ts ca") + T(92, 60, "u₂", "ts cb"));
  const gitter = (o, v, w, nv, nw, lv, lw) => {                    /* schiefes Gitter aus v und w */
    let s = "";
    for(let j = 0; j <= nw; j++) s += L(o[0] + j * w[0], o[1] + j * w[1], o[0] + j * w[0] + lv * v[0], o[1] + j * w[1] + lv * v[1], "cm tn");
    for(let i = 0; i <= nv; i++) s += L(o[0] + i * v[0], o[1] + i * v[1], o[0] + i * v[0] + lw * w[0], o[1] + i * v[1] + lw * w[1], "cm tn");
    return s;
  };
  F.span = () => {
    const o = [56, 112], v = [42, -8], w = [15, -36];
    return S(250, 132, gitter(o, v, w, 3, 2, 3.3, 2.35) + A(o[0], o[1], o[0] + v[0], o[1] + v[1], "ca th") + A(o[0], o[1], o[0] + w[0], o[1] + w[1], "cb th") +
      D(o[0] + 2 * v[0] + w[0], o[1] + 2 * v[1] + w[1], "ce", 4.2) + T(o[0] + 2 * v[0] + w[0] + 8, o[1] + 2 * v[1] + w[1] - 8, "2v + w", "ce tl") +
      T(82, 125, "v", "ti ca") + T(50, 86, "w", "ti cb"));
  };
  F.linabh = () => S(256, 132,
    A(22, 96, 84, 86, "ca th") + A(22, 96, 38, 40, "cb th") + T(56, 106, "a₁", "ca ts") + T(18, 62, "a₂", "cb ts") + T(56, 127, "linear unabhängig", "ts") +
    L(128, 20, 128, 116, "cm tn") +
    L(202, 86, 218, 30, "cm da") + L(156, 40, 218, 30, "cm da") + A(140, 96, 202, 86, "ca th") + A(140, 96, 156, 40, "cb th") + A(140, 96, 218, 30, "ce th") +
    T(176, 106, "a₁", "ca ts") + T(138, 62, "a₂", "cb ts") + T(214, 20, "a₃ = a₁ + a₂", "ce ts") + T(194, 127, "linear abhängig", "ts"));
  F.basis = () => {
    const o = [48, 114], v = [46, -6], w = [19, -39], p = [o[0] + 2 * v[0] + w[0], o[1] + 2 * v[1] + w[1]];
    return S(256, 132, gitter(o, v, w, 3, 2, 3.3, 2.3) + L(o[0] + 2 * v[0], o[1] + 2 * v[1], p[0], p[1], "cb da th") + L(o[0], o[1], o[0] + 2 * v[0], o[1] + 2 * v[1], "ca da th") +
      A(o[0], o[1], o[0] + v[0], o[1] + v[1], "ca th") + A(o[0], o[1], o[0] + w[0], o[1] + w[1], "cb th") + A(o[0], o[1], p[0], p[1], "th") +
      T(70, 128, "b₁", "ca ts") + T(42, 88, "b₂", "cb ts") + T(p[0] + 8, p[1] - 6, "v", "ti tl"));
  };
  F.dim = () => S(290, 92, D(36, 42, "ca", 4.4) + L(82, 58, 132, 26, "ca th") +
    `<path class="l f ca" d="M152,60 L194,60 L206,28 L164,28 Z"/>` +
    R(226, 36, 30, 30, "ca") + R(238, 24, 30, 30, "ca") + L(226, 36, 238, 24, "ca") + L(256, 36, 268, 24, "ca") + L(226, 66, 238, 54, "ca") + L(256, 66, 268, 54, "ca") +
    T(36, 86, "dim 0", "ts") + T(107, 86, "dim 1", "ts") + T(179, 86, "dim 2", "ts") + T(247, 86, "dim 3", "ts"));
  F.direkt = () => {
    const o = [106, 90], du = [1, -0.15], dw = [0.35, -1];
    const u = [o[0] + 72 * du[0], o[1] + 72 * du[1]], w = [o[0] + 56 * dw[0], o[1] + 56 * dw[1]], v = [u[0] + 56 * dw[0], u[1] + 56 * dw[1]];
    return S(244, 156, L(o[0] - 92 * du[0], o[1] - 92 * du[1], o[0] + 128 * du[0], o[1] + 128 * du[1], "ca") + L(o[0] - 58 * dw[0], o[1] - 58 * dw[1], o[0] + 80 * dw[0], o[1] + 80 * dw[1], "cb") +
      L(u[0], u[1], v[0], v[1], "cm da") + L(w[0], w[1], v[0], v[1], "cm da") + A(o[0], o[1], u[0], u[1], "ca th") + A(o[0], o[1], w[0], w[1], "cb th") + A(o[0], o[1], v[0], v[1], "th") +
      T(24, 120, "U", "ti ca tb") + T(74, 150, "U′", "ti cb tb") + T(148, 100, "u", "ti ca") + T(104, 56, "u′", "ti cb") + T(160, 46, "v", "ti"));
  };
  F.dimformel = () => {
    let s = "";
    for(let i = 0; i < 5; i++) s += R(35 + 34 * i, 46, 30, 30, i < 2 ? "f ca" : i === 2 ? "f cd" : "f cb");
    s += L(35, 38, 133, 38, "ca th") + L(35, 34, 35, 42, "ca") + L(133, 34, 133, 42, "ca") + T(84, 28, "Basis von U", "ca ts");
    s += L(103, 86, 201, 86, "cb th") + L(103, 82, 103, 90, "cb") + L(201, 82, 201, 90, "cb") + T(152, 103, "Basis von U′", "cb ts");
    return S(240, 112, s + T(118, 66, "∩", "cd tb"));
  };

  /* ---------- Lineare Abbildungen ---------- */
  F.linabb = () => {
    let s = "";
    for(let i = 0; i <= 3; i++) s += L(20 + 22 * i, 100, 20 + 22 * i, 34, "cm tn") + L(20, 100 - 22 * i, 86, 100 - 22 * i, "cm tn");
    s += A(20, 100, 42, 100, "ca th") + A(20, 100, 20, 78, "cb th") + T(34, 114, "e₁", "ca ts") + T(9, 86, "e₂", "cb ts");
    s += A(98, 52, 128, 52, "") + T(113, 44, "f", "ti");
    const o = [140, 100], v = [25, -6], w = [10, -21];
    s += gitter(o, v, w, 3, 3, 3, 3) + A(o[0], o[1], o[0] + v[0], o[1] + v[1], "ca th") + A(o[0], o[1], o[0] + w[0], o[1] + w[1], "cb th");
    return S(256, 118, s + T(172, 113, "f(e₁)", "ca ts") + T(132, 84, "f(e₂)", "cb ts tr"));
  };
  F.projektion = () => S(240, 148, L(14, 96, 226, 96, "ca th") + L(108, 140, 108, 10, "cb th") +
    D(162, 36, "", 3.6) + A(162, 41, 162, 91, "cm da") + D(58, 58, "", 3.6) + A(58, 63, 58, 91, "cm da") + D(108, 44, "cb", 3.6) + AQ(113, 48, 126, 72, 111, 92, "cb da") +
    D(108, 96, "", 4) + T(98, 111, "0", "ts") + T(206, 112, "im f", "ti ca tb") + T(126, 20, "ker f", "ti cb tb") + T(176, 34, "(x, y)", "ts tl") + T(172, 112, "(x, 0)", "ts"));
  F.rangbar = () => S(240, 100, L(20, 30, 220, 30, "th") + L(20, 26, 20, 34) + L(220, 26, 220, 34) + T(120, 20, "dim V") +
    R(20, 42, 80, 28, "f cm") + R(100, 42, 120, 28, "f cc") + T(60, 61, "dim ker f") + T(160, 61, "rg f = dim im f") +
    T(60, 88, "geht verloren", "ts cm") + T(160, 88, "kommt im Bild an", "ts cc"));
  F.klassen = () => S(240, 136, R(6, 6, 228, 124, "cm da") + T(222, 24, "M", "ti") +
    E(56, 48, 38, 28, "f ca") + D(42, 44, "ca") + D(68, 56, "ca") + T(42, 36, "a", "ti ts") + T(74, 50, "b", "ti ts tl") + T(56, 92, "[a] = [b]", "ca ts") +
    E(146, 40, 36, 22, "f cb") + D(132, 38, "cb") + D(156, 44, "cb") + D(146, 30, "cb") +
    E(170, 96, 44, 24, "f cc") + D(150, 96, "cc") + D(176, 88, "cc") + D(192, 102, "cc") +
    E(88, 112, 22, 13, "f cd") + D(88, 112, "cd"));
  F.affin = () => S(240, 148, L(12, 92, 228, 92, "cm tn") + L(100, 142, 100, 8, "cm tn") +
    L(20, 132, 200, 42, "ca th") + L(40, 92, 210, 7, "cb th") + A(100, 92, 130, 47, "th") + D(100, 92, "", 3.6) +
    T(92, 106, "0", "ts") + T(190, 66, "U", "ti ca tb") + T(56, 70, "a + U", "ti cb tb") + T(124, 76, "a", "ti"));
  F.quot = () => {
    const y0 = k => 50 + 24 * k, yl = (k, x) => y0(k) - 0.15 * (x - 30);
    let s = "";
    for(let k = 0; k < 5; k++) s += L(30, yl(k, 30), 212, yl(k, 212), k === 2 ? "ca th" : "cm");
    s += L(95, 150, 140, 8, "cb th");
    for(let k = 0; k < 5; k++){ const t = (159.75 - y0(k)) / 135.25; s += D(95 + 45 * t, 150 - 142 * t, k === 2 ? "" : "cb", 3.8); }
    return S(256, 158, s + T(218, yl(2, 212) + 4, "U", "ti ca tb tl") + T(218, yl(0, 212) + 4, "a + U", "ti tl") + T(148, 14, "U′", "ti cb tb tl"));
  };
  F.homsatz = () => S(240, 126, T(38, 32, "V", "ti tb") + T(204, 32, "V′", "ti tb") + T(120, 112, "V / U", "ti tb") +
    A(52, 27, 188, 27, "ca") + A(46, 40, 104, 96, "cm") + A(138, 96, 196, 40, "cb da") +
    T(120, 18, "f", "ti ca") + T(64, 78, "π", "ti") + T(180, 80, "f̄", "ti cb") + T(120, 58, "f = f̄ ∘ π", "ts cm"));
  F.linform = () => {
    let s = "";
    for(let c = 0; c < 4; c++) s += L(40 + 45 * c, 132, 85 + 45 * c, 17, c ? "ca" : "ca th") + T(87 + 45 * c, 12, "φ = " + c, "ts ca");
    return S(256, 150, s + A(58.8, 84, 161.3, 52, "th") + D(58.8, 84, "", 3.6) + T(50, 100, "0", "ts") + T(112, 58, "v", "ti") + T(128, 146, "φ(v) = 2", "ts"));
  };
  F.dualtri = () => S(250, 130, T(36, 34, "U", "ti tb") + T(196, 34, "V", "ti tb") + T(196, 118, "K", "ti tb") +
    A(50, 29, 180, 29, "ca") + A(196, 42, 196, 100, "cb") + A(48, 40, 182, 108, "cd da") +
    T(115, 20, "f", "ti ca") + T(210, 74, "φ", "ti cb") + T(92, 92, "f*(φ) = φ ∘ f", "ti cd ts"));

  /* ---------- Besondere Operatoren ---------- */
  F.opsim = () => {                                    /* a ~ b :<=> a - b ganz: gleiche Farbe = äquivalent */
    const x = t => 30 + 76 * t, y = 66;
    let s = L(14, y, 292, y, "cm");
    for(let k = 0; k <= 3; k++) s += L(x(k), y - 4, x(k), y + 4, "cm") + T(x(k), y + 20, String(k), "ts cm");
    [0.3, 1.3, 2.3].forEach((t, i) => { s += D(x(t), y, "ca", 4) + T(x(t), y - 10, i + ",3", "ts tb ca"); });
    [0.8, 1.8, 2.8].forEach((t, i) => { s += D(x(t), y, "cb", 4) + T(x(t), y - 10, i + ",8", "ts tb cb"); });
    s += AQ(x(0.3), y - 24, x(0.8), 14, x(1.3) - 4, y - 24, "ca") + AQ(x(1.3) + 4, y - 24, x(1.8), 14, x(2.3), y - 24, "ca") +
      T(x(0.8), 18, "+1", "ts ca") + T(x(1.8), 18, "+1", "ts ca");
    return S(306, 96, s);
  };
  F.opklasse = () => {                                 /* ganze Zahlen modulo 3: drei Klassen */
    const cls = ["ca", "cb", "cc"], x = k => 24 + 23 * (k + 2), y = 34;
    let s = L(10, y, 292, y, "cm");
    for(let k = -2; k <= 9; k++){ const c = cls[((k % 3) + 3) % 3]; s += D(x(k), y, c, 4) + T(x(k), y - 11, String(k).replace("-", "−"), "ts tb " + c); }
    s += T(24, 66, "[0] = { …, −3, 0, 3, 6, 9, … }", "tl ts ca") + T(24, 84, "[1] = { …, −2, 1, 4, 7, … }", "tl ts cb") + T(24, 102, "[2] = { …, −1, 2, 5, 8, … }", "tl ts cc");
    return S(306, 112, s);
  };

  const relgrid = (M, test) => {                       /* Relation als Tabelle aller Paare (a, b): ✓ = a ∼ b */
    const lab = v => String(v).replace("-", "−");
    return `<table class="wt rel"><tr><th class="rc">a ∖ b</th>${M.map(b => `<th>${lab(b)}</th>`).join("")}</tr>` +
      M.map(a => `<tr><th>${lab(a)}</th>${M.map(b => test(a, b) ? `<td class="y">✓</td>` : `<td class="n">·</td>`).join("")}</tr>`).join("") + `</table>`;
  };
  const M5 = [-2, -1, 0, 1, 2];
  F.opsimq = () => relgrid(M5, (a, b) => a * a === b * b);
  F.opsims = () => relgrid(M5, (a, b) => a + b === 0);
  F.opklq = () => {                                    /* M = {−2, …, 2} mit a² = b²: drei Klassen */
    const x = k => 40 + 56 * (k + 2), y = 80, col = k => ["cc", "cb", "ca"][Math.abs(k)];
    let s = L(18, y, 288, y, "cm");
    M5.forEach(k => { s += D(x(k), y, col(k), 5) + T(x(k), y + 22, String(k).replace("-", "−"), "tb " + col(k)); });
    s += `<path class="l ca" d="M${x(-2)},${y - 9} Q${x(0)},-6 ${x(2)},${y - 9}"/><path class="l cb" d="M${x(-1)},${y - 9} Q${x(0)},36 ${x(1)},${y - 9}"/>`;
    return S(306, 110, s + T(x(0), 25, "{−2, 2}", "ts tb ca") + T(x(0), 47, "{−1, 1}", "ts tb cb") + T(x(0), 67, "{0}", "ts tb cc"));
  };

  /* ---------- Mini-Tabellen (HTML) ---------- */
  F.wtafel = () => tab(["A", "B", "A ⇒ B"], [["w", "w", "w"], ["w", "f", "<b>f</b>"], ["f", "w", "w"], ["f", "f", "w"]], "plain");
  F.z3 = () => tab(["+", "0", "1", "2"], [["0", "0", "1", "2"], ["1", "1", "2", "0"], ["2", "2", "0", "1"]]);
  F.f2 = () => `<div class="tabrow">` + tab(["+", "0", "1"], [["0", "0", "1"], ["1", "1", "0"]]) + tab(["·", "0", "1"], [["0", "0", "0"], ["1", "0", "1"]]) + `</div>`;
  F.f5 = () => tab(["·", "1", "2", "3", "4"], [["1", "<b>1</b>", "2", "3", "4"], ["2", "2", "4", "<b>1</b>", "3"], ["3", "3", "<b>1</b>", "4", "2"], ["4", "4", "3", "2", "<b>1</b>"]]);
  F.pascal = () => `<div class="pasc">` + [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]].map(r => `<div>${r.map(x => `<span>${x}</span>`).join("")}</div>`).join("") + `</div>`;
  return F;
})();
