const exitTargetKey = "pointblank-exit-target";

if (document.referrer) {
  const referrerUrl = new URL(document.referrer);
  if (referrerUrl.origin !== window.location.origin) {
    sessionStorage.setItem(exitTargetKey, document.referrer);
  }
}

document.querySelector("[data-tune-out]")?.addEventListener("click", (event) => {
  event.preventDefault();
  const exitTarget = sessionStorage.getItem(exitTargetKey) ?? "https://www.google.com/";
  sessionStorage.removeItem(exitTargetKey);
  window.location.assign(exitTarget);
});

document.querySelectorAll(".media-slot").forEach((slot) => {
  const player = slot.querySelector("[data-media-src]");
  const source = player?.dataset.mediaSrc?.trim();

  if (!player || !source) {
    return;
  }

  player.src = source;
  player.hidden = false;
  slot.querySelector("[data-media-placeholder]")?.setAttribute("hidden", "");
});
