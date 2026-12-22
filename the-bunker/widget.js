const TAG = "The Bunker";
const GROUND = "#101C16", INK = "#E8F3EA", GRAY = "#E8F3EAB8", ACCENT = "#A5D3AD";
const SRC = {"w":96,"h":54,"pal":"CDCF89B0A075BA89596E8579A06D477E644D5E6862406566795037604B3C4D49463E4C503D42482E4A5A31404B4F382D39373C2E394A2C36374228233325262B24281F33461F2935202026151F2C17161E0D0C14","s":"mmm7mmmndmdmmmdmdnm.17dd73.4iloqqrqqriono.0ponlrqqrii777p7hdmpdm7pddmd77d.0nm.1d.1m.07m.07mmmdmddmmd.17ddd77d3.0rp66d66b7e7776.27h7.1qo37pmdddp7ddqmd.0qppnpprnqrn7d7mdmdmdmdmd.4377d7dd37333777d330indcahdhhhmidhicebcehmbbchh7ob3p736ip7339m6d3hdd77pnpdpmpdd7d.2md7d7ddd73776337337c663637376blmebmpnpppqqlgggfainpnnnppddmi766a6166cia666363666b6rp77nd77dd7d.13777377633b6iiaq.0oocqiiiqqrhc7pn.0iq6l3.2a9qnnpq7hmqqoriaioqqooqoiicbiibia63777db6737.437a6iibgoiirlkkjkkqkqollokqha6nhhbcap3i31.03a2khgcn7dnqoooklokljkkfjlroiqolqilccab6ab777337bbiiiaicoqqqlllfkkkoq.1lklrqqne7necbaap39aa666o51lgabnbhnroqklqlq.1ookklqlkkagkooaqiqoiiai.0qiliqqlqgklkkkjopd.07mdebeeddbhbncbbaao6953111329gcabn6edb7dhdedhcbd.0okkgloggk.0llqlooololqlok.0fjkfoqllkkpdddhheiehcbeehhebnbbbaaonagniiip4gibaao6hdebhememheedhheboqokkkqqgfkljkkjjkloqonkgakllkoogaklqndhedeeehaabbaaabb6nhabb6nqffnillq4opbaco6cbh6hbacbccbbchedeqoj9fk.0rqoolhkgkkglgollonekokkjlqoddmbpr.0qrqqrq.1ohicbbnpf85.095onbacnqqqrqrqqr.0qqqpehheqllklkqqqlllqdlllgglklqllglklkqoqnbhehr.0qr.7qqqlqqprakrrqpr5rpqrq.0rrqrrqr.0qrqroahhelliinmmmnnlccqnlk.2loqqeddhdhbcehqpoiiliigoooifiniolaioiinakqlilr5pngfiiilinifgniniiinnnpocehgbbdhd.1nrqljjkglhqqoqpecgecemhegooigiogfioofliioginginifipa9855585qiia9ioaangfoniifgnoiinpqbhiheeehbeeeho.3ndolqqheeecaahbakkj9flf9flff9ffiffg9flkffgoflniiiq9qigciifal99llffagicigiinoinqon.2hhehnollqoollqndmebr.2qffjjfjjfff9f9ffjf.0jkjkllqalnoqqr9qooqqkkloklokliiiggkiaagai.1oiilgqbdmeprollqqrmhdegoqqqoooloqollokfjf.0jfkl.0oqoqqqr9f999f95ppqp.0npppnhpnnpnmgnmhhmhheehinnnipgcheeoqokqrmeneaorqofllokllgkjff98.19f989kiklloloo5qrqrqr9ppqcgfcipppnhmhminhineheeheehhmmnmemniahhenoqqnnhhaooq9jkllg4158810.9499fkollo9lpnnpr5pnp689acnnph7eeebg3.96nbbbiplahhhqqibhnakooojlggg94112210.8145899fgil8j9.0f5pnn5558aminebebb660.a36biinniahdrhheb9klqf9fgf51.002.a444558599al5lloolo5niiggffgeeiibhbb3310.713337eeihe6behhhbaqilqjof9951.0242.64222445899fffg5ki.0o4ni.0nheeehb67e1633111313133313.06be6bgacedecffkokoff99ff1119842.142.44jffklkkjk5jkkklq5pogcbbb77iib67b1b631310001001113676bb7bicineegkffjqkff9f511105428fffjf82224.08k9o6nccqk59.24obbb77766iib337116001102110030046115b37nciicifgk8jl9gf9911058448rfkjfjj824.05982j4984jk8koiinp4nca9a7656eh6137134422420260284259045567iachde9lrfjkfgf9f11052554k244k.044845594280551ck5kniino5jffjjc666bb613713a52i651a6316a1aa455i7c6aceeh9q82j5jf9.05100884422088jk448585844848959k8.298fjjqro6636b63373.31113113.013.1biabeno9q82j8lff9ff91045554440j4r95888f9frrqr.0kl8klllk4jfffkqb633bg63373r.0o2.1ppprqppprrrnbrgcnhg9qlkj959.0f9005955r99jqjj5445455fk9qaiockf8fcglfj88fjkq6633bc63373nr994.0823pi95pni2npebn7cieg9rk9r95r5fff91049559rrrj528559585j51f28f2f94889fk8224f8qk667ce63373pf24jghmil9l2029i044icb6aacec9rf2j2082kfglg665f288850115889595j31a1651af8889fl520025rq6b6bc333b3i959ll9l225b559ig599ab6iacchijrf4j44j2faing315f2225401a449.05954855848ff889gij2028qc767bbb766m3ei6gqq42005r666b7e66b67ngibhg9nligiif24aong63a82.14a3f4f9ff9frrqqqjf842840563q5821c7733bh6bbi3rqaolf8200ja6g3ogq5ire7iachei9mhbcnb688kfqjqfqjfj224f6cj499459jn6oa9f4400222136a40105g966bhbc991g54555cfk5202924c225ae7i6cchganib.0528o99898855ffrqnnfj8ff99gj90a4492200242866222525lf77hmbgff05fffaac202028a59i456ic7i6aibc9pnbbaa528qig9ggfggkanmmdmqfga559ja1e3461822448896852045kj7bm522514256jgai4222a3.3633666abbc9piba9a525pha2ff4a9klmpddpqfgf95af98ff984484828groqqpqf5jj7emg89g889lojffgrqrrphpnnnin.1qaahehapibaab528nggcaaca9glmpmdmnagg9acjr.1kfjjjkjjlqnqippqqki7bpg45a249iolkghdhpqqbhbbaaddbeeraigeh9ghbbb5528ngcccaacgiirqolgqagl9agjk8fj8gfql9ojlilornrqlk8edmpg59a495gnonnpmbnpp6hb777dhehdq3ghehi6ggga894jrlor.1loqkqrkjqkgkkflkq8fffrfoqkqjoqjkkjkrqkklioqf9fk589lqqppqfoqoqcnloolilnoc5hhihiihg5.33152121152242251121142422112122211151.152131121513533351.16631.05331136.0acehcbcginhhmmmhihnneehhicgeccci.0hnehmiebciihiheehihhnhhphchhiniihemihhhehehihhheehhpehhhnhihnniib.0iiheeciecccgcca.099a99agaga.4bcgaccgbbbieecccibbcegccbbbecccbbebbeecebbeenbbeeh.1nmebbeecbcalr.0qqolklkkjf.4jfjjkklloq.1oqqlqrqqr.0qqprq.0nprqroqrrqqqrqnqr.0qqpprrcccbcbbehebcalrq.1oolllkkkf9ff98f.0kjlkklooqqoqqorjrrq.0rqqqnr.0qmprrrer.3phr.36nrrracbbcgqebbakrqlkqrqolkkff920.518fffolollooq.0jojjkqqrqrkgrqqrrgr.0crqrrrqro6rrppnqramr.0abbcnrbbajoqkklollgfa95420.7244599ffgkklllqkrrllppqrqjiqqopr6glpi6rnlqnhn66mqnqppr3nr.1acgnrbcfqqljqnikikf9984442.444485589fffjjglllfjffkooqqofgpoopqqaalanrprre61137ddnrqr3hr.19nooregaqqkkniiggff98884442.548584qlqqooogqlfqrjkopf925bbeiqppr.0qpnpc3103.07dprq3hoeeho9eenqbc9qqj89q4fa9a588554442.14.08899offglllkql8qokkkqac5bmmnnqp.0omnnppn777dddmmpror3drmpprfeenqecaqfjj8f8jffjf98f54.02244484499j9qffjfoljqi8jffkjqac27edmnqqao9inphpqi733777dmmph1377dppr9nnorecfjqqjrr4fggfaf8.058554445888f8995q4k9o8fqi8qofjoqch5bddnqrrjrfrqqoppn73377ddmmn71377dmrq9eeiqec9jkkfkr4kl9jjj9.0ff985558989f99f1f2f2l2goi8rojjfq9957dd82.00222agong3313377dmn737ddmmrq9bciqcb9jkkjjr49500249519221599899948aff2g2f2l4koi9ql9jfoga5dde8.5igonn73377dmppp737ddmmrr9cbiq"};
const OFF = {"wy": 0, "sy": 4, "sx": 17};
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
  if (f === "small") return VStack({ ...ROOT, spacing: 4 }, pix("small", 122), caps(v.label, { height: 20 }), big(v, 28, { height: 36 }));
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
const URL_W = "https://api.open-meteo.com/v1/forecast?latitude=3.14&longitude=101.69&current=temperature_2m,weather_code,wind_speed_10m,cloud_cover&timezone=auto";
const RES = [["Power", "#F2C46B"], ["Water", "#6CC4F2"], ["Warmth", "#F0925F"], ["Air", ACCENT]];
const RAD = ["Radio: static, then a polite cough.", "Radio: someone is selling umbrellas.", "Radio: the weather is being rude.", "Radio: all quiet. Suspiciously.", "Radio: please send soup.", "Radio: have you tried the hatch?"];
const word = c => c === 0 ? "Clear" : c <= 3 ? "Cloudy" : c < 50 ? "Foggy" : c < 60 ? "Drizzle" : c < 70 ? "Rain" : c < 80 ? "Snow" : c < 90 ? "Showers" : "Storm";
const rainy = c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
const clamp = v => Math.max(0, Math.min(100, Math.round(v)));
const today = ctx => dayOf(ctx.now, ctx.timeZone);
const fixOf = (s, d) => s.fix && s.fix.day === d ? s.fix : { day: d, n: 0, add: [0, 0, 0, 0] };
const levels = ctx => { const w = ctx.state.w, f = fixOf(ctx.state, today(ctx)), base = [100 - w.cloud, rainy(w.c) ? (w.c >= 61 ? 92 : 70) : 35, 100 - Math.abs(w.t - 26) * 8, 30 + w.wind * 4];
  return base.map((v, i) => clamp(v + f.add[i])); };
