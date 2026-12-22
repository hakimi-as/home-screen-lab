// Boarding-pass countdown: working days left until the internship ends. Mon to Fri, minus KL (Federal Territory) public holidays.
// Today and the last day both count. Week 1 starts Mon 3 Aug 2026, so 27 weeks end on Fri 5 Feb 2027. The week bar is separate from the exact count.
const START = [2026, 8, 3], END = [2027, 2, 5], WEEKS = 27;
const HOLIDAYS = [[2026, 12, 25, "Christmas"], [2027, 1, 1, "New Year"], [2027, 1, 22, "Thaipusam"], [2027, 2, 1, "Federal Territory Day"]];

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" }, RIGHT = { maxWidth: "infinity", frameAlign: "trailing" };
const P = (light, dark) => ({ light, dark });
const GROUND = P("#E0ECFF", "#102D66"), INK = P("#123B78", "#E6F0FF"), AMB = P("#864600", "#FFC44F"), PAGE = P("#F6F9FF", "#081A40");
const SOFT = P("#123B78C7", "#E6F0FFC7"), FAINT = P("#123B7833", "#E6F0FF3D"), LINE = P("#123B7866", "#E6F0FF66"), PAST = P("#123B78B3", "#E6F0FF99");

const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);
const monthGrid = (year, month, firstWeekday = 0) => { const first = weekOf(dayAt(year, month, 1), firstWeekday)[0], weeks = Math.ceil((dayAt(year, month + 1, 1) - first) / 7); return Array.from({ length: weeks }, (_, w) => daysFrom(first + w * 7, 7).map(day => ({ day, n: partsOf(day).n, inMonth: partsOf(day).month === (month + 11) % 12 + 1 }))); };
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const HOL = new Map(HOLIDAYS.map(([y, m, d, name]) => [dayAt(y, m, d), name]));
const weekend = d => partsOf(d).weekday === 0 || partsOf(d).weekday === 6;
const info = ctx => {
  const today = dayOf(ctx.now, ctx.timeZone), start = dayAt(...START), end = dayAt(...END), days = [];
  for (let d = today; d <= end; d++) if (!weekend(d) && !HOL.has(d)) days.push(d);
  const hol = [...HOL].filter(([d]) => d >= today && d <= end && !weekend(d)).sort((a, b) => a[0] - b[0]);
  const over = today > end, week = over ? WEEKS : Math.min(WEEKS, Math.max(1, Math.floor((today - start) / 7) + 1));
  return { today, end, days, n: days.length, hol, over, week, pct: Math.round(week / WEEKS * 100), done: over ? WEEKS : week - 1 };
};
const monthsOf = (ctx, I) => {
  const e = partsOf(I.end), t = partsOf(I.today), list = []; let y = e.year, m = e.month;
  for (let i = 0; i < 3; i++) { list.unshift({ year: y, month: m }); m--; if (m < 1) { m = 12; y--; } }
  return list.filter(x => I.over || x.year * 12 + x.month >= t.year * 12 + t.month).map(x => ({ ...x, label: sayDay(dayAt(x.year, x.month, 1), ctx.locale, { month: "short" }),
    n: I.days.filter(d => { const p = partsOf(d); return p.year === x.year && p.month === x.month; }).length }));
};
const dm = (d, ctx) => String(partsOf(d).n).padStart(2, "0") + " " + sayDay(d, ctx.locale, { month: "short" });

// Work hours are a guess: 9:00 to 18:00 on a working day.
const WORK = [9, 18];
const shift = (ctx, I) => { if (I.over || weekend(I.today) || HOL.has(I.today)) return { kind: "off" };
  const d = new Date(ctx.now), s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), WORK[0]).getTime(), e = new Date(d.getFullYear(), d.getMonth(), d.getDate(), WORK[1]).getTime();
  return { kind: ctx.now < s ? "before" : ctx.now < e ? "on" : "after", s, e }; };
