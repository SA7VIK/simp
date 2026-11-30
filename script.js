/* =========================================================
   Make it yours: edit these lines.
   ========================================================= */
const CONFIG = {
  herName: "Yuvika", // her name or nickname
  fromName: "Satvik",
  togetherSince: "2026-08-25", // the day you got together. Leave null to hide.
  // Optional: paste a Spotify track link for the song that's truly yours,
  // e.g. "https://open.spotify.com/track/xxxxxxxx". Leave empty to hide it.
  ourSongSpotify: "https://open.spotify.com/track/6NJ8Z5GDoHe47R6gGX6sLq", // Karan Aujla, Admirin' You
};

/* =========================================================
   Words
   ========================================================= */
const BLOOM_LINES = [
  `Ram Ram, ${CONFIG.herName}. Bas yaad aa ri thi.`,
  "Ke kar ri se? Mere baare mein soch ri se na?",
  "Ghani sohni lag ri se aaj. Translation: very, very pretty.",
  "Tu mhari se. Bas, baat khatam.",
  "Ke haal se, meri jaan? Tell me everything.",
  "This one's for your laugh.",
  "Question: what's your favourite memory of us so far?",
  "Have you eaten today? Be honest.",
  "This one grew because you smiled.",
  "Question: where should our next date be?",
  "You make ordinary days feel like a soundtrack.",
  "Question: what song reminds you of us?",
  "Drink some water. I'll wait.",
  "You're my favourite notification.",
  "Question: what was your first impression of me?",
  "This one's for the way you say my name.",
  "Question: what's one thing that made you smile today?",
  "Would you rather: sunrise date or 2am drive?",
  "You're the prettiest thing in this garden.",
  "Question: three words to describe us. Go.",
  "Send me a selfie. For research.",
  "Pick one: pizza night or fancy dinner?",
  "Somebody is thinking about you right now.",
  "Question: what do you want us to do this month?",
  "Would you rather: beach trip or mountain trip, with me?",
];

const SAY_LINES = [
  "You have the best laugh. That's the whole message.",
  "Tell me your current comfort show and I'll watch it with you.",
  "Honest question: am I your favourite person? (Correct answer: yes.)",
  "What's one tiny thing I could do to make your day better?",
  "You're the main character. I'm just happy to be in the story.",
];

const REASONS = [
  "The way you laugh at your own jokes before you even finish them.",
  "You make me feel accepted, loved and completely unfiltered.",
  "You remember the tiny things I say and bring them up weeks later.",
  "How excited you get about food.",
  "You're kind to people even when nobody is watching.",
  "Your voice notes. All of them. Even the four minute ones.",
  "You're the first person I want to tell everything to.",
  "You make me want to be better, without ever asking me to.",
  "You're beautiful dressed up, and somehow more when you're not.",
  "The way you say my name.",
  "You're braver than you give yourself credit for.",
  "Being with you feels like home, with better snacks.",
  "You still choose me on my most annoying days.",
  "Your sleepy texts with all the typos.",
  "You're my favourite person to do absolutely nothing with.",
  "You make plans with me already in them.",
  "When I picture the future, you're already in it.",
  "The face you make when you're concentrating.",
  "You make every place feel less loud.",
  "You're my calm and my chaos, depending on the day.",
  "You never let me go to sleep sad.",
  "Your taste in everything. Except me, maybe. Kidding.",
];

const DECKS = {
  cute: [
    "What was the exact moment you knew you liked me?",
    "What's your favourite photo of us, and why?",
    "If we had a couple name, what would it be?",
    "What's a tiny habit of mine you secretly love?",
    "Which of our dates would you relive tomorrow?",
    "What nickname should I call you that I haven't yet?",
    "When do you feel the safest with me?",
    "If our relationship was a movie, what genre is it?",
  ],
  deep: [
    "What's something you've never told anyone, but would tell me?",
    "When do you feel most like yourself?",
    "Is there a dream you quietly gave up on? Should we bring it back?",
    "What does love look like to you on a normal Tuesday?",
    "What's one thing you want to get better at this year?",
    "What's a fear you wish I understood better?",
    "What part of growing up shaped you the most?",
    "How can I love you better?",
  ],
  silly: [
    "If I turned into a frog, would you still love me?",
    "Which of us survives longer in a zombie apocalypse?",
    "What's the worst possible name for our future dog?",
    "Do an impression of me. Right now. Go.",
    "If we swapped bodies for a day, what's the first thing you'd do?",
    "What snack represents me best?",
    "Who's the bigger drama queen? Answer carefully.",
    "Rate my dancing out of 10. Lying is allowed.",
  ],
  someday: [
    "Where should we live when we're old and annoying?",
    "What's one trip we absolutely have to take together?",
    "What does our perfect Sunday look like in five years?",
    "Which tradition should we start, just us?",
    "Cat, dog, or a whole garden of plants?",
    "What's something you want us to learn together?",
    "Describe our dream kitchen. Be specific.",
    "What should we do on our 10th anniversary?",
  ],
};

const COUPONS = [
  "One free hug, any time, any place",
  "You pick the movie. Zero complaints.",
  "One full day where I plan everything",
  "Breakfast in bed. Probably edible.",
  "Win one argument instantly",
  "A long walk and your favourite snack",
  "Unlimited forehead kisses. No expiry.",
  "I listen to your rant and give zero advice",
  "One surprise date, planned in secret",
  "A full photoshoot. I'll be your Instagram boyfriend.",
  "You get the last bite. Of everything. For a week.",
  "Fresh flowers, delivered by me",
  "A long drive, Karan Aujla on loop, you pick the songs",
  "Ghani saari jhappiyan. Unlimited.",
];

const LETTERS = [
  {
    when: "you miss me",
    body: [
      "Hi. I miss you too, probably more, but it's not a competition. (It is, and I'm winning.)",
      "Close your eyes and picture me doing my dumbest dance. That's what I'm doing in my head right now.",
      "Call me. Even if it's late. Especially if it's late.",
    ],
  },
  {
    when: "you can't sleep",
    body: [
      "Okay, lie down properly. Flip the pillow to the cold side. Phone brightness all the way down.",
      "Breathe in for four, out for six. I'm right here, counting with you.",
      "You did enough today. Everything else can wait until morning. Goodnight, my favourite person.",
    ],
  },
  {
    when: "you're mad at me",
    body: [
      "You're probably right. I'm saying that before I even know what happened.",
      "I'm sorry for whatever I did, and I'll say it properly when you're ready to talk. Until then I'll be over here, sad, waiting.",
      "I love you even when you're annoyed. Maybe a bit more. You're very cute when you're mad.",
    ],
  },
  {
    when: "you had a bad day",
    body: [
      "Bad days don't get to keep you.",
      "Go get water, a snack, and something soft to wear. Then text me what happened. Every detail, I want all of it.",
      "You don't have to be okay right now. You just have to let me be there. I'm proud of you for getting through it.",
    ],
  },
  {
    when: "you need a laugh",
    body: [
      "What do you call a flower that runs on electricity?",
      "A power plant.",
      "Okay, that was terrible. But you're smiling, I can tell, and that counts.",
    ],
  },
  {
    when: "you doubt yourself",
    body: [
      "Facts, not feelings: you're smart, you're kind, you're capable, and you've handled every hard thing so far.",
      "Your record for surviving bad days is one hundred percent.",
      "I believe in you on the days you don't. Especially on those days.",
    ],
  },
];