const status = v => { const m = Math.min(...v); return m >= 60 ? "Cozy bunker" : m >= 35 ? "Holding steady" : m >= 15 ? "Getting shaky" : "Hatch rattling"; };
const degrees = (ctx, t) => ctx.units.temperature === "fahrenheit" ? Math.round(t * 9 / 5 + 32) : Math.round(t);
const STAT = ["COZY", "STABLE", "SHAKY", "RATTLING"], statIdx = v => { const m = Math.min(...v); return m >= 60 ? 0 : m >= 35 ? 1 : m >= 15 ? 2 : 3; };
const view = ctx => { const s = ctx.state, w = s.w, v = levels(ctx), fx = fixOf(s, today(ctx)), left = 3 - fx.n, si = statIdx(v), m = Math.min(...v), deg = degrees(ctx, w.t) + "\u00B0" + (ctx.units.temperature === "fahrenheit" ? "F" : "C");
  return { label: "Bunker status", value: STAT[si], caption: word(w.c) + " " + deg, cm: word(w.c) + " " + deg, glance: "Open world", g: m, gl: "Bunker", inline: "Bunker: " + status(v).split(" ")[0],
    stats: [["Water", v[1] + "%"], ["Power", v[0] + "%"], ["Air", v[3] + "%"]],
    a1: { label: "Repair", action: "repair", hidden: left <= 0 }, a2: { label: "Radio", action: "radio", icon: "radio" },
    log: [s.rad < 0 ? "Radio: all quiet." : RAD[s.rad], left > 0 ? left + " repairs left today" : "No repairs left today", "Warmth " + v[2] + "%. Repair boosts the weakest by 15."] }; };
widget = {
  layout: 2,
  initialState: { w: { t: 30, c: 3, wind: 8, cloud: 60 }, fix: null, rad: -1 },
  refreshMinutes: 30,
  async load(ctx) { const r = await fetch(URL_W); if (!r.ok) throw new Error("weather " + r.status); const j = await r.json(), c = j.current; if (!c || typeof c.temperature_2m !== "number") throw new Error("weather shape");
    ctx.state.w = { t: c.temperature_2m, c: c.weather_code, wind: c.wind_speed_10m, cloud: c.cloud_cover }; },
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["repair", "radio"] },
  actions: {
    repair(ctx) { const s = ctx.state, d = today(ctx), f = fixOf(s, d); if (f.n >= 3) return; const v = levels(ctx), i = v.indexOf(Math.min(...v)); const add = f.add.slice(); add[i] += 15; s.fix = { day: d, n: f.n + 1, add }; },
    radio(ctx) { ctx.state.rad = (ctx.state.rad + 1) % RAD.length; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
