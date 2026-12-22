const TAG = "Kingdom of Bad Decisions";
const GROUND = "#241420", INK = "#FBEDE6", GRAY = "#FBEDE6B8", ACCENT = "#E8896A";
const SRC = {"w":96,"h":54,"pal":"FEEDD2FDE4B6F9DBBCF7D195F4B79BE0B49FFAB65BE6AF6CDD998CE3984DD4815FB68971B27668A66864AD544091555F7D4F7E7E4C45C9353BAA24347D3A2E841C2D6541575D374E522F414625345112212D1727","s":"dc4844r.0pq9jllle667klll6pkheaehrrpponnommog.1pgmmgggnnpdddki.5lhpk9llle769lljl9er.0h7bc4a44r.0pp6l.1eeklljl6ponhee9prpronnofong.2omg.2aaiiai.4jkkok9l.0eqelljl9hprrrh7bc4844rrrppp6l.0e.0lljl6onhfdcfrrponhfffnmggmmggngggogggai.6jjlmmpk9ljljeekljjl9eppprf4bc4443rrp.069l.0jjlj.06pnfdbcfrro.0nhdfmg.2mggmg.0aji.1a80205cfmoh9l.0j.2e9eopprf7bb4443rrppooq99j.599omfd8bfrrpomh.0nmnnggmgmmonggmokj.0l50011100bhnh69llj.1le9apoorrf7bc4.0rrpookrq99j.2i69rondc8afrrroohfhfonggnmggnnggnmgnfiiil803521059633dq99j.2e9erpooopf7dd8444rrphkkrrp99j.0e69rrnhdd8cdrpronhhhoong.2nmggnggcaiilc11002809.2hp99j.0e9errponhpf7bb4443ppphhkrrro99jji6eprrmhcd88drppnmhheopmg.2ngggmggcjjlq410rmpb599erkkrpp99jje99rrrokhnpf4bb4443ppokhkrrrpo99e6epoprnmddb8dpppnmfffpom8g.08mgggmggdjjqd41bb020cek99eap.099e9eprprohknpd3bb4443ponhkorrp.096arooprnhcc88fpppnmhffoomg.2mgggngggkeqb41188402fjeklbppprn969p.1ohhhpd3bb4443poh.0rrpoppoerpooprmhcc8adpopnmffdoomg.2ngggmgggmno4414a8220diiqiahrppmh9koppproheeod3bcb844rkabkhrppopppnrrpnopmhcc8adonpoffddpomg.2ng8g.1noh48102.00kiiejiadrpmmhnop.0keeehc7ba48a5k9667hrppork91crpmnpfc937adpopnffcdonm88g888ng88g.0npd884112215jiiaeiiahpmmcmop.0hedehc788447hc69e68rpppe96967rmopke6964fpoonffcconm58gb85mg55g58bnoc88432220fi.0aliidrmmahopppohdeddd78a4a9e6e77e3rrohc99a9enhp9969a93bpoomffdconfggmgggmgggmgggmnc88444220fi.1liiepmffmoponnhdaaea38aceee6e99e6o86.0969663bke9e69e7poonmdddnng88gg85md58g88gnob85434121cljiijqjjopmffmmonnmha.1377hkek99ee99669ekkjeeea966a9kee67pnonhccbong88gb85hd88g58bno3843122112hljjk8fropmffmmnnnmea96aa377kkkqq9.066kli.3aii969e999oonnmfdfcnng58g884md55g588mo4844121.08dkh884ooommfmmonmhe969aa3767kqqk69969qli.2jejiije6966fgnmnmfdddnnmbbggg8mf88mg8gnb88431412112588541boogffhnnmfhd9769a3967dkkq6999qjajij.0k6djlbke999dmonnmhcccooc102bggmg8bg.0nc884242031.02.2oommfmnnmhhe6109a6977ekkk699qjiiljjlllq93hkoeie96dfom.0ddcof7311028mg88g88gp48442412412.55pgfffmnmhfe3133a3337ekek66eliiljll6hqq695695ij66dfnmmmc7dcnh8441110bg88g88bb48434412413212.20mmfffnnmffe5793a3311ekqq66qljjlllqk6c96ng665jie6dfnnnf6668d7aa8311105g.0b9aeaa332123221.0223325mmffnnmfh76.0a3743ekkk69qljilkqrk9799669bbfje6dgnnnh6778c8225851.08ggg9kk9ke6a32132212.40c7dfmnmmmekekkk3667akek66qljjlk6k9ec99ee747dqe6fgmnnn777b841101221320bgbekkek9ke9a51002212220221a66dn.0mhe69e77keekkek69qljllqkeh9eec7a7aaede9hmnmnnd74db84111222122100584bdae9qk6e724012a3b2179ledn.0mfeeke.06edkek66qlllqqqkkeh87ea.082b95mnnnmmdc8444hh31221.038420002de.0le6931c6997796eefnnmnmhfeehcaeeackkk66qlljlqqrekb577002h20005pnnond7a7420ddbddhb014821110202cae.1k997ebb99qk9e2mnmmnmfe9hc7e94dkkk66qljqlqqroah2c20fb5pmbbb2mnof77a88bf7aaaeak54521.2005288eeekk96i02d9e9a250n.0hffhmc7ke4ckkk66qlllqqrpbea5005r.0d2b00moph748fb0d7a7aaahb81112111200500084eek99j.0e9c22b1bnnnhffhnca8a4ckek69qqlqqqrfbcf8b5b28852005ciaf25bdc005a777aef20212221112152.0154fe9ejldee022830mnnhffhm7k788dkkk99qqlqqrn888do8050.4hia00bhik050faaeh53223432212121451222105ee9j8eee021540dnnmhfhf6q6a8dkek99qqlqro420024b250.150bf800dqjil050drf444323512.03112b51231202be.09e52112b15oomhfh9eqea8dkkk69q.0rprqpcd2b8c2b05028c202hqjlilb025md4848a40121252212c5132.2cke9e802232883pomfed7kpec8ekkk99qqqrrljiiilqqbdch5d25hbfkqqljiilh484bh888a844222821148c41222321228ke8122144d88pomf678ndf73ekkk99rqqrliiijijb000hkqkhhhf0djlqljllq4884f48c4.2841234c8842.012220450124144d88pomfe9hmff9efkkk9erqrlljjjij5000hq9dpk9kk80blql.0qd8bh44c8443488842488f844422112.0122144455f48oomffehrhqa8hkqk9errqli.15525nlje7nnee9k50alqllqqrmd84b884488b844848b831221132242224424.08d4mnonhhbhk6r58hkkkeerqljjiij5005kqqll6ffe.0m05iqrrrp8.0cd8448c8444848c842111223245114.2888c8nnnmhhboh9p7ahkkeekqllljije200kjic225dhhkpaq508qrrppm8.0bddcb4.0848cb84342134584224.28.04fonnmhhbpf7haahkkeeql.38f55ljf00058fokaeko20cqopprf8.2b84448fdcb8844424484.65888c8nnnodaafrf7nf7hkkkeqeecbbbk400hll5202b1022bh6rc20jrrpdeae777bcbbbddbb8848884.a8.0bdmnnnodh7orharr8kke9eaee69667c50plq452b8223425krr4205he.16966bbdbb8884.08.04.48.0b885drmnnonffbppa9opbkeeek.096966f84pqrdejjie85253prrrf800bkkke9666e8.24.38b88484858.4bppmnopndcdrh79hrbelqqqrkk9.06d4brlji.2k005orooheeh200jlk6e99a8.24.48b8.anrpmnpohb7hrhadfrdhq.1kek999kofqjjjiji.0j000rpnffe9ek508ile.0h888c8b484.28c8.2b8885c8norponb01bdnr99ccrf8hfrrqrrq9e9rqqlllijli.05000gofhhfaehf20eil99d8bcbdb888584488db8.1dcbbbcpoooppf11dcnnrrrcabrrmf42bqqlk696qllqqllqjiijjf2b0dmmohfeehq228jie9epdbbbf8.5dbbbcddbccb4rrpoopp07f5nmgomrrarponmf705qqk666liiqqlqqiijjjh225ohrmheaaeqb22lil6erpnfbdh8.3fcbdddb.18drrpoorb8ffgoggomprprmpgggca3bqq699qjijqlqliijjl5220kope99ek9ep20hji9errpprrrf8cddcbrrrpfc8bb4morprpopr3fmgomgmrmrrprmpggcmmf1qq999qljlqqqji.0k0220kkkeproorho22dlieerrp.0rrppkekrpprnnnkeekprpprpopb5oogoggprnr.0mrogggofcqq969rqlqrrliilijd2d21pqrrpomorrn555lij7rrpopor.0k9erppronnkieqppoprpoo1ffbnrmmppor.0mrppgmrob0e99errqrrqjiiljlq450frrrpkeeprrhb20lljamrpprpr.0k99r.0oonpe9qppprrpoofongggoprppr.0npprpnmmmce99erq.0liiijllc220brrronqkqrrh502qljidnpprprrrqe999kkkhpoke9ekkkrrpoprhqrnmnmmonprr"};
const OFF = {"wy": 0, "sy": 3, "sx": 17};
const DESN = "rounded";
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
const EV = [
  ["Replace the cavalry with giant chickens?", [15, -350, 48], [-13, 0, -18], "The Chicken Empire begins.", "A wizard opens a fried chicken shop."],
  ["Hire a goat as tax collector?", [5, 80, 10], [-3, 0, -8], "Taxes arrive. Mostly eaten.", "The goat sulks outside the gate."],
  ["Charge a tax on the royal Wi-Fi?", [-8, 120, 5], [8, -20, -5], "Peasants buffer in protest.", "Wi-Fi stays free. Mostly slow."],
  ["Ban Mondays by royal decree?", [12, -100, 30], [-5, 0, -10], "Monday is now Sunday 2.", "Monday remains. So does the grumbling."],
  ["Let the dragon run the bakery?", [10, 60, 35], [-4, 0, -12], "Bread is warm. So is the roof.", "The dragon bakes in secret anyway."],
  ["Make the court wizard tell the truth?", [-6, 0, -25], [4, 0, 15], "The wizard confesses everything.", "The wizard keeps three secrets."],
  ["Move the castle 3 metres left?", [3, -200, 20], [-2, 0, -6], "The moat now has a view.", "The castle stays. The view stays bad."],
  ["Declare a national nap hour?", [14, -40, 12], [-9, 0, -5], "The kingdom snores in harmony.", "The guards nap anyway, in secret."],
  ["Swap the moat for a water slide?", [16, -300, 38], [-8, 0, -15], "Invaders arrive wet and happy.", "The moat stays. The crocodile sighs."],
  ["Give the knight a medal for existing?", [6, -60, 8], [-10, 0, -4], "The knight cries into his armour.", "The knight files a polite complaint."],
  ["Make the royal cat treasurer?", [2, 150, 25], [-3, 0, -9], "The cat approves every budget.", "The cat knocks over the treasury anyway."],
  ["Trade the throne for a comfier chair?", [-5, 40, 20], [5, 0, -7], "The chair is excellent. The throne is sad.", "The throne wins. Backs ache."],
];
const BASE = 50, EMPTY_STATE = { start: 0, loy: 70, coin: 500, cha: 20, cur: null, hist: [], answered: {} };
const eventFor = (s, today) => {
  if (s.cur && s.cur.day === today) return s.cur.idx;
  const left = EV.map((e, i) => i).filter(i => !s.answered[i]), pool = left.length ? left : EV.map((e, i) => i);
  return pool[today % pool.length];
};
const info = ctx => {
  const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), idx = eventFor(s, today), done = !!(s.cur && s.cur.day === today && s.cur.choice), ev = EV[idx];
  return { s, today, idx, done, ev, num: Math.max(1, today - (s.start || today) + 1), choice: done ? s.cur.choice : 0, can: s.coin + ev[1][1] >= 0 };
};
const sentence = (I) => I.done ? I.ev[I.choice === 1 ? 3 : 4] : I.ev[0];
const SHORT = ["Giant chickens?", "Goat tax man?", "Wi-Fi tax?", "Ban Mondays?", "Dragon bakery?", "Truthful wizard?", "Castle moves left?", "Nap hour?", "Moat water slide?", "Medal for existing?", "Cat treasurer?", "Comfier chair?"];
const CM = ["Giant chicken?", "Goat taxman?", "Wi-Fi tax?", "Ban Mondays?", "Dragon baker?", "Honest wizard?", "Move castle?", "Nap hour?", "Water slide?", "Knight medal?", "Cat treasurer?", "New chair?"];
const view = ctx => { const I = info(ctx), s = I.s, done = I.done;
  return { label: "Royal dilemma", value: done ? "RULED" : "DAY " + I.num, caption: SHORT[I.idx], cm: CM[I.idx], glance: "Open world", g: s.loy, gl: "Loyal", inline: done ? "Kingdom loyalty " + s.loy + "%" : "Day " + I.num + ": royal dilemma",
    stats: [["Loyalty", s.loy + "%"], ["Coins", s.coin.toLocaleString("en-US")], ["Chaos", s.cha + "%"]],
    a1: { label: "Approve", action: "decide", args: { c: 1 }, hidden: done || !I.can },
    a2: done ? { label: "Undo", action: "undo", icon: "arrow-counter-clockwise" } : { label: "Reject", action: "decide", args: { c: 2 }, icon: "x" },
    log: [sentence(I), "Loyalty under 15 triggers a reform.", "No permanent game over."] }; };
