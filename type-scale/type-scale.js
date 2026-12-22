export function mountTypeScale(form, proof) {
  const range = form.elements.namedItem("size");
  const output = form.querySelector("[data-size]");
  function update() {
    const percent = range.valueAsNumber;
    range.setAttribute("aria-valuetext", `${percent} percent`);
    output.value = `${percent}%`;
    proof.style.setProperty("--proof-scale", percent / 100);
  }
  range.addEventListener("input", update);
  form.addEventListener("reset", () => {
    // Read the range after the browser completes the native reset.
    setTimeout(update, 0);
  });
  update();
}
if (typeof document !== "undefined") {
  const form = document.querySelector("[data-scale]");
  const proof = document.querySelector("[data-proof]");
  if (form && proof) mountTypeScale(form, proof);
}
