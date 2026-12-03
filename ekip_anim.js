// Project Silent · Steam · jam kabini ile yeni denizaltının karşılaştırması (960×540)
(function () {
const W = 960, H = 540, TAU = Math.PI * 2;
const COL = { tx: "#ece8de", mut: "#8d979c", line: "#2e3a42", acc: "#e2513a", ok: "#5fcf7a", amb: "#e8a838", teal: "#3fb3a2", hull: "#1b2429", room: "#141b1f", pipe: "#7a6a48" };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, mix = (a, b, k) => a + (b - a) * k;
function T(x, s, px, py, o = {}) { x.fillStyle = o.c || COL.tx; x.font = `${o.w || 600} ${o.s || 14}px "Segoe UI",Arial`; x.textAlign = o.a || "center"; x.textBaseline = "middle"; x.fillText(window.psT ? psT(s) : s, px, py); }
function R(x, a, b, w, h, f, st, lw = 2, r = 0) { x.beginPath(); x.roundRect(a, b, w, h, r); if (f) { x.fillStyle = f; x.fill(); } if (st) { x.strokeStyle = st; x.lineWidth = lw; x.stroke(); } }
function C(x, a, b, r, f, st, lw = 2) { x.beginPath(); x.arc(a, b, r, 0, TAU); if (f) { x.fillStyle = f; x.fill(); } if (st) { x.strokeStyle = st; x.lineWidth = lw; x.stroke(); } }
// oyuncu: baş + gövde, altında kısa ad
function man(x, a, b, c, lab, al = 1) {
  x.globalAlpha = al; R(x, a - 7, b - 6, 14, 24, c, null, 0, 5); C(x, a, b - 13, 7, c);
  if (lab) T(x, lab, a, b + 30, { s: 12, c: COL.tx, w: 600 }); x.globalAlpha = 1;
}
// aşamalar: jam · gemi büyür · odalar · ekip · yakın ses · boru · bekle
const STEP_OF = i => i === 0 ? 0 : i <= 2 ? 1 : i === 3 ? 2 : i === 4 ? 3 : 4;
window.EKIP_STEPS = { n: 5, start: [0, 3, 7.6, 10.2, 13.2], still: [2.8, 7.5, 10, 12.4, 15.8], of: t => STEP_OF(ph(t).i), barH: 40, W: 960, H: 540 };
const D = [3, 2.4, 2.2, 2.6, 3, 3.2, 2];
function ph(t) { const tot = D.reduce((p, q) => p + q, 0); let u = t % tot; for (let i = 0; i < D.length; i++) { if (u < D[i]) return { i, k: u / D[i], u: t % tot }; u -= D[i]; } return { i: D.length - 1, k: 1, u: 0 }; }
const RW = 132, X0 = 72, HY = 300, HH = 132;            // oda genişliği, gövde sol kenarı, gövde üstü, gövde yüksekliği
const ROOMS = ["MOTOR · AKÜ", "TORPİDO", "ELEKTRİK", "YATAKHANE", "RADAR", "KAPTAN"];
const rx = i => X0 + RW * i + RW / 2;                     // oda merkezi
// denizaltı silueti: L–R düz gövde, solda daralan kıç + pervane + dümen, sağda yuvarlak burun, üstte kule
function subShape(x, L, R0, T, B, o = {}) {
  const h = B - T, m = (T + B) / 2, bow = h * .5, st = Math.min(56, h * .45), fill = o.fill || COL.hull, line = o.line || "#3d4b54";
  // dümen ve pervane
  x.fillStyle = line; x.beginPath(); x.moveTo(L - st + 6, m - h * .1); x.lineTo(L - st - 10, m - h * .42); x.lineTo(L - st + 22, m - h * .14); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(L - st + 6, m + h * .1); x.lineTo(L - st - 10, m + h * .42); x.lineTo(L - st + 22, m + h * .14); x.closePath(); x.fill();
  x.beginPath(); x.ellipse(L - st - 6, m, 4, h * .2, 0, 0, TAU); x.fill();
  // kule ve periskop
  if (o.tower) { const tw = o.tower.w, th = o.tower.h, tx = o.tower.x;
    L0(x, [[tx + tw * .62, T - th + 2], [tx + tw * .62, T - th - th * .7], [tx + tw * .62 + 12, T - th - th * .7]], line, 3);
    x.beginPath(); x.moveTo(tx, T + 2); x.lineTo(tx + tw * .12, T - th); x.lineTo(tx + tw, T - th); x.lineTo(tx + tw, T + 2); x.closePath(); x.fillStyle = fill; x.fill(); x.strokeStyle = line; x.lineWidth = 3; x.stroke(); }
  // gövde
  x.beginPath(); x.moveTo(L, T); x.lineTo(R0, T); x.bezierCurveTo(R0 + bow, T, R0 + bow, B, R0, B); x.lineTo(L, B);
  x.quadraticCurveTo(L - st * .55, B, L - st, m + h * .12); x.lineTo(L - st, m - h * .12); x.quadraticCurveTo(L - st * .55, T, L, T); x.closePath();
  x.fillStyle = fill; x.fill(); x.strokeStyle = line; x.lineWidth = 3; x.stroke();
}
function L0(x, pts, st, lw) { x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.strokeStyle = st; x.lineWidth = lw; x.stroke(); }
function steps(x, i) {
  const L = ["Jam: tek kabin", "Yeni gemi: 6 oda", "4 kişilik ekip", "Yakın ses", "Konuşma boruları"], w = (W - 40) / L.length;
  const on = STEP_OF(i);
  R(x, 0, H - 40, W, 40, "rgba(0,0,0,.35)");
  L.forEach((l, j) => { const a = 20 + w * j; C(x, a + 14, H - 20, 10, j === on ? COL.acc : j < on ? "#2f4a3a" : "#1f272d", j === on ? "#fff" : null, 1.5);
    T(x, "" + (j + 1), a + 14, H - 19.5, { s: 11, c: j === on ? "#fff" : COL.mut, w: 700 });
    T(x, l, a + 30, H - 20, { s: 13, a: "left", c: j === on ? COL.tx : j < on ? "#7fae8a" : COL.mut, w: j === on ? 700 : 500 }); });
}
window.EKIP = function (x, t) {
  const p = ph(t), i = p.i, k = p.k, u = p.u;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d1a20"); g.addColorStop(1, "#081014"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = "rgba(90,160,180,.06)"; x.lineWidth = 1; for (let a = 0; a < W; a += 40) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, H - 40); x.stroke(); }

  // --- jam kabini (her zaman üstte, aynı ölçekte) ---
  const JX = X0, JY = 70, TX = X0 + RW + 100, cab = i === 0 ? ease(clamp(k * 2.5)) : 1;
  x.globalAlpha = cab;
  subShape(x, JX, JX + RW, JY, JY + HH, { line: "#8a6a2c", tower: { x: JX + RW * .3, w: 62, h: 24 } });
  R(x, JX + 8, JY + 12, RW - 16, HH - 24, COL.room, COL.amb, 2, 6);
  T(x, "JAM SÜRÜMÜ", TX, JY + 30, { s: 13, a: "left", c: COL.amb, w: 700 });
  T(x, "Tek kabinli denizaltı · 2 oyuncu", TX, JY + 56, { s: 22, a: "left", w: 700 });
  T(x, "İki oyuncu yan yana, aynı odada çalışır", TX, JY + 84, { s: 14, a: "left", c: COL.mut, w: 500 });
  const wob = Math.sin(u * 2.2) * 14;
  man(x, JX + 44 + wob, JY + 74, COL.ok); man(x, JX + 92 - wob * .6, JY + 74, COL.amb); x.globalAlpha = 1;

  // --- yeni gövde: kabinin altından 6 oda boyuna büyür ---
  if (i >= 1) {
    const gw = i === 1 ? mix(RW, RW * 6, ease(k)) : RW * 6;
    const al = i === 1 ? clamp(k * 3) : 1;
    x.globalAlpha = al;
    // ölçü oku: jam kabini = bir oda
    x.setLineDash([5, 6]); x.strokeStyle = "rgba(232,168,56,.5)"; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(JX, JY + HH); x.lineTo(JX, HY); x.moveTo(JX + RW, JY + HH); x.lineTo(JX + RW, HY); x.stroke(); x.setLineDash([]);
    const ts = clamp((gw - RW * 4.6) / (RW * 1.4));
    subShape(x, X0, X0 + gw, HY, HY + HH, ts > 0 ? { tower: { x: rx(4) - 20, w: 110, h: 36 * ts } } : {});
    T(x, "STEAM SÜRÜMÜ", TX, HY - 80, { s: 13, a: "left", c: COL.teal, w: 700 });
    T(x, i >= 3 ? "Altı odalı denizaltı · 4 oyuncu" : "Altı odalı denizaltı", TX, HY - 54, { s: 22, a: "left", w: 700 });
    x.globalAlpha = 1;
  }
  // --- odalar ---
  if (i >= 2) {
    const n = i === 2 ? Math.floor(clamp(k * 1.15) * 6 + .0001) : 6;
    for (let r = 0; r < n; r++) {
      const a = X0 + RW * r + 8;
      R(x, a, HY + 12, RW - 16, HH - 24, COL.room, COL.line, 2, 6);
      T(x, ROOMS[r], rx(r), HY + HH + 20, { s: 12, c: r === 5 ? COL.acc : COL.mut, w: 700 });
    }
    T(x, "Jam denizaltısı, yeni gemide tek bir oda büyüklüğünde", TX, JY + 112, { s: 13, a: "left", c: COL.amb, w: 600 });
  }
  // --- ekip: kaptan önde, üç kişi odalarda ---
  let crew = null;
  if (i >= 3) {
    const al = i === 3 ? clamp(k * 2) : 1, cy = HY + HH / 2 + 2, s = u * .55;
    const mA = rx(0) + Math.sin(s) * 30, mB = mix(rx(2), rx(3), (Math.sin(s * .8) + 1) / 2), mC = rx(4) + Math.cos(s * 1.2) * 22;
    crew = { K: [rx(5) + 18, cy], A: [mA, cy], B: [mB, cy], C: [mC, cy] };
    man(x, crew.K[0], cy, COL.acc, "Kaptan", al); man(x, mA, cy, COL.ok, "Mürettebat", al);
    man(x, mB, cy, COL.ok, "Mürettebat", al); man(x, mC, cy, COL.ok, "Mürettebat", al);
  }
  // --- yakın ses: halka yalnızca kendi odasında kalır ---
  if (i === 4 || i === 6) {
    x.save(); x.beginPath(); x.rect(X0 + RW * 5 + 8, HY + 12, RW - 16, HH - 24); x.clip();
    for (let q = 0; q < 3; q++) { const r = ((u * 60 + q * 40) % 120); C(x, crew.K[0], crew.K[1] - 6, r, null, `rgba(63,179,162,${(1 - r / 120) * .8})`, 2); }
    x.restore();
    if (i === 4) T(x, "Yakın ses: yalnızca aynı odadakiler duyar, çelik bölmeler sesi keser", W / 2, HY + HH + 58, { s: 15, c: COL.teal, w: 600 });
  }
  // --- konuşma boruları: kaptandan motor odasına ---
  if (i >= 5) {
    const py = HY + 22, al = i === 5 ? clamp(k * 3) : 1;
    x.globalAlpha = al; x.strokeStyle = COL.pipe; x.lineWidth = 5; x.beginPath(); x.moveTo(rx(0), py); x.lineTo(rx(5) + 18, py); x.stroke();
    for (let r = 0; r < 6; r++) { R(x, rx(r) - 7, py - 2, 14, 14, "#5a4c32", COL.pipe, 2, 3); }
    x.globalAlpha = 1;
    if (i === 5) {
      const q = clamp(k * 1.4), px = mix(rx(5) + 18, rx(0), ease(q));
      C(x, px, py, 9, COL.amb); C(x, px, py, 16, null, "rgba(232,168,56,.45)", 2);
      R(x, rx(5) - 70, py - 52, 140, 30, "rgba(5,10,12,.85)", COL.amb, 1.5, 4); T(x, "“Motor, yakıt!”", rx(5), py - 37, { s: 14, c: COL.amb, w: 700 });
      if (q > .97) { R(x, rx(0) - 64, py - 52, 128, 30, "rgba(5,10,12,.85)", COL.ok, 1.5, 4); T(x, "“Anlaşıldı!”", rx(0), py - 37, { s: 14, c: COL.ok, w: 700 }); }
      T(x, "Konuşma boruları odaları birbirine bağlar; kaptan her odaya kendi borusundan ulaşır", W / 2, HY + HH + 58, { s: 15, c: COL.amb, w: 600 });
    }
  }
  steps(x, i);
};
})();
