const TAG = "Space Idiots";
const GROUND = "#0D1A26", INK = "#E6F6F5", GRAY = "#E6F6F5B8", ACCENT = "#78E5DF";
const SRC = {"w":96,"h":54,"pal":"E3D4C2E6AEAF67E89940B477E88E82B7879970827E17845DC95855965A6E7A546E24625105604E1E4447B92E33882B3B6B2F42681F2F462F4744233B3F1A2D1B2C3B042F3222213406212A25172D141528120917","s":"r.0iqrqjgjpfeehkhhg.0ikgiijjjqpkppjkjjkkkhhfhhhfeeehhkffhhhkjkkkjjpkrjjjiiijkggfgghhkfeehkhgjqrrrkprqkgfkfeefqkkkjkpkpggjgjjkrnkjjgkhghhhfffefh.3fef.0hhhjhhjkkppiigjjjkkkhjhkjkreeehjgjprnkfhrpgfkjeefro.3qn.1qqrpjkgggkhghhhf.2e.0f.2hhkhhkhhhjjkqprkjjjiillmo.1heeejjgjnkfgffjgjnffeho.1lo.3nnrqpjpkjjkkghhkf.1e.2fefffhgh.0jjjkjpprnommccdm.5feefnjhpffggffjjfeefo.8moiprpjhho.3qqpppk.0hk.1pppqqo.0m.0iknrp2.5337cmmoeeegjhjffggffhg8eepo.0mo.4lirnpgfpoolooomoqqpppk.0hkkkp.0noom.1b32fkprb223.5233bkeeejknjfffjfk888ho.0mco.4ipqngffo.7qqpnppkkppnpnnnlm.0c32.05hnrq3.27.433e8efppqkfggje88eqommm73dmoloooqirpnffpo.4modolnqn.5lommmb302.032fpqrd333773777ccc777beeehgrqjfgf888po.1mdool6looinqngefoobo.1mmo.2qnnnloollmmmc202.2325hnrq337cc77c.5g8eeprrnjje88fo.3mo.1mliqnn8fklo.dnlmmoommmb2.132.033fnpqd7.1bc77c7c.1fe8rrpqne.0qoodo.0mooommmipqngffqo.amom.6302.03.02733ajnrp7377cc77c.4deerijpfee8kmmmdmmoomooommdiqnnfhknoood37bbbdmo.1m.5202.1332322233fpqrd7.2c.6jfjinge8efm.bippngfgolm.0bbb3b.1ddm.4c2.7723337gknrn7.1c.26omccdfinjffeem.0dm.2dmmmlirnnffnmllmmmombb7moommdbddm.1202223332227o333733hnqqb37c7c.136oocccijngfffnmmdmdmmbm.3inqngggm.4ombb7bm.3ddcm20223.02.0bo337377gjnri7c.436ood77cngfgfhmccdmmmc3mmmdmmdiqnjfglm.0cm.3bb3bdm.1cc302223332.03mod333777gjqpd7cc7ccc76dooo777iaafgdccbcccm37bmcccdinqlijgmmmddcm.5d733bdmcc70222022b2.03cmd3.17ajnqd7cc7.03bbooobb7a.0lc.427bc.0bipnigjdccbbmc.0mcmdm.1b337cc02.133o22237dmm7337.0hnqqd7773773bdo.0ddaaaic.433bb7cccipqlijic.bmcmcdmb732.13.0m2227bdmmm337737gpnql773irb6boodmoomaagd77c.233bb377biqnijjbc7c.2m3bc.872.2323m722bbdddm32c333bjiqp736dorblobmmmooafi7.1cc273377332dqrnihi773cc7ccc737c.82.032.0cmm27cbbdddm2d3232fnnqd2booodobboomoogh7.0273.3dmm6lqnngh3.0777c7c237c777c7cc7.002.1322cmdcdbdbmmmdcmb232aiiqnbbomomb6lomoomgfg333233323b6m.0dnqlgha3b73373733237333737.22.3c3cc37ccbc6bddcccmc77bgipqiommlb6boom.0eff337c37bbbm.0ddirliggdmdc32322233cdb33323.202.0377cb7bcccb37ddmmcbb6bbmgiiqnlom6d6doodmmjfefhcccbdmmdcdddcinqliiabc.27c7cbc.0b7336898.04ffa7337cc7b66bcddbb2bmbdmmmfinqdm6bbboodbmlfgefedc.17bbddcbiqniih7333777b777bd6b7337bbkjjjh.0khhb37776abb77b76b6bmbdmmlmginqn6bmboomcmmgfpfffgbaaaiaagffgpppijghg.2hgffh9115gffgffjhghfeffggfh9f9h0119gf99fffghf.0gihflnqiaagjhgiiiegrggifg.0iikrjaaa9jjjgpijnnninnnj01155injpkkh5100018hjijkjn955101jnininnqiiilnnkjnni.1ggff9hggrqgggpiijpa91.45fklnnjnqnjna519i51ppkg5019ggga914gjjji15g919inijlnnnlilnnqjjnniilnni.0nfggghfe.0fi511anjkhfff845fffg.3aaia51kkg09ipk.0pkgg18fgj15aaa5kf.1kffgfgjggjgggf.0e8efee8ef8f88eha51anlppkkpkh4084ajjnjnnpi51151irk1akprkf88frr995gqrg19005njpppkpjjnjjnjjkgigffgeeef8.0eggkikp6a5irqnnrrrkrrh88e4hrqpqrrra5595pr1aa1kf8844889fap9rrh84a9irqqrrqpq.1rrqrrqnppnjnkpjjjggnpqqn655ilnqpkh4hkf9hrkhh4rrrqrqrrgeeekj5i554f9f444ff4raairfeeehr.3qr.1f9effhkrrqqqrq.1pqrqp556aq06p9ff4.19jrprf5qppqqrkha1155arq88448.1488rj5p1019hrrpkkpqqpkf10015.19gpnnkpprpnqprqg565n60lh488gh448948rn55pqppqrr651109ank884ra.0gk44ka591115arrpqqrrrf101.15.29hnjjnnnikjrq5565qidr8444g84448h4kq6garppqrr951105iif444pkrrrkh14fna51155arrqp.090001.055969a555gjjpnpffkria.0rppj4544484.0848rni5qpqrrra95105nif444hh88fkf44gnj51199ir.0qpg041115001166655569hjjnphkfhi5051jpqj45484449558448qi1rrkeeeg955519rr98448.0f448rq515.0h88frrk04e1115ainqpqqqnia69kjpkhfhiaa505apkr844844kgpkr844pi1rk888gp59a191ainf8fa9aaafgjia0519aakfe8er904411anrrppkjjkkpnd6anqjkfn6hf5055qgh845449rhkrrf44pi5rhe8hjpf899001g5aiia5559ajaa1105a9hpjfffr41011akgrk.0jjk.0pd9prjjgpahea005rf884544f8.0hg14raarjgfkjnk9551505fa5.59a151596rppffhg1151ar41rkp4khk8gkkkrajrjjjpahea51a5afg84448e844844kl5irjggkipra565514e5149.34195599iqkkfgi4101aqpkkgjg988ffg9kprb5rjjhpiaha55a555ikf89iiillliij94rrkjgjiprn59595ek95gf8e.20a55aarpjpjj9ff115qrr98gga4448gggrlb5rkigpqa6a.0665115iaa65.3981rpiijiprri69aaeaa1f84.18e0af5ajrrknjk5ef159qrf9a111a48a11aqla5rrpjprpaaiaa665.09aa9556500019fkriinpqrjqa9ahh5a0fe0.018f1ahaarprnngjaee5a9qrka00119ai001aaqi5r.0pqrrraa6aikhiia0155599hhh85804hjppqrgppagh95a1.09991.09ghnpjrnngii895a5khgi00655gi610aalairrqr.1i.0ja9fe9a0f8fe.1fe859149krrrgprrha55aaaiafeefa.05krnjrrqkkpa55a1af8a1001a485105lbarrrpqjpqi6arhe905efa54eh889884591a59501prjqqraa51550a1heee10011arpkrk848gjqa951ag8f59944459aio6jrrrpqjqp5apeee5155haa0ij511001if8g9.040kgkpr665159fk1heef5hf956rpik84hiijpna5509g84.095118pa9r.0pqjqa6ihee80019iii551phf100kfk11105he5pjqr6aahf8fg9g.05fefkgqpieeekiijrrhhg511669iiaaan65i5ajprpqpqiakhg10559gn101110kff11ija151115f4gipr6ghefgaai6a.1gikhrpihgfkiiqj119fkga615051.05566569qqqpqiap955510ef5005050iie41ipg155151aeajprffhg5.899hkrkjg9jiji14015ahhhg5anl.5nlrrrppraa595005ea565.1iiee5aji599559gfijpkhg594441.14.01.14fgajjq4e41155iggh1nli.1liiilq5krpqrq6a05119fa9naa9aarnfe8ajrjiiapaagqjprg55efk.cpegajpj41005a590019qi.5n9100r"};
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
const CREW = [["Kevin", "#7BE5DF"], ["Mox", "#F6C177"], ["Zara", "#E58BC8"]], STEP = 360000;
const M = { orbit: { n: "Orbit", ms: 1800000, fuel: 10, scrap: 5, w: "30 min" }, moon: { n: "Moon", ms: 7200000, fuel: 25, scrap: 15, w: "2 hours" }, deep: { n: "Deep", ms: 21600000, fuel: 50, scrap: 40, w: "6 hours" } };
const LONG = { orbit: "Orbit", moon: "the Moon", deep: "Deep space" };
const REP = { orbit: ["circled Earth and waved at it.", "orbited twice and forgot why.", "took a selfie with a satellite."], moon: ["found a rock. It was a rock.", "left a flag and took a nap.", "tried to moon the moon."], deep: ["met a cloud with opinions.", "got lost and found snacks.", "argued with a black hole."] };
const fuelNow = (s, now) => s.t0 ? Math.min(100, s.fuel + Math.floor((now - s.t0) / STEP)) : s.fuel;
const settle = ctx => { const s = ctx.state, f = fuelNow(s, ctx.now); s.t0 = f >= 100 ? ctx.now : (s.t0 || ctx.now) + Math.floor((ctx.now - (s.t0 || ctx.now)) / STEP) * STEP; s.fuel = f; };
const mode = (s, now) => !s.m ? 0 : now < s.m.end ? 1 : 2;
const report = s => CREW[s.m.p][0] + " " + REP[s.m.k][Math.floor(s.m.start / 60000) % 3];
const DEST = ["orbit", "moon", "deep"];
const left = ms => { const m = Math.max(1, Math.ceil(ms / 60000)), h = Math.floor(m / 60); return h ? h + "h " + String(m % 60).padStart(2, "0") + "m" : m + "m"; };
const view = ctx => { const s = ctx.state, md = mode(s, ctx.now), fu = fuelNow(s, ctx.now), P = CREW[md ? s.m.p : s.pilot], k = DEST[s.pilot], d = M[k];
  return { label: md === 2 ? "Mission done" : "Mission ETA", value: md === 0 ? "READY" : md === 1 ? left(s.m.end - ctx.now) : "BACK", caption: md === 0 ? P[0] + " \u2192 " + d.n : md === 1 ? "Crew is away." : "+" + M[s.m.k].scrap + " scrap",
    cm: md === 0 ? P[0] + ": " + d.n : md === 1 ? "Away." : "+" + M[s.m.k].scrap + " scrap", glance: "Open world", g: fu, gl: "Fuel", inline: md === 2 ? "Crew is back" : md === 1 ? "Crew is away" : "Fuel " + fu + "%",
    stats: [["Fuel", fu + "%"], ["Crew", P[0]], ["Cargo", String(s.scrap)]],
    a1: md === 2 ? { label: "Collect", action: "collect" } : { label: "Send probe", action: "launch", args: { k }, hidden: md === 1 || fu < d.fuel },
    a2: { label: "Switch crew", action: "pilot", icon: "user-circle" },
    log: [md === 1 ? CREW[s.m.p][0] + " is on " + LONG[s.m.k] : md === 2 ? report(s) : (s.rep || "No trips yet. The crew is bored."), "Orbit 10 fuel, Moon 25, Deep 50.", "Fuel refills 10 an hour."] }; };