const leftLabel = I => I.over ? "Complete" : I.n === 1 ? "Last workday" : "Workdays left";
// Milestone tag in the corner of the header: Final week, 75% done, Halfway. Else the plain label.
const tagOf = (I, plain) => I.over ? null : I.n <= 5 ? { t: "Final week", hot: true } : I.week === 21 ? { t: "75% done", hot: true } : I.week === 14 ? { t: "Halfway", hot: true } : { t: plain, hot: false };

// ---- type
const T = (s, font, weight, color, o = {}) => Text(String(s), { font, weight, color: color || INK, lineLimit: 1, ...o });
const CAP = { textCase: "uppercase" };
const amber = (s, o = {}) => T(s, 13, "semibold", AMB, { ...CAP, ...o });
const title = (s, o = {}) => T(s, 15, "semibold", AMB, { ...CAP, ...o });
const dim = (s, font = 13, o = {}) => T(s, font, "regular", SOFT, o);
const head = (I, size) => I.over ? (size === "full" ? "Destination reached" : "Arrived")
  : I.n >= 30 ? (size === "full" ? "The final stretch" : size === "mid" ? "Final stretch" : "Last stretch")
  : I.n >= 20 ? (size === "full" ? "Approaching destination" : "Approaching")
  : I.n >= 10 ? (size === "short" ? "Final leg" : "Final approach")
  : I.n >= 2 ? (size === "full" ? "Prepare for landing" : size === "mid" ? "Prepare to land" : "Landing soon") : "Landing today";
const heroNum = (I, font) => I.over ? Icon("seal-check", { font, style: "duotone", color: INK, fill: AMB, label: "Internship complete" })
  : T(I.n, font, "heavy", I.n <= 10 ? AMB : INK, { accentable: true, contentTransition: "numericText", monospacedDigit: true });
const rule = (top = 0, bottom = 0) => VStack({ spacing: 0, padding: { top, bottom }, maxWidth: "infinity" }, Rectangle({ fill: FAINT, height: 1, maxWidth: "infinity" }));

// ---- ticket decor: perforations and notches
const pin = (...kids) => ZStack({ align: "topLeading", ...FULL, frameAlign: "topLeading" }, kids);
const box = (x, y, w, h, ...kids) => ZStack({ align: "topLeading", width: w, height: h, frameAlign: "topLeading", offset: { x, y } }, kids);
const dash = (x, y, len, vertical) => box(vertical ? x - 1 : x, vertical ? y : y - 1, vertical ? 2 : len, vertical ? len : 2,
  Path({ d: vertical ? [["M", 0.5, 0], ["L", 0.5, 1]] : [["M", 0, 0.5], ["L", 1, 0.5]], stroke: LINE, lineWidth: 1, dash: [4, 4], width: vertical ? 2 : len, height: vertical ? len : 2 }));
const notch = (cx, cy, r) => box(cx - r, cy - r, 2 * r, 2 * r, Circle({ fill: PAGE, width: 2 * r, height: 2 * r }));
const perf = (ctx, y, r) => [dash(16, y, ctx.width - 32, false), notch(0, y, r), notch(ctx.width, y, r)];

// ---- barcode: 27 weekly segments of fixed, varying widths. Done weeks solid, this week amber with a rim, later weeks faint.
const BW = [3, 5, 4, 6, 3, 5, 4, 3, 6, 5, 4, 3, 5, 6, 4, 3, 5, 4, 6, 3, 5, 4, 3, 6, 5, 4, 3];
const SUM = BW.reduce((a, b) => a + b, 0);
const barcode = (I, w, h, o = {}) => { const gap = o.gap ?? 2, k = (w - 26 * gap) / SUM, ink = o.ink || INK, now = o.now || AMB, later = o.later || FAINT;
  return HStack({ spacing: gap, width: w, height: h, label: "Week " + I.week + " of " + WEEKS }, BW.map((u, i) => i < I.done ? Rectangle({ fill: ink, width: u * k, height: h })
    : i === I.done ? Rectangle({ fill: now, width: u * k, height: h, border: { color: ink, width: 1 } }) : Rectangle({ fill: later, width: u * k, height: h }))); };

