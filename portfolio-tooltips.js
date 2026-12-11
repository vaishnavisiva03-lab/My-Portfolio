(function () {
  const gap = 14;
  const place = (frame, tip, event) => {
    const rect = frame.getBoundingClientRect();
    let x = event.clientX - rect.left + gap;
    let y = event.clientY - rect.top + gap;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
    const tipRect = tip.getBoundingClientRect();
    if (tipRect.right > window.innerWidth - 8) {
      x = event.clientX - rect.left - tipRect.width - gap;
      tip.style.left = x + "px";
    }
    if (tipRect.bottom > window.innerHeight - 8) {
      y = event.clientY - rect.top - tipRect.height - gap;
      tip.style.top = y + "px";
    }
  };
  document.querySelectorAll("a.file-card").forEach((card) => {
    const tip = card.querySelector(".card-tip");
    if (!tip) return;
    card.addEventListener("pointermove", (event) => place(card, tip, event));
  });
  const frame = document.querySelector(".foot-icons");
  const iconTip = frame && frame.querySelector(".icon-tip");
  if (frame && iconTip) {
    frame.querySelectorAll(".foot-icon").forEach((icon) => {
      const show = (event) => {
        iconTip.textContent = icon.dataset.tip || "";
        place(frame, iconTip, event);
      };
      icon.addEventListener("pointerenter", show);
      icon.addEventListener("pointermove", show);
      icon.addEventListener("focus", () => {
        iconTip.textContent = icon.dataset.tip || "";
        const rect = frame.getBoundingClientRect();
        const iconRect = icon.getBoundingClientRect();
        iconTip.style.left = iconRect.left - rect.left + "px";
        iconTip.style.top = iconRect.top - rect.top - iconTip.offsetHeight - gap + "px";
      });
    });
  }
})();
