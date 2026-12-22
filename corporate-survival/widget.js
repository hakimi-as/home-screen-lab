// Corporate Survival Simulator: escape countdown, sanity, breaks and meetings.
const TAG = "Corporate Survival";
const GROUND = "#241E25", INK = "#F4ECE0", GRAY = "#F4ECE0B8", ACCENT = "#E7AC65";
const SRC = {"w":96,"h":54,"pal":"FCD78EF5BE79F1AA6BD1A383D89168DA8058AF846CA77560CE605EA160558F625A8B4F46765754704B5669434F7035365C374453384F532F3A46315A47303342253132253A291F2E251C2A2317231F10160C0910","s":"klrqqkfboonofqoprfqppqqpprkl.0klliiinrrqe7366p666cpqnkhhmnnjjroa898dm8a.088ej.0h8.0fo98.2kllkfkbb9pfponprklqrrrqqnnplffbilli.0nrrqlfbaeckp.0khhhmnnjjrpa888dm8.2dj.2h888go98.2kkkpbb5brofnnnqbor.1pmleknonpa7li.1lorrrqppqqrqmh.1mnnjjro9888dm8.2jjeejdel888go9585.0kknrf55brqpnnqblrqlqrpnmmgegklool7eki.0kkmnq.0onkh.2nnnjjro8555bm558.0eh77g67i885go98.055kqrnrb5npnllrikrrllrrpnmmlebgiknni7fkiiighhi.1hg.1hhhmnnjjro9885bm5.18mj.3555go7555858qrqlrqfppfbqflrqllqrppnlllfbbfiklli7hi.1ggh.1ghkighhhmnnjjro9888bm8.058jhc7h7dh255go758.1poplpooopkpkfrqflnqqnnlkkkfb.2f99fliiggi.0h.1iihhhekmnjjro85559m25.08jja7j6ah888hoa8.15nnrlpqkkqqqfrqkllppqlllfffb5.02.2liiki.2h.5eknnjjro7525cj852525ej.0mjj555fn7525.0qqrqrkf9frbqql.0qppllibb50.02.2fi.7h.4emnmdjro85djmjjja558jjhemdeh555fo75.2kknk9kkrrbkrfl.0pppkfb50.112.05bfi.0gi.4hhhghhekmmdjro72edhmedd555cja7m47h555fo75.099kkbf5br.0qql.2plf5210.122125bffi.2knkk7a66khgeddkmjdjpo72hdejadd555jjedmdhj252fo7224jjjkk9b5frqlrkklllkllfb2.2112125bbbffi.0lla633633300aiddlmjdjpo62hjmjdhc225ehhejdeh552fn6224jccrkb95fr.0kl.0kfl52.31258b.1ffiikl6443.1103303kdkmjdjon62hdhjadc225jjjhjejj222emaddajjjork55frrrlblkkifff12.155899b.2ffiik2541.03.06630ahhjjdjpncaj.0djhchaada6j47i222fmj.1ddnqqf9prorklnliif.0999b.19b.0ffbffkc0121.03603610.03mjjdjpmjjjdej89j.8121cnjdadjdappoqflrlrbkfbfif.0b.9f.1i0211011140314gc7aa0ojjdjomdaedjj7ajadjehedjadh1cdmnjeddjddnpklpprfr7bfb9f.1b.8f.1i12121.0300c316r.0ahmjdjomjdhjjj6ajehjdhc9j9dh1ddjmd.0jddkkfblqrbrbfbb9fif.0b.6f.1ia0522111400li410prlfk6omdjomj.2adj.2ddjdjh1dahmdcadj7akbblnqqllflfb5fiif.el6255421100crra103dliq30jdjomdacajj79m7ajdjabj8djajdhmj.3kflpprflkkllk9fif.difk025977400frrrk10rc33300hdjomj.2ddj.8djdjmdddajdafpqnlrbpkklkkfif.di.005559941prrbql11rre0436ndjomd7adjjddjedjdjc9jc7jdjdjmd.0jjdqrqqprbrbppl.0iiffiiifiifbbb555999b25.07b2krfbq311r6603crjdjpnjddajjdaj6ajaja8j94jdd7aa674a77aa7221r9fb442224kifiiffkb72225bf.0kl5.048f52qqf333130.1hdd6jjjdddjj9aj.934liehkkmmmdc559r9k945.0bki.1l525bfllfffkfkq7888bfee0010.01000a0ecqmmmdaj.1ddjcdjdjedjjdjd12bfopppoood7429q5q985554lkkiikk525lfffilikklnpl99ki4ib0001f7100a3icc3ronlhdajdjjdaj5aj6j95jddj915ipoqqpqqrhdfbip7rb997524k.0nfb5lbbkkklikkpnpr9bkc3q9543lrp63cai0300hqnmmdjddjjddjedj6dhdjddj71bippno.1d9229q1l512.01ikkkqf9flffikkklkppnqrqffak3rgerraef7l110.03rpnoomdjjjadj.1669jdaj72fippooonooca45lpbl899555llkkklfbiiffkllkplpooqrrbf6k1a3366ebpk2200037qqqoppnjjmmj.46djjdj35fippo.1nddd3rlbp224421nllkppkbqlfil.0pnonqqrr7fk79c964007b3100aprrrqqppnnodp.2oopn6kpoop25glppooonnodd91q9bk2452229nlkpqpblkfiklllppnoqrrrq7b9kbb9k6a0d767qoemr.0qppord.1jjjhd6ajjnop19gnpoonnnooee97r9ib77b77bblmlpqqfklfiklllnqnrrnfllpcgiigp140crqlppld3c6aaa6prrjjih.133d.0aa72fiopono.1da6arbpfaaa97apnmlpqqkfnfikl.0rqq90159dhhohef0a07rgc7pmn73d673.0rjlih.0a6amhhgfe72ikppnno.1eeabrbqf77745233cnorqlfnifkl.0prb55524agiligb363rrgaarqm73eac6670cm.0hhha66hjhgee5bikppn.1ood726r1r56542.1bnmrqqfrifkl.0pr01229227gion160cprg6fprc33ca633630jn.0opqedadmlgf4binoonno.1ca4ar4r5642225477pmrqqfqiikl.0rl2.01622ahkk060kcepaeen333a66337636nmmmn.0m67hnmp2iinpono.2eealqer8aaadadbeqnmqqqipniiinllrb522241646ck7246ea13llkc3613.19a30om.2nl36cmmk2lkppooono.0ddapqer9aa999a7fpnmqqqkppiiilnnr48522444a3ci050ec37p3kl1kq3633637a33cm.2c633kmkf5lkppo.4cc7pkaqbaa999644eonprqplpifillpr59b21146a7ac041la3qq7ci3qqe63.1a330rmmnd337cmmlm77kmppo.4dc6qgel69a.0775bonorqpkpkiklnpr79921114die3217q6aqfqeillldk3.0e63633omm336m.1n4bimppo.4aa7rgll799e77b9bqqpnrrrlqlkknpqrf92554743lf050degiklqfbbqaa33633i33363omm636km.0n2iinppo.4dearfb77110.1463cccrrlqqkknnqrl97211016i6131lc7a6cpfbfl3.073ci366633omme33hmmml2lkopo.56310.112.2110.5pilpqrl21211373b0509gg3363elfff333633dca633306nnq33m.0e2lmppo.5hhddd667331.000011346a96eplnqqr2272101396040i7ac333aqqq7333a33mce3363306ra6ponmm7bmmppo.5heeh.3dg63777aaaca774eplprr75921133370433na3ca333qlfb36766amda3636a66c37aahon5bmmppo.1ppqqd.0eheddehh677a.1caab7cpkprq59416iqrq70906kd36e736lfff3c636dmd36.07fki6fkb46q4fmnppo.1r.0omihhddeddda36aad.0a744136poqr7926ll6ir1361dhe63ad6af.0ae66aenec63c43ckgegga66r5kmnqo.1pr.0h.0jhmmkmmhacda77667.3qpqrl62gq91670f14geed33ackffbfg66adhrha7332512446adcdc5mmnqo.1rrrqrdedddh.3a4777aa76.2arpqrp47kr42b03b09pecec33apf.0gacdhkr6gc4g9f14477cccge5mmopo.1rrrprdeeed.2hhl67636664666436rpprq77hn4374b31cmhdhec67qf.0ldccc3060c939f14477cccgb9mmqo.2rronod.3edddem63667667aac7kprqqrrk7de30i9035bmhedhdddqffpqa36733601c4c7f14477cccg5fmnqo.0nonqmooph.0d.0cdhj966aadehdaa63r.3ncdb96001bapnmikkhmqll61b737e3a4ap7a7b14467cccdlfmmooop.1qnqqmhhimmmjh.0mcdgha667a7763qpl.1qrrrlb113orqqrlkl.0p64ia3qc0grgrrrc9515467ccacpqqqr.0qpppnnrrkdddh.0jjmh766446aacaaa660004.07ffgkb9birqpqlkfffbif67r1kr0prrqqqrr9214477ccahqqqpppqqqppqfprredehhdeheedh636dddeeaa30001221.10.013ib774303b5111aebf1kfaoprqffpp9524497ccagliacc730395firqq"};
const OFF = {"wy": 0, "sy": 2, "sx": 17};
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
const END = dayAt(2027, 2, 5), MAXB = 3;
const tone = v => v >= 70 ? ["Calm", "#7FD39B", "Inbox zero energy."] : v >= 40 ? ["Busy", ACCENT, "Teams pings are rising."] : v >= 15 ? ["Frayed", "#F0925F", "One eye is twitching."] : ["Burnout", "#FF7A7A", "Hide in the stairwell."];
const BQ = ["Coffee. Excellent.", "A stretch. Spine thanks you.", "Window stare. Productive."], MQ = ["Meeting that was an email.", "Could have been a message.", "Camera on. Soul off."];
const cur = ctx => { const s = ctx.state, d = dayOf(ctx.now, ctx.timeZone); return s.day === d ? { b: s.b, m: s.m, log: s.log } : { b: 0, m: 0, log: [] }; };
const when = (ctx, ms) => formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", timeZone: ctx.timeZone }).format(new Date(ms));
const view = ctx => { const s = ctx.state, c = cur(ctx), left = Math.max(0, END - dayOf(ctx.now, ctx.timeZone)), T = tone(s.sanity);
  return { label: "Escape in", value: left + (left === 1 ? " day" : " days"), caption: T[2], glance: "Open world", g: s.sanity, gl: "Sane", inline: "Escape in " + left + " days",
    stats: [["Sanity", s.sanity + "%"], ["Coffee", c.b + (c.b === 1 ? " cup" : " cups")], ["Meetings", String(c.m)]],
    a1: { label: "Take break", action: "brk", hidden: c.b >= MAXB }, a2: { label: "Log meeting", action: "meet", icon: "users-three" },
    log: c.log.map(e => when(ctx, e.t) + "  " + e.q) }; };
widget = {
  layout: 2,
  initialState: { sanity: 70, day: 0, b: 0, m: 0, log: [] },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["brk", "meet"] },
  actions: {
    brk(ctx) { const s = ctx.state, d = dayOf(ctx.now, ctx.timeZone); if (s.day !== d) { s.day = d; s.b = 0; s.m = 0; s.log = []; }
      if (s.b >= MAXB) return; s.sanity = Math.min(100, s.sanity + 10); s.log = [{ k: "b", t: ctx.now, q: BQ[s.b % 3] }, ...s.log].slice(0, 8); s.b++; },
    meet(ctx) { const s = ctx.state, d = dayOf(ctx.now, ctx.timeZone); if (s.day !== d) { s.day = d; s.b = 0; s.m = 0; s.log = []; }
      s.sanity = Math.max(0, s.sanity - 5); s.log = [{ k: "m", t: ctx.now, q: MQ[s.m % 3] }, ...s.log].slice(0, 8); s.m++; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
