const topicCards = document.querySelectorAll(".topic-card");
const spotlight = document.getElementById("spotlight");
const spotImg = document.getElementById("spotImg");
const spotCite = document.getElementById("spotCite");
const spotTitle = document.getElementById("spotTitle");
const spotBody = document.getElementById("spotBody");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

topicCards.forEach(card => {
  card.addEventListener("click", () => {
    topicCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    const d = cardsData[Number(card.dataset.idx)];
    spotImg.src = d.img;
    spotImg.alt = d.alt;
    spotCite.textContent = d.cite;
    spotTitle.textContent = d.title;
    spotBody.textContent = d.body;

    const headerOffset = 96;
    const rect = spotlight.getBoundingClientRect();
    const targetTop = rect.top - headerOffset;

    // Slight nudge down (or up if already past it), capped so it never whips across the page
    const delta = targetTop > 0
      ? Math.min(targetTop, 180)
      : Math.max(targetTop, -180);

    if (Math.abs(delta) > 24) {
      window.scrollBy({
        top: delta,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }
  });
});
