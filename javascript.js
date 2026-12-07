// ===== Navbar: efek scroll + menu mobile =====
const navbar = document.getElementById("navbar");
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
    menu.classList.toggle("open", open);
    navbar.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
window.addEventListener("resize", () => { if (window.innerWidth > 991) setMenu(false); });

// ===== Menu aktif sesuai section =====
const links = [...menu.querySelectorAll("a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => s && observer.observe(s));

// ===== Slider galeri =====
const slides = document.querySelectorAll(".slide");
const dotsWrap = document.querySelector(".dots");
const slider = document.querySelector(".slider");
let current = 0;
let timer;

slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Photo " + (i + 1));
    dot.addEventListener("click", () => { show(i); restart(); });
    dotsWrap.appendChild(dot);
});
const dots = dotsWrap.querySelectorAll("button");

function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
}
function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 5000);
}

document.querySelector(".prev").addEventListener("click", () => { show(current - 1); restart(); });
document.querySelector(".next").addEventListener("click", () => { show(current + 1); restart(); });
slider.addEventListener("mouseenter", () => clearInterval(timer));
slider.addEventListener("mouseleave", restart);
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { show(current - 1); restart(); }
    if (e.key === "ArrowRight") { show(current + 1); restart(); }
});

show(0);
restart();

// ===== Dark mode =====
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");
const themeLabel = themeBtn.querySelector(".theme-label");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeLabel.textContent = dark ? "Light mode" : "Dark mode";
}

applyTheme(root.getAttribute("data-theme") || "light");

themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
});