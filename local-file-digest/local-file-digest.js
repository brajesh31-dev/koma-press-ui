export async function digestFile(file) {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function mountLocalFileDigest(form) {
  const input = form.elements.namedItem("file");
  const status = form.querySelector("[role=status]");
  const result = form.querySelector("[data-result]");
  const name = form.querySelector("[data-name]");
  const size = form.querySelector("[data-size]");
  const hash = form.querySelector("[data-hash]");
  let revision = 0;

  form.addEventListener("reset", () => {
    revision++;
    result.hidden = true;
    name.textContent = "";
    size.textContent = "";
    hash.textContent = "";
    status.textContent = "No file selected.";
  });

  input.addEventListener("cancel", () => {
    if (!input.files.length) status.textContent = "No file selected.";
  });

  input.addEventListener("change", async () => {
    const current = ++revision;
    const file = input.files[0];
    hash.textContent = "";
    result.hidden = !file;
    if (!file) {
      status.textContent = "No file selected.";
      return;
    }
    name.textContent = file.name;
    size.textContent = `${file.size} ${file.size === 1 ? "byte" : "bytes"}`;
    status.textContent = "Computing SHA-256…";
    try {
      const digest = await digestFile(file);
      if (current !== revision) return;
      hash.textContent = digest;
      status.textContent = "SHA-256 ready.";
    } catch {
      if (current !== revision) return;
      status.textContent = "Could not compute SHA-256 for this file.";
    }
  });
}

if (typeof document !== "undefined") document.querySelectorAll("[data-digest]").forEach(mountLocalFileDigest);
