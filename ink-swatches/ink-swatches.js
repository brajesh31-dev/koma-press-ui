export function mountInkSwatches(form) {
  const sample = form.querySelector("[data-sample]");
  const status = form.querySelector("[role=status]");

  function update() {
    const selected = form.querySelector("input:checked:not(:disabled)");
    if (selected) sample.style.setProperty("--swatch", selected.value);
    else sample.style.removeProperty("--swatch");
    sample.toggleAttribute("data-filled", Boolean(selected));
    status.textContent = selected ? `${selected.dataset.name} · ${selected.value}` : "No ink selected.";
  }

  form.addEventListener("change", update);
  form.querySelector("[data-clear]").addEventListener("click", () => {
    const selected = form.querySelector("input:checked");
    if (selected) selected.checked = false;
    update();
  });
  form.addEventListener("reset", () => setTimeout(update, 0));
  update();
}

if (typeof document !== "undefined") document.querySelectorAll("[data-swatches]").forEach(mountInkSwatches);
