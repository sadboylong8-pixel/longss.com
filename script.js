// Fade-in effect for CV
window.addEventListener("load", () => {
  document.querySelector(".cv-wrapper").classList.add("show");
});

// Slide-up animation when sections appear
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".slide-up").forEach(el => {
  observer.observe(el);
});
