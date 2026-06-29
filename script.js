// Loader
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// Theme toggle with persistence
const toggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
}

toggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
});

// Scroll reveal (IntersectionObserver - better than scroll events)
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// Active nav highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (scrollY >= top) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Carousel
const track = document.getElementById("track");
let index = 0;

document.getElementById("next").onclick = () => {
  index = Math.min(index + 1, 2);
  track.style.transform = `translateX(-${index * 270}px)`;
};

document.getElementById("prev").onclick = () => {
  index = Math.max(index - 1, 0);
  track.style.transform = `translateX(-${index * 270}px)`;
};

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  const out = document.getElementById("formMsg");

  if (!name || !email.includes("@") || msg.length < 10) {
    out.textContent = "Invalid input.";
    out.style.color = "red";
    return;
  }

  out.textContent = "Message ready (frontend only).";
  out.style.color = "green";
});

// Parallax effect (minimal, performance-safe)
window.addEventListener("scroll", () => {
  document.querySelector(".hero").style.backgroundPositionY = `${scrollY * 0.3}px`;
});