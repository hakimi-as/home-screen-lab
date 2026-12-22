const TAG = "Do Not Open";
const GROUND = "#1C1233", INK = "#F1E9FF", GRAY = "#F1E9FFB8", ACCENT = "#C799FF";
const SRC = {"w":96,"h":54,"pal":"F4B5FAE396F4D77FF5C079E1C46AEAB265DBA060CA8B5AB69E48CA8246AF7342A06141905B388656327E6C289D54277F4A2A6F4A21733F27633C215F3A1B61311D532C1C47271645260E48180B37110B23050210","s":"pnmijo10116b9510888544hijdfhqaqragdd9hmrrrq.2rq.0rrrqok9cgh9rrfpcecjjh0.21703167447ligllpmdpmna3441678400388954dijbefqepbhgdbkpr.0ppnq.1pnpprqrrphacdfaofphedjif0017b7iq01067236dnjnglgdjmb01421hb9400488722cgicefpl7hgbakqrrrpqpnmq.1pnnnqqrrrph9cidapqe9digf3abba9jq610661262ajmiigllgc00010bbe954898512cggjafpdcic6kqrrqpmqmmmq.1pmmmqmprrrpk6albgne9plgc9aaa9cqlg96661262cgjpglpnn9432006bkpkkpg5314hihl9fdchdckqrrqpnlqmmmppnpqpmmmqjnnqrrpkafi9fecphgc79a16okhoda9733527mnqnjjg74455316c6aoo705316fhgehf9kc7hprrrmmmjnmmlqqmpqqmjlplmmnrrroc7if8fodhfc6960be44eha.16447jjlnloa4575427d51mj12797bjklcpddd7emrrqqnlmlpglhpqlpqpgldplnmlqqrroabj9ikblkf975066104669ab9777aonnljg24855427b64ca47aa99hfffp9kb9kqrrpqmmmlqonogqjoqilmlqimmlpqrrqk7ck7ocife3730630025017979a96gjilid22524449b949947a907g9hkbdg7hprrqnqmmmiqmpdnpjnqpdmlpilljppqrrpc7fackihc4930530035379abba76gijlid6ab56547a9455477317k6hp9hb7kqrrpnqllmmqiccqpjoqqfaiqlnmlpnqrrqk9ch7ohce59603a88eb69cbbba76ggjjggcccda636a9245499327jdkqagabnrrqpnqmpldbcgnppjnppphfabmnmnnpprrnaaiapkhf79a63jokpbab.0a644ggiigdbc.0gb76622209732algmlcgbhqrrmnnqqbfflqqmnpiopmnpnodfdnqnnnrrpgagcljhl699776ina9bbba65444gdgggd9acbccdda755107911algnjkgclrrqmppifhmqqnlnnpglnljjnrqnkdinplqrrocghjlgk577667ip9aba6456343gcjggc9b446agdccd75267109lg77663jrrqnqihiqljpfcbnnhknmacdqjmqjegqjprrj56.0hk5677aabjaa14.05222ddjigc75226607c.07767a6amlghhhfkrrpnlhinlllnjpdfngklhhpdpikmnlhlnqrqidhkhgkk67a.0ba30054424442cgjigc9322630125b779bba9amjnjiijqrqpignqlllmqlphflgkngknopgjjlqlkmqqrpghikpij9679971020044367ab3bglgdb911253039b97bba999alindliirrqmipngdcilpki9pkciomakopidbcdqqipnqrdgncojj9569a10151039a.0b3bgigcb9000336ccbacbaa996alilfggcrpqglnh.079ae9dohafkkba9a99hffhnpkprrafgbljl6359a10353137b929b3cdgida5001agcabdcbaba642clilgdddrilmlkjprqkfabjkkhaehkoiafelqrndhkloircggalgj6655710023527d226a1ddgiga53acgcbcbcbba64442clijd.0rnjlcpqqnlq9qlhfff89fffhkp9plnqqmcllprhigangl7677663024426a226a1dciifa9c976dcbbba1044421hmilcddcrplgpqklliafnheee8589e9ffofellmopnclnracdamin7.0ab7673116b013a1dcjgdagicc767b7100044352hljnacdbrnlmppillmlhoch84211288eflgnmljlmnmoprahdalin85679a.07726b003a1dbiicadigggb675100045232fjgldcdcrpgpnnkljklclee406ee505eekgl.0klmqiqrahdaomn94467aabbba97b00171fbiidadgggidca6961023342gllndcdbrolnmmklklldo9818kook918ekdjljlklmnloraacdoanb245503abbbc76667babdiidadgdddcdcga76724442gjdndddarkpnmlkliljgoe50ho.0h059lgjljllmmnqlrafccpfaa25550016ab9667cgcabdiidahcddgc.0dda666421kglpcddariqnlljmllkbo850hopooh059kdhilmkllnpirahgdqphd254500113766gcdccbacgiga611bdbcddccbb76821ogqpcgfarnqnljimlik8fe816kooh328ee8kjlmijlnqpraggdqphf25450039777gdccdb9acgigb1115icc13dcaaa7633pjnqddfarrqmljhl.09e58505oo30888kaklllhjlnqrrahggrdfk14233776bddgcdb522bdgigb2112id700acaa99753poindgdcrqpmnlkmimlclh9828po3489fkdkkjlkllnpqraka99fij1237.0dgdccca4442bdiggb4522gc6017b7195443occmgidcrqqnnjkmljidof880cpoa18eehbkkjjkllnqqre55eglpg1676bbdddccca24442bdgggb4455gc6217a525443fdflqggfdrqpnljkmligdo9880kook088ekckjjmkjlnpqr95fnqqpg5669cdcddb7aa22378bddgic2445dc6226656664cjhnpqggccrqpmmmkmljidoee41oook188elgjijmkllnpqr89knmmjf5566aabcd527a32666bgdggc1223ba5246766552nglpgpbgcdrqpnmljmlkicle923okhh348eldkljmlmlmpqr89gjlggi6455669cb227922665bgdggb0012996425764421mgdlgndgfdrppnlljmkikdle813.1118ekcjllmlmlnplrcechpjlllc85463aa227744521addiia0011654445552411gkcggndgfdrpqnlljmlkjckee854124589ehcijlnlllnmcrffa7glmlplf525488225842420afgcdb10012224.1211hkpjca99jddrqqnjminlljakfee88459e.0kcijdmkmjpnhrcod7faip0lic234464445222139bd.061001222444211cinqplca69cdrqpnmmkpllkaohhfe968efeefpfkijmknoqqjrbhljh9fj3blg12256222410116cbdifghl0.01.30lk7nlppje58hrppghfcceca9e995ke89fh679aaaeaadihincrahgioabhdpld111222011001khbdgmlmnb1110.5lliljlqqia2hrnpngjlnlakkiia9khaefheafkikbknlgjnohrahgdraacljm30001210.11cmmmlllml312401101.007lndddnpoc4frppnqlllooffhok8lkbchhakofffokkllqlopr9figp87fknc01221000110106lllillnl3244421016563annbdgnmla4frponpnnmllkghklflkafihknlhhklnnpppnoorbhjf98agpnha5441002224116lmiijinl54264423cbbckgllcblpph58frpmqppnqlnolpknkkkbhmgkllplnlnqpnnpgprbha48cglmqldc224322244427lli.0lj6446223jhjqnfjqgcippg88ahrolnjmjnkkjimfhhkkbhnifhfndlkinlmjniprde19gjmmmq6kf9ecad624.07iji.0li645532almi7olplbgd9798ab9rpmmjlkphkkgmhffhkchnifhfngkkilkllpkpr942agpligrqjfjikjfga4.07gigiiimi645552gln25nnqigb98899k88gqnnjjhmkjgdlffefkafkhfffodkjilhjlnpqd845hnqiddnrlgipdcpjj54447ijggddlg642447lli2anqpgd77ecjml99eqpnjlkpikgbkff9fkafkf.0jcjjdjhjinqqe855hprngfnrlkgg11dmj72227jgbcddcdh3akjjjma5lppdgc9eljga96112nnkmlmhkh9hcfeff9chfeffocihcjhjmpm22458eknicaadpnlp327lgj975ebdddaaccigggjmnlikijabldafpijmmk898mnkkgqhhg9hcfaff9efe9eeobffhlhjnplaa9a89hnpjgcccifgga2ljgdcdcbccg879bgglialggjdaaailg8gliijmh696lpnlkokkffhfeefe88e.0hoffkkllnnpl999k7849cjlfacglgggdnjajligdbbb68ajcgjahigib79bgjmg77oiiijg998jlldiccaa99a989988e688999aeefkjhgk9a9ola85abngdg.0iddc7767jgjdaa46acc96579lgaedlmnqlh8ajiiid688iokhkfhffefee89844898efffefkhhhkkh899kjjc96ajf69djbadc668867dig784589a65.0dd9gpnijmca9anigdc855effe.289884541248488989e.2fe488dchb149a8459ab69a324567aa99555455424447cadibbgdaddflic97422332221.20.51.00001122253424975214652244484552.05696664697547522246996559dbcaabbacgae9ba85.06868441120022244865655459a.08f988448884211222112259468777"};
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
const DOORS = [["Damp Door", "Smells like a swimming pool."], ["Door of Regret", "Everyone who opened it said hmm."], ["Polite Door", "Please knock. Then knock again."], ["Door Behind Door", "It is a door."], ["Tiny Door Door", "The tiny door is the real one."], ["Squeaky Door", "It squeaks in your key."], ["Door Maybe", "Contestants have been waiting."], ["Warm Door", "It just came out of the oven."]];
const ROOMS = [["The Pudding Archive", "Shelves of pudding. All labelled.", "spoon"], ["Room of Echoes", "It echoes what you did not say.", "echo"], ["The Sock Dimension", "Every missing sock is here.", "sock"], ["A Very Small Beach", "Sand for exactly one picnic.", "sand"], ["The Meeting Nobody Called", "Chairs, but no agenda.", "chair"], ["Cloud Storage", "Actual clouds. Neatly filed.", "cloud"], ["The Spare Moon", "Just in case. Slightly dusty.", "moon"], ["Hall of Hats", "A hat for every decision.", "hat"], ["The Vending Machine Room", "It only sells keys.", "key"], ["Room of Mild Applause", "Someone claps for you. Warmly.", "clap"], ["The Quiet Pigeon Office", "Paperwork, mostly feathers.", "wing"], ["The Staircase Of Almost", "It goes up, then thinks again.", "step"]];
const KN = ["Nothing knocks back.", "Something knocks back. Politely.", "A voice says: not today.", "The door sighs, softly.", "Knock knock. Who is there? Door.", "The handle shivers."];
const info = ctx => { const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), door = DOORS[((today % 8) + 8) % 8], open = !!(s.cur && s.cur.day === today), rm = ROOMS[(((today * 7 + 3) % 12) + 12) % 12];
  return { s, today, door, open, rm, num: Math.max(1, today - (s.start || today) + 1), last: s.cur && s.cur.day === today ? s.cur : null }; };

