// נושאי חשבון לכיתות ג׳-ה׳ (תוכנית הלימודים בישראל).
// כל נושא: id, gr (כיתה), t (שם), d (תיאור), i (סמל), lv (תיאור קצר לכל רמה), gen(רמה 1-3, ctx) -> שאלה
// שאלה: { text: HTML, ans: "תשובה", type: "num" | "choice", opts?: [HTML...], fig?: SVG, key?: מזהה עובדה (לוח הכפל) }
// ctx: { name: שם הילד (כבר מוגן ל-HTML), g: "m" | "f", weak: [עובדות כפל שהילד טעה בהן] }
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const N = n => n.toLocaleString("en-US");                 // 4,527
  const eq = s => `<bdi dir="ltr" class="eq">${s}</bdi>`;   // תרגיל משמאל לימין
  const fr = (a, b) => `<span class="fr"><b>${a}</b><i>${b}</i></span>`;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const dec = (n, d) => (n / Math.pow(10, d)).toFixed(d);   // מספר שלם במאיות/עשיריות -> מחרוזת
  const uniq = (ans, gen) => { const s = new Set([ans]); let t = 0; while (s.size < 3 && t++ < 50) { const v = gen(); if (v != null) s.add(v); } return shuffle([...s]); };
  const cmp = (a, b) => a > b ? "&gt;" : a < b ? "&lt;" : "=";
  const CMP = ["&gt;", "&lt;", "="];

  // ---- ציורים ----
  function pie(k, n, size = 170) {
    const r = 70, c = 80; let s = "";
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      const x0 = c + r * Math.cos(a0), y0 = c + r * Math.sin(a0), x1 = c + r * Math.cos(a1), y1 = c + r * Math.sin(a1);
      s += `<path d="M${c},${c} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${n === 1 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${i < k ? "#ffc533" : "var(--card)"}" stroke="#f0a400" stroke-width="3"/>`;
    }
    return `<svg viewBox="0 0 160 160" width="${size}" height="${size}" role="img" aria-label="עיגול מחולק">${s}</svg>`;
  }
  function clock(h, m) {
    const c = 90; let s = `<circle cx="${c}" cy="${c}" r="84" fill="var(--card)" stroke="#2d5bff" stroke-width="6"/>`;
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 70 : 75;
      s += `<line x1="${(c + r1 * Math.sin(a)).toFixed(1)}" y1="${(c - r1 * Math.cos(a)).toFixed(1)}" x2="${(c + 80 * Math.sin(a)).toFixed(1)}" y2="${(c - 80 * Math.cos(a)).toFixed(1)}" stroke="currentColor" stroke-width="${big ? 3 : 1}" opacity="${big ? .8 : .35}"/>`;
    }
    for (let n = 1; n <= 12; n++) { const a = n * 30 * Math.PI / 180; s += `<text x="${(c + 58 * Math.sin(a)).toFixed(1)}" y="${(c - 58 * Math.cos(a) + 7).toFixed(1)}" text-anchor="middle" font-size="19" font-weight="700" fill="currentColor">${n}</text>`; }
    const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    s += `<line x1="${c}" y1="${c}" x2="${(c + 38 * Math.sin(ha)).toFixed(1)}" y2="${(c - 38 * Math.cos(ha)).toFixed(1)}" stroke="#ff5d5d" stroke-width="8" stroke-linecap="round"/>`;
    s += `<line x1="${c}" y1="${c}" x2="${(c + 64 * Math.sin(ma)).toFixed(1)}" y2="${(c - 64 * Math.cos(ma)).toFixed(1)}" stroke="#2d5bff" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="${c}" cy="${c}" r="6" fill="currentColor"/>`;
    return `<svg viewBox="0 0 180 180" width="200" height="200" role="img" aria-label="שעון">${s}</svg>`;
  }
  const HW = ["", "אחת", "שתיים", "שלוש", "ארבע", "חמש", "שש", "שבע", "שמונה", "תשע", "עשר", "אחת עשרה", "שתים עשרה"];
  const h12 = h => ((h - 1 + 120) % 12) + 1;
  const tm = (h, m) => `<bdi dir="ltr" class="eq">${h12(h)}:${String(m).padStart(2, "0")}</bdi>`;
  const tw = (h, m) => m === 0 ? `${HW[h12(h)]} בדיוק` : m === 30 ? `${HW[h12(h)]} וחצי` : m === 15 ? `${HW[h12(h)]} ורבע` : `רבע ל${HW[h12(h + 1)]}`;
  const FRN = { 2: "חצי", 3: "שליש", 4: "רבע" };

  function rect(w, h, unit) {
    const sc = 200 / Math.max(w, h), W = Math.max(40, w * sc), H = Math.max(40, h * sc);
    return `<svg viewBox="-60 -34 ${W + 120} ${H + 70}" width="${Math.min(320, W + 120)}" role="img" aria-label="מלבן">
      <rect x="0" y="0" width="${W}" height="${H}" rx="4" fill="#ffc53355" stroke="#2d5bff" stroke-width="4"/>
      <text x="${W / 2}" y="-10" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">${w} ${unit}</text>
      <text x="${W + 10}" y="${H / 2 + 6}" text-anchor="start" font-size="18" font-weight="700" fill="currentColor" direction="rtl">${h} ${unit}</text>
    </svg>`;
  }

  // ---- אנשים לבעיות מילוליות ----
  const PEOPLE = [["נועה", "f"], ["יוסי", "m"], ["תמר", "f"], ["אורי", "m"], ["שירה", "f"], ["דוד", "m"], ["אביגיל", "f"], ["נתנאל", "m"], ["הדס", "f"], ["אריאל", "m"]];
  const who = ctx => Math.random() < 0.4 && ctx.name ? [ctx.name, ctx.g] : pick(PEOPLE);
  const G = (p, m, f) => p[1] === "f" ? f : m;

  const WORD = [
    // רמה 1: חיבור וחיסור
    [
      ctx => { const p = who(ctx), a = R(12, 60), b = R(8, 39); return [`ל${p[0]} היו ${a} מדבקות. ${G(p, "הוא קיבל", "היא קיבלה")} עוד ${b} מדבקות. כמה מדבקות יש ל${p[0]} עכשיו?`, a + b]; },
      ctx => { const p = who(ctx), a = R(40, 95), b = R(11, a - 10); return [`בצנצנת היו ${a} סוכריות. ${p[0]} ${G(p, "לקח", "לקחה")} ${b} סוכריות. כמה סוכריות נשארו בצנצנת?`, a - b]; },
      () => { const a = R(25, 80), b = R(15, 70); return [`בספרייה של הכיתה יש ${a} ספרים בעברית ו-${b} ספרים באנגלית. כמה ספרים יש בסך הכל?`, a + b]; },
      ctx => { const p = who(ctx), b = R(60, 150), a = R(15, b - 10); return [`${p[0]} ${G(p, "קרא", "קראה")} ${a} עמודים מתוך ספר של ${b} עמודים. כמה עמודים ${G(p, "נשאר לו", "נשאר לה")} לקרוא?`, b - a]; },
      () => { const a = R(120, 400), b = R(80, 300); return [`באוטובוס הראשון נסעו ${a} מטרים, ובשני ${b} מטרים. כמה מטרים נסעו שני האוטובוסים יחד?`, a + b]; }
    ],
    // רמה 2: כפל וחילוק
    [
      ctx => { const p = who(ctx), a = R(3, 12), b = R(2, 9); return [`בכל קופסה יש ${a} עפרונות. ${p[0]} ${G(p, "קנה", "קנתה")} ${b} קופסאות. כמה עפרונות ${G(p, "קנה", "קנתה")} בסך הכל?`, a * b]; },
      ctx => { const p = who(ctx), b = R(2, 8), q = R(2, 9); return [`${p[0]} ${G(p, "רוצה", "רוצה")} לחלק ${b * q} עוגיות שווה בשווה בין ${b} חברים. כמה עוגיות יקבל כל חבר?`, q]; },
      () => { const b = R(2, 10); return [`בשבוע יש 7 ימים. כמה ימים יש ב-${b} שבועות?`, 7 * b]; },
      () => { const b = R(3, 9), q = R(3, 9); return [`באולם יש ${b} שורות של כיסאות, ובכל שורה אותו מספר כיסאות. בסך הכל יש ${b * q} כיסאות. כמה כיסאות יש בכל שורה?`, q]; },
      () => { const a = R(2, 6), b = R(3, 9); return [`אמא אופה ${a} חלות לכל שבת. כמה חלות היא אופה ב-${b} שבתות?`, a * b]; }
    ],
    // רמה 3: שני שלבים
    [
      ctx => { const p = who(ctx), a = R(4, 15), b = R(2, 6); if (a * b >= 100) return null; return [`${p[0]} ${G(p, "קנה", "קנתה")} ${b} מחברות ב-${a} ש״ח כל אחת, ${G(p, "ושילם", "ושילמה")} בשטר של 100 ש״ח. כמה עודף ${G(p, "קיבל", "קיבלה")}?`, 100 - a * b]; },
      () => { const d = R(3, 6), tot = d * R(4, 8), a = R(8, tot - 8); return [`בכיתה יש ${a} בנים ו-${tot - a} בנות. המורה חילקה את כל הילדים לקבוצות של ${d}. כמה קבוצות יש?`, tot / d]; },
      ctx => { const p = who(ctx), b = R(2, 5), c = R(4, 9), a = b * c + R(3, 40); return [`ל${p[0]} יש ${a} ש״ח. ${G(p, "הוא קנה", "היא קנתה")} ${b} גלידות ב-${c} ש״ח כל אחת. כמה כסף נשאר ל${p[0]}?`, a - b * c]; },
      () => { const x = R(150, 500), y = R(30, 120), z = R(30, 120); if (y + z >= x) return null; return [`בחנות היו ${x} תפוחים. ביום ראשון מכרו ${y} תפוחים, וביום שני מכרו ${z}. כמה תפוחים נשארו?`, x - y - z]; },
      () => { const a = R(3, 8), b = R(4, 9), c = R(5, 30); return [`בגן יש ${a} שורות של עצים, ובכל שורה ${b} עצים. שתלו עוד ${c} עצים. כמה עצים יש עכשיו בגן?`, a * b + c]; }
    ]
  ];

  const T = [
    {
      id: "add", gr: "ג", i: "➕", t: "חיבור וחיסור", d: "תרגילים במספרים עד 10,000",
      lv: ["עד 100", "עד 1,000", "עד 10,000"],
      gen(l) {
        const max = [100, 1000, 10000][l - 1], min = [10, 100, 1000][l - 1];
        let a = R(min, max - min), b = R(Math.floor(min / 2), max - a);
        if (Math.random() < 0.5) { const s = a + b; return { text: eq(`${N(s)} − ${N(a)} = ?`), ans: String(b), type: "num" }; }
        return { text: eq(`${N(a)} + ${N(b)} = ?`), ans: String(a + b), type: "num" };
      }
    },
    {
      id: "table", gr: "ג", i: "✖️", t: "לוח הכפל", d: "כל העובדות עד 10 × 10", race: true,
      lv: ["2, 3, 4, 5, 10", "כל הלוח", "מה המספר החסר?"],
      gen(l, ctx) {
        let a, b;
        if (ctx.weak && ctx.weak.length && Math.random() < 0.35) { [a, b] = pick(ctx.weak).split("x").map(Number); if (Math.random() < 0.5) [a, b] = [b, a]; }
        else if (l === 1) { a = pick([2, 3, 4, 5, 10]); b = R(1, 10); if (Math.random() < 0.5) [a, b] = [b, a]; }
        else { a = R(2, 10); b = R(2, 10); }
        const key = Math.min(a, b) + "x" + Math.max(a, b);
        if (l === 3) {
          const t = R(0, 2);
          if (t === 0) return { text: eq(`${a} × ? = ${a * b}`), ans: String(b), type: "num", key };
          if (t === 1) return { text: eq(`? × ${b} = ${a * b}`), ans: String(a), type: "num", key };
          return { text: eq(`${a * b} : ${a} = ?`), ans: String(b), type: "num", key };
        }
        return { text: eq(`${a} × ${b} = ?`), ans: String(a * b), type: "num", key };
      }
    },
    {
      id: "div", gr: "ג", i: "➗", t: "חילוק", d: "חילוק בלי שארית",
      lv: ["מחלקים ב-2 עד 5", "מחלקים ב-2 עד 10", "עשרות ומאות"],
      gen(l) {
        const b = l === 1 ? R(2, 5) : R(2, 10), q = R(2, 10);
        if (l === 3) { const m = pick([10, 100]), d = R(2, 9), qq = R(2, 9); return { text: eq(`${N(d * qq * m)} : ${d} = ?`), ans: String(qq * m), type: "num" }; }
        return { text: eq(`${b * q} : ${b} = ?`), ans: String(q), type: "num" };
      }
    },
    {
      id: "place", gr: "ג", i: "🔢", t: "ערך המקום", d: "אחדות, עשרות, מאות, אלפים",
      lv: ["עד 1,000", "עד 10,000", "עד 100,000"],
      gen(l) {
        const max = [999, 9999, 99999][l - 1], n = R(Math.floor(max / 10) + 1, max);
        const names = ["האחדות", "העשרות", "המאות", "האלפים", "עשרות האלפים"], digits = String(n).length;
        const t = R(0, 2);
        if (t === 0) { const p = R(0, digits - 1); return { text: `מה ספרת ${names[p]} במספר ${eq(N(n))}?`, ans: String(Math.floor(n / Math.pow(10, p)) % 10), type: "num" }; }
        if (t === 1) {
          const parts = String(n).split("").map((d, i, a) => +d * Math.pow(10, a.length - 1 - i)).filter(x => x);
          return { text: `איזה מספר זה? ${eq(parts.map(N).join(" + "))}`, ans: String(n), type: "num" };
        }
        let m = Math.random() < 0.15 ? n : Math.max(1, n + pick([-1, 1]) * pick([1, 10, 100, Math.pow(10, digits - 2)]));
        return { text: `איזה סימן מתאים? ${eq(N(n) + " ◯ " + N(m))}`, ans: cmp(n, m), type: "choice", opts: CMP };
      }
    },
    {
      id: "clock", gr: "ג", i: "🕒", t: "השעון", d: "קוראים שעון עם מחוגים",
      lv: ["שעות שלמות וחצאי שעות", "ורבע, רבע ל...", "כל 5 דקות, ומה תהיה השעה?"],
      gen(l) {
        const h = R(1, 12);
        if (l === 1) {
          const m = pick([0, 30]), ans = tm(h, m);
          const opts = uniq(ans, () => { const t = R(0, 2); return t === 0 ? tm(h + pick([1, -1]), m) : t === 1 ? tm(h, 30 - m) : tm(m / 5 || 12, (h * 5) % 60); });
          return { text: "מה השעה?", fig: clock(h, m), ans, type: "choice", opts };
        }
        if (l === 2) {
          const m = pick([15, 45, 15, 45, 0, 30]), ans = tw(h, m);
          const opts = uniq(ans, () => { const t = R(0, 2); return t === 0 ? tw(h + pick([1, -1]), m) : t === 1 ? tw(h, pick([0, 15, 30, 45].filter(x => x !== m))) : tw(h + 1, m === 45 ? 15 : 45); });
          return { text: "מה השעה?", fig: clock(h, m), ans, type: "choice", opts };
        }
        if (Math.random() < 0.5) {
          const m = 5 * R(1, 11), ans = tm(h, m);
          const opts = uniq(ans, () => { const t = R(0, 2); return t === 0 ? tm(h + pick([1, -1]), m) : t === 1 ? tm(h, (m + pick([5, 55, 30])) % 60) : tm(m / 5, (h * 5) % 60); });
          return { text: "מה השעה?", fig: clock(h, m), ans, type: "choice", opts };
        }
        const m = pick([0, 15, 30, 45]), d = pick([15, 30, 60, 90, 120, 45]);
        const dn = { 15: "רבע שעה", 30: "חצי שעה", 45: "45 דקות", 60: "שעה", 90: "שעה וחצי", 120: "שעתיים" }[d];
        const at = x => { const tot = h * 60 + m + x; return tm(Math.floor(tot / 60), tot % 60); };
        const opts = uniq(at(d), () => at(d + pick([-15, 15, -60, 60, 30])));
        return { text: `השעון מראה מה השעה עכשיו. מה תהיה השעה בעוד ${dn}?`, fig: clock(h, m), ans: at(d), type: "choice", opts, long: true };
      }
    },
    {
      id: "half", gr: "ג", i: "🍰", t: "שברים פשוטים", d: "חצי, שליש, רבע ועוד",
      lv: ["חצי, שליש ורבע", "איזה חלק צבוע?", "חצי, שליש ורבע מכמות"],
      gen(l) {
        if (l === 1) {
          const n = pick([2, 3, 4]), t = R(0, 2), all = [2, 3, 4];
          if (t === 0) return { text: "איזה חלק מהפיצה צבוע?", fig: pie(1, n), ans: fr(1, n), type: "choice", opts: shuffle(all.map(x => fr(1, x))) };
          if (t === 1) return { text: `באיזו פיצה צבוע <b>${FRN[n]}</b>?`, ans: pie(1, n, 96), type: "choice", opts: shuffle(all.map(x => pie(1, x, 96))), pics: true };
          return { text: `איך כותבים <b>${FRN[n]}</b> במספרים?`, ans: fr(1, n), type: "choice", opts: shuffle(all.map(x => fr(1, x))) };
        }
        if (l === 2) {
          const n = pick([2, 3, 4, 5, 6, 8]), k = R(1, n - 1);
          const opts = uniq(fr(k, n), () => { const t = R(0, 2); return t === 0 ? fr(n - k === k ? (k + 1 < n ? k + 1 : k - 1) : n - k, n) : t === 1 ? fr(k, n + 1) : fr(k + 1 < n ? k + 1 : 1, n); });
          return { text: "איזה חלק מהפיצה צבוע בצהוב?", fig: pie(k, n), ans: fr(k, n), type: "choice", opts };
        }
        const n = pick([2, 2, 3, 4]), q = R(2, n === 2 ? 25 : 10);
        return { text: `כמה זה <b>${FRN[n]}</b> מ-${n * q}?`, ans: String(q), type: "num" };
      }
    },
    {
      id: "word", gr: "ג", i: "📝", t: "בעיות מילוליות", d: "קוראים, מבינים ופותרים",
      lv: ["חיבור וחיסור", "כפל וחילוק", "בעיות של שני שלבים"],
      gen(l, ctx) {
        for (let t = 0; t < 30; t++) { const r = pick(WORD[l - 1])(ctx); if (r) return { text: r[0], ans: String(r[1]), type: "num", long: true }; }
      }
    },
    {
      id: "mul", gr: "ד", i: "🧮", t: "כפל במספרים גדולים", d: "כפל בעשרות ובמספר חד-ספרתי",
      lv: ["עשרות ודו-ספרתי × חד-ספרתי", "תלת-ספרתי × חד-ספרתי", "דו-ספרתי × דו-ספרתי"],
      gen(l) {
        let a, b;
        if (l === 1) { if (Math.random() < 0.4) { a = R(2, 9) * 10; b = R(2, 9); } else { a = R(12, 49); b = R(2, 9); } }
        else if (l === 2) { a = R(102, 499); b = R(2, 9); }
        else { a = R(11, 49); b = R(11, 29); }
        return { text: eq(`${N(a)} × ${b} = ?`), ans: String(a * b), type: "num" };
      }
    },
    {
      id: "rem", gr: "ד", i: "🍪", t: "חילוק עם שארית", d: "כמה פעמים נכנס, ומה נשאר",
      lv: ["מחלקים ב-2 עד 5", "מחלקים ב-2 עד 9", "מספרים תלת-ספרתיים"],
      gen(l) {
        const d = l === 1 ? R(2, 5) : R(3, 9), q = l === 3 ? R(11, 60) : R(2, 9), r = R(1, d - 1), n = d * q + r;
        const f = (a, b) => `${a} (שארית ${b})`;
        const opts = uniq(f(q, r), () => { const t = R(0, 3); return t === 0 ? f(q - 1, r) : t === 1 ? f(q + 1, r) : t === 2 ? (r + 1 < d ? f(q, r + 1) : f(q, r - 1)) : f(q, d - r === r ? r - 1 || 1 : d - r); });
        return { text: eq(`${N(n)} : ${d} = ?`), ans: f(q, r), type: "choice", opts };
      }
    },
    {
      id: "frac", gr: "ד", i: "🍕", t: "שברים", d: "חלק מהשלם, השוואה וחלק מכמות",
      lv: ["איזה חלק צבוע?", "מה גדול יותר?", "חלק מכמות"],
      gen(l) {
        if (l === 1) {
          const n = pick([2, 3, 4, 5, 6, 8]), k = R(1, n - 1);
          const opts = uniq(fr(k, n), () => { const t = R(0, 2); return t === 0 ? fr(n - k === k ? k + 1 : n - k, n) : t === 1 ? fr(k, n + 1) : fr(n, k); });
          return { text: "איזה חלק מהפיצה צבוע בצהוב?", fig: pie(k, n), ans: fr(k, n), type: "choice", opts };
        }
        if (l === 2) {
          let a, b, c, d;
          if (Math.random() < 0.5) { b = d = R(3, 10); a = R(1, b - 1); c = R(1, b - 1); }
          else { a = c = R(1, 4); b = R(a + 1, 10); d = R(a + 1, 10); }
          return { text: `איזה סימן מתאים? <span class="frq">${fr(a, b)} ◯ ${fr(c, d)}</span>`, ans: cmp(a * d, c * b), type: "choice", opts: CMP };
        }
        const b = pick([2, 3, 4, 5, 10]), a = R(1, b - 1), q = b * R(2, 10);
        return { text: `כמה זה ${fr(a, b)} מ-${q}?`, ans: String(q / b * a), type: "num" };
      }
    },
    {
      id: "order", gr: "ד", i: "🧩", t: "סדר פעולות", d: "כפל וחילוק לפני חיבור וחיסור",
      lv: ["שתי פעולות", "עם סוגריים", "שלוש פעולות"],
      gen(l) {
        const a = R(2, 20), b = R(2, 9), c = R(2, 9);
        if (l === 1) {
          if (Math.random() < 0.5) return { text: eq(`${a} + ${b} × ${c} = ?`), ans: String(a + b * c), type: "num" };
          const x = b * c + R(0, 20); return { text: eq(`${x} − ${b} × ${c} = ?`), ans: String(x - b * c), type: "num" };
        }
        if (l === 2) {
          if (Math.random() < 0.5) return { text: eq(`(${a} + ${b}) × ${c} = ?`), ans: String((a + b) * c), type: "num" };
          const s = b * R(2, 6), y = R(1, s - 1); return { text: eq(`(${s - y} + ${y}) : ${b} = ?`), ans: String(s / b), type: "num" };
        }
        const d = R(2, 6), e = R(2, 6);
        if (Math.random() < 0.5) return { text: eq(`${b} × ${c} + ${d} × ${e} = ?`), ans: String(b * c + d * e), type: "num" };
        const q = R(2, 9), x = b * q; return { text: eq(`${a} + ${x} : ${b} − ${Math.min(a, 2)} = ?`), ans: String(a + q - Math.min(a, 2)), type: "num" };
      }
    },
    {
      id: "equiv", gr: "ה", i: "🥧", t: "שברים שווים", d: "הרחבה, צמצום וחיבור שברים",
      lv: ["הרחבת שבר", "צמצום שבר", "חיבור שברים"],
      gen(l) {
        if (l === 1) { const b = R(2, 6), a = R(1, b - 1), m = R(2, 5); return { text: `<span class="frq">${fr(a, b)} = ${fr("?", b * m)}</span>`, ans: String(a * m), type: "num" }; }
        if (l === 2) {
          let b = R(2, 6), a = R(1, b - 1); const gg = gcd(a, b); a /= gg; b /= gg; const m = R(2, 5);
          const opts = uniq(fr(a, b), () => { const t = R(0, 2); return t === 0 ? fr(a + 1, b) : t === 1 ? fr(a, b + 1) : fr(a * m, b); });
          return { text: `צמצמו עד הסוף: <span class="frq">${fr(a * m, b * m)}</span>`, ans: fr(a, b), type: "choice", opts };
        }
        const b = pick([2, 3, 4, 5]), m = pick([2, 3]), d = b * m, a = R(1, b - 1), c = R(1, d - a * m - 1 > 0 ? d - a * m - 1 : 1);
        if (a * m + c >= d) return this.gen(l);
        return { text: `<span class="frq">${fr(a, b)} + ${fr(c, d)} = ${fr("?", d)}</span>`, ans: String(a * m + c), type: "num" };
      }
    },
    {
      id: "dec", gr: "ה", i: "🔟", t: "מספרים עשרוניים", d: "השוואה, חיבור וחיסור",
      lv: ["מה גדול יותר?", "עשיריות", "מאיות"],
      gen(l) {
        if (l === 1) {
          const a = R(1, 99); let b = Math.random() < 0.5 ? (a % 10 ? Math.floor(a / 10) * 10 + R(0, 9) : a + R(1, 9)) : R(1, 99);
          const fa = Math.random() < 0.5 ? dec(a, 2) : dec(a, 2).replace(/0$/, ""), fb = dec(b, 2).replace(/0$/, "");
          return { text: `איזה סימן מתאים? ${eq(fa + " ◯ " + fb)}`, ans: cmp(a, b), type: "choice", opts: CMP };
        }
        const d = l === 2 ? 1 : 2, top = l === 2 ? 99 : 999;
        let a, b; do { a = R(11, top); b = R(5, top); } while (a % 10 === 0 || b % 10 === 0);
        if (Math.random() < 0.5) return { text: eq(`${dec(a, d)} + ${dec(b, d)} = ?`), ans: dec(a + b, d), type: "num", dot: true };
        const [x, y] = a > b ? [a, b] : [b, a]; return { text: eq(`${dec(x, d)} − ${dec(y, d)} = ?`), ans: dec(x - y, d), type: "num", dot: true };
      }
    },
    {
      id: "area", gr: "ה", i: "📐", t: "היקף ושטח", d: "של מלבנים וריבועים",
      lv: ["היקף", "שטח", "צלע חסרה"],
      gen(l) {
        const w = R(2, 12), h = R(2, 9);
        if (l === 1) return { text: "מה ההיקף של המלבן (בס״מ)?", fig: rect(w, h, "ס״מ"), ans: String(2 * (w + h)), type: "num" };
        if (l === 2) return { text: "מה השטח של המלבן (בסמ״ר)?", fig: rect(w, h, "ס״מ"), ans: String(w * h), type: "num" };
        if (Math.random() < 0.5) return { text: `השטח של מלבן הוא ${w * h} סמ״ר, ואורך צלע אחת ${w} ס״מ. מה אורך הצלע השנייה?`, ans: String(h), type: "num", long: true };
        const s = R(2, 12); return { text: `ההיקף של ריבוע הוא ${4 * s} ס״מ. מה אורך הצלע שלו?`, ans: String(s), type: "num", long: true };
      }
    }
  ];

  window.MATH = { topics: T, R, eq };
})();
