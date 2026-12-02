const themeButton = document.querySelector("#theme-toggle");
const year = document.querySelector("#year");
const storedTheme = localStorage.getItem("theme");

if (storedTheme === "dark") {
  document.body.classList.add("dark");
  themeButton.setAttribute("aria-pressed", "true");
}

themeButton.addEventListener("click", () => {
  const darkModeEnabled = document.body.classList.toggle("dark");
  themeButton.setAttribute("aria-pressed", String(darkModeEnabled));
  localStorage.setItem("theme", darkModeEnabled ? "dark" : "light");
});

year.textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
