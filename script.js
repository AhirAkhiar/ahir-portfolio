/* EDIT HERE */
const CV="cv.pdf";      // placed beside index.html
const FORM_URL="https://formspree.io/f/maejkbbl";
const TOOLS=[
 "Python",
 "MATLAB",
 "NumPy",
 "Hugging Face Transformers",
 "Node.js & TypeScript",
 "PostgreSQL",
 "JSModel"
];
const PROJECTS = [
  ["Bangla Hate Speech Detection Using Deep Learning", "Built a Bangla hate speech classifier on about 4,978 labeled samples across five categories. Compared GRU, Attention, BERT, Bi LSTM and HateXplain architectures using TF IDF and word embeddings. Deployed an interactive Gradio app on Hugging Face Spaces.", ["Python", "PyTorch", "Hugging Face Transformers", "Scikit learn", "GRU", "BERT", "Gradio", "Google Colab"]],
  ["Smart City Traffic Prediction System", "Developed a traffic volume prediction system using historical traffic and weather data. Compared Linear Regression, Random Forest, ARIMA, SARIMA and LSTM models using MAE, MSE and RMSE. Deployed an interactive Gradio interface for exploring predictions by time and weather conditions.", ["Python", "Pandas", "NumPy", "Scikit learn", "Statsmodels", "TensorFlow", "Keras", "Gradio", "Google Colab"]],
  ["HR Nexus AI", "Agentic AI powered Human Resource Management Platform built with FastAPI, Next.js, Supabase PostgreSQL, ChromaDB RAG and LangGraph multi agent orchestration. Features backend RBAC with Argon2 authentication and audit logging, routing across six specialist agents with Gemini, OpenAI compatible API or local Ollama support.", ["FastAPI", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "LangGraph", "ChromaDB", "RAG"]]];
const RESEARCH = [
  ["Summer 2025", "Saline Bottle Fill Level Detection", "Directed research at North South University. Curated and annotated 5,480 real world hospital saline bottle images across five fill level classes, analyzed dataset distribution to identify class imbalance and prepared structured data for deep learning based monitoring systems.", ["Computer vision", "Object Detection", "Roboflow", "Image Annotation", "Dataset Preparation"]]];
const TIMELINE = [
  ["Fall'26", "BSc in Computer Science and Engineering", "North South University. Graduated in Fall'26."],
  ["Summer 2025", "Directed Research in Computer Vision", "Saline Bottle Fill Level Detection at North South University. Curated and annotated 5,480 images across five fill level classes."],
  ["Certs", "Certifications", "Introduction to Generative AI and Google Analytics Certification."],
  ["2020", "Higher Secondary Certificate", "BAF Shaheen College."]];

const el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e };
const tags = (box, list) => list.forEach(t => box.append(el("i", t)));
const row = (box, left, title, text, list) => { const a = el("article", "", "item"), d = el("div"); d.append(el("h3", title), el("p", text)); if (list) { const g = el("div", "", "tags"); tags(g, list); d.append(g) } a.append(el("span", left), d); document.getElementById(box).append(a) };
PROJECTS.forEach((p, i) => row("plist", "0" + (i + 1), ...p));
TIMELINE.forEach(t => row("tlist", ...t));
RESEARCH.forEach(r => row("rlist", ...r));
tags(document.getElementById("tools"), TOOLS);
const skills = ["Machine Learning", "Natural Language Processing (NLP)", "Large Language Models (LLMs)", "Generative AI", "Data Analysis & Visualization", "Model Training & Evaluation", "AI Model Deployment", "API Development", "Full Stack Development", ...TOOLS];
document.querySelectorAll(".track").forEach((track, n) => {
  const list = n ? [...skills].reverse() : skills;
  for (let copy = 0; copy < 2; copy++)list.forEach(t => { const e = el("span", t); if (copy) e.setAttribute("aria-hidden", "true"); track.append(e) })
});
const note = document.getElementById("note"), cv = document.getElementById("cv");
if (CV) { cv.href = CV; cv.download = "Ahir_Akhiar_CV.pdf" } else cv.onclick = e => { e.preventDefault(); cv.textContent = "CV coming soon" };
if (FORM_URL) document.getElementById("send").textContent = "Send message";
document.getElementById("form").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target;
  try {
    if (FORM_URL) { const r = await fetch(FORM_URL, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } }); if (!r.ok) throw 0; f.reset(); note.textContent = "Message sent." }
    else { await navigator.clipboard.writeText(`Name: ${f.n ? f.n.value : document.getElementById("n").value}\nEmail: ${document.getElementById("em").value}\n\n${document.getElementById("m").value}`); note.textContent = "Copied. Paste it into a LinkedIn message to me." }
  }
  catch { note.textContent = FORM_URL ? "The message did not send. Please try LinkedIn." : "Copying failed. Select your message and copy it by hand." }
});

