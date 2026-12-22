export const BYTE_LIMIT = 24;
const encoder = new TextEncoder();
export const countBytes = value => encoder.encode(value).length;

export function mountInkTextLimit(form) {
  const field = form.elements.namedItem("label");
  const counter = form.querySelector("#byte-count");
  const result = form.querySelector("[data-result]");
  function update() {
    const bytes = countBytes(field.value);
    const over = bytes > BYTE_LIMIT;
    counter.textContent = over
      ? `${bytes} / ${BYTE_LIMIT} bytes · ${bytes - BYTE_LIMIT} over`
      : `${bytes} / ${BYTE_LIMIT} bytes`;
    counter.toggleAttribute("data-over", over);
    field.setCustomValidity(over ? `Use at most ${BYTE_LIMIT} UTF-8 bytes.` : "");
    if (over) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    result.textContent = "";
  }
  field.addEventListener("input", update);
  field.addEventListener("invalid", () => field.setAttribute("aria-invalid", "true"));
  form.querySelector("[data-clear]").addEventListener("click", () => {
    field.value = "";
    update();
    field.focus();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    update();
    if (!form.reportValidity()) return;
    const label = new FormData(form).get("label");
    result.textContent = `Export label set to “${label}”.`;
  });
  update();
}
if (typeof document !== "undefined") document.querySelectorAll("[data-ink]").forEach(mountInkTextLimit);
