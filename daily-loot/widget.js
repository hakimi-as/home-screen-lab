const TAG = "Daily Loot";
const GROUND = "#1E1432", INK = "#F5ECD6", GRAY = "#F5ECD6B8", ACCENT = "#E7C16C";
const SRC = {"w":96,"h":54,"pal":"F5D087EEA54DEE875AC48351C5665EC64CAF9253488A4054AA30C38232856D2AA36E30365425884B1E7E55283C431E536F128B44165F3919623814533017632E17532D124F25134E23114C1E11411D0E3D150C33","s":"rliddhacdd5mrqqqrqpnkor.1nlnooqqqniiddikqnnokkprrqr.bqqr.0okknknppprr88ddcaddiimnqiiddd8.0mrrq.1nlor.3llnopprplkdiioqnoolkr.1qqr.7qqpqqrqqlkolnppqrrqaaa8adcdclnqjiidd8.0orrqpqqqnlqrrqrqrroknoopqrnliimqqnnkllrrqrrqqrqqqr.3pppqqppqlkkiknnoprraaa8aacdcooqliida8a88prqpopqpkkrrq.1rrlnppprrliddkqpllkkkr.eopqrqprri.0knnnprraaa8accdclnpliddd8.0mqpjmopollrrqqqrqrqkknnoqqkiddkrqnollorrqqrqqqrqqr.3opprpqrrokkknpooqrrc8.0aacclnqlddca8885jpommoonllpqppoqppqllonorrkdcdirqonlkprrqqqppq.1rrqqrpoopqorrrqlkkopooqrra8.0aacannpiddcc8885jommhmppmnrqppprqqrllnoqrqkdcdiqpnlkkorrqqqpppq.1rqqrpoopqor.0iiinnnprrra888aaacalmniccag8885jmmmjmmolkrqpqpqppqkknnpqqicccdqpnlkkorqqpqpopqqpq.3on.0r.0iiilnnprrr8.1a.0ilqohihk8885jmm9gjmmkkrpooopppqkknnpqqkicdiqpllkkprrrqrqpqrpqpq.1ronoporqrriiilnmorqr8.0accdhqmlicaaa88aamjhg5jjjiirpoppq.0kknnoqqkdccdpollkkprqpqqppq.4rrrnlnoorrqqiiilllnqqqm8a8.0aaiioiddaa8.0hjhhdhjjhiqqp.0qpqkinnpqpidccdoollkkprp.3qqp.1qprnlnonqppqiiil.0qqr8.2aaaikqidda8.1h.19hihiqpoopopppkimnoppidccdookliipqpop.arnlnonqppqiiikkklpoq888588aaaiipicc888585hhh8dg9iddqpo.2piimnnpoidacdonkliinqpop.3opop.0rnlnnlqpqpdddkkklomp8858.0aadiphdca88585hh55gdghddpoopopppqiinnnpoidccionklidlqpppqpppqqpqp.1rolnonpoopiddikklmjj8558.0a8ddodca885585gg955gdhddooonnnpoqiilnnpoiccadonjfhdlqppopooopoopop.1lklnnqppodddikiimjj888058.0ddphaa885.0ggg8599hddommmlnoopiinlnooidaadomf6edlpo.3poopop.1lllooqooodddiiihjhh85.08.0cdqddg8g5885gga558gggdomlmmnnnoiilklooidcciome07flpo.1nnonnono.1khlnnpnoniddiih.1850558.0dhlcaa885.0g850559cgcmlkln.0piilllonddccdnb3037lpnnoonnnonnonooonokilmlonood.0ih.0g550055888gdlca.05.0g550055gggjmlmnnoopidllmonid99cmle37hmqo.4nnono.0plljelopppd.0iddhg8550055888gdlcaa885.0g50.05gggjl.0nnnoidkklnnid49cljf6hhmonnmnnmn.5molif6flnooddididdhg850.1888acldaa885.0g850059ggcjmln.1oiilklnlh904cllifh7eom.0llmmnlmllmmmolf604emnod.3hhh550055888gdodaa88555895.39dmmllnnlloiiml.0dd9cdlliihhfmjjjlllmlmlmlllmmnjfe3emmlnd.0ihhf5.28.1gcodaa8.0qnjihdd5.0hmmlllklkndilklmld.0iljiihhfffcfjjjlmlmmlllmlmf.0jmjflddi.195588hihmpmqgclda.088drqjmdd8c9hdmnl.2niilijjlddcddjffihdf9509fjjjffj.3f.0ejmjjldddi.0pdgc8ddllrrdackda.0888pomdaa585hioollklnnoihhhfe799dddfme667500554jmmff666emjjffe7679flniddiikkpc555d8imqraacmdccad8a8drrmmgggckkpnk.1lmihf70001b479700140.05424443001b67.060100336md.0kklnoagdijlppc8cdqio88c8aaamrlia9ikkkpok.0llmdf4010670205000605407744120003700400400036.04ddiikllmmnc99hprc8adildraac8a88mmjjg9hlkkmnk.0lmjd6000b4030.1662474744416000b0050.3b6bebb4kiikkklno9acimrhaacckircada88irodc885jnkkmkklllmj70106b4.100644154.013e100b4244240.06brrprb3cdikkklp955adiqrmaadlkriadaakknfcc9555ikikkiiillo1133b47747031b24625423bb4033744b76613336eqemrrb4ikklln9555acccpnpcdllrmcidaoprllld585dikki.27111bb7b7761167646102be74311e7.06731116breqeqrb6kddkkk8.0kkiiqqrdinorpclkkpqriiid885dkmklmkiik3111ebbebe311b664661be767111r7bb77b3111berqb6rqe6fkikkna888iiidqprdkrprridimqppi.0888dddiiidiij1036ee6bbe113ebbb67b776b6016eb.1e1.06ere6bber6ekdkkka888i.0qorkmliidaaadqppi.0888akkikkikk73b3ee3366b366r3b63233646333be666e6616336eqebbbre67kikkka888i.0qoqdcpnnlpoqrponi.08a8ckkkllkic3.213113113313010103633116416336633366e6.5k.1a888kdidpnqkiooqpqpprpnmdddiaa8ck.0iik61311331.83331031.70.166b6b6b6b66kikkka88akcddpoqolnoqrrqqrpomcdddaaadnmnlkik6303323131.03113160063161101.031.336bb666beeb6k.1caaakdidpoqpnnnlqopqplomcdcdaa88aacnkkk63636bbb66bb6b6661013133b66b6.136611613bbebbeb.0ekkc85aac8dcddqnorlnnoqmqqkklodidda.0ddak.0j6bb631.231113b0bbb1r613331113133b3336beb66bbeebjkk888ddc8idkdlonpqqpoporqlmmqdkddcacakcakkkiib.0rb.0eb66b.01rbe1e663.311313.06brreeere6lkc88adiiakikdkonprqrqrqi.0lpccaad88a888ankkkb36brb63eqe33eqe0.0103rrb6brrb6bbrrbbbeerre6bbrebca8aaakqkckkkdlpqqqlpm5mkkldocacaaac88aa88ikkkb666ee116ee33be111331106r633ee611beb111bbqr36b6rebaaa88ada8ac.1llikoo855inlmrdc.1ia8aaa8dkkkb316bbb16bb11bb111rr1116r311e61116bb161bbqe3eebeeba.1ddaaciddd9hqllpaa855hoordac.0ia88a.0iiib116bbe6e6611be111eb111br611e6b1bb7b1116bqr6rrbqb6aaa8cicaacidd95alkkm8ac555copccdcccicaadoddiddb136bb7ebbb11be111eb111br601b76bb67b111bbqee6beeb6hkcaimaaacdd808adml888g5.0rrmlpqminmiddcccaaa7666bb7b77636bbb1133113ee333e66b77bb111bbqerrrfebbddiimmimlop955dgarq8.000a8oiiihhhdc.19.26336eebb7bb33b7eb1.06ere361e76b77bb161bbqeeeqeee6h9ddccchhi5.0dd8hlgdagaag5jmjddhhfhc9dc9.0496336eb.211b7bqr.1qeb311e7b.2111bbeeqeqrre69599cddjj5.09ddgaldgg8daa8dj905h.199h995.06336eebbbeb11bbbeeerqqebb311ebbe77bb1116bpqqeebrb369hfdcch5.00d8dd8moad8d8aa55855ddccdc9d.1996336ee61eeb11b.1ereebbb311eeebbbee1116brbbqeer6bbdcc9cc05.1d8aa8d98g8a888588555ddcdhd61117971110be666re33beebbbebbebe333ebb1beee131bbrbeeb6bb6bljjihd00050ag88a8.0a88a8858d885ddhhddb63be7e331131333630136.0e.0rer311ee3b6eq300063b63666b6beoeqiid85000a8.3aa88a5558.05cc734411bb6be136163313161161.6311063.21.06bbb6bbererqnejij9889058.1a855c8885058585cccb33b7731016b663bbb3336366331.3331336131113103136bbbrrre111eeehd88ag59ga88gg9"};
const OFF = {"wy": 8, "sy": 11, "sx": 15};
const DESN = "monospaced";
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  const date = new Date(when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale) => formatOf(locale, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const gold = (label, action, icon, o = {}, args) => Button({ action, args, label }, HStack({ spacing: 6, height: 40, padding: { horizontal: 12 }, clip: "capsule", background: ACCENT, maxWidth: "infinity", ...o }, Spacer({ minLength: 0 }), icon ? Icon(icon, { font: 17, weight: "semibold", color: GROUND }) : null, t(label, 15, "semibold", { color: GROUND, padding: { trailing: icon ? 4 : 0 }, minScale: 0.8 }), Spacer({ minLength: 0 })));
const quiet = (label, action, o = {}, args) => Button({ action, args, label }, HStack({ height: 32, padding: { horizontal: 12 }, clip: "capsule", border: { color: { color: INK, opacity: 0.25 }, width: 1 }, maxWidth: "infinity", ...o }, Spacer({ minLength: 0 }), t(label, 13, "semibold", { minScale: 0.8 }), Spacer({ minLength: 0 })));
const meter = (name, value, max, color, show) => VStack({ align: "leading", spacing: 4, ...LEFT }, HStack({ spacing: 4, maxWidth: "infinity" }, second(name, 13, LEFT), t(show ?? value, 13, "semibold")), Progress({ value: Math.max(0, Math.min(value, max)), total: max, tint: color }));
const ROOT = { containerBackground: { linear: [GROUND, GROUND] }, tint: ACCENT, color: INK, design: "rounded", lineGap: 3, padding: 4, ...FULL };
const CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const dec = a => { const p = []; for (let i = 0; i < a.pal.length; i += 6) p.push("#" + a.pal.slice(i, i + 6)); let o = ""; const q = a.s; for (let i = 0; i < q.length; i++) { const c = q[i]; if (q[i + 1] === ".") { o += c.repeat(CHARS.indexOf(q[i + 2]) + 4); i += 2; } else o += c; } return { w: a.w, h: a.h, p, s: o }; };
const cut = (a, x, y, w, h) => { const r = []; for (let j = y; j < y + h; j++) r.push(a.s.slice(j * a.w + x, j * a.w + x + w)); return { w, h, p: a.p, s: r.join("") }; };
const HERO = dec(SRC);
const ART = { hero: HERO, wide: cut(HERO, 0, OFF.wy, 96, 40), small: cut(HERO, 3, OFF.sy, 90, 38), side: cut(HERO, OFF.sx, 0, 62, 54) };
const pix = (key, w, o = {}) => { const a = ART[key], n = Math.ceil(a.s.length / 1900), per = Math.ceil(a.h / n), cell = w / a.w, k = []; for (let r = 0; r < a.h; r += per) { const rows = Math.min(per, a.h - r); k.push(Dots({ data: Array.from(a.s.slice(r * a.w, (r + rows) * a.w), c => a.p[CHARS.indexOf(c)]), columns: a.w, gap: 0, shape: "square", width: w, height: rows * cell, label: TAG })); } return VStack({ spacing: 0, width: w, height: a.h * cell, ...o }, k); };
const scene = (key, w) => ZStack({ align: "topLeading", width: w, height: Math.round(w * ART[key].h / ART[key].w) }, pix(key, w), VStack({ padding: 6 }, chip()));
const caps = (s, o = {}) => t(s, 15, "regular", { color: ACCENT, textCase: "uppercase", ...LEFT, ...o });
const chip = () => HStack({ padding: { horizontal: 8, vertical: 4 }, background: { color: "#000000", opacity: 0.8 }, cornerRadius: 8 }, t(TAG, 13, "bold", { color: ACCENT, textCase: "uppercase", minScale: 0.7 }));
const stat = (k, v) => VStack({ align: "leading", spacing: 0, ...LEFT, padding: { horizontal: 8, vertical: 6 }, background: { color: "#000000", opacity: 0.35 }, cornerRadius: 8 }, t(k, 13, "regular", { color: GRAY, textCase: "uppercase", ...LEFT, minScale: 0.7 }), t(v, 15, "semibold", { ...LEFT, minScale: 0.7 }));
const primary = (b, h) => gold(b.label, b.action, null, { height: h, hidden: !!b.hidden, padding: { horizontal: 4 } }, b.args);
const outline = (b, h) => Button({ action: b.action, args: b.args, label: b.label }, HStack({ height: h, padding: { horizontal: 4 }, clip: "capsule", border: { color: ACCENT, width: 1.5 }, maxWidth: "infinity" }, Spacer({ minLength: 0 }), t(b.label, 15, "semibold", { color: ACCENT, minScale: 0.8 }), Spacer({ minLength: 0 })));
const btns = (v, h, edge) => HStack({ spacing: 8, height: h, maxWidth: "infinity", margin: edge ? { horizontal: -4 } : undefined }, primary(v.a1, h), outline(v.a2, h));
const big = (v, z, o = {}) => (typeof v.value === "string" ? t(v.value, z, "bold", { design: DESN, ...o, ...LEFT, minScale: 0.6, accentable: true, contentTransition: "numericText" }) : v.value);
const logBlock = (v, n) => VStack({ spacing: 6, ...LEFT }, t("Today", 15, "semibold", LEFT), (v.log && v.log.length ? v.log : ["Nothing yet today."]).slice(0, n).map(x => second(x, 13, { ...LEFT, lineLimit: 2, minScale: 0.8 })));
const verse = (ctx, v) => {
  const f = ctx.family, S = { ...ROOT, spacing: 6, padding: { horizontal: 4, top: 4 } };
  const stats = HStack({ spacing: 6, maxWidth: "infinity" }, v.stats.map(([k, x]) => stat(k, x)));
  const ic = (z) => Button({ action: v.a2.action, args: v.a2.args, label: v.a2.label }, Icon(v.a2.icon, { font: 17, width: z, height: z, color: ACCENT, border: { color: ACCENT, width: 1.5 }, clip: "circle" }));
  if (f === "small") return VStack({ ...ROOT, spacing: 4 }, pix("small", 122), caps(v.label, { height: 20 }), big(v, 28, { height: 36 }), Spacer({ minLength: 0 }));
  if (f === "medium") return HStack({ ...ROOT, spacing: 12 }, pix("side", 138),
    VStack({ align: "leading", spacing: 3, ...FULL }, caps(v.label), big(v, 28), second(v.cm || v.caption, 15, { ...LEFT, lineLimit: 1, minScale: 0.7 }), Spacer({ minLength: 0 }), HStack({ spacing: 8, height: 36, maxWidth: "infinity" }, primary(v.a1, 36), ic(36))));
  const head = VStack({ spacing: 4, ...LEFT }, caps(v.label), big(v, 34), second(v.caption, 15, { ...LEFT, lineLimit: 1, minScale: 0.8 }));
  if (f === "large") return VStack({ ...S }, scene("wide", 302), head, stats, Spacer({ minLength: 0 }), btns(v, 40, true));
  if (f === "extraLarge") return VStack({ ...S, spacing: 8 }, scene("hero", 302), head, stats, logBlock(v, 3), Spacer({ minLength: 0 }), btns(v, 40, true));
  return HStack({ ...S, spacing: 24 }, scene("hero", 330), VStack({ spacing: 8, ...FULL }, head, stats, Spacer({ minLength: 0 }), btns(v, 40, true)));
};
const lockA = (ctx, v) => ({
  circular: Gauge({ value: v.g, max: 100, valueLabel: String(v.g), label: v.gl, style: "circularCapacity" }),
  rectangular: VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text(v.label, { font: 13, lineLimit: 1 }), Text(typeof v.value === "string" ? v.value : v.lock, { font: 20, weight: "bold", lineLimit: 1 })),
  inline: Text(v.inline, { lineLimit: 1 }),
});
const RAR = ["Common", "Rare", "Epic", "Legendary"], RC = ["#B4BDCE", "#62B5FF", "#BE95FF", "#FFCB57"], SH = [5, 15, 40, 100];
const ITEMS = [
  ["Sock of Mild Inconvenience", 0, "paw-print"], ["Spoon With Trust Issues", 0, "fork-knife"], ["Slightly Damp Coupon", 0, "ticket"], ["Left Glove of Destiny", 0, "flag"], ["Lukewarm Tea Gem", 0, "coffee"],
  ["Mystery Button", 0, "dice-five"], ["Haunted Paperclip", 0, "note"], ["Expired Loyalty Card", 0, "credit-card"], ["Half a Treasure Map", 0, "map-pin"], ["Soggy Biscuit Shield", 0, "cake"],
  ["The Unread Email Blade", 1, "envelope"], ["Compass of Snack Direction", 1, "globe"], ["Umbrella of Mild Drizzle", 1, "umbrella"], ["Controller of Rage Quit", 1, "game-controller"],
  ["Lantern of Late Ideas", 1, "lightbulb"], ["Wrench of Almost Done", 1, "wrench"], ["Mug of Monday", 1, "coffee"], ["Scroll of Terms and Conditions", 1, "book-open"],
  ["Fork of Financial Stability", 2, "fork-knife"], ["Boots of Fashionably Late", 2, "person-simple-run"], ["Amulet of Battery 1%", 2, "lightning"], ["Brain of Hindsight", 2, "brain"],
  ["Medal of Participation", 2, "trophy"], ["Lamp of Wishful Thinking", 2, "lightbulb"],
  ["Crown of Infinite Wi-Fi", 3, "crown"], ["Chalice of Free Parking", 3, "car"], ["Orb of Zero Notifications", 3, "bell-slash"], ["Throne of Endless Leave", 3, "house"],
];
const BY = [[], [], [], []]; ITEMS.forEach((it, i) => BY[it[1]].push(i));
const CRAFT = [...BY[1], ...BY[0]], FORGE = 60;
const rng = seed => { let s = (seed >>> 0) % 2147483646 + 1; const f = () => (s = (s * 16807) % 2147483647) / 2147483647; f(); f(); return f; };
const QUIP = ["Contains wealth.", "Something rattles.", "Smells of coupons.", "Possibly soup."];
const view = ctx => { const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), ready = s.claim !== today, live = s.claim === today || s.claim === today - 1 ? s.streak : 0, owned = Object.keys(s.owned).length, li = s.last && ITEMS[s.last.id];
  const fresh = !ready && li, can = s.shards >= FORGE && CRAFT.some(i => !s.owned[i]);
  return { label: fresh ? RAR[li[1]] + " find" : "Chest ready", value: fresh ? (s.last.dup ? "+" + s.last.gain + " shards" : "New item") : "01 / day", caption: fresh ? li[0] : QUIP[(s.q || 0) % 4], cm: fresh ? (s.last.dup ? "Duplicate." : "New find!") : QUIP[(s.q || 0) % 4], glance: "Open world", g: Math.min(100, (live % 7) * 14), gl: "Streak",
    inline: ready ? "Loot chest ready" : "Opened: " + (li ? RAR[li[1]] : "today"),
    stats: [["Streak", live + (live === 1 ? " day" : " days")], ["Collected", owned + "/" + ITEMS.length], ["Shards", String(s.shards)]],
    a1: { label: ready ? "Open chest" : "Opened today", action: "open", hidden: !ready }, a2: { label: "Forge", action: "forge", icon: "hammer" },
    lock: ready ? "Chest ready" : (li ? li[0] : "Opened"),
    log: s.log.slice(0, 3).map(e => RAR[ITEMS[e.id][1]] + " \u00B7 " + ITEMS[e.id][0] + (e.dup ? " (duplicate)" : "")) }; };
