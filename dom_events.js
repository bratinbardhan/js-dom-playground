document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((c) => c.addEventListener("click", () => c.classList.toggle("selected")));
});

function qs(selector, root = document) {
  return root.querySelector(selector);
}
