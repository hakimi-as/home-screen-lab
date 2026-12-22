// Step Adventure: a pixel-art trail scene. Steps you log (1 step = 0.75 m) walk the hero toward the next landmark.
// Widgets cannot read Apple Health, so steps are logged with the buttons.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const CREAM = "#FFF4D6", DARK = "#2B2A44", PANEL = "#2B2A44", GOLD = "#E4B35E";
const ROUTE = [["Meadow Gate", 0], ["Willow Bridge", 750], ["Oak Village", 2250], ["Crystal Falls", 4500], ["Mountain Camp", 7500], ["Star Keep", 12000]];
const STEP_M = 0.75, DAY = 86400000;
const FORMATS = new Map(), fmt = (l, o) => { const k = l + JSON.stringify(o); if (!FORMATS.has(k)) FORMATS.set(k, new Intl.DateTimeFormat(l, o)); return FORMATS.get(k); };
const dayOf = (when, zone) => { const p = {}; for (const { type, value } of fmt("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value; return Date.UTC(p.year, p.month - 1, p.day) / DAY; };
const hourOf = (ms, zone) => +fmt("en-US", { timeZone: zone, hour: "numeric", hourCycle: "h23" }).format(new Date(ms));
const periodOf = h => (h >= 20 || h < 5 ? "night" : h < 9 ? "morning" : h < 17 ? "day" : "evening");
// ---- tiny raster toolkit
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const hex = a => "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const mk = (w, h) => ({ w, h, d: new Array(w * h).fill("#000000") });
const put = (r, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < r.w && y < r.h) r.d[y * r.w + x] = c; };
const rect = (r, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(r, x + i, y + j, c); };
const disc = (r, cx, cy, rad, c) => { for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) if (x * x + y * y <= rad * rad + rad * 0.6) put(r, cx + x, cy + y, c); };
const roof = (r, cx, top, hh, hw, c) => { for (let j = 0; j < hh; j++) { const half = Math.round(hw * (j + 1) / hh); rect(r, cx - half, top + j, 2 * half + 1, 1, c); } };
const hash = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = (n ^ (n >> 13)) * 1274126177; return ((n ^ (n >> 16)) >>> 0) % 1000 / 1000; };
const PAL = {
  day: { st: "#5FA8E6", sb: "#D2EBF7", tint: null }, morning: { st: "#F0A57F", sb: "#FBE6BC", tint: ["#FFC27A", 0.14] },
  evening: { st: "#6B4F9E", sb: "#F59A5B", tint: ["#FF8C5A", 0.16] }, night: { st: "#1D2A66", sb: "#5B6FB8", tint: ["#2A3A80", 0.28] },
};
const HERO = ["....hhhh....", "...hhhhhh...", "..hhhhhhhh..", "..hssssssh..", "..sseessss..", "..ssssssss..", "..rgggggg...", ".rrgggggg...", ".rrkkkkkk...", ".rrgggggg.s.", "..rgggggg.s.", "..rppppppp..", "...pp..pp...", "...pp..pp...", "..bbb..bbb..", "..bbb..bbb.."];
const HC = { h: "#7A4A2B", s: "#F2C79B", e: "#34354E", g: "#4F8A5B", r: "#B94345", k: "#E4B35E", p: "#5A4B7A", b: "#5B3A29" };
function feature(r, seg, x, y, s, hz) {
  const R = (a, b, w, h, c) => rect(r, x + a * s, y + b * s, w * s, h * s, c);
  if (seg === 0) { R(-5, -8, 2, 9, "#8A5A34"); R(5, -8, 2, 9, "#8A5A34"); R(-5, -9, 12, 2, "#A87444"); }
  else if (seg === 1) { rect(r, 0, y - 1 * s, r.w, 3 * s, "#5DA9DD"); R(-7, -6, 15, 4, "#B7B3A8"); R(-5, -2, 11, 3, "#B7B3A8"); R(-2, -1, 5, 2, "#5DA9DD"); }
  else if (seg === 2) { for (const [a, c] of [[-8, "#F0E2C0"], [3, "#F5D9A8"]]) { R(a, -6, 7, 6, c); roof(r, x + (a + 3) * s, y - 11 * s, 5 * s, 5 * s, "#B94345"); R(a + 2, -4, 2, 4, "#7A4A2B"); } }
  else if (seg === 3) { R(-7, -16, 14, 16, "#8B8FA8"); R(-3, -16, 3, 16, "#8FD0F5"); R(2, -16, 2, 14, "#B5E4FA"); R(-4, 0, 9, 2, "#E8F6FF"); R(-9, -3, 2, 3, "#7EE0E8"); R(7, -4, 2, 4, "#7EE0E8"); }
  else if (seg === 4) { roof(r, x, y - 18 * s, 18 * s, 10 * s, "#8B94B8"); roof(r, x, y - 18 * s, 6 * s, 3.4 * s, "#F2F5FA"); roof(r, x + 12 * s, y - 7 * s, 7 * s, 5 * s, "#B94345"); R(11, -1, 3, 1, "#5B3A29"); }
  else { R(-9, -14, 18, 14, "#9A98B5"); R(-12, -20, 6, 20, "#8B89A8"); R(7, -20, 6, 20, "#8B89A8"); for (const a of [-12, -9, 7, 10]) R(a, -22, 2, 2, "#8B89A8"); roof(r, x - 9 * s, y - 28 * s, 6 * s, 3 * s, "#B94345"); roof(r, x + 10 * s, y - 28 * s, 6 * s, 3 * s, "#B94345"); R(-2, -6, 4, 6, "#4A3A5A"); }
}
function scene(cols, rows, o) {
  const r = mk(cols, rows), P = PAL[o.period], hz = Math.round(rows * o.hzF), cell = o.cell;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) r.d[y * cols + x] = y < hz ? mix(P.st, P.sb, y / hz) : "#9DBB59";
  disc(r, Math.round(cols * 0.82), Math.round(hz * 0.3), Math.max(2, Math.round(hz * 0.1)), o.period === "night" ? "#F4F1D8" : "#FFF3B0");
  for (let i = 0; i < 3; i++) { const cx = Math.round(cols * (0.15 + 0.3 * i + hash(i, 3) * 0.1)), cy = Math.round(hz * (0.2 + hash(i, 7) * 0.3)), cr = Math.max(2, Math.round(hz * 0.07)); for (const dx of [-1.4, 0, 1.4]) disc(r, cx + Math.round(dx * cr), cy, cr, o.period === "night" ? "#3A4A7C" : "#FFFFFF"); }
  for (let x = 0; x < cols; x++) { const top = Math.round(hz - rows * (0.16 + 0.12 * (Math.sin(x * 0.12 + 1) + 0.6 * Math.sin(x * 0.29 + 2)))); for (let y = Math.max(0, top); y < hz; y++) r.d[y * cols + x] = y < top + Math.max(1, rows * 0.045) && top < hz - rows * 0.2 ? "#F2F5FA" : "#7C88BA"; }
  for (let x = 0; x < cols; x++) { const top = Math.round(hz - rows * 0.05 * (1.2 + Math.sin(x * 0.21))); for (let y = top; y < hz; y++) put(r, x, y, "#5F9E6C"); }
  for (let y = hz; y < rows; y++) for (let x = 0; x < cols; x++) { const h = hash(x, y); r.d[y * cols + x] = h < 0.14 ? "#86A84A" : h > 0.93 ? (h > 0.965 ? "#F6E27A" : "#F08FA0") : "#9DBB59"; }
  const pc = t => cols * (0.66 - 0.36 * t) + Math.sin(t * 7) * cols * 0.02;
  for (let y = hz + 1; y < rows; y++) { const t = (y - hz) / (rows - hz), c = pc(t), hw = 1 + t * cols * 0.15; for (let x = Math.floor(c - hw); x <= c + hw; x++) put(r, x, y, Math.abs(x - c) > hw - 1 ? "#C4A06F" : hash(x, y) < 0.1 ? "#C4A06F" : "#DDBE8E"); }
  const tr = Math.max(2, Math.round(rows * 0.075));
  for (let x = 2; x < cols; x += Math.round(cols / 6)) { const t = 0.05, c = pc(t); if (Math.abs(x - c) < cols * 0.09) continue; const ty = hz + Math.round(rows * 0.03); rect(r, x, ty - 1, 1, 2, "#5B3A29"); disc(r, x, ty - tr, tr, "#2E6A3C"); disc(r, x - 1, ty - tr - 1, Math.max(1, tr - 1), "#418C4A"); }
  for (let k = 1; k <= 5; k++) { const tt = 0.1 + 0.17 * k, y = hz + Math.round((rows - hz) * tt), x = Math.round(pc(tt)); if (tt > 0.88) continue; disc(r, x, y, 1, "#F6D55C"); put(r, x, y, "#FFF3B0"); }
  for (let b = 0; b < 3; b++) { const bx = Math.round(cols * (0.2 + 0.25 * b)), by = Math.round(hz * (0.3 + 0.15 * b)); put(r, bx, by, "#34354E"); put(r, bx - 1, by - 1, "#34354E"); put(r, bx + 1, by - 1, "#34354E"); }
  const fs = Math.max(1, Math.round(rows / 40 * (0.9 + 0.5 * o.frac)));
  feature(r, o.seg, Math.round(cols * 0.8), hz + Math.round(rows * 0.12), fs, hz);
  const fy = Math.round(rows * o.footF), ft = Math.max(0, (fy - hz) / (rows - hz)), hx = Math.round(pc(ft) - 6);
  for (let y = 0; y < 3; y++) rect(r, hx + 1 + y, fy - 1 + (y > 1 ? 0 : 0), 9 - 2 * y, 1, "#7FA042");
  if (P.tint) for (let i = 0; i < r.d.length; i++) r.d[i] = mix(r.d[i], P.tint[0], P.tint[1]);
  if (o.period === "night") for (let i = 0; i < cols * hz * 0.04; i++) put(r, hash(i, 1) * cols, hash(i, 2) * hz * 0.6, "#FFFFFF");
  HERO.forEach((row, j) => row.split("").forEach((ch, i) => { if (HC[ch]) put(r, hx + i, fy - 16 + j, HC[ch]); }));
  return r;
}
const sceneNode = (W, H, cell, o, label) => {
  let cols = Math.round(W / cell); const k = Math.ceil(cols * Math.round(H / cell) / 1700); cols = Math.round(cols / k) * k;
  const rows = Math.round(H / (W / cols)), r = scene(cols, rows, o), sc = cols / k, sw = W / k;
  return HStack({ spacing: 0, width: W, height: H, label }, Array.from({ length: k }, (_, s) => Dots({ data: Array.from({ length: rows * sc }, (_, i) => r.d[Math.floor(i / sc) * cols + s * sc + (i % sc)]), columns: sc, gap: 0, shape: "square", width: sw, height: H })));
};
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: CREAM, lineLimit: 1, ...o });
const pill = (kids, o = {}) => HStack({ background: PANEL, clip: "capsule", padding: { horizontal: 12 }, height: 28, spacing: 6, ...o }, kids);
const main = (label, action, args, o = {}) => Button({ action, args }, HStack({ clip: "capsule", background: CREAM, padding: { horizontal: 12 }, height: 40, maxWidth: "infinity", ...o }, Text(label, { font: o.font || 15, weight: "semibold", color: DARK, lineLimit: 1, maxWidth: "infinity", textAlign: "center" })));
const chip = (label, action, args, o = {}) => Button({ action, args }, HStack({ clip: "capsule", background: "#4A4872", padding: { horizontal: 12 }, height: 36, ...o }, t(label, 13, "semibold", { textAlign: "center", maxWidth: "infinity" })));
const dist = s => s.steps * STEP_M, seg = d => { let i = 0; while (i < 5 && d >= ROUTE[i + 1][1]) i++; return i; };
const frac = d => { const i = seg(d); return i >= 5 ? 1 : (d - ROUTE[i][1]) / (ROUTE[i + 1][1] - ROUTE[i][1]); };
const pendingAt = s => ROUTE.findIndex((r, i) => i > 0 && dist(s) >= r[1] && !s.claimed.includes(i));
const periodsAhead = (now, zone) => { const out = []; let last = periodOf(hourOf(now, zone)); for (let k = 1; k <= 96; k++) { const x = now + k * 900000, p = periodOf(hourOf(x, zone)); if (p !== last) { out.push(x - (x % 900000)); last = p; } } return out; };

