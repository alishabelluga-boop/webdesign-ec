// Headline entrance uses the "blur-in" motion token from the BYQ Lavender
// Shore design system: opacity 0 -> 1 with a 20px blur clearing, 800ms.
document.addEventListener("DOMContentLoaded", () => {
  const headline = document.getElementById("headline");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    headline.classList.add("is-visible");
  }));
});