const SECRET_LETTER = [
  "You found all seven. Of course you did. You notice everything, and that's one of the first things I fell for.",
  "I wanted to make you something better this time. Not just something nice, but something made with care and patience, with little surprises tucked into corners for you to find.",
  "That's what loving you feels like. Every day I find another small thing I didn't know I'd love this much.",
  "Thank you for making me feel accepted, loved, and completely unfiltered. I didn't know I could feel this at home with someone.",
  "I'm yours. Always.",
];

const NO_LINES = [
  "Are you sure?",
  "Really sure?",
  "Think again",
  "Wrong button",
  "The flowers are wilting",
  "Error: no not found",
  "Pleaseee",
  "Okay fine, yes",
];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
/* draws from a list without repeats until every item has been used */
const bag = (arr) => {
  let pool = [];
  let last = null;
  return () => {
    if (!pool.length) {
      pool = shuffle(arr);
      if (pool[0] === last && pool.length > 1) pool.push(pool.shift());
    }
    last = pool.shift();
    return last;
  };
};
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode: progress just isn't remembered */
    }
  },
};
const restartClass = (el, cls) => {
  el.classList.remove(cls);
  void el.getBoundingClientRect();
  el.classList.add(cls);
};

const PALETTE = {
  petal: "#F59AB9",
  petalDeep: "#C2336A",
  peach: "#FFB088",
  lilac: "#D4C6F6",
  lilacDeep: "#8D72D8",
  butter: "#FFE59A",
  paper: "#FFFAF6",
  leaf: "#3F8F63",
  leafLight: "#7CC08F",
  ink: "#10302A",
};

/* toast */
const toastEl = $("[data-toast]");
let toastTimer;
const toast = (msg, ms = 3200) => {
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), ms);
};

