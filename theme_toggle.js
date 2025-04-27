const btn = document.querySelector("[data-theme-toggle]");
if (btn) {
  btn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
  });
}
