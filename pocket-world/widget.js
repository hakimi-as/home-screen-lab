// Pocket World: a pixel-art floating island. Crops grow in real time (4 h); plant, water, harvest, gather wood, claim daily seeds. 
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const CREAM = "#FFF4D6", DARK = "#2E2350", PANEL = "#32264F", CHIP = "#5A4A88", GOLD = "#E4B35E";
const H = 3600000, GROW = 4 * H, WOOD_EVERY = 4 * H, DAY = 86400000;
const XP_AT = [0, 50, 150, 350, 700], PLOTS_AT = [4, 6, 8, 10, 12], TIER = ["Camp", "Cottage", "Homestead", "Hamlet", "Village"];
const tierOf = xp => XP_AT.reduce((t, x, i) => (xp >= x ? i : t), 0);
const FORMATS = new Map(), fmt = (locale, o) => { const k = locale + JSON.stringify(o); if (!FORMATS.has(k)) FORMATS.set(k, new Intl.DateTimeFormat(locale, o)); return FORMATS.get(k); };
const dayOf = (when, zone) => { const p = {}; for (const { type, value } of fmt("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value; return Date.UTC(p.year, p.month - 1, p.day) / DAY; };
const nextMidnight = (now, zone) => { let t = now + 3600000; const d = dayOf(now, zone); while (dayOf(t, zone) === d) t += 600000; return t - (t % 600000); };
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
const SKY = [[0, "#B8A4F2"], [0.5, "#F5B3D3"], [1, "#FCD9C0"]];
const sky = t => { for (let i = 1; i < SKY.length; i++) if (t <= SKY[i][0]) return mix(SKY[i - 1][1], SKY[i][1], (t - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0])); return SKY[2][1]; };
const kindOf = (p, now) => (!p.r ? "empty" : now >= p.r ? "ready" : "grow");
const dims = n => { const h = n >= 12 ? 3 : 2; return [Math.ceil(n / h), h]; };
function crop(r, k, wet, x, y) {
  if (k === "seed") { put(r, x, y - 1, "#3E7A45"); put(r, x - 1, y, "#5FA55A"); put(r, x + 1, y, "#5FA55A"); }
  else if (k === "grow") { rect(r, x, y - 3, 1, 3, "#3E7A45"); put(r, x - 1, y - 3, "#7FCB6A"); put(r, x + 1, y - 3, "#7FCB6A"); put(r, x - 1, y - 2, "#5FA55A"); put(r, x + 1, y - 2, "#5FA55A"); }
  else if (k === "ready") { put(r, x - 3, y - 8, "#FFFFFF"); put(r, x + 3, y - 7, "#FFF3B0"); put(r, x, y - 9, "#FFFFFF"); rect(r, x, y - 3, 1, 3, "#3E7A45"); rect(r, x - 1, y - 6, 3, 3, "#F2C94C"); put(r, x, y - 7, "#FBE38A"); put(r, x - 1, y - 5, "#E4A53A"); put(r, x + 1, y - 4, "#E4A53A"); put(r, x - 2, y - 4, "#F2C94C"); put(r, x + 2, y - 5, "#F2C94C"); }
}
function island(cols, rows, o) {
  const r = mk(cols, rows), cx = Math.round(cols * o.cxF), cy = Math.round(rows * o.cyF), rx = Math.round(cols * o.rxF), ry = Math.max(4, Math.round(rows * o.ryF)), D = Math.round(rows * o.DF), u = Math.max(1, Math.floor(rx / 20));
  for (let y = 0; y < rows; y++) { const c = sky(y / rows); for (let x = 0; x < cols; x++) r.d[y * cols + x] = hash(x, y) > 0.985 ? "#FFF6D8" : c; }
  for (const [fx, fy, s] of [[0.12, 0.1, 1], [0.86, 0.2, 1.2], [0.1, 0.72, 1.1], [0.9, 0.8, 0.9]]) { const x0 = Math.round(cols * fx), y0 = Math.round(rows * fy), cr = Math.max(1, Math.round(rows * 0.035 * s)); for (const dx of [-1.5, 0, 1.5]) disc(r, x0 + Math.round(dx * cr), y0, cr, "#FFEAF2"); }
  // earth underside, then the grass top
  for (let y = cy; y < Math.min(rows, cy + ry + D); y++) { const half = rx * Math.pow(1 - (y - cy) / (ry + D), 0.85); for (let x = Math.round(cx - half); x <= cx + half; x++) put(r, x, y, hash(x, y) < 0.16 ? "#6E4636" : (y - cy) > ry + D * 0.5 ? "#6A4236" : "#8E5E47"); }
  for (let y = cy - ry; y <= cy + ry; y++) { const t = (y - cy) / ry, half = rx * Math.sqrt(Math.max(0, 1 - t * t)); for (let x = Math.round(cx - half); x <= cx + half; x++) { const edge = y > cy && (y - cy) >= ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / rx, 2))) - 1; put(r, x, y, edge ? "#6FA23F" : hash(x, y) < 0.1 ? "#7DB04A" : y < cy - ry * 0.4 ? "#A8D56B" : "#92C45A"); } }
  // waterfall off the right rim
  const wx = Math.round(cx + rx * 0.62), wy = Math.round(cy + ry * 0.75);
  for (let y = wy; y < rows; y++) for (let i = 0; i < 3 * u; i++) put(r, wx + i, y, (y + i) % 4 === 0 ? "#D3F0FC" : "#7FC8F2");
  // plots (isometric grid)
  const [w, h] = dims(o.n), tw = Math.max(4, 2 * Math.floor(1.2 * rx / (w + h) )), th = tw / 2, gx = cx + Math.round(rx * 0.04), gy = cy + Math.round(ry * 0.3);
  const ctr = (i, j) => [gx + (i - j) * tw / 2 - (w - h) * tw / 4, gy + (i + j) * th / 2 - (w + h - 2) * th / 4];
  const order = o.plots.map((_, k) => k).sort((a, b) => (a % w + Math.floor(a / w)) - (b % w + Math.floor(b / w)));
  for (const k of order) { const [px, py] = ctr(k % w, Math.floor(k / w)), p = o.plots[k]; const soil = p.wet ? "#6B4A38" : "#A8714A", edge = "#7A4F30";
    for (let dy = -Math.floor(th / 2); dy <= Math.floor(th / 2); dy++) { const half = Math.round(tw / 2 * (1 - Math.abs(dy) / (th / 2 + 0.5))); for (let dx = -half; dx <= half; dx++) put(r, px + dx, py + dy, Math.abs(dx) >= half - 1 || Math.abs(dy) >= Math.floor(th / 2) ? edge : (dx + dy) % 3 === 0 ? soil : mix(soil, "#8A5A38", 0.3)); }
    crop(r, p.k === "grow" ? (p.young ? "seed" : "grow") : p.k, p.wet, Math.round(px), Math.round(py)); }
  for (let i = 0; i < rx * 1.2; i++) { const fx = cx + (hash(i, 11) * 2 - 1) * rx * 0.9, fy = cy + (hash(i, 12) * 2 - 1) * ry * 0.8; if (Math.pow((fx - cx) / rx, 2) + Math.pow((fy - cy) / ry, 2) < 0.8) put(r, fx, fy, hash(i, 13) < 0.5 ? "#F9A8C9" : hash(i, 14) < 0.5 ? "#FFF3B0" : "#FFFFFF"); }
  for (let x = Math.round(cx - rx * 0.55); x <= cx + rx * 0.55; x += 3) { const fy = Math.round(cy + ry * 0.78 * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / rx, 2))) - 1); rect(r, x, fy - 2, 1, 3, "#C9A26B"); rect(r, x, fy - 1, 3, 1, "#E4C48C"); }
  // buildings and trees on the back half
  const by = Math.round(cy - ry * 0.45);
  { const bx = Math.round(cx - rx * 0.5), cw = o.cottage >= 2 ? 10 * u : 8 * u, chh = o.cottage >= 2 ? 6 * u : 5 * u;
    rect(r, bx - cw / 2, by - chh, cw, chh, "#F7E7C9"); rect(r, bx - cw / 2, by - 1, cw, 1, "#D9C6A0"); roof(r, bx, by - chh - 4 * u, 4 * u, Math.round(cw / 2 + u), "#D2544F"); rect(r, bx - u, by - 3 * u, 2 * u, 3 * u, "#7A4A2B"); rect(r, bx + 2 * u, by - chh + u, 2 * u, 2 * u, "#8FD0F5"); rect(r, bx + 2 * u, by - chh - 4 * u, u, 3 * u, "#9A7B6A");
    if (o.cottage >= 2) { rect(r, bx, by - chh - 8 * u, 1, 4 * u, "#7A4A2B"); rect(r, bx + 1, by - chh - 8 * u, 2 * u, 2 * u, GOLD); } }
  { const mx = Math.round(cx + rx * 0.42), my = Math.round(cy - ry * 0.35);
    for (let j = 0; j < 7 * u; j++) { const hw = Math.round((2 + (j / (7 * u)) * 1.5) * u); rect(r, mx - hw, my - 7 * u + j, 2 * hw + 1, 1, j % 2 ? "#F0E2C0" : "#E4D2A8"); }
    roof(r, mx, my - 10 * u, 3 * u, 3 * u, "#C0504D"); const hy = my - 6 * u;
    for (const [dx, dy] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) for (let i = 1; i <= 4 * u; i++) put(r, mx + dx * i, hy + dy * i, i % 2 ? "#FFFFFF" : "#B79A6B"); put(r, mx, hy, "#7A4A2B"); }
  { const tx = Math.round(cx - rx * 0.82), ty = Math.round(cy + ry * 0.35), tr = Math.max(2, 3 * u); rect(r, tx, ty - 3 * u, Math.max(1, u), 3 * u, "#7A4A2B"); disc(r, tx, ty - 3 * u - tr + 1, tr, "#F4A6C6"); disc(r, tx - 1, ty - 3 * u - tr, Math.max(1, tr - 1), "#FBC9DD"); for (let i = 0; i < 5; i++) put(r, tx + (hash(i, 4) - 0.5) * tr * 3, ty + 1 + hash(i, 8) * 2, "#F9C0D8"); }
  if (o.woodReady) { const lx = Math.round(cx + rx * 0.78), ly = Math.round(cy + ry * 0.1); rect(r, lx, ly, 4 * u, u, "#8A5A34"); rect(r, lx + u, ly - u, 3 * u, u, "#A87444"); rect(r, lx, ly + u, 4 * u, u, "#6B4226"); }
  if (o.tier >= 0) for (const [fx, c1] of [[-0.18, "#6A8BD6"], [0.3, "#D66A8B"]]) { const vx = Math.round(cx + rx * fx), vy = Math.round(cy - ry * 0.15); put(r, vx, vy - 3, "#F2C79B"); rect(r, vx, vy - 2, 1, 2, c1); put(r, vx, vy, "#5B3A29"); }
  return r;
}
const sceneNode = (W, Hh, cell, o, label) => {
  let cols = Math.round(W / cell); const k = Math.ceil(cols * Math.round(Hh / cell) / 1700); cols = Math.round(cols / k) * k;
  const rows = Math.round(Hh / (W / cols)), r = island(cols, rows, o), sc = cols / k, sw = W / k;
  return HStack({ spacing: 0, width: W, height: Hh, label }, Array.from({ length: k }, (_, s) => Dots({ data: Array.from({ length: rows * sc }, (_, i) => r.d[Math.floor(i / sc) * cols + s * sc + (i % sc)]), columns: sc, gap: 0, shape: "square", width: sw, height: Hh })));
};
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: CREAM, lineLimit: 1, ...o });
const pill = (kids, o = {}) => HStack({ background: PANEL, cornerRadius: 8, padding: { horizontal: 12 }, height: 28, spacing: 6, ...o }, kids);
const main = (label, action, args, o = {}) => Button({ action, args }, HStack({ clip: "capsule", background: CREAM, padding: { horizontal: 12 }, height: 40, maxWidth: "infinity", ...o }, Text(label, { font: 15, weight: "semibold", color: DARK, lineLimit: 1, maxWidth: "infinity", textAlign: "center", minScale: 0.8 })));
const chip = (label, action, args, o = {}) => Button({ action, args }, HStack({ clip: "capsule", background: CHIP, padding: { horizontal: 12 }, height: 36, ...o }, t(label, 13, "semibold", { textAlign: "center", maxWidth: "infinity", minScale: 0.8 })));