widget = {
  layout: 2, refreshMinutes: 720,
  initialState: { steps: 0, log: {}, claimed: [0], last: 0 },
  leftOut: { small: ["undo"], medium: ["undo"], large: ["undo"] },
  timeline(ctx) { const d = dayOf(ctx.now, ctx.timeZone); let m = ctx.now + 3600000; while (dayOf(m, ctx.timeZone) === d) m += 900000; return [...periodsAhead(ctx.now, ctx.timeZone), m - (m % 900000)].sort((a, b) => a - b).slice(0, 5).map(at => ({ at, state: {} })); },
  actions: {
    walk(ctx, a) { const s = ctx.state, n = a?.n ?? 1000, d = dayOf(ctx.now, ctx.timeZone); s.steps += n; s.log[d] = (s.log[d] || 0) + n; s.last = n; for (const k of Object.keys(s.log)) if (+k < d - 14) delete s.log[k]; },
    claim(ctx) { const i = pendingAt(ctx.state); if (i >= 0) ctx.state.claimed.push(i); },
    undo(ctx) { const s = ctx.state, n = Math.min(s.last, s.steps), d = dayOf(ctx.now, ctx.timeZone); if (n > 0) { s.steps -= n; s.log[d] = Math.max(0, (s.log[d] || 0) - n); s.last = 0; } },
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, W = ctx.width, H = ctx.height, d = dist(s), cur = seg(d), nxt = cur < 5 ? ROUTE[cur + 1] : null, fr = frac(d);
    const nf = n => new Intl.NumberFormat(ctx.locale).format(Math.round(n)), today = dayOf(ctx.now, ctx.timeZone), tod = s.log[today] || 0, left = nxt ? Math.max(0, Math.ceil(nxt[1] - d)) : 0;
    const pend = pendingAt(s), period = periodOf(hourOf(ctx.now, ctx.timeZone)), name = nxt ? nxt[0] : "Star Keep";
    const xp = Math.floor(s.steps / 1000) * 10 + 20 * (s.claimed.length - 1), coins = 10 * (s.claimed.length - 1);
    const big = f === "large" || f === "extraLarge", wide = f === "extraWide";
    const cell = f === "small" ? 3 : f === "medium" ? 3.5 : wide ? 8 : 6, shown = pend >= 0 ? ROUTE[pend][0] : name;
    const so = { seg: pend >= 0 ? pend : Math.min(5, cur + (nxt ? 1 : 0)), frac: fr, period, cell, hzF: f === "extraLarge" ? 0.3 : big ? 0.4 : 0.46, footF: f === "small" || f === "medium" ? 0.7 : f === "large" ? 0.6 : f === "extraLarge" ? 0.36 : 0.74 };
    const label = "Pixel art trail with an adventurer heading to " + name;
    const bg = sceneNode(W, H, cell, so, label);
    const goBtn = (o = {}) => (pend >= 0 ? main("Claim", "claim", undefined, o) : main("+1,000", "walk", { n: 1000 }, o));
    const ztop = (kids) => ZStack({ fullBleed: true, padding: 0, containerBackground: { light: "#5FA8E6", dark: "#131A3C" }, ...FULL, align: "topLeading" }, bg, VStack({ padding: 16, spacing: 8, ...FULL, align: "leading" }, kids));
    const bar = Progress({ value: Math.max(0.02, fr), total: 1, tint: GOLD });
    const mini = HStack({ background: PANEL, cornerRadius: 10, padding: { horizontal: 10 }, height: 20, maxWidth: "infinity" }, Progress({ value: Math.max(0.02, fr), total: 1, tint: GOLD }));
    const rowsList = (rh) => VStack({ spacing: 0, maxWidth: "infinity" }, ROUTE.map((r, i) => { const got = d >= r[1]; return HStack({ spacing: 8, height: rh, maxWidth: "infinity" }, Circle({ fill: got ? GOLD : "#6A6890", width: 12, height: 12 }), t(r[0], 15, got ? "semibold" : "regular", { ...LEFT, opacity: got ? 1 : 0.75 }), got ? Icon("check", { font: 17, color: GOLD, label: "Reached" }) : t(nf(r[1]) + " m", 13, "regular", { fixedSize: true, opacity: 0.8 })); }));
    const keys = () => HStack({ spacing: 8, maxWidth: "infinity" }, goBtn({ maxWidth: "infinity" }), chip("+500", "walk", { n: 500 }), chip("+2,500", "walk", { n: 2500 }));
    if (f === "small") return ztop([pill(t(shown, 13, "semibold", { minScale: 0.8 })), Spacer({ minLength: 0 }), goBtn({ height: 36 })]);
    if (f === "medium") return ztop([HStack({ maxWidth: "infinity", spacing: 8 }, pill(t(shown, 15, "semibold", { minScale: 0.8 })), Spacer({ minLength: 0 }), pill(t(nf(tod) + " steps today", 13, "semibold", { privacy: true }))), Spacer({ minLength: 0 }), HStack({ spacing: 8, maxWidth: "infinity" }, goBtn({ height: 36 }), chip("+500", "walk", { n: 500 }), chip("+2,500", "walk", { n: 2500 }))]);
    const topRow = HStack({ maxWidth: "infinity", spacing: 8 }, pill(t(nf(tod) + " steps today", 15, "semibold", { privacy: true })), Spacer({ minLength: 0 }), pill(t(nf(d) + " m", 15, "semibold", { privacy: true })));
    const info = HStack({ maxWidth: "infinity", spacing: 8 }, t(nxt ? shown + ": " + nf(left) + " m" : "Trail complete", 15, "semibold", LEFT), t(nf(xp) + " XP", 13, "regular", { fixedSize: true, opacity: 0.8 }));
    if (f === "large") return ztop([topRow, Spacer({ minLength: 0 }), VStack({ spacing: 8, padding: 12, background: PANEL, cornerRadius: 16, maxWidth: "infinity" }, info, bar, keys())]);
    if (f === "extraLarge") return ztop([topRow, Spacer({ minLength: 0 }), VStack({ spacing: 8, padding: 12, background: PANEL, cornerRadius: 16, maxWidth: "infinity" }, info, bar, rowsList(28), keys(), HStack({ maxWidth: "infinity", height: 32 }, t(nf(xp) + " XP, " + nf(coins) + " coins", 13, "regular", { ...LEFT, opacity: 0.8 }), Button({ action: "undo" }, Icon("arrow-bend-up-left", { label: "Undo last steps", font: 17, color: CREAM, width: 32, height: 32 }))))]);
    return ztop([topRow, HStack({ maxWidth: "infinity", spacing: 16, ...FULL, align: "bottom" }, Spacer({ minLength: 0 }), VStack({ spacing: 8, padding: 12, background: PANEL, cornerRadius: 16, width: 330 }, info, bar, rowsList(24), keys()))]);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const d = dist(ctx.state); return Gauge({ value: frac(d), min: 0, max: 1, valueLabel: Math.round(frac(d) * 100) + "%", label: "Trail", style: "circularCapacity" }); },
    rectangular: ctx => { const d = dist(ctx.state), c = seg(d), n = c < 5 ? ROUTE[c + 1] : null; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Step Adventure", { font: 15, weight: "semibold", lineLimit: 1 }), Text(n ? "Next: " + n[0] : "Trail complete", { font: 15, lineLimit: 1 }), Progress({ value: frac(d), total: 1 })); },
    inline: ctx => { const d = dist(ctx.state), c = seg(d); return Text(c < 5 ? new Intl.NumberFormat(ctx.locale).format(Math.ceil(ROUTE[c + 1][1] - d)) + " m to " + ROUTE[c + 1][0] : "Trail complete"); },
  },
  control: ctx => ({ title: "Walk 1,000", value: new Intl.NumberFormat(ctx.locale).format(Math.round(dist(ctx.state))) + " m", icon: "person-simple-walk", action: "walk", args: { n: 1000 }, privacy: true }),
};