// ---- month bars on one shared scale
const monthBars = (ctx, I, colW, gap) => { const ms = monthsOf(ctx, I), top = Math.max(1, ...ms.map(m => m.n));
  return HStack({ align: "top", spacing: gap, ...LEFT }, ms.map(m => VStack({ align: "leading", spacing: 0, width: colW },
    T(m.n, 28, "bold", INK, { monospacedDigit: true }),
    ZStack({ align: "leading", width: colW, height: 6, padding: { top: 2, bottom: 2 } }, Capsule({ fill: FAINT, width: colW, height: 6 }), m.n ? Capsule({ fill: INK, width: Math.max(6, colW * m.n / top), height: 6 }) : null),
    T(m.label, 15, "regular", SOFT, CAP)))); };

// ---- holiday route: amber markers joined by a dashed line, in date order
const route = (ctx, I, font, pitch) => { const rows = I.hol, last = rows.length - 1;
  return VStack({ align: "leading", spacing: 0, ...LEFT }, rows.map(([d, name], i) => HStack({ align: "center", spacing: 10, height: pitch },
    ZStack({ width: 9, height: pitch }, rows.length > 1 ? Path({ d: [["M", 0.5, i === 0 ? 0.5 : 0], ["L", 0.5, i === last ? 0.5 : 1]], stroke: AMB, lineWidth: 1, dash: [2, 2], width: 9, height: pitch }) : null,
      Circle({ fill: AMB, width: 9, height: 9 }), Circle({ fill: GROUND, width: 5, height: 5 })),
    T(dm(d, ctx), font, "semibold", INK, { ...CAP, width: font === 13 ? 52 : 62, frameAlign: "leading" }), T(name, font, "regular", INK, { minScale: 0.9, ...LEFT }), T(d === I.today ? "today" : (d - I.today) + "d", font, "regular", SOFT, { monospacedDigit: true })))); };
const holHead = (I) => amber(I.hol.length ? count(I.hol.length, "holiday") + " ahead" : "No holidays ahead", { padding: { bottom: 4 }, ...LEFT });

// ---- weekday calendar: solid dot = workday left, crossed ring = past, slashed amber ring = holiday
const CELL = 17;
const ring = (color, cross) => ZStack({ width: 11, height: 11 }, Circle({ stroke: color, lineWidth: 1.4, width: 11, height: 11 }),
  Path({ d: cross ? [["M", 0.3, 0.3], ["L", 0.7, 0.7], ["M", 0.7, 0.3], ["L", 0.3, 0.7]] : [["M", 0.78, 0.22], ["L", 0.22, 0.78]], stroke: color, lineWidth: 1.4, lineCap: "round", width: 11, height: 11 }));
const cell = (c, I) => { const d = c.day, blank = !c.inMonth || d > I.end || weekend(d);
  const k = blank ? Rectangle({ fill: "clear", width: 9, height: 9 }) : HOL.has(d) ? ring(AMB, false) : d < I.today ? ring(PAST, true) : Circle({ fill: INK, width: 9, height: 9 });
  return ZStack({ width: CELL, height: CELL, label: blank ? undefined : HOL.has(d) ? "Holiday" : d < I.today ? "Past workday" : "Workday left" }, k); };
const calendar = (ctx, I, m) => { const rows = monthGrid(m.year, m.month, 1).map(r => r.slice(0, 5)).filter(r => r.some(c => c.inMonth && c.day <= I.end));
  return VStack({ align: "leading", spacing: 0, width: 5 * CELL },
    HStack({ align: "bottom", spacing: 0, width: 5 * CELL, height: 28 }, T(m.label, 15, "bold", INK, { ...CAP, ...LEFT }), T(m.n, 20, "bold", INK, { monospacedDigit: true })),
    HStack({ spacing: 0, height: 24, padding: { top: 4 } }, daysFrom(dayAt(2024, 1, 1), 5).map(d => T(sayDay(d, ctx.locale, { weekday: "narrow" }), 15, "regular", SOFT, { width: CELL, textAlign: "center" }))),
    rows.map(r => HStack({ spacing: 0, height: CELL }, r.map(c => cell(c, I))))); };