widget = {
  layout: 2,
  initialState: { claim: -1, streak: 0, owned: {}, shards: 0, total: 0, last: null, log: [], q: 0 },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["open", "forge"] },
  actions: {
    open(ctx) { const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone); if (s.claim === today) return;
      s.streak = s.claim === today - 1 ? s.streak + 1 : 1; const r = rng(today * 9973 + 7), a = r(), guar = s.streak % 7 === 0;
      const rar = guar ? (a < 0.675 ? 1 : a < 0.925 ? 2 : 3) : a < 0.6 ? 0 : a < 0.87 ? 1 : a < 0.97 ? 2 : 3, id = BY[rar][Math.floor(r() * BY[rar].length)], dup = !!s.owned[id];
      s.owned[id] = (s.owned[id] || 0) + 1; if (dup) s.shards += SH[rar]; s.claim = today; s.total++; s.last = { id, dup, gain: dup ? SH[rar] : 0, guar };
      s.log = [{ id, dup, day: today }, ...s.log].slice(0, 12); },
    forge(ctx) { const s = ctx.state, id = CRAFT.find(i => !s.owned[i]); if (s.shards < FORGE || id === undefined) { s.q = (s.q || 0) + 1; return; } s.shards -= FORGE; s.owned[id] = 1;
      s.log = [{ id, dup: false, day: dayOf(ctx.now, ctx.timeZone) }, ...s.log].slice(0, 12); },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