const view = ctx => { const I = info(ctx), s = I.s, open = I.open;
  return { label: open ? "Door " + I.num + " open" : "The door", value: open ? "OPENED" : "LOCKED?", caption: open ? I.rm[0] : I.door[0], cm: open ? "Room found." : "Do not open.", glance: "Open world", g: s.clues.length, gl: "Clues", inline: open ? "Door opened" : "A door waits",
    stats: [["Keys", String(s.secrets)], ["Clue", s.clues.length + "/6"], ["Rooms", (s.seen || []).length + "/12"]],
    a1: { label: "Open door", action: "open", hidden: open }, a2: { label: "Inspect", action: "knock", icon: "hand-fist" },
    log: [s.kn < 0 ? "Inspect to hear what answers." : KN[s.kn], open ? I.rm[1] : I.door[1], "Six clues find a secret room."] }; };
widget = {
  layout: 2,
  initialState: { start: 0, cur: null, hist: [], clues: [], seen: [], secrets: 0, kn: -1 },
  refreshMinutes: 720,
  async load(ctx) { if (!ctx.state.start) ctx.state.start = dayOf(ctx.now, ctx.timeZone); },
  timeline(ctx) { return midnights(ctx.now, 2); },
  leftOut: { small: ["open", "knock"] },
  actions: {
    open(ctx) { const I = info(ctx), s = ctx.state; if (I.open) return; if (!s.start) s.start = I.today; const r = ROOMS.indexOf(I.rm);
      s.cur = { day: I.today, r }; s.hist = [{ r, n: I.num }, ...s.hist].slice(0, 12);
      if (!(s.seen || []).includes(r)) s.seen = [...(s.seen || []), r]; if (!s.clues.includes(r)) s.clues = [...s.clues, r]; if (s.clues.length >= 6) { s.clues = []; s.secrets++; } },
    knock(ctx) { const s = ctx.state; s.kn = (s.kn + 1) % KN.length; },
  },
  render(ctx) { return verse(ctx, view(ctx)); },
  lockScreen: { circular: ctx => lockA(ctx, view(ctx)).circular, rectangular: ctx => lockA(ctx, view(ctx)).rectangular, inline: ctx => lockA(ctx, view(ctx)).inline },
  extraWide: ctx => widget.render(ctx),
};
