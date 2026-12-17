const bringSection = document.querySelector(".bring");
const bringCards = bringSection.querySelectorAll(".bring-card");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  bringSection.classList.add("has-scroll-entrance");

  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("has-entered");
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  bringCards.forEach(card => cardObserver.observe(card));
}
