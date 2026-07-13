const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll(".reveal");
const dayButtons = document.querySelectorAll(".days button:not(.muted)");

const updateHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px",
  },
);

revealItems.forEach((item) => observer.observe(item));

dayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    dayButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
  });
});
