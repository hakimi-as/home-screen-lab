const TAG = "God of Nowhere";
// God of Nowhere: bless or rain on a tiny island. Favour comes back every 6 hours.
const GROUND = "#122822", INK = "#E9F7F0", GRAY = "#E9F7F0B8", ACCENT = "#7DE3BC";
const SRC = {"w":96,"h":54,"pal":"D2E5F1DEE263E0C99FE1C84C9ED8FDA6D59395C39CDFAF62D89645A8A95FA78D6884AC6183925559957CAC784CA161317E74587A5E4859744A595C4F336453794A2F7935255248465132283A4652224548262C33","s":"kdkjqkkcikddkjpa6grraad2agdkkbqqdkk4.j218313.288fffmomh604440.44.1kkkibidbbb999bb9bba2ac9.1ccibbbkiii64.6664.36733113.08ffe8flmmlj0440.04a64.4dicbckicbbb9ijb9bbb22acb99b9933he5999bb4.5jd4.3a383.28.0fffmmml60.1444od4.4kdkqkdcb9bkqjpjkqkba2999bbc3cibj8ccikgk4.2d6dghd664.088ff83338.1ffflmml0.046a6ahhg664.1pkqqqkqkcipqnpibb9.0iic19kccipphj.0g4.3jmonlood4402f8.0388388lffflmmlg220446lmlohomj44400p.4gpqpjjkikb9b99bqggpgappoejjgjd4.4m.1g40222f8.03fff88f.0lmola0222046mmlmmh444000p.0jpppgp.0jpppcjqbciphgpggprm8ed0kd4.4m.1e22004ff88838flf.1lmoll60.0206fm.0h444000pqkkpjppjpkpi9gpjpjgjgjpgjahpdrofe006eg4.3ml8fme44400gf.08fflf.0mmomlh22004446mf38mh40.1kkdkpkjpppkkdibippgajgppp977gdoja200e72j4d4.0mf88me44022amf.5lmoomlf722004446m838me0.2kkdkkkfjkkppkpbpqpjgjdppkp777gnh229a77h46d4.0mf88me440272lmmlmlflmlloolll8782004402f33fme0.0446kdddh8e99aakpgkdpjgdkkkdkqg77ah22e7ad00d64.0mmfmme0222332lmlllmmmooomml7233220.02f.0me0.0444dddjmf13332dkkd.2kd44kd46a7oelaa4004d4.1fm.0a00283320no.1ro.0l223.020.02fm.0e04.2644hnn83.02d.44d04.1roomm64.00400044fmffma042301227772.0722gaff8023fhj046mmfmmh4.5dogjl3311324d.1404.2doelola64.10.1fajjfe44of8fnahgjghg.1nnnl888flo6046mfmfmh4.3696jpjjlfejoa4939d404.26a7ee2l8a604.4g4dd0g446ngr662gaf88eg72n.0henrnn4646f6raff4.2ce338oodl0ran4cf3390444644d727oeloe77a4.6aa446cjgarpjaga8337aaannhnr2hnjnjkd664r46l444004if3ff8oglarhliifl9f6444k4d72aol22ang22g4.1b944aa44gol92rrp7ha8887aaapprraahnpprrj444o646440044iioliikki.0cikrag6664dk64aaolh222h0g764.0dlfc4da67.022292a.37a.09ea5agggaggpd0l64464.1kqrorhiiki.0kiqloqkq4kkk44jlhl2g2764d4.1oifi6dpjggjg.0a2pa.1g2jgaa77a2apppjpqq60l64ccq4.0kiii9e9cki33311f831kqdqqkd6roll29aaj0040444dpn6drrqaagaggj2ha.272ppgjjg.0qp.0qp4dn6l8iid444iiqi9cb9c8ff8f883fm7kiihckqrooofooeo9hh64464jhdqorjag.0aa7ja.22appaaga.0p.3jrodoioor044kqk.1n8.038318lrf7biolecc9c99cc9.1lddkkrnrio99cagaag2jaa77aa22jppgagggaapppricippoqddnd6044kqkqkkqeffe88833logoe3iiilel93l8elefmlooc9efbblnjcccqajg22hgaagaa2ajqjaa26aaa6jncnipqroqqnok46k4qqqrrq838.23f6faam839ioiic3olllffflhmc9339ihiccciiciiaja.32pqqkjjggg28gqqkqhrqqii9iokiid4qc3lqn8f8.031mhefllmof939333coolmloooioc9cc91339998e1138a8779a9cgib199cc9g7fhkiicnq1b99c31iiqiii383hqrroohmlle2ahe22obbbe199cocohii911393ce722c793fh22aaa89278c9ef277ec9f8oro39c93993ierbkikqkcccic8krngrrnnl7gfrraelqqie8ec9c99913l723e9cmeo0lf91hhofhj7hfeli91fl2lem993mloi39993111feocrq.0ikrrnqkqlgorjgo72hoo27mqkrrmfb9lfel19ea29811olghfm119rhnpn22olin22efmaom221elon299c1878333forirbckroikcqo.0homealmohiocc962lchlcioi9cooea91aommoa222jppr222gooa222glmoa222ffmo22273.2frfnnrr3bb9bbcbc.1iiicc22299319ohlehciic91h.07222olfo2.0jppr222hfla222alfm2221hnnh99838.038onofrrcc9ibiiicnii99193i993el399cohhf9997222goog2927mllm2.0p.0722hncg213ffmma219accc993.28ohhlmekkkqkkiiqqqiiqik1c9cc9ioilchrqn19922722noll222afffm2.0jppp222hbbik93emlo995273399blmmef3mroohonknqiiqb9iikbbrrkiqqrciio9lhhlo9fe9.1cnoon9912rhno2227hlloa2aiiikri3cngric9bc39g9cjghrmloaorgonnlob1rkqiciqqb9ibrb9ribccjciociooh9cc9.2bc7anjnj22792.077cbkciqr9777919c39illoro2hraah6orgoromiriiki1kc9rbingnikrqkrqc9ii39oecjolb11icc2.459333c9.0kkqkrqqk39993eoloorooiollmaelgooorqloqcbrrrkkkirqr817nrcb1ciihqrnhlllhllkiig2aa72219.039337a999irrrorrbbcchiooiol.0i3c9c9flil89iilcbciq1cqrrc9i3889aibqikrnfhnroniddng446dga297cciiicc99cahhb91bbrobc1iiooqooqhliioico9f39133999399ikrciiccqcbirrlhrkrlmooolnoollhgdng6604469lfnnprc933999ciiqikqorrqkki9ecininfnlmb9m9oicc99kciikkqrrkqibiirqr22lgrrrhooihlf9hea7.1aaha8fmgnrnriicib93cciqrorron62npdacg06i99iiorci99cchncnqrnrnpnlqrkirrrqj2606lefef8783.0777achhnnmgd6d4pnpnrehgnccqrrqbciiio0jhn00rrn0g9393399iillnorpnppjpppolhlogrlnlg7fgn2ef113318.03338hhoroo64d4dp.0raahjahnn919b9cb2grrrg0grjjr9c933loloonporrnpnjpqpooololf833ernjhlhg8.3383833118fjrkd.0kqpprgaghegppii9iikk0anrr20262arlflcloofloioorqqqp.0kqolo8olf88lqqqn389ha313.08138.13379dd646qqkgaggjeapriiirrqqrrrga0hh2g2gomrl9loicjccibbkqqpjpkcicinofflmljhqpf8f39hf38.33383.0864400dddjgajnggpqqcrhokic939n6jgngacbolhcoocciiqkikqrrpppdibbikoiifmoofjemfff88ff38881318388f.0b164.10djgagpppqprlfee9ciag6oinjjnrmo339ic3bcrqkqnqqppk4kqrr9cciiomflomlelfff831118388f8f.2c333b00440pgaappprr9flclmlflrjrnnohnioiiikkickkrrjpndppk44pprbbc9ccionjhloofflfff8388f.1lflllhc3i333b4d4pjggqqp911ciiihclo9cff83ffcii99krqnppqpppk4kk444dnkqkbkkkc93bioofffoof.4mlliic3831393ciidd4qjgppqic931339cioocb9383933c9bckrphnpqppq44dd4.0k4ppirqrc9c99icicgmlfllfflllic9338333iniinopdddqpjppqpgcbrb3.09fcc8893icikqikqrpnpqqppp44dd4.2dnp.0kkiikiccbkrocinfl99133c3393319rnhjokd4ddqpkpqqhenncbcq93.2crpriprninrpjpqqppd44dd4404.0pnppqqriqqri93.bbbriciirnejnkd4ddpkkpppnehnaejqciiibkrirpnhprnppqpppd.04.20.0446pppqrnnpri33i9339333133b9cbiqrrrhgpnhppkd4ddqkppdkpehpaagragegirpnrpngppjppqrppd4.4004.000dppkdjpnpkki9c9ii333bi9rcrki993hnrqjgpqdd4446dpkddqhnhaahpa.0gpnnrpjcp.0qqppk4.0044404.40dp64pjpprpqkkikicicqnjnni333933crpjjqpd4440ddd44d4daggajpaeaagppqqnpjp.1qppk4440.04.1"};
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
const TICK = 21600000, MAXF = 5;
const ERAS = [[0, "Mud Age"], [40, "Stick Age"], [100, "Hat Age"], [200, "Golden Age"]];
const era = f => { let i = 0; ERAS.forEach((e, k) => { if (f >= e[0]) i = k; }); return i; };
const favour = (s, now) => { const k = Math.floor((now - s.last) / TICK); return Math.min(MAXF, s.fav + Math.max(0, k)); };
const next = (s, now) => s.last + (Math.floor((now - s.last) / TICK) + 1) * TICK;
const settle = (ctx) => { const s = ctx.state, f = favour(s, ctx.now); if (f !== s.fav || s.last === 0) { s.last = f >= MAXF ? ctx.now : (s.last || ctx.now) + Math.floor((ctx.now - (s.last || ctx.now)) / TICK) * TICK; s.fav = f; } };
const QUIP = ["Potato worship.", "Bread, version 2.", "Cow council.", "Very small hats."];
const view = ctx => { const s = ctx.state, fv = favour(s, ctx.now), e = era(s.faith), pop = 12 + Math.floor(s.faith / 4) + Math.floor(s.food / 10);
  return { label: "Population", value: String(pop), caption: QUIP[(e + (s.q || 0)) % QUIP.length], glance: "Open world", g: fv * 20, gl: "Favour", inline: "Favour " + fv + " of 5",
    stats: [["Faith", s.faith + "%"], ["Food", s.food + "%"], ["Era", ["I", "II", "III", "IV"][e]]],
    a1: { label: "Bless", action: "bless", hidden: fv < 1 }, a2: { label: "Send rain", action: "rain", icon: "cloud-rain" },
    log: ["Favour " + fv + " of " + MAXF + (fv >= MAXF ? ", full" : ", back +1 every 6 hours"), "Bless: 1 favour for +8 faith.", "Rain: 2 favour for +12 food.", ERAS[e][1]] }; };
widget = {
  layout: 2,
  initialState: { faith: 0, food: 60, fav: MAXF, last: 0, q: 0 },
  refreshMinutes: 360,
  async load(ctx) { settle(ctx); },
  timeline(ctx) { const s = ctx.state, e = []; let at = next(s, ctx.now); for (let i = 0; i < 3 && favour(s, at) <= MAXF; i++, at += TICK) e.push({ at, state: {} }); return e; },
  leftOut: { small: ["bless", "rain"] },
  actions: {
    bless(ctx) { const s = ctx.state; settle(ctx); if (s.fav < 1) { s.q = (s.q + 1) % 4; return; } if (s.fav >= MAXF) s.last = ctx.now; s.fav--; s.faith += 8; },
    rain(ctx) { const s = ctx.state; settle(ctx); if (s.fav < 2) { s.q = (s.q + 1) % 4; return; } if (s.fav >= MAXF) s.last = ctx.now; s.fav -= 2; s.food = Math.min(100, s.food + 12); },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
