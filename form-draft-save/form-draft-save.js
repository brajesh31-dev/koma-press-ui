export const DRAFT_KEY = "koma-press:form-draft-save:v1";

export function mountFormDraftSave(form) {
  const { heading, notes, remember } = form.elements;
  const status = form.querySelector("[role=status]");

  function save(message, includeFields = true) {
    try {
      if (remember.checked) {
        const draft = includeFields ? { heading: heading.value, notes: notes.value } : {};
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } else {
        localStorage.removeItem(DRAFT_KEY);
      }
      status.textContent = message;
    } catch {
      status.textContent = "Browser storage is unavailable. Keep editing on this page.";
    }
  }

  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved !== null) {
      const draft = JSON.parse(saved);
      if (draft && typeof draft === "object" && !Array.isArray(draft)) {
        remember.checked = true;
        if (typeof draft.heading === "string") heading.value = draft.heading;
        if (typeof draft.notes === "string") notes.value = draft.notes;
        status.textContent = "Draft restored from this browser.";
      }
    }
  } catch {
    status.textContent = "Could not restore a draft. Keep editing on this page.";
  }

  function saveEdit() {
    if (remember.checked) save("Draft saved on this browser.");
  }
  heading.addEventListener("input", saveEdit);
  notes.addEventListener("input", saveEdit);
  remember.addEventListener("change", () => {
    save(remember.checked ? "Draft saved on this browser." : "Draft saving off. Stored copy removed.");
  });
  form.querySelector("[data-clear]").addEventListener("click", () => {
    heading.value = "";
    notes.value = "";
    save("Draft cleared.", false);
    heading.focus();
  });
  form.addEventListener("submit", event => event.preventDefault());
}

if (typeof document !== "undefined") document.querySelectorAll("[data-draft]").forEach(mountFormDraftSave);
