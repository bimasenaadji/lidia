import { togglePasswordVisibility } from "./ui-helpers.js";

const allEyeIcons = document.querySelectorAll(".login__open-eye");

allEyeIcons.forEach((icon) => {
  icon.addEventListener("click", togglePasswordVisibility);
});

document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".animate-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  // 3. Suruh observer untuk mulai mengawasi setiap elemen
  animatedElements.forEach((element) => {
    observer.observe(element);
  });
});