/* a few petals fly out wherever she taps */
const fx = $("[data-fx]");
const PETAL_COLORS = [PALETTE.petal, PALETTE.peach, PALETTE.lilac, PALETTE.butter, PALETTE.paper];
const burst = (x, y, count = 6) => {
  if (reduceMotion) return;
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("i");
    el.style.left = `${x - 4}px`;
    el.style.top = `${y - 6}px`;
    el.style.background = pick(PETAL_COLORS);
    fx.appendChild(el);
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.8;
    const dist = rand(36, 80);
    el
      .animate(
        [
          { transform: "translate(0,0) rotate(0deg) scale(.6)", opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist + 30}px) rotate(${rand(-200, 200)}deg) scale(1)`,
            opacity: 0,
          },
        ],
        { duration: rand(800, 1200), easing: "cubic-bezier(.22,1,.36,1)" }
      )
      .finished.then(() => el.remove());
  }
};
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("canvas, dialog, [data-garden-section]")) return;
  burst(e.clientX, e.clientY, e.target.closest("button") ? 8 : 5);
});

/* speech pop next to a tapped thing */
const sayBag = bag(SAY_LINES);
const popAt = (el, text) => {
  $$(".pop").forEach((p) => p.remove());
  const pop = document.createElement("div");
  pop.className = "pop";
  pop.setAttribute("role", "status");
  pop.textContent = text;
  document.body.appendChild(pop);
  const r = el.getBoundingClientRect();
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  const left = clamp(r.left + r.width / 2 - pw / 2, 12, window.innerWidth - pw - 12);
  let top = r.top - ph - 12;
  if (top < 12) top = r.bottom + 12;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  setTimeout(() => pop.classList.add("is-out"), 3600);
  setTimeout(() => pop.remove(), 4000);
};
window.addEventListener("scroll", () => $$(".pop").forEach((p) => p.remove()), { passive: true });
$$("[data-say]").forEach((el) => {
  el.addEventListener("click", () => {
    restartClass(el, "is-spin");
    setTimeout(() => el.classList.remove("is-spin"), 600);
    popAt(el, sayBag());
  });
});

const nameText = (CONFIG.herName || "you").trim();
$$("[data-from-name]").forEach((el) => (el.textContent = CONFIG.fromName));

/* =========================================================
   Garden engine (used by the hero and the final question)
   ========================================================= */
class Garden {
  constructor(canvas, { fireflies = 26 } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.flowers = [];
    this.flies = Array.from({ length: fireflies }, () => ({
      x: Math.random(),
      y: rand(0.15, 0.95),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.2, 0.6),
      r: rand(1.4, 2.8),
    }));
    this.grass = [];
    this.visible = true;
    this.running = false;
    this.resize();
    window.addEventListener("resize", () => this.resize());
    new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.start();
    }).observe(canvas);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = rect.width;
    this.H = rect.height;
    this.canvas.width = Math.round(this.W * this.dpr);
    this.canvas.height = Math.round(this.H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.S = clamp(this.W / 900, 0.62, 1.15);
    this.grass = Array.from({ length: Math.ceil(this.W / 7) }, (_, i) => ({
      x: i * 7 + rand(-3, 3),
      h: rand(14, 42),
      lean: rand(-8, 8),
      c: Math.random() < 0.5 ? "#1F5446" : "#2A6A55",
    }));
    if (!this.running) this.draw(performance.now());
  }

  plant(rx, ry, { delay = 0, kind } = {}) {
    const kinds = ["daisy", "cosmos", "tulip", "rose", "daisy", "cosmos"];
    const colors = [
      { p: PALETTE.petal, c: PALETTE.butter },
      { p: PALETTE.paper, c: PALETTE.butter },
      { p: PALETTE.lilac, c: PALETTE.butter },
      { p: PALETTE.peach, c: "#FFD27A" },
      { p: PALETTE.butter, c: PALETTE.peach },
      { p: "#EF6F9A", c: PALETTE.butter },
    ];
    const f = {
      rx,
      ry,
      bend: rand(-0.04, 0.04),
      kind: kind || pick(kinds),
      col: pick(colors),
      n: Math.floor(rand(7, 12)),
      size: rand(22, 34),
      rot: rand(0, Math.PI),
      phase: rand(0, Math.PI * 2),
      leafSide: Math.random() < 0.5 ? -1 : 1,
      born: performance.now() + delay,
    };
    if (reduceMotion) f.born -= 5000;
    this.flowers.push(f);
    if (this.flowers.length > 70) this.flowers.shift();
    this.start();
    return f;
  }

  start() {
    if (this.running || !this.visible) return;
    this.running = true;
    const loop = (now) => {
      if (!this.visible) {
        this.running = false;
        return;
      }
      this.draw(now);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  drawPetals(f, t, size) {
    const { ctx } = this;
    const e = t; // already eased
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(16,48,42,.85)";
    if (f.kind === "tulip") {
      const s = size * e;
      ctx.fillStyle = f.col.p;
      for (const [ox, rot] of [
        [-0.42, -0.35],
        [0.42, 0.35],
        [0, 0],
      ]) {
        ctx.save();
        ctx.translate(ox * s * 0.6, 0);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.moveTo(0, s * 0.5);
        ctx.bezierCurveTo(-s * 0.7, s * 0.3, -s * 0.55, -s * 0.7, 0, -s * 0.95);
        ctx.bezierCurveTo(s * 0.55, -s * 0.7, s * 0.7, s * 0.3, 0, s * 0.5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      return;
    }
    if (f.kind === "rose") {
      const rings = 3;
      for (let r = rings; r >= 1; r -= 1) {
        const rr = (size * r) / rings;
        const n = 4 + r * 2;
        ctx.fillStyle = r % 2 ? f.col.p : shade(f.col.p, -0.08);
        for (let i = 0; i < n; i += 1) {
          const a = f.rot + (i / n) * Math.PI * 2 + r;
          ctx.beginPath();
          ctx.ellipse(Math.cos(a) * rr * 0.45 * e, Math.sin(a) * rr * 0.45 * e, rr * 0.5 * e, rr * 0.36 * e, a, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      return;
    }
    const wide = f.kind === "cosmos";
    ctx.fillStyle = f.col.p;
    for (let i = 0; i < f.n; i += 1) {
      const a = f.rot + (i / f.n) * Math.PI * 2;
      // petals unfold one after another
      const pe = clamp(e * 1.4 - (i / f.n) * 0.4, 0, 1);
      if (pe <= 0) continue;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.55 * pe, size * (wide ? 0.32 : 0.2) * pe, size * 0.5 * pe, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.26 * e, 0, Math.PI * 2);
    ctx.fillStyle = f.col.c;
    ctx.fill();
    ctx.stroke();
  }

  draw(now) {
    const { ctx, W, H, S } = this;
    ctx.clearRect(0, 0, W, H);

    // fireflies
    for (const fl of this.flies) {
      const x = ((fl.x + Math.sin(now / 4000 / fl.speed + fl.phase) * 0.03 + 1) % 1) * W;
      const y = fl.y * H + Math.cos(now / 2600 / fl.speed + fl.phase) * 14;
      const a = 0.35 + 0.65 * Math.abs(Math.sin(now / 900 / fl.speed + fl.phase));
      const g = ctx.createRadialGradient(x, y, 0, x, y, fl.r * 6);
      g.addColorStop(0, `rgba(255,229,154,${a})`);
      g.addColorStop(1, "rgba(255,229,154,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, fl.r * 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // back grass
    ctx.lineCap = "round";
    for (const g of this.grass) {
      ctx.strokeStyle = g.c;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(g.x, H + 2);
      ctx.quadraticCurveTo(g.x + g.lean * 0.3, H - g.h * 0.6, g.x + g.lean + Math.sin(now / 1800 + g.x) * 2, H - g.h);
      ctx.stroke();
    }

    for (const f of this.flowers) {
      const age = now - f.born;
      if (age < 0) continue;
      const tStem = clamp(age / 900, 0, 1);
      const tBloom = clamp((age - 650) / 900, 0, 1);
      const eStem = 1 - Math.pow(1 - tStem, 3);
      const eBloom = easeOutBack(tBloom);
      const size = f.size * S;
      const baseX = f.rx * W;
      const topY = f.ry * H;
      const sway = Math.sin(now / 1500 + f.phase) * 4 * S;
      const tipX = baseX + f.bend * W + sway;
      const ctrlX = baseX - f.bend * W * 0.6;
      const len = H - topY;

      // stem drawn up to its current growth
      ctx.strokeStyle = PALETTE.leafLight;
      ctx.lineWidth = 4 * S;
      ctx.beginPath();
      const steps = 24;
      for (let i = 0; i <= steps * eStem; i += 1) {
        const t = i / steps;
        const x = (1 - t) * (1 - t) * baseX + 2 * (1 - t) * t * ctrlX + t * t * tipX;
        const y = H + 4 - t * (len + 4);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // two leaves
      for (const [at, side] of [
        [0.35, f.leafSide],
        [0.6, -f.leafSide],
      ]) {
        const le = clamp((eStem - at) / 0.3, 0, 1);
        if (le <= 0 || len < 90) continue;
        const x = (1 - at) * (1 - at) * baseX + 2 * (1 - at) * at * ctrlX + at * at * tipX;
        const y = H - at * len;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(side * 0.9);
        ctx.fillStyle = side > 0 ? PALETTE.leaf : PALETTE.leafLight;
        ctx.beginPath();
        ctx.ellipse(0, -13 * S * le, 6 * S * le, 14 * S * le, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (eBloom > 0) {
        ctx.save();
        ctx.translate(tipX, topY);
        ctx.rotate(sway * 0.01);
        this.drawPetals(f, eBloom, size);
        ctx.restore();
      }
    }
  }
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return t <= 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => clamp(Math.round(v + 255 * amt), 0, 255);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/* =========================================================
   Hero
   ========================================================= */
const titleEl = $("[data-hero-title]");
(() => {
  const words = ["Hi,", `${nameText}.`];
  titleEl.setAttribute("aria-label", words.join(" "));
  titleEl.textContent = "";
  let i = 0;
  words.forEach((word) => {
    const w = document.createElement("span");
    w.className = "word";
    w.setAttribute("aria-hidden", "true");
    [...word].forEach((char) => {
      const c = document.createElement("span");
      c.className = "ch";
      c.textContent = char;
      c.style.setProperty("--i", i);
      i += 1;
      c.addEventListener("animationend", (e) => {
        if (e.animationName === "rise") c.classList.add("is-landed");
        if (e.animationName === "sway") c.classList.remove("is-sway");
      });
      w.appendChild(c);
    });
    titleEl.appendChild(w);
  });
})();
const LETTER_COLORS = [PALETTE.petal, PALETTE.peach, PALETTE.lilac, PALETTE.butter];
titleEl.addEventListener("click", (e) => {
  const ch = e.target.closest(".ch");
  if (!ch) return;
  e.stopPropagation();
  ch.classList.add("is-landed");
  restartClass(ch, "is-sway");
  ch.style.color = pick(LETTER_COLORS);
});

if (CONFIG.togetherSince) {
  const days = Math.floor((Date.now() - new Date(CONFIG.togetherSince).getTime()) / 86400000);
  if (Number.isFinite(days) && days >= 0) {
    const el = $("[data-days]");
    el.textContent = `${days.toLocaleString()} days together, and I'd plant a flower for every one.`;
    el.hidden = false;
  }
}

const heroSection = $("[data-garden-section]");
const heroGarden = new Garden($("[data-garden]"));
const gardenCount = $("[data-garden-count]");
const bloomBag = bag(BLOOM_LINES);
let planted = 0;

// the opening moment: a row of flowers grows in
[0.08, 0.2, 0.33, 0.47, 0.6, 0.72, 0.84, 0.94, 0.27, 0.66].forEach((rx, i) => {
  const low = window.innerWidth < 700 ? 0.76 : 0.66;
  heroGarden.plant(rx + rand(-0.02, 0.02), rand(low, low + 0.14), { delay: 500 + i * 170 });
});