const spot = document.querySelector(".spot"), dot = document.querySelector(".dot"), ring = document.querySelector(".ring");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let mx = 0, my = 0, rx = 0, ry = 0;
addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return; mx = e.clientX; my = e.clientY;
  document.documentElement.classList.add("custom"); dot.style.transform = `translate(${mx}px,${my}px)`;
  spot.style.transform = `translate3d(${mx}px,${my}px,0)`; spot.style.opacity = 1;
  ring.classList.toggle("hot", !!e.target.closest("a,button,input,textarea,.item"))
});
addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; const p = el("i", "", "ping"); p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px"; document.body.append(p); setTimeout(() => p.remove(), 600) });
document.addEventListener("mouseleave", () => document.documentElement.classList.remove("custom"));
(function loop() { rx += (mx - rx) * (still ? 1 : .2); ry += (my - ry) * (still ? 1 : .2); ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop) })();

if (!still) {
  const layers = [...document.querySelectorAll("[data-speed]")], drift = [...document.querySelectorAll("[data-drift]")];
  const hero = [["h1", .36], [".lead", .5], [".sub", .54], [".tagline", .58], [".hero .row", .64]].map(([q, v]) => [document.querySelector(q.startsWith(".hero") ? q : ".hero " + q), v]);
  const water = document.querySelector(".water span"), foot = document.querySelector("footer");
  let waiting = false, h = 0, max = 1, tops = [], rooms = [], footTop = 0, footH = 0;
  const measure = () => {
    h = innerHeight; max = Math.max(1, document.documentElement.scrollHeight - h);
    tops = drift.map(e => e.parentElement.getBoundingClientRect().top + scrollY);
    rooms = layers.map(l => (l.offsetHeight - h * 1.1) * Math.min(1, -l.dataset.speed * 3));
    footTop = foot.getBoundingClientRect().top + scrollY; footH = foot.offsetHeight; ask()
  };
  const move = () => {
    waiting = false; const y = scrollY;
    layers.forEach((l, i) => l.style.translate = `0 ${-Math.min(1, y / max) * rooms[i]}px`);
    if (y < h) hero.forEach(([e, v]) => e.style.translate = `0 ${y * v * .5}px`);
    drift.forEach((e, i) => { const t = tops[i] - y; if (t < h * 1.5 && t > -h * 1.5) e.style.translate = `0 ${(t - h / 2) * e.dataset.drift}px` });
    const seenFoot = Math.min(1, Math.max(0, (y + h - footTop) / footH)); water.style.translate = `0 ${(1 - seenFoot) * 60}%`
  };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(move) } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", measure); new ResizeObserver(measure).observe(document.body); measure();
}

