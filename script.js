const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
document.documentElement.classList.add("js");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable ? (window.scrollY / scrollable) * 100 : 0}%`;
}, { passive: true });

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section-heading, .about-grid, .project-card, .skills-grid article").forEach((element) => {
  observer.observe(element);
});

const portrait = document.querySelector(".portrait");
const heroArt = document.querySelector(".hero-art");
if (window.matchMedia("(pointer: fine)").matches) {
  heroArt.addEventListener("mousemove", (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `rotateY(${x * 8}deg) rotateX(${y * -8}deg)`;
  });
  heroArt.addEventListener("mouseleave", () => {
    portrait.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}
