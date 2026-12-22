export function mountChannelPreferences(form) {
  const checkboxes = [...form.querySelectorAll("input[type=checkbox][name]")];
  const status = form.querySelector("[role=status]");
  function update() {
    const count = checkboxes.filter(checkbox => checkbox.checked).length;
    status.textContent = `${count} of ${checkboxes.length} channels selected.`;
  }
  form.addEventListener("change", update);
  form.addEventListener("reset", () => setTimeout(update, 0));
  update();
}

if (typeof document !== "undefined") document.querySelectorAll("[data-channels]").forEach(mountChannelPreferences);
