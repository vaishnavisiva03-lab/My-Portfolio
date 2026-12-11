const brandFilters = document.querySelector(".brand-tabs");
const brandProjects = document.getElementById("brand-projects");
const filterButtons = [...brandFilters.querySelectorAll("button[data-filter]")];
const projects = [...brandProjects.children].map(card => ({
  card,
  category: card.querySelector(".brand-tag").textContent.trim().toLowerCase(),
}));

brandFilters.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  const filter = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  projects.forEach(({ card, category }) => {
    card.hidden = filter !== "all" && category !== filter;
  });
  brandProjects.scrollTo({ left: 0, behavior: "instant" });
});
