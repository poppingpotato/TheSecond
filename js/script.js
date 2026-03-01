// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);
reveals.forEach((el) => observer.observe(el));

// Skill bar animation
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target
          .querySelectorAll(".skill-fill")
          .forEach((bar) => bar.classList.add("animate"));
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 },
);
document
  .querySelectorAll(".skills-grid")
  .forEach((el) => skillObserver.observe(el));

// Active nav link highlight on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120)
      current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.style.color =
      link.getAttribute("href") === `#${current}` ? "var(--text)" : "";
  });
});

// Contact form feedback
const form = document.querySelector("form");
const btn = form.querySelector('button[type="submit"]');
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.querySelector("#name").value.trim();
  const email = form.querySelector("#email").value.trim();
  const message = form.querySelector("#message").value.trim();
  if (!name || !email || !message) {
    btn.textContent = "Please fill all fields";
    btn.style.background = "#b07070";
    setTimeout(() => {
      btn.textContent = "Send Message →";
      btn.style.background = "";
    }, 2500);
    return;
  }
  btn.textContent = "Message Sent ✓";
  btn.style.background = "#6a9e7a";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Send Message →";
    btn.style.background = "";
    btn.disabled = false;
    form.reset();
  }, 3000);
});

// Smooth hover tilt on project cards
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});