let lastLine = null;
heroSection.addEventListener("click", (e) => {
  if (e.target.closest("button, .ch")) return;
  const rect = heroSection.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = clamp(e.clientY - rect.top, rect.height * 0.12, rect.height - 60);
  heroGarden.plant(x / rect.width, y / rect.height);
  planted += 1;
  gardenCount.textContent = planted === 1 ? "1 flower, planted by you" : `${planted} flowers, planted by you`;

  if (lastLine) lastLine.remove();
  const line = document.createElement("p");
  line.className = "bloom-line";
  line.textContent = bloomBag();
  heroSection.appendChild(line);
  const lw = line.offsetWidth;
  line.style.left = `${clamp(x - lw / 2, 12, rect.width - lw - 12)}px`;
  line.style.top = `${clamp(y - 110, 12, rect.height - 140)}px`;
  lastLine = line;
  setTimeout(() => line.classList.add("is-out"), 3200);
  setTimeout(() => line.remove(), 3800);
});

/* =========================================================
   Butterflies (the hunt)
   ========================================================= */
const TOTAL = 7;
const BFLY_SVG = `
<svg viewBox="0 0 40 32" aria-hidden="true">
  <g class="wing"><path d="M20 16 C12 2 2 2 3 10 C4 16 12 17 20 16Z" fill="var(--w1)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
  <path d="M20 16 C14 20 8 28 13 29 C17 30 19 22 20 16Z" fill="var(--w2)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></g>
  <g class="wing wing--r"><path d="M20 16 C28 2 38 2 37 10 C36 16 28 17 20 16Z" fill="var(--w1)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
  <path d="M20 16 C26 20 32 28 27 29 C23 30 21 22 20 16Z" fill="var(--w2)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></g>
  <path d="M20 9 L20 25" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
  <path d="M20 9 C18 5 16 4 15 3 M20 9 C22 5 24 4 25 3" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
const bflies = $$("[data-bfly]");
const found = new Set(store.get("garden-butterflies", []));
const hud = $("[data-hud]");
const hudLabel = $("[data-hud-label]");

const updateHud = () => {
  if (found.size >= TOTAL) {
    hudLabel.textContent = "All 7 found. Read your secret letter";
    hud.classList.add("is-complete");
  } else {
    hudLabel.innerHTML = `<b>${found.size}</b> of ${TOTAL} butterflies found`;
  }
};

bflies.forEach((b) => {
  b.innerHTML = BFLY_SVG;
  b.querySelectorAll(".wing").forEach((w) => (w.style.animationDelay = `${rand(0, 3.5)}s`));
  if (found.has(b.dataset.bfly)) b.classList.add("is-gone");
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    if (found.has(b.dataset.bfly)) return;
    found.add(b.dataset.bfly);
    store.set("garden-butterflies", [...found]);
    b.style.pointerEvents = "none";
    b.querySelectorAll(".wing").forEach((w) => (w.style.animation = "flap .18s ease-in-out infinite"));
    const dir = Math.random() < 0.5 ? -1 : 1;
    const anim = reduceMotion
      ? b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 })
      : b.animate(
          [
            { transform: `rotate(${b.style.getPropertyValue("--r") || "0deg"})`, opacity: 1 },
            { transform: `translate(${dir * 60}px,-80px) rotate(${dir * 20}deg) scale(1.2)`, opacity: 1, offset: 0.4 },
            { transform: `translate(${dir * 30}px,-180px) rotate(${dir * -10}deg)`, opacity: 1, offset: 0.7 },
            { transform: `translate(${dir * 120}px,-320px) rotate(${dir * 30}deg) scale(.6)`, opacity: 0 },
          ],
          { duration: 1500, easing: "ease-in-out" }
        );
    anim.finished.then(() => b.classList.add("is-gone"));
    updateHud();
    restartClass(hud, "is-bump");
    const left = TOTAL - found.size;
    if (left === 0) {
      toast("That's all seven. Something just opened.");
      setTimeout(openSecretLetter, 1300);
    } else {
      toast(left === 1 ? "Butterfly found! Just one more." : `Butterfly found! ${left} to go.`);
    }
  });
});
hud.addEventListener("click", () => {
  if (found.size >= TOTAL) return openSecretLetter();
  const next = bflies.find((b) => !found.has(b.dataset.bfly));
  toast(`Hint: ${next ? next.dataset.hint : "keep looking."}`, 4200);
});
updateHud();

/* =========================================================
   Letter dialog
   ========================================================= */
const dialog = $("[data-letter]");
const openLetter = ({ to, body, sign = CONFIG.fromName, close = "Fold it back up" }) => {
  $("[data-letter-to]").textContent = to;
  const bodyEl = $("[data-letter-body]");
  bodyEl.textContent = "";
  body.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    bodyEl.appendChild(p);
  });
  $("[data-letter-sign]").textContent = sign;
  $("[data-letter-close]").textContent = close;
  if (typeof dialog.showModal === "function") {
    if (dialog.open) dialog.close();
    dialog.showModal();
    $(".letter__paper").scrollTop = 0;
  } else {
    alert(`${to}\n\n${body.join("\n\n")}\n\n${sign}`);
  }
};
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
function openSecretLetter() {
  openLetter({
    to: `My ${nameText === "you" ? "favourite person" : nameText},`,
    body: SECRET_LETTER,
    sign: `Yours, ${CONFIG.fromName}`,
    close: "Keep it forever",
  });
}

/* =========================================================
   Daisy: loves me, loves me lots
   ========================================================= */
(() => {
  const PETALS = 12;
  const group = $("[data-petals]");
  const daisy = $("[data-daisy]");
  const noteEl = $("[data-note]");
  const noteText = $("[data-note-text]");
  const noteCount = $("[data-note-count]");
  const resetBtn = $("[data-daisy-reset]");
  const reasonBag = bag(REASONS);
  let petals = [];

  const grow = (animate) => {
    group.textContent = "";
    petals = [];
    for (let i = 0; i < PETALS; i += 1) {
      const angle = (360 / PETALS) * i;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("transform", `rotate(${angle})`);
      const inner = document.createElementNS("http://www.w3.org/2000/svg", "g");
      inner.setAttribute("class", `petal${animate ? " is-regrow" : ""}`);
      inner.style.setProperty("--i", i);
      inner.style.setProperty("--dx", `${rand(-80, 80)}px`);
      inner.style.setProperty("--rot", `${rand(-160, 160)}deg`);
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", "M0 -26 C-22 -50 -20 -112 0 -122 C20 -112 22 -50 0 -26Z");
      inner.appendChild(p);
      g.appendChild(inner);
      group.appendChild(g);
      petals.push(inner);
    }
    noteCount.textContent = `${PETALS} petals left`;
  };

  const pluck = () => {
    const remaining = petals.filter((p) => !p.classList.contains("is-plucked"));
    if (!remaining.length) return;
    const p = pick(remaining);
    p.classList.remove("is-regrow");
    p.classList.add("is-plucked");
    restartClass(daisy, "is-wobble");
    const left = remaining.length - 1;
    if (left === 0) {
      noteText.textContent = "I love you. It always lands on that one.";
      noteCount.textContent = "No petals left, still in love";
      resetBtn.hidden = false;
      daisy.setAttribute("aria-label", "The daisy has no petals left");
    } else {
      noteText.textContent = reasonBag();
      noteCount.textContent = left === 1 ? "1 petal left" : `${left} petals left`;
    }
    restartClass(noteEl, "is-new");
  };

  daisy.addEventListener("click", pluck);
  resetBtn.addEventListener("click", () => {
    grow(true);
    resetBtn.hidden = true;
    daisy.setAttribute("aria-label", "Pick a petal");
    noteText.textContent = "A fresh one. Same answer, I promise.";
    restartClass(noteEl, "is-new");
  });
  grow(false);
})();

/* =========================================================
   Song: an original melody played live on a glockenspiel
   ========================================================= */
(() => {
  const NOTE = {
    F2: 87.31, G2: 98.0, A2: 110.0, C3: 130.81, E3: 164.81, G3: 196.0, A3: 220.0,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5, D6: 1174.66, E6: 1318.51,
  };
  const BARS = ["C5", "D5", "E5", "G5", "A5", "C6", "D6", "E6"];
  const BAR_COLORS = [PALETTE.petalDeep, "#EF6F9A", PALETTE.petal, PALETTE.peach, PALETTE.butter, PALETTE.leafLight, PALETTE.lilac, PALETTE.lilacDeep];

  // "For you", in 3/4. [note, beats]
  const MELODY = [
    ["E5", 2], ["G5", 1], ["A5", 2], ["G5", 1],
    ["E5", 2], ["C5", 1], ["D5", 3],
    ["C5", 1], ["D5", 1], ["E5", 1], ["G5", 2], ["E5", 1],
    ["D5", 3], ["D5", 2], ["G5", 1],
    ["E5", 2], ["G5", 1], ["C6", 2], ["A5", 1],
    ["G5", 2], ["E5", 1], ["A5", 3],
    ["C6", 1], ["A5", 1], ["G5", 1], ["E5", 1], ["D5", 1], ["G5", 1],
    ["E5", 3], ["C5", 3],
  ];
  // one bass note per bar: C C Am Am F F G G C C Am Am F G C C
  const BASS = ["C3", "C3", "A2", "A2", "F2", "F2", "G2", "G2", "C3", "C3", "A2", "A2", "F2", "G2", "C3", "C3"];
  const BEAT = 0.62;

  const barsEl = $("[data-bars]");
  const glock = $(".glock");
  const btn = $("[data-melody]");
  const label = $("[data-melody-label]");
  const barEls = BARS.map((n, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bar";
    b.style.setProperty("--h", `${100 - i * 6}%`);
    b.style.setProperty("--c", BAR_COLORS[i]);
    b.setAttribute("aria-label", `Note ${i + 1}`);
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      hit(i, true);
    });
    b.addEventListener("click", (e) => {
      if (e.detail === 0) hit(i, true); // keyboard activation
    });
    barsEl.appendChild(b);
    return b;
  });

  let ac = null;
  let master = null;
  let reverb = null;
  const ensureAudio = () => {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      reverb = ac.createConvolver();
      const len = ac.sampleRate * 2.4;
      const buf = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      reverb.buffer = buf;
      const wet = ac.createGain();
      wet.gain.value = 0.28;
      reverb.connect(wet).connect(ac.destination);
    }
    if (ac.state === "suspended") ac.resume();
    if (!master) {
      master = ac.createGain();
      master.gain.value = 0.7;
      master.connect(ac.destination);
      master.connect(reverb);
    }
    return ac;
  };

  const bell = (freq, when, vel = 0.22, dur = 1.8) => {
    const out = ac.createGain();
    out.gain.setValueAtTime(0.0001, when);
    out.gain.exponentialRampToValueAtTime(vel, when + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    out.connect(master);
    const o1 = ac.createOscillator();
    o1.type = "sine";
    o1.frequency.value = freq;
    o1.connect(out);
    // a bright, quickly fading overtone gives the metal "ting"
    const shimmer = ac.createGain();
    shimmer.gain.setValueAtTime(0.0001, when);
    shimmer.gain.exponentialRampToValueAtTime(vel * 0.35, when + 0.004);
    shimmer.gain.exponentialRampToValueAtTime(0.0001, when + 0.35);
    shimmer.connect(master);
    const o2 = ac.createOscillator();
    o2.type = "sine";
    o2.frequency.value = freq * 3.98;
    o2.connect(shimmer);
    o1.start(when);
    o2.start(when);
    o1.stop(when + dur + 0.05);
    o2.stop(when + 0.4);
  };
  const pad = (freq, when, dur) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.12, when + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    g.connect(master);
    const o = ac.createOscillator();
    o.type = "triangle";
    o.frequency.value = freq;
    o.connect(g);
    o.start(when);
    o.stop(when + dur + 0.05);
  };

  const floatNote = (bar) => {
    if (reduceMotion) return;
    const r = bar.getBoundingClientRect();
    const g = glock.getBoundingClientRect();
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 40 40");
    s.setAttribute("class", "note-float");
    s.innerHTML = '<use href="#flower"/>';
    s.style.fill = getComputedStyle(bar).getPropertyValue("--c");
    s.style.left = `${r.left - g.left + r.width / 2 - 11}px`;
    s.style.top = `${r.top - g.top - 6}px`;
    glock.appendChild(s);
    s.animate(
      [
        { transform: "translateY(0) scale(.5) rotate(0)", opacity: 1 },
        { transform: `translate(${rand(-20, 20)}px,-90px) scale(1) rotate(${rand(-90, 90)}deg)`, opacity: 0 },
      ],
      { duration: 1100, easing: "ease-out" }
    ).finished.then(() => s.remove());
  };

  function hit(i, sound) {
    if (sound) {
      if (!ensureAudio()) return;
      bell(NOTE[BARS[i]], ac.currentTime);
    }
    restartClass(barEls[i], "is-hit");
    floatNote(barEls[i]);
  }

  window.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea") || dialog.open) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 8) {
      const r = glock.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) hit(n - 1, true);
    }
  });

  let timers = [];
  let playing = false;
  const setPlaying = (on) => {
    playing = on;
    btn.setAttribute("aria-pressed", String(on));
    label.textContent = on ? "Stop" : "Play your song";
  };
  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
    if (master && ac) {
      const m = master;
      m.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08);
      setTimeout(() => m.disconnect(), 600);
      master = null;
    }
    setPlaying(false);
  };
  const play = () => {
    if (!ensureAudio()) {
      toast("This browser can't play the song. Try Chrome or Safari.");
      return;
    }
    setPlaying(true);
    const t0 = ac.currentTime + 0.15;
    let beat = 0;
    MELODY.forEach(([n, len]) => {
      const when = t0 + beat * BEAT;
      bell(NOTE[n], when, 0.24, Math.max(1.4, len * BEAT * 1.6));
      const idx = BARS.indexOf(n);
      timers.push(setTimeout(() => idx >= 0 && hit(idx, false), (when - ac.currentTime) * 1000));
      beat += len;
    });
    BASS.forEach((n, bar) => {
      const when = t0 + bar * 3 * BEAT;
      pad(NOTE[n], when, 3 * BEAT * 1.1);
      pad(NOTE[n] * 1.5, when + BEAT, 2 * BEAT);
    });
    const total = (beat * BEAT + 1.2) * 1000;
    timers.push(setTimeout(() => setPlaying(false), total));
  };
  btn.addEventListener("click", () => (playing ? stop() : play()));

  if (CONFIG.ourSongSpotify) {
    const m = CONFIG.ourSongSpotify.match(/track\/([A-Za-z0-9]+)/);
    if (m) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://open.spotify.com/embed/track/${m[1]}?utm_source=generator`;
      iframe.loading = "lazy";
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      iframe.title = "Our song on Spotify";
      $("[data-our-song-frame]").appendChild(iframe);
      $("[data-our-song]").hidden = false;
    }
  }
})();

