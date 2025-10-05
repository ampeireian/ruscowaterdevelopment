// Loader: hide after window load
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = 0;
  loader.style.pointerEvents = "none";
  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = anchor.getAttribute("href");
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Reveal sections when in viewport
const sections = document.querySelectorAll(".section");
const observerOptions = {
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach((section) => {
  section.classList.add("hidden"); // optional: add initial hidden style
  revealObserver.observe(section);
});