const interlude = document.querySelector(".brand-interlude");
const stage = interlude.querySelector(".brand-interlude-stage");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
let pendingFrame = 0;
let lastScrollY = window.scrollY;

function updateReveal() {
  pendingFrame = 0;
  if (!motion.matches) return;

  const scrollY = window.scrollY;
  const delta = scrollY - lastScrollY;
  lastScrollY = scrollY;
  let bounds = interlude.getBoundingClientRect();

  if (interlude.classList.contains("is-returning")) {
    if (delta <= 0 || bounds.top + delta < 0) return;
    interlude.classList.remove("is-returning");
    bounds = interlude.getBoundingClientRect();
  } else if (delta < 0 && bounds.top < 0) {
    interlude.classList.add("is-returning");
    // Keep the gallery in place when returning from below the interlude.
    const removedHeight = bounds.height - interlude.offsetHeight;
    window.scrollTo({
      top: scrollY - Math.min(removedHeight, -bounds.top),
      behavior: "instant",
    });
    lastScrollY = window.scrollY;
    return;
  }

  const travel = Math.max(1, bounds.height - stage.offsetHeight);
  const progress = Math.min(1, Math.max(0, -bounds.top / travel));
  const lift = Math.min(1, progress / 0.78);
  const reveal = Math.min(1, Math.max(0, (progress - 0.18) / 0.62));
  const easedLift = lift * lift * (3 - 2 * lift);
  const easedReveal = reveal * reveal * (3 - 2 * reveal);

  stage.style.setProperty("--wait-offset", `${-0.9 * easedLift}em`);
  stage.style.setProperty("--wait-scale", 1 - 0.62 * easedLift);
  stage.style.setProperty("--more-opacity", easedReveal);
  stage.style.setProperty("--more-offset", `${0.4 * (1 - easedReveal)}em`);
}

function scheduleReveal() {
  if (motion.matches && !pendingFrame) {
    pendingFrame = requestAnimationFrame(updateReveal);
  }
}

function syncMotionPreference() {
  lastScrollY = window.scrollY;
  interlude.classList.remove("is-returning");
  interlude.classList.toggle("is-scroll-driven", motion.matches);
  scheduleReveal();
}

window.addEventListener("scroll", scheduleReveal, { passive: true });
window.addEventListener("resize", scheduleReveal);
motion.addEventListener("change", syncMotionPreference);
syncMotionPreference();

if (location.hash === "#brand") {
  if (motion.matches) interlude.classList.add("is-returning");
  document.getElementById("brand").scrollIntoView({ behavior: "instant" });
  lastScrollY = window.scrollY;
}
