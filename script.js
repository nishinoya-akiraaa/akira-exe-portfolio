const phrases = ["exploring Linux and systems.", "building small things that work.", "learning how the layers fit together."];
const typed = document.getElementById("typed");
let phraseIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typed.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) { charIndex++; setTimeout(typeLoop, 65); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1450); }
  else if (charIndex > 0) { charIndex--; setTimeout(typeLoop, 28); }
  else { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeLoop, 350); }
}
typeLoop();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(link =>
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));

// Lightweight starfield canvas. Respects reduced-motion preferences.
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [], width = 0, height = 0, frame = 0;
function resize() {
  width = canvas.width = window.innerWidth * devicePixelRatio;
  height = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  stars = Array.from({length: Math.min(110, Math.floor(window.innerWidth / 10))}, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.3 + .2, a: Math.random() * .55 + .15,
    speed: Math.random() * .18 + .035
  }));
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  for (const s of stars) {
    s.y += s.speed * devicePixelRatio;
    if (s.y > height) { s.y = 0; s.x = Math.random() * width; }
    ctx.globalAlpha = s.a;
    ctx.fillStyle = "#b9d9e8";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(draw);
}
window.addEventListener("resize", resize);
resize(); draw();


// Subtle vertical binary streams, kept low-contrast so content stays readable.
const binaryCanvas = document.getElementById("binaryRain");
const binaryCtx = binaryCanvas.getContext("2d");
let binaryWidth = 0, binaryHeight = 0, binaryDrops = [];
function resizeBinary() {
  binaryWidth = binaryCanvas.width = window.innerWidth * devicePixelRatio;
  binaryHeight = binaryCanvas.height = window.innerHeight * devicePixelRatio;
  binaryCanvas.style.width = window.innerWidth + "px";
  binaryCanvas.style.height = window.innerHeight + "px";
  const columns = Math.ceil(window.innerWidth / 22);
  binaryDrops = Array.from({length: columns}, () => Math.random() * binaryHeight / 14);
}
function drawBinary() {
  binaryCtx.clearRect(0, 0, binaryWidth, binaryHeight);
  binaryCtx.font = `${11 * devicePixelRatio}px IBM Plex Mono, monospace`;
  for (let i = 0; i < binaryDrops.length; i++) {
    const bit = Math.random() > .5 ? "1" : "0";
    binaryCtx.fillStyle = Math.random() > .94 ? "rgba(116,224,163,.72)" : "rgba(92,151,181,.42)";
    binaryCtx.fillText(bit, i * 22 * devicePixelRatio, binaryDrops[i] * 14 * devicePixelRatio);
    if (binaryDrops[i] * 14 * devicePixelRatio > binaryHeight && Math.random() > .975) binaryDrops[i] = 0;
    binaryDrops[i] += .12;
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(() => requestAnimationFrame(drawBinary), 95);
}
window.addEventListener("resize", resizeBinary);
resizeBinary(); drawBinary();