const count = s => PLOTS_AT[tierOf(s.xp)];
const plotsOf = s => s.plots.slice(0, count(s));
const log = (s, m) => { s.log.unshift(m); s.log.length = Math.min(s.log.length, 6); };
const doHarvest = (s, p) => { p.r = 0; p.w = 0; s.coins += 8; s.xp += 5; };
const doWater = (s, p, now) => { p.w = 1; p.r = now + Math.round((p.r - now) * 0.75); };
const doPlant = (s, p, now) => { s.seeds -= 1; p.r = now + GROW; p.w = 0; };
const woodReady = (s, now) => now >= s.woodAt;
const dailyReady = (s, day) => s.seedDay !== day;
function primary(s, now, day) {
  const ps = plotsOf(s), ready = ps.filter(p => p.r && now >= p.r).length;
  if (ready) return { k: "harvest", label: "Harvest " + ready };
  if (ps.some(p => p.r && now < p.r && !p.w)) return { k: "water", label: "Water crops" };
  if (woodReady(s, now)) return { k: "wood", label: "Gather wood" };
  if (s.seeds > 0 && ps.some(p => !p.r)) return { k: "plant", label: "Plant seeds" };
  if (dailyReady(s, day)) return { k: "daily", label: "Daily seeds" };
  if (s.coins >= 12) return { k: "buy", label: "Buy 3 seeds" };
  if (s.wood >= 3) return { k: "sell", label: "Sell 3 wood" };
  return { k: "none", label: "Growing" };
}
function run(s, k, now, day) {
  const ps = plotsOf(s);
  if (k === "harvest") { let n = 0; for (const p of ps) if (p.r && now >= p.r) { doHarvest(s, p); n++; } if (n) log(s, "Harvested " + n + ", +" + 8 * n + " coins"); }
  else if (k === "water") { let n = 0; for (const p of ps) if (p.r && now < p.r && !p.w) { doWater(s, p, now); n++; } if (n) log(s, "Watered " + n + " plots"); }
  else if (k === "wood") { s.wood += 3; s.woodAt = now + WOOD_EVERY; log(s, "Gathered 3 wood"); }
  else if (k === "plant") { let n = 0; for (const p of ps) if (!p.r && s.seeds > 0) { doPlant(s, p, now); n++; } if (n) log(s, "Planted " + n + " seeds"); }
  else if (k === "buy") { s.coins -= 12; s.seeds += 3; log(s, "Bought 3 seeds, -12 coins"); }
  else if (k === "sell") { s.wood -= 3; s.coins += 6; log(s, "Sold 3 wood, +6 coins"); }
  else if (k === "daily") { s.seeds += 3; s.seedDay = day; log(s, "Daily seeds +3"); }
}