/* =========================================================
   Question deck
   ========================================================= */
(() => {
  const card = $("[data-card]");
  const cardQ = $("[data-card-q]");
  const cardDeck = $("[data-card-deck]");
  const cardN = $("[data-card-n]");
  const state = {};
  Object.keys(DECKS).forEach((k) => (state[k] = { order: shuffle(DECKS[k]), i: 0 }));
  let current = "cute";

  const render = () => {
    const s = state[current];
    cardQ.textContent = s.order[s.i];
    cardDeck.textContent = current[0].toUpperCase() + current.slice(1);
    cardN.textContent = `${s.i + 1} / ${s.order.length}`;
  };
  const swap = (update) => {
    if (reduceMotion) {
      update();
      render();
      return;
    }
    card.classList.remove("is-arriving");
    card.classList.add("is-leaving");
    setTimeout(() => {
      update();
      render();
      card.classList.remove("is-leaving");
      restartClass(card, "is-arriving");
    }, 360);
  };
  card.addEventListener("click", () =>
    swap(() => {
      const s = state[current];
      s.i = (s.i + 1) % s.order.length;
      if (s.i === 0) s.order = shuffle(DECKS[current]);
    })
  );
  $$("[data-deck]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.deck === current) return;
      $$("[data-deck]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      swap(() => (current = chip.dataset.deck));
    });
  });
  render();
})();

