document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((c) => c.addEventListener("click", () => c.classList.toggle("selected")));
});
