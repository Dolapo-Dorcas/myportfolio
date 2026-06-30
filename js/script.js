// Mobile menu toggle
const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector("#navbar");

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });
}

// Close mobile menu when a link is clicked
document.querySelectorAll("#navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

// Sticky navbar effect
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (header) {
    header.classList.toggle("sticky", window.scrollY > 50);
  }
});

// Typing effect
const typingText = document.querySelector("#typing-text");

const titles = [
  "Data Analyst",
  "AI Trainer",
  "Workflow Automation Enthusiast",
  "Computer Science Graduate"
];

let titleIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (!typingText) return;

  if (charIndex < titles[titleIndex].length) {
    typingText.textContent += titles[titleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.textContent = titles[titleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 60);
  } else {
    titleIndex = (titleIndex + 1) % titles.length;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();

// Smooth scroll
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Dark / light mode
const themeBtn = document.querySelector("#theme-btn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      themeBtn.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      themeBtn.textContent = "🌙";
    }
  });
}

window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeBtn) themeBtn.textContent = "☀️";
  }
});

// Reveal animation on scroll
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector("#navbar");
const themeBtn = document.querySelector("#theme-btn");
const typingText = document.querySelector("#typing-text");
const backToTopBtn = document.querySelector("#back-to-top");
const year = document.querySelector("#year");
const revealElements = document.querySelectorAll(".reveal");
const form = document.querySelector("form");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Mobile menu
if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuBtn.textContent = navbar.classList.contains("active") ? "✕" : "☰";
  });
}

document.querySelectorAll("#navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    if (menuBtn) menuBtn.textContent = "☰";
  });
});

// Typing effect
const titles = [
  "Data Analyst",
  "AI Evaluator",
  "Workflow Automation Enthusiast",
  "Computer Science Graduate",
  "Business Technology Problem Solver"
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentTitle = titles[titleIndex];

  if (!isDeleting) {
    typingText.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentTitle.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typingText.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();

// Reveal on scroll
function revealOnScroll() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Sticky header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (header) {
    header.classList.toggle("sticky", window.scrollY > 80);
  }
});

// Back to top
if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("show", window.scrollY > 400);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Dark mode toggle
if (themeBtn) {
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("portfolio-theme", "dark");
      themeBtn.textContent = "☀️";
    } else {
      localStorage.setItem("portfolio-theme", "light");
      themeBtn.textContent = "🌙";
    }
  });
}

// Contact form demo validation
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields before sending.");
      return;
    }

    alert("Thank you! Your message section is working. Later we can connect it to email.");
    form.reset();
  });
}

// Profile image floating effect
const heroImage = document.querySelector(".hero-image");

if (heroImage) {
  heroImage.addEventListener("mousemove", (e) => {
    const rect = heroImage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    heroImage.style.transform = `translate(${(x - rect.width / 2) / 35}px, ${(y - rect.height / 2) / 35}px)`;
  });

  heroImage.addEventListener("mouseleave", () => {
    heroImage.style.transform = "translate(0, 0)";
  });
}