/* =========================================================
   Game: catch what I feel
   ========================================================= */
(() => {
  const canvas = $("[data-game]");
  const ctx = canvas.getContext("2d");
  const overlay = $("[data-game-overlay]");
  const titleOut = $("[data-game-title]");
  const msgOut = $("[data-game-msg]");
  const startBtn = $("[data-game-start]");
  const GOAL = 20;
  const LIVES = 3;

  let W = 0;
  let H = 0;
  let S = 1;
  let running = false;
  let items = [];
  let pops = [];
  let bx = 0;
  let targetX = 0;
  let keyDir = 0;
  let score = 0;
  let lives = LIVES;
  let spawnIn = 0;
  let elapsed = 0;
  let last = 0;
  let shakeAmt = 0;
  let squash = 0;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    S = W / 400;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!bx) bx = W / 2;
    bx = clamp(bx, 46 * S, W - 46 * S);
    targetX = bx;
    if (!running) draw();
  };

  const petalShape = (size) => {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.6);
    ctx.bezierCurveTo(-size * 0.7, size * 0.2, -size * 0.5, -size * 0.6, 0, -size * 0.7);
    ctx.bezierCurveTo(size * 0.5, -size * 0.6, size * 0.7, size * 0.2, 0, size * 0.6);
  };
  const heartPath = (x, y, size) => {
    const s = size / 32;
    ctx.beginPath();
    ctx.moveTo(x, y + 13 * s);
    ctx.bezierCurveTo(x - 10 * s, y + 6 * s, x - 15 * s, y, x - 15 * s, y - 6 * s);
    ctx.bezierCurveTo(x - 15 * s, y - 10.5 * s, x - 11.5 * s, y - 14 * s, x - 7 * s, y - 14 * s);
    ctx.bezierCurveTo(x - 4 * s, y - 14 * s, x - 1.5 * s, y - 12.3 * s, x, y - 9.8 * s);
    ctx.bezierCurveTo(x + 1.5 * s, y - 12.3 * s, x + 4 * s, y - 14 * s, x + 7 * s, y - 14 * s);
    ctx.bezierCurveTo(x + 11.5 * s, y - 14 * s, x + 15 * s, y - 10.5 * s, x + 15 * s, y - 6 * s);
    ctx.bezierCurveTo(x + 15 * s, y, x + 10 * s, y + 6 * s, x, y + 13 * s);
    ctx.closePath();
  };

  const drawItem = (it) => {
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.rot);
    ctx.lineWidth = 2.5 * S;
    ctx.strokeStyle = PALETTE.ink;
    if (it.type === "petal") {
      petalShape(24 * S);
      ctx.fillStyle = it.color;
      ctx.fill();
      ctx.stroke();
    } else if (it.type === "sun") {
      ctx.fillStyle = "#FFC94A";
      for (let i = 0; i < 10; i += 1) {
        ctx.save();
        ctx.rotate((i / 10) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -13 * S, 5 * S, 10 * S, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 8 * S, 0, Math.PI * 2);
      ctx.fillStyle = "#7A4A2A";
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-8 * S, -18 * S);
      ctx.lineTo(-8 * S, 18 * S);
      ctx.strokeStyle = PALETTE.paper;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-8 * S, -18 * S);
      ctx.quadraticCurveTo(4 * S, -22 * S, 16 * S, -14 * S);
      ctx.lineTo(16 * S, 0);
      ctx.quadraticCurveTo(4 * S, -6 * S, -8 * S, -2 * S);
      ctx.closePath();
      ctx.fillStyle = "#E3122F";
      ctx.fill();
      ctx.strokeStyle = PALETTE.paper;
      ctx.stroke();
    }
    ctx.restore();
  };

  const basketY = () => H - 58 * S;
  const drawBasket = () => {
    const x = bx;
    const y = basketY();
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1 + squash * 0.1, 1 - squash * 0.1);
    ctx.lineWidth = 3 * S;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineJoin = "round";
    // handle
    ctx.beginPath();
    ctx.ellipse(0, -2 * S, 34 * S, 30 * S, 0, Math.PI, 0);
    ctx.strokeStyle = PALETTE.peach;
    ctx.lineWidth = 6 * S;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3 * S;
    // flowers poking out
    [
      [-18, -8, PALETTE.petal],
      [0, -13, PALETTE.butter],
      [18, -8, PALETTE.lilac],
    ].forEach(([fx2, fy, c]) => {
      ctx.beginPath();
      ctx.arc(fx2 * S, fy * S, 8 * S, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
      ctx.stroke();
    });
    // basket
    ctx.beginPath();
    ctx.moveTo(-44 * S, -2 * S);
    ctx.lineTo(44 * S, -2 * S);
    ctx.lineTo(34 * S, 32 * S);
    ctx.lineTo(-34 * S, 32 * S);
    ctx.closePath();
    ctx.fillStyle = "#E9B57D";
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2 * S;
    for (let i = 1; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-44 * S + i * 3.4 * S, -2 * S + i * 11 * S);
      ctx.lineTo(44 * S - i * 3.4 * S, -2 * S + i * 11 * S);
      ctx.stroke();
    }
    // bow
    ctx.fillStyle = PALETTE.petalDeep;
    ctx.beginPath();
    ctx.moveTo(0, 8 * S);
    ctx.lineTo(-12 * S, 1 * S);
    ctx.lineTo(-12 * S, 15 * S);
    ctx.closePath();
    ctx.moveTo(0, 8 * S);
    ctx.lineTo(12 * S, 1 * S);
    ctx.lineTo(12 * S, 15 * S);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  const drawHud = () => {
    ctx.save();
    ctx.fillStyle = PALETTE.paper;
    ctx.font = `800 ${Math.round(20 * S)}px Figtree, system-ui, sans-serif`;
    ctx.textBaseline = "top";
    ctx.fillText(`${score} / ${GOAL}`, 22 * S, 22 * S);
    for (let i = 0; i < LIVES; i += 1) {
      heartPath(W - 30 * S - i * 30 * S, 34 * S, 24 * S);
      ctx.fillStyle = i < lives ? PALETTE.petal : "rgba(255,250,246,.18)";
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,250,246,.15)";
    ctx.fillRect(22 * S, 52 * S, 120 * S, 6 * S);
    ctx.fillStyle = PALETTE.butter;
    ctx.fillRect(22 * S, 52 * S, 120 * S * Math.min(score / GOAL, 1), 6 * S);
    ctx.restore();
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shakeAmt > 0) ctx.translate(rand(-1, 1) * shakeAmt * 10, rand(-1, 1) * shakeAmt * 10);
    ctx.fillStyle = "rgba(124,192,143,.25)";
    ctx.fillRect(0, H - 22 * S, W, 22 * S);
    items.forEach(drawItem);
    drawBasket();
    pops.forEach((p) => {
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.font = `800 ${Math.round(22 * S)}px Figtree, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(p.text, p.x, p.y);
    });
    ctx.globalAlpha = 1;
    ctx.restore();
    drawHud();
  };

  const spawn = () => {
    const r = Math.random();
    const type = r < 0.24 ? "flag" : r < 0.33 ? "sun" : "petal";
    const speed = (150 + Math.min(elapsed, 40) * 5 + rand(0, 70)) * S;
    items.push({
      type,
      x: rand(30 * S, W - 30 * S),
      y: -30 * S,
      vy: type === "sun" ? speed * 1.2 : speed,
      rot: rand(-0.4, 0.4),
      vr: rand(-1.6, 1.6),
      sway: rand(0, Math.PI * 2),
      color: pick([PALETTE.petal, PALETTE.peach, PALETTE.lilac, PALETTE.paper]),
    });
  };

  const end = (won) => {
    running = false;
    overlay.hidden = false;
    titleOut.textContent = won ? "You caught it" : "Oh no";
    msgOut.textContent = won
      ? "Twenty out of twenty. It was always yours anyway."
      : `Three red flags. Those weren't mine, I swear. You got ${score} points.`;
    startBtn.textContent = "Play again";
    if (won) toast("Achievement unlocked: holds my whole heart");
    startBtn.focus({ preventScroll: true });
  };

  const tick = (now) => {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    if (keyDir) targetX += keyDir * 420 * S * dt;
    targetX = clamp(targetX, 46 * S, W - 46 * S);
    bx += (targetX - bx) * Math.min(1, dt * 14);

    spawnIn -= dt;
    if (spawnIn <= 0) {
      spawn();
      spawnIn = Math.max(0.36, 0.75 - elapsed * 0.012);
    }

    const by = basketY();
    items = items.filter((it) => {
      it.y += it.vy * dt;
      it.rot += it.vr * dt;
      if (it.type === "petal") it.x += Math.sin(now / 400 + it.sway) * 30 * S * dt;
      const caught = Math.abs(it.x - bx) < 44 * S && it.y > by - 22 * S && it.y < by + 20 * S;
      if (caught) {
        if (it.type === "flag") {
          lives -= 1;
          shakeAmt = 1;
          pops.push({ x: it.x, y: by - 50 * S, text: "red flag!", color: "#FF6B7A", life: 1 });
          if (navigator.vibrate) navigator.vibrate(60);
        } else {
          const pts = it.type === "sun" ? 3 : 1;
          score += pts;
          squash = 1;
          pops.push({ x: it.x, y: by - 50 * S, text: `+${pts}`, color: PALETTE.butter, life: 1 });
        }
        return false;
      }
      return it.y < H + 40 * S;
    });
    pops.forEach((p) => {
      p.y -= 50 * S * dt;
      p.life -= dt * 1.4;
    });
    pops = pops.filter((p) => p.life > 0);
    shakeAmt = Math.max(0, shakeAmt - dt * 3);
    squash = Math.max(0, squash - dt * 5);

    draw();
    if (score >= GOAL) return end(true);
    if (lives <= 0) return end(false);
    requestAnimationFrame(tick);
  };

  const start = () => {
    items = [];
    pops = [];
    score = 0;
    lives = LIVES;
    elapsed = 0;
    spawnIn = 0.4;
    bx = targetX = W / 2;
    overlay.hidden = true;
    running = true;
    last = performance.now();
    canvas.focus({ preventScroll: true });
    requestAnimationFrame(tick);
  };

  const pointTo = (e) => {
    targetX = e.clientX - canvas.getBoundingClientRect().left;
  };
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointTo(e);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.buttons) pointTo(e);
  });
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") keyDir = -1;
    else if (e.key === "ArrowRight") keyDir = 1;
    else if ((e.key === " " || e.key === "Enter") && !running) start();
    else return;
    e.preventDefault();
  });
  canvas.addEventListener("keyup", (e) => {
    if ((e.key === "ArrowLeft" && keyDir === -1) || (e.key === "ArrowRight" && keyDir === 1)) keyDir = 0;
  });
  startBtn.addEventListener("click", start);

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && running) {
      running = false;
      overlay.hidden = false;
      titleOut.textContent = "Paused";
      msgOut.textContent = `You're on ${score} points. The petals will wait.`;
      startBtn.textContent = "Start over";
    }
  }).observe(canvas);

  window.addEventListener("resize", resize);
  document.fonts?.ready.then(resize);
  resize();
})();

