document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".t-track");
  const prev = document.querySelector(".t-arrow--prev");
  const next = document.querySelector(".t-arrow--next");
  if (!track || !prev || !next) return;

  const scrollByCard = (dir) => {
    const card = track.querySelector(".t-card");
    if (!card) return;
    track.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  prev.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
});