/* header follows the section on screen */
const menu = document.querySelector(".bar nav div"), links = [...menu.querySelectorAll("a")], header = document.querySelector(".bar nav");
const pill = document.createElement("i"); pill.className = "pill"; pill.setAttribute("aria-hidden", "true"); menu.prepend(pill);
const zones = [...document.querySelectorAll("header[id],section[id]")];
const tints = { home: "#ffffff0d", about: "#1b2a5c3d", projects: "#66101f45", research: "#1d235040", skills: "#3b145a45", timeline: "#0d424845", contact: "#66101f45" };
let current = "", queued = false;
const sync = (force) => {
  queued = false;
  let id = zones[0].id; zones.forEach(z => { if (z.getBoundingClientRect().top < innerHeight * .4) id = z.id });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) id = "contact";
  if (id === current && force !== true) return; current = id;
  header.style.setProperty("--tint", tints[id]);
  const hash = "#" + (id === "research" ? "projects" : id);
  links.forEach(a => {
    if (a.hash !== hash) return a.removeAttribute("aria-current"); a.setAttribute("aria-current", "true");
    pill.style.width = a.offsetWidth + "px"; pill.style.height = a.offsetHeight + "px"; pill.style.translate = `${a.offsetLeft}px ${a.offsetTop}px`;
    menu.scrollTo({ left: a.offsetLeft - (menu.clientWidth - a.offsetWidth) / 2, behavior: "smooth" })
  })
};
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(sync) } }, { passive: true });
addEventListener("resize", () => sync(true)); document.fonts.ready.then(() => sync(true)); sync(true);

/* layered parallax inside each section (wider screens) */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const spec = [["section .label", .14], ["section h2", .09], [".about>div:first-child", .04], [".about>.facts", -.07], ["#plist", -.04], ["#rlist", -.04], ["#skills .cards", -.05], ["#tlist", -.04], ["#contact .two>div", .05], ["#contact form", -.06]];
  const items = spec.flatMap(([q, k]) => [...document.querySelectorAll(q)].map(e => ({ e, k, mid: 0 })));
  const net = document.querySelector(".net"), status = document.querySelector(".status");
  let busy = false;
  const paint = () => {
    busy = false; const y = scrollY, h = innerHeight, wide = innerWidth > 760;
    items.forEach(o => { const d = o.mid - y - h / 2; o.e.style.translate = wide ? `0 ${Math.max(-48, Math.min(48, d * o.k))}px` : "" });
    document.querySelectorAll(".hero h1,.hero .lead,.hero .sub,.hero .tagline,.hero .row").forEach(e => e.style.opacity = Math.max(0, 1 - y / (h * .6)));
    if (y < h) { net.style.translate = `-50% ${y * .45}px`; status.style.translate = `0 ${-y * .18}px`; status.style.opacity = Math.max(0, 1 - y / (h * .45)) }
  };
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(paint) } };
  const measure = () => { items.forEach(o => { let t = 0, n = o.e; while (n) { t += n.offsetTop; n = n.offsetParent } o.mid = t + Math.min(o.e.offsetHeight, innerHeight) / 2 }); ask() };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", measure); new ResizeObserver(measure).observe(document.body); measure();
}

const bar = document.querySelector(".progress");
const progress = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})` };
addEventListener("scroll", progress, { passive: true }); addEventListener("resize", progress); progress();

/* neural network */
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.querySelector(".net"), g = cv.getContext("2d");
  let W = 0, H = 0, nodes = [], px = -999, py = -999, seen = true;
  const draw = () => {
    g.clearRect(0, 0, W, H);
    nodes.forEach(n => {
      if (!calm) { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1 }
      n.lit = Math.max(0, 1 - Math.hypot(n.x - px, n.y - py) / 190)
    });
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d > 140) continue;
        const k = (1 - d / 140), lit = Math.max(a.lit, b.lit); g.strokeStyle = `rgba(208,85,108,${k * (.08 + lit * .32)})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke()
      }
      g.fillStyle = `rgba(236,190,200,${.16 + a.lit * .5})`; g.beginPath(); g.arc(a.x, a.y, 1.6 + a.lit * 2, 0, 7); g.fill()
    }
  };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    nodes = Array.from({ length: Math.min(90, Math.round(W * H / 11000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, lit: 0 })); draw()
  };
  size(); addEventListener("resize", size);
  addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top });
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(cv);
  if (!calm) (function tick() { if (seen) draw(); requestAnimationFrame(tick) })();

})();