/* =========================================================
   Scratch coupons
   ========================================================= */
(() => {
  const tickets = $$("[data-ticket]");
  const resetBtn = $("[data-tickets-reset]");
  const revealBtn = $("[data-tickets-reveal]");
  const couponBag = bag(COUPONS);

  const paint = (canvas) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = PALETTE.lilac;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(255,255,255,.4)";
    for (let y = 12; y < rect.height; y += 24) {
      for (let x = (y / 24) % 2 ? 8 : 20; x < rect.width; x += 24) {
        for (let k = 0; k < 5; k += 1) {
          const a = (k / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * 3.2, y + Math.sin(a) * 3.2, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.fillStyle = PALETTE.ink;
    ctx.font = "800 18px Figtree, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Scratch me", rect.width / 2, rect.height / 2);
    canvas.dataset.painted = "1";
  };

  const reveal = (ticket, announce = true) => {
    if (ticket.classList.contains("is-revealed")) return;
    ticket.classList.add("is-revealed");
    if (announce) toast(`Coupon won: ${ticket.querySelector("[data-ticket-text]").textContent}`);
    if (tickets.every((t) => t.classList.contains("is-revealed"))) {
      resetBtn.hidden = false;
      revealBtn.hidden = true;
    }
  };

  const fill = () => {
    tickets.forEach((t) => {
      t.classList.remove("is-revealed");
      t.querySelector("[data-ticket-text]").textContent = couponBag();
      paint(t.querySelector("canvas"));
    });
    resetBtn.hidden = true;
    revealBtn.hidden = false;
  };

  tickets.forEach((ticket) => {
    const canvas = ticket.querySelector("canvas");
    let scratching = false;
    let lastPt = null;
    let strokes = 0;

    const scratchAt = (e) => {
      const ctx = canvas.getContext("2d");
      const rect = canvas.getBoundingClientRect();
      const sx = canvas.width / rect.width;
      const sy = canvas.height / rect.height;
      const x = (e.clientX - rect.left) * sx;
      const y = (e.clientY - rect.top) * sy;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 40 * sx;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(lastPt ? lastPt.x : x, lastPt ? lastPt.y : y);
      ctx.lineTo(x + 0.01, y);
      ctx.stroke();
      ctx.restore();
      lastPt = { x, y };
      strokes += 1;
      if (strokes % 12 === 0 && clearedRatio() > 0.45) reveal(ticket);
    };

    const clearedRatio = () => {
      const ctx = canvas.getContext("2d");
      const { width, height } = canvas;
      if (!width || !height) return 0;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0;
      let total = 0;
      for (let y = 0; y < height; y += 8) {
        for (let x = 0; x < width; x += 8) {
          total += 1;
          if (data[(y * width + x) * 4 + 3] < 40) clear += 1;
        }
      }
      return total ? clear / total : 0;
    };

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      scratching = true;
      lastPt = null;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* not supported */
      }
      scratchAt(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (scratching) scratchAt(e);
    });
    const stop = () => {
      if (!scratching) return;
      scratching = false;
      lastPt = null;
      if (clearedRatio() > 0.45) reveal(ticket);
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
    canvas.addEventListener("lostpointercapture", stop);
  });

  resetBtn.addEventListener("click", fill);
  revealBtn.addEventListener("click", () => {
    tickets.forEach((t) => reveal(t, false));
    toast("Three coupons, all yours. Screenshot to redeem.");
  });

  const repaintUnrevealed = () =>
    tickets.forEach((t) => {
      if (!t.classList.contains("is-revealed")) paint(t.querySelector("canvas"));
    });
  let resizeTimer;
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastW) return; // ignore mobile toolbar show/hide
    lastW = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(repaintUnrevealed, 200);
  });
  fill();
  document.fonts?.ready.then(repaintUnrevealed);
})();