widget = {
  layout: 2,
  initialState: EMPTY_STATE,
  refreshMinutes: 720,
  async load(ctx) { if (!ctx.state.start) ctx.state.start = dayOf(ctx.now, ctx.timeZone); },
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["decide", "undo"] },
  actions: {
    decide(ctx, a) { const I = info(ctx), s = ctx.state, c = a && a.c; if (I.done || (c !== 1 && c !== 2) || (c === 1 && !I.can)) return;
      if (!s.start) s.start = I.today;
      const prev = [s.loy, s.coin, s.cha], d = I.ev[c], clamp = v => Math.max(0, Math.min(100, v));
      s.loy = clamp(s.loy + d[0]); s.cha = clamp(s.cha + d[2]); s.coin = Math.max(0, s.coin + d[1] + BASE);
      if (s.loy < 15) s.loy += 20;
      s.cur = { day: I.today, idx: I.idx, choice: c, prev }; s.answered[I.idx] = 1; s.hist = [{ i: I.idx, c, n: I.num }, ...s.hist].slice(0, 12); },
    undo(ctx) { const I = info(ctx), s = ctx.state; if (!I.done) return; [s.loy, s.coin, s.cha] = s.cur.prev; delete s.answered[I.idx]; s.hist = s.hist.slice(1); s.cur = { day: I.today, idx: I.idx, choice: 0 }; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
