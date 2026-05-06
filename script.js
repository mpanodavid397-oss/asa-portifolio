// Dark Mode Toggle
const toggle = document.getElementById("darkModeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Simple animation on scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = window.scrollY;
    if (top > sec.offsetTop - 400) {
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
});