const timeline = document.querySelector(".experience-timeline");
const map = timeline.querySelector(".experience-map");
const base = map.querySelector(".experience-base");
const progress = map.querySelector(".experience-progress");
const marker = map.querySelector(".experience-marker");
const nodes = [...timeline.querySelectorAll(".experience-node")];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let points;
let length;
let frame;

function updateProgress() {
  frame = undefined;
  if (!length) return;
  const start = points[0].y;
  const finish = points.at(-1).y;
  const position = innerHeight * 0.55 - timeline.getBoundingClientRect().top;
  const fraction = Math.max(0, Math.min(1, (position - start) / (finish - start)));
  const distance = motion.matches ? length : fraction * length;
  progress.style.strokeDasharray = `${distance} ${length}`;
  const point = progress.getPointAtLength(distance);
  marker.setAttribute("cx", point.x);
  marker.setAttribute("cy", point.y);
  nodes.forEach((node, index) => {
    node.classList.toggle("is-reached", point.y >= points[index].y - 2);
  });
}

function drawTimeline() {
  const box = timeline.getBoundingClientRect();
  map.setAttribute("width", box.width);
  map.setAttribute("height", box.height);
  points = nodes.map(node => {
    const rect = node.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2 - box.left,
      y: rect.top + rect.height / 2 - box.top,
    };
  });

  let path = `M${points[0].x} ${points[0].y}`;
  const curve = nodes[0].parentElement.offsetWidth * 0.34;
  points.slice(1).forEach((to, index) => {
    const from = points[index];
    const bend = index % 2 ? -curve : curve;
    const rise = (to.y - from.y) * 0.42;
    path += ` C${from.x + bend} ${from.y + rise} ${to.x + bend} ${to.y - rise} ${to.x} ${to.y}`;
  });
  base.setAttribute("d", path);
  progress.setAttribute("d", path);
  length = progress.getTotalLength();
  scheduleProgress();
}

function scheduleProgress() {
  if (frame === undefined) frame = requestAnimationFrame(updateProgress);
}

new ResizeObserver(drawTimeline).observe(timeline);
window.addEventListener("scroll", scheduleProgress, { passive: true });
motion.addEventListener("change", scheduleProgress);
drawTimeline();

const bringSection = document.querySelector(".bring");
const bringCards = bringSection.querySelectorAll(".bring-card");

if (!motion.matches && "IntersectionObserver" in window) {
  bringSection.classList.add("has-scroll-entrance");

  const sectionObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    bringSection.classList.add("has-entered");
    sectionObserver.disconnect();
  }, { threshold: 0.18 });
  sectionObserver.observe(bringSection);

  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("has-entered");
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  bringCards.forEach(card => cardObserver.observe(card));
}