const legend = () => HStack({ spacing: 14, ...LEFT },
  HStack({ spacing: 5 }, Circle({ fill: INK, width: 9, height: 9 }), T("Workday", 13)),
  HStack({ spacing: 5 }, ring(AMB, false), T("Holiday", 13)),
  HStack({ spacing: 5 }, ring(PAST, true), T("Elapsed", 13)));
const calendars = (ctx, I) => HStack({ align: "top", spacing: 23, ...LEFT }, monthsOf(ctx, I).map(m => calendar(ctx, I, m)));

// ---- today's workday: live bar and timer while at work
const todayStrip = (ctx, I, w) => { const S = shift(ctx, I), on = S.kind === "on";
  return HStack({ align: "center", spacing: 10, height: 24, ...LEFT }, title("Today", { width: 58, frameAlign: "leading" }),
    on ? Progress({ timerInterval: [S.s, S.e], tint: AMB, maxWidth: "infinity" }) : Progress({ value: S.kind === "after" ? 1 : 0, total: 1, tint: AMB, maxWidth: "infinity" }),
    on ? Text({ timerInterval: [ctx.now, S.e], countsDown: true }, { font: 15, weight: "semibold", color: INK, fixedSize: true, monospacedDigit: true })
      : T(S.kind === "before" ? "From " + WORK[0] + ":00" : S.kind === "after" ? "Done today" : "Day off", 15, "semibold", INK, { fixedSize: true })); };

// ---- shared pieces
const progressCol = (I, big, pctFont = 34) => VStack({ align: "trailing", spacing: big ? 0 : 6, padding: { top: big ? 6 : 8 }, ...RIGHT },
  big ? [T("Progress", 15, "regular", SOFT, { ...CAP }), T(I.pct + "%", pctFont, "bold", INK, { monospacedDigit: true }), dim(I.over ? "Complete" : "Week " + I.week + " of " + WEEKS, 15)]
    : [T(I.over ? "Complete" : "Week " + I.week + " of " + WEEKS, 13, "regular", SOFT, { ...CAP }), barcode(I, 130, 20), T(I.pct + "% journey", 13, "regular", SOFT, { ...CAP })]);
const heroRow = (I, size, right) => HStack({ align: "top", spacing: 8, height: size === "large" ? 74 : 84, ...LEFT },
  VStack({ align: "leading", spacing: 0 }, heroNum(I, 48), T(leftLabel(I), 15, "semibold", AMB, CAP)), Spacer({ minLength: 0 }), right);

