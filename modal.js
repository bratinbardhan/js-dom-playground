export function bindModal(triggerSel, modalSel) {
  const trigger = document.querySelector(triggerSel);
  const modal = document.querySelector(modalSel);
  if (!trigger || !modal) return;
  trigger.addEventListener("click", () => modal.classList.toggle("open"));
}
