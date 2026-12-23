const cursor = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const roles = ["Digital Marketer", "SEO Specialist", "WordPress Creator", "Performance Marketer"];
let roleIndex = 0, charIndex = 0, deleting = false;
const typing = document.getElementById("typing");

function typeRole() {
  const role = roles[roleIndex];
  typing.textContent = deleting ? role.slice(0, charIndex--) : role.slice(0, charIndex++);
  let delay = deleting ? 55 : 95;

  if (!deleting && charIndex > role.length) {
    deleting = true;
    delay = 1200;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    delay = 300;
  }
  setTimeout(typeRole, delay);
}
typeRole();

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  particles = Array.from({length: Math.min(90, Math.floor(innerWidth / 14))}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .3,
    vx: (Math.random() - .5) * .25,
    vy: (Math.random() - .5) * .25,
    a: Math.random() * .65 + .15
  }));
}
resizeCanvas();
addEventListener("resize", resizeCanvas);

function drawParticles() {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(255,105,35,${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

const sections = [...document.querySelectorAll("main section")];
const navLinks = [...document.querySelectorAll(".nav nav a")];

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px", threshold:0});

sections.forEach(s => activeObserver.observe(s));
