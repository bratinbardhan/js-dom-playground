const btn = document.querySelector("[data-theme-toggle]");
if (btn) {
  btn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
  });
}

function qs(selector, root = document) {
  return root.querySelector(selector);
}

function throttle(fn, limit = 200) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => (waiting = false), limit);
  };
}
