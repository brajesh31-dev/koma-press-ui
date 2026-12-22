const digits = value => value.replace(/[^0-9]/g, "");

export function formatReference(value) {
  const raw = digits(value);
  return [raw.slice(0, 3), raw.slice(3, 6), raw.slice(6)].filter(Boolean).join("-");
}

export function mountInputMask(form) {
  const field = form.querySelector("[type=tel]");
  const value = form.querySelector("input[name=reference]");
  const status = form.querySelector("[role=status]");
  let validated = false;

  function sync() {
    const raw = digits(field.value);
    const invalid = raw.length !== 10;
    value.value = raw;
    field.setCustomValidity(raw && invalid ? "Enter exactly 10 digits." : "");
    if (invalid && (validated || raw.length > 10)) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    status.textContent = "";
  }

  field.addEventListener("input", () => {
    const left = digits(field.value.slice(0, field.selectionStart)).length;
    const formatted = formatReference(field.value);
    if (formatted !== field.value) {
      field.value = formatted;
      let caret = 0;
      while (caret < formatted.length && digits(formatted.slice(0, caret)).length < left) caret++;
      field.setSelectionRange(caret, caret);
    }
    sync();
  });

  field.addEventListener("beforeinput", event => {
    const { selectionStart: start, selectionEnd: end } = field;
    const backward = event.inputType === "deleteContentBackward";
    if (!event.cancelable || start !== end || (!backward && event.inputType !== "deleteContentForward")) return;
    if (field.value[backward ? start - 1 : start] !== "-") return;
    event.preventDefault();
    field.setRangeText("", backward ? start - 2 : start, backward ? start : start + 2, "start");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });

  field.addEventListener("blur", () => {
    if (field.value) {
      validated = true;
      if (!field.validity.valid) field.setAttribute("aria-invalid", "true");
    }
  });
  field.addEventListener("invalid", () => {
    validated = true;
    field.setAttribute("aria-invalid", "true");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = `Reference ${new FormData(form).get("reference")} accepted.`;
  });
  form.addEventListener("reset", () => {
    validated = false;
    value.value = "";
    field.setCustomValidity("");
    field.removeAttribute("aria-invalid");
    status.textContent = "";
  });
  sync();
}

if (typeof document !== "undefined") document.querySelectorAll("[data-mask]").forEach(mountInputMask);
