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