widget = {
  layout: 2, refreshMinutes: 720,
  initialState: { coins: 100, wood: 10, seeds: 3, xp: 0, cottage: 1, woodAt: 0, seedDay: -1, plots: Array.from({ length: 12 }, (_, i) => ({ r: i < 2 ? 1 : 0, w: 0 })), log: ["Welcome to your island"] },
  leftOut: { small: ["tap", "daily", "wood", "upgrade"], medium: ["tap", "daily", "wood", "upgrade"], large: ["upgrade"] },
  timeline(ctx) {
    const s = ctx.state, out = new Set([nextMidnight(ctx.now, ctx.timeZone)]);
    for (const p of plotsOf(s)) if (p.r > ctx.now) out.add(p.r + 1000);
    if (s.woodAt > ctx.now) out.add(s.woodAt + 1000);
    return [...out].filter(x => x - ctx.now < 2 * 720 * 60000).sort((a, b) => a - b).slice(0, 4).map(at => ({ at, state: {} }));
  },
  actions: {
    tap(ctx, a) { const s = ctx.state, p = s.plots[a?.i]; if (!p || a.i >= count(s)) return; const now = ctx.now;
      if (!p.r) { if (s.seeds > 0) { doPlant(s, p, now); log(s, "Planted wheat"); } }
      else if (now >= p.r) { doHarvest(s, p); log(s, "Harvested, +8 coins"); }
      else if (!p.w) { doWater(s, p, now); log(s, "Watered a plot"); } },
    go(ctx) { const s = ctx.state, d = dayOf(ctx.now, ctx.timeZone), k = primary(s, ctx.now, d).k; run(s, k, ctx.now, d); },
    wood(ctx) { if (woodReady(ctx.state, ctx.now)) run(ctx.state, "wood", ctx.now); },
    daily(ctx) { const d = dayOf(ctx.now, ctx.timeZone); if (dailyReady(ctx.state, d)) run(ctx.state, "daily", ctx.now, d); },
    upgrade(ctx) { const s = ctx.state; if (s.coins >= 80 && s.wood >= 12 && s.cottage < 2) { s.coins -= 80; s.wood -= 12; s.cottage = 2; log(s, "Cottage upgraded"); } },
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, now = ctx.now, day = dayOf(now, ctx.timeZone), W = ctx.width, Hh = ctx.height, ps = plotsOf(s), tier = tierOf(s.xp), n = ps.length;
    const nf = x => new Intl.NumberFormat(ctx.locale).format(x), pr = primary(s, now, day), ready = ps.filter(p => p.r && now >= p.r).length, nextXp = XP_AT[tier + 1];
    const geo = { small: [0.5, 0.52, 0.42, 0.15, 0.28], medium: [0.72, 0.52, 0.25, 0.2, 0.28], large: [0.5, 0.33, 0.43, 0.16, 0.22], extraLarge: [0.5, 0.24, 0.43, 0.12, 0.17], extraWide: [0.26, 0.5, 0.23, 0.2, 0.3] }[f];
    const cell = f === "small" || f === "medium" ? 4.5 : f === "extraWide" ? 8 : 6;
    const so = { cxF: geo[0], cyF: geo[1], rxF: geo[2], ryF: geo[3], DF: geo[4], n, tier, cottage: s.cottage, woodReady: woodReady(s, now), plots: ps.map(p => ({ k: kindOf(p, now), wet: p.r > now && p.w, young: p.r > now + GROW * 0.6 })) };
    const bg = sceneNode(W, Hh, cell, so, "Pixel art floating island with " + n + " crop plots, " + ready + " ready");
    const ztop = kids => ZStack({ fullBleed: true, padding: 0, containerBackground: { light: "#F5B3D3", dark: "#2A2150" }, ...FULL, align: "topLeading" }, bg, VStack({ padding: 16, spacing: 8, ...FULL, align: "leading" }, kids));
    const goBtn = (o = {}) => main(pr.label, "go", undefined, { label: "Next task: " + pr.label, ...o });
    const readyTxt = ready + " ready", resTxt = nf(s.coins) + " coins, " + nf(s.wood) + " wood, " + nf(s.seeds) + " seeds";
    if (f === "small") return ztop([pill(t(readyTxt, 17, "bold", { minScale: 0.7, accentable: true })), Spacer({ minLength: 0 }), goBtn({ height: 36 })]);
    if (f === "medium") return ztop([HStack({ maxWidth: "infinity", spacing: 0 }, VStack({ spacing: 8, align: "leading", width: 150, maxHeight: "infinity" }, pill(t(readyTxt, 17, "bold", { minScale: 0.7, accentable: true })), pill(t(nf(s.coins) + " coins", 13, "regular", { minScale: 0.8, opacity: 0.8 })), Spacer({ minLength: 0 }), goBtn({ height: 36 })), Spacer({ minLength: 0 }))]);
    const topRow = HStack({ maxWidth: "infinity", spacing: 8 }, pill(t(readyTxt, 13, "semibold")), Spacer({ minLength: 0 }), pill(t(resTxt, 13, "semibold", { minScale: 0.7 })));
    const title = HStack({ height: 24, maxWidth: "infinity", spacing: 8 }, t(TIER[tier], 17, "semibold", LEFT), t(nextXp ? nf(s.xp) + " of " + nf(nextXp) + " XP" : nf(s.xp) + " XP", 13, "regular", { fixedSize: true, opacity: 0.8 }));
    const cw = (pw) => Math.floor((pw - 40) / 6);
    const chips = pw => VStack({ spacing: 8, height: Math.ceil(n / 6) * 40 - 8, maxWidth: "infinity", align: "leading" }, Array.from({ length: Math.ceil(n / 6) }, (_, rI) => HStack({ spacing: 8, maxWidth: "infinity" }, Array.from({ length: Math.min(6, n - rI * 6) }, (_, q) => { const i = rI * 6 + q, p = ps[i], k = kindOf(p, now), wet = p.r > now && p.w;
      const name = k === "empty" ? "plus" : k === "ready" ? "check" : wet ? "plant" : "drop", lab = "Plot " + (i + 1) + (k === "empty" ? ", empty, plant" : k === "ready" ? ", ready, harvest" : wet ? ", growing, watered" : ", growing, water");
      return Button({ action: "tap", args: { i } }, HStack({ clip: "capsule", background: k === "ready" ? GOLD : CHIP, width: cw(pw), height: 32 }, Icon(name, { font: 17, color: k === "ready" ? DARK : CREAM, label: lab, maxWidth: "infinity" }))); }))));
    const dayChip = (o = {}) => Button({ action: "daily" }, HStack({ clip: "capsule", background: CHIP, padding: { horizontal: 8 }, height: 36, opacity: dailyReady(s, day) ? 1 : 0.6, ...o }, t("Seeds", 13, "semibold", { textAlign: "center", maxWidth: "infinity", minScale: 0.8 })));
    const woodChip = (o = {}) => Button({ action: "wood" }, HStack({ clip: "capsule", background: CHIP, padding: { horizontal: 8 }, height: 36, opacity: woodReady(s, now) ? 1 : 0.6, ...o }, t("Wood", 13, "semibold", { textAlign: "center", maxWidth: "infinity", minScale: 0.8 })));
    const actRow = HStack({ spacing: 8, maxWidth: "infinity" }, goBtn({ maxWidth: "infinity" }), woodChip({ width: 64 }), dayChip({ width: 68 }));
    const upg = Button({ action: "upgrade" }, HStack({ clip: "capsule", background: CHIP, padding: { horizontal: 12 }, height: 36, maxWidth: "infinity", opacity: s.cottage >= 2 ? 0.6 : 1 }, t(s.cottage >= 2 ? "Cottage upgraded" : "Upgrade cottage: 80 coins, 12 wood", 13, "semibold", { textAlign: "center", maxWidth: "infinity", minScale: 0.8 })));
    const journal = k => VStack({ spacing: 0, maxWidth: "infinity", align: "leading" }, Array.from({ length: k }, (_, i) => t(s.log[i] || " ", 13, "regular", { ...LEFT, opacity: 0.85, height: 20 })));
    const panel = (pw, kids, o = {}) => VStack({ spacing: 8, padding: 12, background: PANEL, cornerRadius: 16, maxWidth: pw === 330 ? 330 : "infinity", ...o }, kids);
    if (f === "large") return ztop([topRow, Spacer({ minLength: 0 }), panel(W - 32, [title, chips(W - 56), actRow])]);
    if (f === "extraLarge") return ztop([topRow, Spacer({ minLength: 0 }), panel(W - 32, [title, chips(W - 56), actRow, upg, journal(3)])]);
    return ztop([topRow, HStack({ maxWidth: "infinity", spacing: 16, ...FULL, align: "bottom" }, Spacer({ minLength: 0 }), panel(330, [title, chips(306), actRow, upg, journal(3)], { width: 330 }))]);
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const ps = plotsOf(ctx.state), r = ps.filter(p => p.r && ctx.now >= p.r).length; return Gauge({ value: r, min: 0, max: ps.length, valueLabel: String(r), label: "Ready", style: "circularCapacity" }); },
    rectangular: ctx => { const ps = plotsOf(ctx.state), r = ps.filter(p => p.r && ctx.now >= p.r).length, g = ps.filter(p => p.r && ctx.now < p.r).length;
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Pocket World", { font: 15, weight: "semibold", lineLimit: 1 }), Text(r + " ready, " + g + " growing", { font: 15, lineLimit: 1 }), Text(ctx.state.coins + " coins", { font: 13, lineLimit: 1 })); },
    inline: ctx => { const ps = plotsOf(ctx.state), r = ps.filter(p => p.r && ctx.now >= p.r).length; return Text(r + (r === 1 ? " crop ready" : " crops ready")); },
  },
  control: ctx => { const pr = primary(ctx.state, ctx.now, dayOf(ctx.now, ctx.timeZone)); return { title: pr.label, value: ctx.state.coins + " coins", icon: "plant", action: "go" }; },
};
