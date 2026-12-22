const TAG = "Haunted Phone";
const GROUND = "#18132D", INK = "#F1ECFF", GRAY = "#F1ECFFB8", ACCENT = "#B6A1FF";
const SRC = {"w":96,"h":54,"pal":"D9D5E972D2E8BC97E25A95D3A273DF965ADA6764BB24649F8040DF813F84653DA2643096463D8D4A2D801E42821A316E562776442676471C74392176351F6434175B291D5B11235623164D2012421E0E39100B29","s":"ppopqpqqqrppopppook5jmo.0kj58aba88842ddjjmopmpjmodama6orqc3.0frpc633rn67333enfnfffn.4adkdoompqoqqprpoopppoolkmpooomj488a.084422246djlkojmkcdjcamrqc37337rrce1er3.2nf.0n.3gfmadkdomlpqoqqprpoopopho.0pommmd258.5544424jjkjodckddcjrqc3e333rrcfere3.06n.2fnfnfnn9g9adhbkmlpppqporpo.0pamp.0olkjd22458.558522bjjmddmcdjdrpm7e333rrcqrn3376336nhg9nnpfn.0knkadbbmkkpopqooqo.1pjjjkopojjddj5258.940adjdmjcmccrqm7.06rrcrr33377336o999nffen.3adabmompoopomqollompokhblomja455258.1bddijddba550addmhjqccrpf7.1rrcrn67377373nmnnnfeencecchmajabjkkqolomlokjjkmmomolmmka2558.3diijklliddba22bdjcmrccrpf7e77fqrcr7.3feffc.1dkrqr.0adahooorolmkja545ajkmookjjd25558.2bijl.4db80ajddrqcarpm7ee7nqrcn6.2khhoor.1pqpnnnfnbaajlloolllj58.2jkkkjdd4458.3bijllikl.1kda42dcoomccrqm7cccfnrmkmprqr.0qqpn.0reeefeeenbaajool.184555885jjjd5462558.2aijlkbbikl.1ib80dhpmmdcrpmmpr.3mnff7ernfeeefefreeffeffnaabjrrrqpll48jjd588bd658822458.2billi20bijl.0kja0a6dmmjkqppnnffpnrnn3777eernffecefnrffefeffn48dhppqppoh4jkjj5588458a884858.2djlki004iijlllkia26dokjccnmf77efnnrfn77efeernne7fffnoeeennffe48dhmmomkkd4jokja48.0a88858.3adjkki000aiikkkida46ajja424cc67fnnnqnpnc6eferfeeeneenmfffnnfnc58hdmmommkj55hmjj24588848858.4djkki2000iijiia0a46cc4.122207efnqnppnqcefrfffnfeefmfnf.0nc48jdmmoommkjdomkjd22465485554202588bijbib000bji6202a2cc622242.0007fnpennnqff7feepnfeefmfffn.0588jammoommkkjomkjjjddj458552.38biia6iibiiib000b82ca220022602602fnpefnfn7eenefnfnefnon.348aj8kkmmklkkkqmkkkjjdc45852.052200adia0bi.2206b46c4406600660730ffnefnfffeenfef.1nrfn.0fe488jajkmkjkjkkpmllmkjj645822402b4a404bda004bbiiidib8244224c6700e03e7eefeffeee7e636eefnfnqffeffe648aj8kkmkjk.0pmkmkjja455224i64b88802abd0.0abiabda552420cc7e30e07ee7.03312.055426ffefpe.0nf458ai8kjmkjk.0ok.0jd454220bb8ab888048bb50.25da8585420e.071313131224345558885djc46eepeefnnf48a8d8jjkj.2pkkkjd5252.08a858488588abb50005bba8485420afeee713.2224233266255hhhjaefpeefeec485bj8jjkjhj.0pkjkjd42.004a5a448.4ab.1a852.00266feee631313.0e77efnnn655h.0deeq7e.04485aaajhkjhj.0okjjjda000422455458.7a88545a4026cc6ffee317ffee773773eeff346h.0kefr7e.02855a88jdlidj.0oj.0hjc6dc024.08.245.04.05dkccjccajaefe711ee7e7371731eeef145h.0j46p77ccc6qa5a88hqrqgkjjhokj.1ddjc4224225888525444226adjkmcjkjd6dccfe711ee7e33117377eef14ahdhhhja4prqqqor5di88rrrql5ihhokj.3kdd0242448852540566ddjkkomjkmjmdmrffe311e777331733777ee24akdh.1j66pqqpp5qr5arrrl99ihhokijkjkkjmjda022245542404cjjjkkmormjkmkmj6rfe7311e771311377177ee24chdhhkh.16roodhpk5prrrqlgohhmjhjkjmkkokjd60222445440acjkkmmmoqkdkmjfd6nffe317.01.137337e724ahdhdkh.1ccgholokaqorrplkkhjkhdhjikkkpmkkca2002245424cjkjmmmopjdmkjcc6ee77117737331.033177324dddhhkh.1lqpopooolqjrro9ljhhkikpigbgdpmmmhdda2002.002djkmmmpojaokjac6efe711773.01.2777144dddhhkh.1oq.0rqqqrqrrlbbjhhoqpq.0piidmokjjdda62202204jjmmmqjdamjka666nee11777111001113777345ddh.1ghhdqr.5orrqlpjhqqpqqrrqqqp9gpmkkjkdjda60222djmmoqhjamhjcac6fe71177711101.0377e145ddh.0gghhdppqppqpqqrkrrrgjdpqqqkorgkmrrl9lmmmkmkkjcc2202djmmmprrmmjjnnnfe771173331.131377e246ddh.0gghhgqpppl9.0glrrlbq.0kkdkrlkjjqqpkm.0omkjcc200ajjmmmopqrqn.0ffe771173.0111337.0e246hdddh.2gqpppk9lllprrrlbrqqrgkhhrijjjrrigalmmpomja2026jkm.1ppqn.0fnee73113.7777624cgdggh.1gkqp.0gggpqrrrlbrqorgkjjrdjjjrrrqimmmqomj40acdkkkmmmoa44666231777101.001101002.144cg.0khhghdlqppp9g99qgrrrlgphjrqkjjrgjjoqrrkplmoqomj06cdjmmlmmomda.13337771.531112624642bdggglhlokhrqqpqgg99pglrrp9kikrhkjkrbjjoprohmmomqomja2ajkommmodacacac63.0777110.01101112424.0dddggrg9g99ggppp999lg9krrp9khmrgjjlrajjopribmmomqookdc2ckoommophmfdjce73a37.1377733366acaaada.09gkp9ggglplrpo999okgorrpgkhmrbkjlrijkorrlammomqpomkjjjkoomookkmfmfee73c7773.3111445666acmmmprr9.3gklgp999lggqrrplljorilkmrild86qlaomomqpook.1opoopkhdhhfee61677031.3334462266ajjkrrr99bb999l.0gg9gl9grrrqlhab6554.05854qlbopooqppom.0kppoopmfmmmfff77ef212113.02.26aaabkhjklq9.3gggpg99ll9gprljbbd8885558554424ibppopqppom.0lqa9.0bba6623300031.2336.2aaa4cdkdhhbghklglg.39gggia.0bjjddca85585544425qoppqppom.0lqoppollkiimkkmjjdccac66c6.14466a2lg99529.0ggglg9.5ggdbbbaaad.1a5.04.1doppqqpoomommpqr.1q.0ppqomkmmhjddhhdhdkhidigbkkkglggl.0g.2999299gggd.0baaahdbbbaa58545442lppqqqpo.0lpoqqpqprqqqrrq.3rrrq.0pq.1lgrrqpqppq.2plllg9209glqqhd.0baaajaabbb85a545444opqqqpo.0mpppolppplqol.2o.0poooqpmqpopoikppqqrqqrqqplllgg9990099glljdbababaaddbdbbb58b54.06q.0po.1qqplkpplooi.1aplkkilqkllokqgiii5igiggrllqlllg999g9990099gglhhhjda8.0ddb.0a4ab86442hqqqp.0ooqqqolpollol.0ppqlkkiprlklpkpilllaolklgqlgqlgg9929.10099ggld.0kdb8.0dbbdbd66dba6444rqqp.1oqqrplllpllkiiikllkkkllkkgkpioiloi6likggpl9lgg99909.3glggld.0iddda88abd.0aaba6a542kqqqp.0orrrqllgor.1qrqqpooollolkllpikligl.1pl9llg9920299202900gglkdbbhdbhdda8bdjdbbaba85.14abb66opk6qpkqlkqqr.ckloiiiagiigggqlgpllg92029g0.29llkjddhhdhddhabmkhja.0hqplliad548b5agggpiqllqqr.2qr.5laillbgillollolgpllgl909gl200022glpkmjbdkhkkhhdkkd6525orrqpppolpli5.0riapioogpqqr.0qqr.5libibbllolkllqlgpllg00900l292292glp"};
const OFF = {"wy": 0, "sy": 3, "sx": 17};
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
const MOODS = ["Sleepy", "Chatty", "Sulky", "Dramatic", "Giddy", "Spooky"];
const GIFTS = ["a lost sock", "one cold tea", "a wi-fi password (fake)", "a very old receipt", "a loud sigh", "half a biscuit"];
const WHISPER = ["Boo. Sorry. Reflex.", "I moved your charger. Hi.", "Who keeps unplugging me?", "I like it when you scroll slowly.", "Your battery tastes like lemons.", "There is a draft inside the screen."];
const CLUES = ["Clue: the ghost was a very bad accountant.", "Clue: it died during a group chat.", "Clue: it still owes someone a sandwich.", "Clue: its name starts with a sneeze.", "Clue: it haunts this phone out of spite.", "Clue: it wanted a bigger screen."];
const hashDay = d => { let h = 7; for (const ch of String(d)) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
const mood = ctx => MOODS[hashDay(dayOf(ctx.now, ctx.timeZone)) % MOODS.length];
const dayKey = ctx => dayOf(ctx.now, ctx.timeZone);
const today = ctx => { const s = ctx.state; return s.day === dayKey(ctx) ? s.gifts : 0; };
const level = b => b >= 80 ? "Best friends" : b >= 50 ? "Friendly" : b >= 20 ? "Warming up" : "Wary";
const view = ctx => { const s = ctx.state, g = today(ctx), left = 3 - g, m = mood(ctx), lv = hashDay(dayKey(ctx)) % 5 + 1;
  return { label: "Haunt level", value: "LEVEL " + lv, caption: "Mood: " + m, cm: m, glance: "Open world", g: s.bond, gl: "Bond", inline: "Ghost is " + m.toLowerCase(),
    stats: [["Mood", m], ["Clues", s.clues + "/6"], ["Bond", s.bond + "%"]],
    a1: { label: "Give offering", action: "offer", hidden: left <= 0 }, a2: { label: "Boo!", action: "listen", icon: "ear" },
    log: [s.line < 0 ? "Shh. It is listening." : WHISPER[s.line], left + " offerings left today", s.clues ? CLUES[s.clues - 1] : "No clues yet. Keep bonding."] }; };
widget = {
  layout: 2,
  initialState: { bond: 10, day: null, gifts: 0, clues: 0, line: -1 },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["offer", "listen"] },
  actions: {
    offer(ctx) { const s = ctx.state, d = dayKey(ctx); if (s.day !== d) { s.day = d; s.gifts = 0; } if (s.gifts >= 3) return; s.gifts += 1; s.bond = Math.min(100, s.bond + 6); if (s.bond >= 25 * (s.clues + 1) && s.clues < 6) s.clues += 1; },
    listen(ctx) { ctx.state.line = (ctx.state.line + 1) % WHISPER.length; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