widget = {
  layout: 2,
  initialState: {}, refreshMinutes: 720,
  timeline(ctx) { const d = new Date(ctx.now), at = [];
    for (let i = 0; i < 3; i++) for (const h of WORK) { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i, h).getTime() + 1000; if (t > ctx.now) at.push({ at: t, state: {} }); }
    return [...midnights(ctx.now), ...at].sort((a, b) => a.at - b.at); },
  actions: {},
  render(ctx) {
    const f = ctx.family, I = info(ctx), W = ctx.width, endLong = sayDay(I.end, ctx.locale, { weekday: "short" }) + ", " + dm(I.end, ctx) + " " + partsOf(I.end).year;
    const root = (decor, ...kids) => ZStack({ containerBackground: { linear: [GROUND, GROUND] }, tint: AMB, color: INK, lineGap: 3, fullBleed: true, padding: 0, align: "topLeading", ...FULL }, decor, ...kids);
    const body = (o, ...kids) => VStack({ align: "leading", spacing: 0, ...FULL, padding: 20, frameAlign: "topLeading", ...o }, kids);

    if (f === "small") return root(pin(perf(ctx, 116, 7)), body({},
      amber(head(I, "short"), LEFT), heroNum(I, 48), T(leftLabel(I), 13, "semibold", INK, CAP), Spacer({ minLength: 0 }),
      T(I.over ? "Ended 5 Feb 2027".replace("5 Feb 2027", sayDay(I.end, ctx.locale, { day: "numeric", month: "short", year: "numeric" })) : "Ends " + sayDay(I.end, ctx.locale, { day: "numeric", month: "short", year: "numeric" }), 15, "semibold", INK, { minScale: 0.87 })));

    if (f === "medium") return root(pin(dash(211, 14, 134, true), notch(211, 0, 8), notch(211, 162, 8)), body({ spacing: 0 }, HStack({ align: "top", spacing: 0, ...FULL },
      VStack({ align: "leading", spacing: 0, width: 168, maxHeight: "infinity" }, title(head(I, "mid"), LEFT),
        HStack({ align: "bottom", spacing: 8, ...LEFT }, heroNum(I, 48), T(I.over ? "Internship complete" : leftLabel(I), 15, "semibold", INK, { ...CAP, lineLimit: 2, width: 90, padding: { bottom: 8 } })),
        Spacer({ minLength: 0 }), barcode(I, 168, 17), T(I.over ? "All " + WEEKS + " weeks" : "Week " + I.week + " of " + WEEKS, 13, "regular", INK, { padding: { top: 4 } })),
      VStack({ align: "leading", spacing: 0, padding: { leading: 39 }, maxWidth: "infinity", maxHeight: "infinity" },
        amber("Final day"), T(dm(I.end, ctx), 15, "bold", INK, CAP),
        Spacer({ minLength: 0 }), rule(0, 6), title("Holidays"), T(String(I.hol.length).padStart(2, "0"), 28, "bold", INK)))));

    if (f === "large") return root(pin(perf(ctx, 313, 8)), body({},
      HStack({ spacing: 8, ...LEFT }, title(head(I, "full"), LEFT), head(I, "full").length > 17 ? null : (g => T(g.t, 13, g.hot ? "semibold" : "regular", g.hot ? AMB : INK, { ...CAP, ...RIGHT }))(tagOf(I, "IAP 2027"))),
      heroRow(I, "large", progressCol(I, false)), rule(5, 4),
      title("Remaining by month"), monthBars(ctx, I, 94, 10), Spacer({ minLength: 0 }),
      holHead(I), route(ctx, I, 13, 21), Spacer({ minLength: 0 }),
      HStack({ align: "center", spacing: 8, ...LEFT }, title("Final day"), T(endLong, 15, "bold", INK, { ...CAP, ...RIGHT, minScale: 0.9 }))));

    if (f === "extraLarge") return root(pin(perf(ctx, 131, 8), perf(ctx, 488, 8)), body({},
      HStack({ spacing: 8, ...LEFT }, title(head(I, "full"), LEFT), head(I, "full").length > 17 ? null : (g => T(g.t, 13, g.hot ? "semibold" : "regular", g.hot ? AMB : INK, { ...CAP, ...RIGHT }))(tagOf(I, "Internship"))),
      heroRow(I, "xl", progressCol(I, true)), Spacer({ minLength: 0 }),
      title("Workday calendar", { padding: { top: 6, bottom: 4 } }), calendars(ctx, I), legend(), Spacer({ minLength: 0 }), todayStrip(ctx, I), Spacer({ minLength: 0 }), rule(),
      amber(I.hol.length ? "Upcoming holidays" : "No holidays ahead", { padding: { top: 6, bottom: 4 } }), route(ctx, I, 15, 26), Spacer({ minLength: 0 }),
      HStack({ align: "center", spacing: 12, ...LEFT }, VStack({ align: "leading", spacing: 0 }, title("Final day"), T(dm(I.end, ctx) + " " + partsOf(I.end).year, 20, "bold", INK, CAP)),
        Spacer({ minLength: 0 }), barcode(I, 140, 30))));

    // extraWide (iPad): two columns, a vertical perforation between them
    return root(pin(dash(371, 14, 330, true), notch(371, 0, 8), notch(371, 358, 8)), body({}, HStack({ align: "top", spacing: 32, ...FULL },
      VStack({ align: "leading", spacing: 0, width: 335, maxHeight: "infinity" },
        HStack({ spacing: 8, ...LEFT }, title(head(I, "full"), LEFT), head(I, "full").length > 17 ? null : (g => T(g.t, 13, g.hot ? "semibold" : "regular", g.hot ? AMB : INK, { ...CAP, ...RIGHT }))(tagOf(I, "Internship"))),
        heroRow(I, "xl", progressCol(I, true, 28)), rule(9, 6), title("Remaining by month"), monthBars(ctx, I, 105, 10), Spacer({ minLength: 0 }), todayStrip(ctx, I),
        Spacer({ minLength: 0 }), barcode(I, 335, 22), Spacer({ minLength: 0 }),
        HStack({ align: "center", spacing: 8, ...LEFT }, title("Final day"), T(endLong, 15, "bold", INK, { ...CAP, ...RIGHT, minScale: 0.9 }))),
      VStack({ align: "leading", spacing: 0, width: 335, maxHeight: "infinity" },
        title("Workday calendar", { padding: { bottom: 4 } }), calendars(ctx, I), legend(), Spacer({ minLength: 0 }), rule(0, 6),
        holHead(I), route(ctx, I, 13, 21), Spacer({ minLength: 0 })))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const I = info(ctx), S = shift(ctx, I);
      return ZStack({ width: 58, height: 58 },
        S.kind === "on" ? Progress({ timerInterval: [S.s, S.e], style: "circular", width: 52, height: 52 }) : Circle({ stroke: "secondary", lineWidth: 4, width: 52, height: 52, opacity: 0.5 }),
        S.kind === "on" ? null : Circle({ stroke: "primary", lineWidth: 4, width: 52, height: 52, trim: [0, Math.max(0.02, I.pct / 100)], rotation: -90, lineCap: "round" }),
        VStack({ spacing: 0 }, I.over ? Icon("check", { font: 20 }) : Text(String(I.n), { font: 20, weight: "heavy", lineLimit: 1, minScale: 0.6 }), Text(I.over ? "Done" : "Left", { font: 13, weight: "semibold", lineLimit: 1, textCase: "uppercase" }))); },
    rectangular: ctx => { const I = info(ctx), S = shift(ctx, I);
      return VStack({ align: "leading", spacing: 4, ...LEFT },
        HStack({ align: "center", spacing: 6, ...LEFT }, I.over ? Icon("check-circle", { font: 34 }) : Text(String(I.n), { font: 34, weight: "heavy", lineLimit: 1 }),
          VStack({ align: "leading", spacing: 0, ...LEFT }, Text(I.over ? "Internship" : "Workdays", { font: 13, weight: "semibold", lineLimit: 1, textCase: "uppercase" }),
            S.kind === "on" ? Text({ timerInterval: [ctx.now, S.e], countsDown: true }, { font: 13, color: "secondary", fixedSize: true }) : Text(I.over ? "Complete" : sayDay(I.end, ctx.locale, { day: "numeric", month: "short", year: "numeric" }), { font: 13, color: "secondary", lineLimit: 1, minScale: 0.8 }))),
        barcode(I, 148, 8, { ink: "primary", now: "primary", later: "secondary", gap: 1 })); },
    inline: ctx => { const I = info(ctx); return Text(I.over ? "Internship complete" : I.hol.length ? I.n + " left | off " + sayDay(I.hol[0][0], ctx.locale, { day: "numeric", month: "short" }) : I.n + " workdays | " + sayDay(I.end, ctx.locale, { day: "numeric", month: "short" }), { lineLimit: 1 }); },
  },
};
