if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const reveals = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("awaiting-reveal");
      reveals.unobserve(target);
    }
  }, { threshold: 0.1 });

  for (const element of document.querySelectorAll("[data-scroll-reveal]")) {
    if (element.getBoundingClientRect().top < window.innerHeight) continue;
    element.classList.add("awaiting-reveal");
    reveals.observe(element);
  }
}