widget = {
  layout: 2,
  initialState: { fuel: 100, t0: 0, scrap: 0, trips: 0, pilot: 0, m: null, rep: "" },
  refreshMinutes: 60,
  timeline(ctx) { const e = [], s = ctx.state; if (s.m && s.m.end > ctx.now) { for (let t0 = ctx.now + 3600000; t0 < s.m.end; t0 += 3600000) e.push({ at: t0, state: {} }); e.push({ at: s.m.end + 1000, state: {} }); } for (let i = 1; i <= 3; i++) e.push({ at: ctx.now + i * 3600000, state: {} }); return e.sort((a, b) => a.at - b.at).slice(0, 4); },
  leftOut: { small: ["launch", "collect", "pilot"] },
  actions: {
    launch(ctx, a) { const s = ctx.state, d = M[a && a.k]; settle(ctx); if (!d || s.m || s.fuel < d.fuel) return; s.fuel -= d.fuel; s.m = { k: a.k, start: ctx.now, end: ctx.now + d.ms, p: s.pilot }; },
    collect(ctx) { const s = ctx.state; if (mode(s, ctx.now) !== 2) return; s.rep = report(s); s.scrap += M[s.m.k].scrap; s.trips++; s.m = null; },
    pilot(ctx) { ctx.state.pilot = (ctx.state.pilot + 1) % 3; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
