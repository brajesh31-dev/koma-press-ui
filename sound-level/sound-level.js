export function mountSoundLevel(panel) {
  const level = panel.querySelector("[type=range]");
  const play = panel.querySelector("[data-play]");
  const mute = panel.querySelector("[data-mute]");
  const value = panel.querySelector("output");
  const status = panel.querySelector("[role=status]");
  let context;
  let oscillator;
  let gain;
  let muted = false;

  function update() {
    const percent = level.valueAsNumber;
    value.value = `${percent}%`;
    level.setAttribute("aria-valuetext", `${percent} percent`);
    mute.setAttribute("aria-pressed", String(muted));
    if (gain) gain.gain.value = muted ? 0 : percent / 100 * 0.075;
    status.textContent = oscillator
      ? (muted ? "Preview muted." : percent ? "Preview playing." : "Preview silent at zero.")
      : "Preview off.";
  }

  function stop() {
    if (oscillator) {
      oscillator.stop();
      oscillator.disconnect();
      gain.disconnect();
      oscillator = undefined;
      gain = undefined;
    }
    play.textContent = "Play preview";
    update();
  }

  play.addEventListener("click", async () => {
    if (oscillator) {
      stop();
      return;
    }
    play.disabled = true;
    try {
      context ??= new AudioContext();
      await context.resume();
      gain = context.createGain();
      oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = 220;
      oscillator.connect(gain).connect(context.destination);
      update();
      oscillator.start();
      play.textContent = "Stop preview";
    } catch {
      if (oscillator) oscillator.disconnect();
      gain?.disconnect();
      oscillator = undefined;
      gain = undefined;
      status.textContent = "Audio preview unavailable.";
    } finally {
      play.disabled = false;
    }
  });
  mute.addEventListener("click", () => {
    muted = !muted;
    update();
  });
  level.addEventListener("input", update);
  window.addEventListener("pagehide", stop);
  update();
}

if (typeof document !== "undefined") document.querySelectorAll("[data-sound]").forEach(mountSoundLevel);
