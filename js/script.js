// Portfolio interactivity: mobile navigation, theme, reveals, and contact form validation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// Open/close the mobile menu.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Theme switch. The preference is saved in this browser.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
});

// Simple typing animation for the hero introduction.
const typingText = document.getElementById("typingText");
const phrases = ["a BCA student.", "a curious learner.", "a future developer."];
let phraseIndex = 0;
let letterIndex = phrases[0].length;
let deleting = true;
function typePhrase() {
  const current = phrases[phraseIndex];
  typingText.textContent = current.slice(0, letterIndex);
  if (deleting) {
    letterIndex--;
    if (letterIndex < 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      letterIndex = 0;
    }
  } else {
    letterIndex++;
    if (letterIndex > phrases[phraseIndex].length) {
      deleting = true;
      setTimeout(typePhrase, 1100);
      return;
    }
  }
  setTimeout(typePhrase, deleting ? 55 : 90);
}
setTimeout(typePhrase, 1300);

// Reveal content as it enters the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => navObserver.observe(section));

// Back-to-top button and footer year.
window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 450));
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

// Validate contact form. A static website cannot send the message by itself.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const note = document.getElementById("formNote");
  if (!form.checkValidity()) {
    form.reportValidity();
    note.textContent = "Please fill in all fields with valid information.";
    return;
  }
  note.textContent = "Looks good! This demo form validates your message but does not send it. Add a backend or form service to receive messages.";
  note.style.color = "var(--accent)";
});

// Certificate placeholder links show a reminder rather than navigating to a broken page.
document.querySelectorAll(".certificate-link").forEach(link => {
  link.addEventListener("click", event => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your real certificate URL.");
    }
  });
});