/* =========================================================
   Letters for later
   ========================================================= */
(() => {
  const list = $("[data-envelopes]");
  const read = new Set(store.get("garden-letters", []));
  LETTERS.forEach((letter, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "envelope";
    if (read.has(i)) btn.classList.add("is-read");
    btn.setAttribute("aria-label", `Open when ${letter.when}`);
    btn.innerHTML = `
      <span class="envelope__flap" aria-hidden="true"></span>
      <svg class="envelope__seal" viewBox="0 0 40 40" aria-hidden="true"><use href="#flower"/></svg>
      <span class="envelope__label" aria-hidden="true">Open when ${letter.when}</span>`;
    btn.addEventListener("click", () => {
      btn.classList.add("is-opening");
      setTimeout(
        () => {
          openLetter({ to: `Open when ${letter.when}`, body: letter.body });
          btn.classList.remove("is-opening");
          btn.classList.add("is-read");
          read.add(i);
          store.set("garden-letters", [...read]);
        },
        reduceMotion ? 0 : 420
      );
    });
    li.appendChild(btn);
    list.appendChild(li);
  });
})();

/* =========================================================
   The final question
   ========================================================= */
(() => {
  const section = $("[data-final]");
  const arena = $("[data-arena]");
  const yes = $("[data-yes]");
  const no = $("[data-no]");
  const finalGarden = new Garden($("[data-final-garden]"), { fireflies: 18 });
  let tries = 0;
  let lastDodge = 0;
  let answered = false;
  const giveUpAt = NO_LINES.length - 1;

  const dodge = (e) => {
    if (tries >= giveUpAt) return;
    if (e) e.preventDefault();
    const a = arena.getBoundingClientRect();
    no.classList.add("is-running");
    no.textContent = NO_LINES[tries];
    tries += 1;
    const nw = no.offsetWidth;
    const nh = no.offsetHeight;
    const yr = yes.getBoundingClientRect();
    let x;
    let y;
    let guard = 0;
    do {
      x = Math.random() * Math.max(a.width - nw, 0);
      y = Math.random() * Math.max(a.height - nh, 0);
      guard += 1;
    } while (
      guard < 40 &&
      x + a.left < yr.right + 10 &&
      x + a.left + nw > yr.left - 10 &&
      y + a.top < yr.bottom + 10 &&
      y + a.top + nh > yr.top - 10
    );
    no.style.left = `${x}px`;
    no.style.top = `${y}px`;
    const grow = 1 + tries * 0.06;
    yes.style.fontSize = `${1.25 * grow}rem`;
    yes.style.padding = `${14 * grow}px ${36 * grow}px`;
    // a wilting flower for every no
    finalGarden.plant(rand(0.05, 0.95), rand(0.82, 0.92), { kind: "tulip" });
    if (tries === giveUpAt) {
      no.textContent = NO_LINES[giveUpAt];
      no.className = "btn btn--petal is-running";
    }
    lastDodge = Date.now();
  };

  no.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") dodge();
  });
  no.addEventListener("pointerdown", (e) => {
    if (tries < giveUpAt) dodge(e);
  });
  no.addEventListener("click", (e) => {
    if (Date.now() - lastDodge < 450) return;
    if (tries >= giveUpAt) return sayYes();
    dodge(e);
  });

  const sayYes = () => {
    if (answered) return;
    answered = true;
    section.classList.add("is-yes");
    $("[data-final-title]").textContent = "Good. I already planted the whole garden.";
    $("[data-final-lede]").textContent = "You're stuck with me now. Happily, forever, in full bloom.";
    // the whole screen blooms
    for (let i = 0; i < 46; i += 1) {
      finalGarden.plant(rand(0.02, 0.98), rand(0.66, 0.95), { delay: i * 70 });
    }
    setTimeout(
      () =>
        openLetter({
          to: "Deal sealed.",
          body: [
            "You said yes. I have it in writing now. Well, in tapping.",
            "Thank you for choosing me, every day, even on the days I'm a lot.",
            found.size < TOTAL
              ? `P.S. You've found ${found.size} of ${TOTAL} butterflies. There's a secret letter waiting if you go back and find the rest.`
              : "P.S. You found every butterfly, so you already know how much I mean all of this.",
          ],
          sign: `Yours, ${CONFIG.fromName}`,
          close: "Close and smile",
        }),
      3800
    );
  };
  yes.addEventListener("click", sayYes);
})();
