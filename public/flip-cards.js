// Touch and keyboard support for nutrition flip cards.
// Hover is handled by CSS. Tap and Enter/Space toggle the `is-flipped` state.
(() => {
  const cards = document.querySelectorAll("[data-flip-card]");
  cards.forEach((card) => {
    const flip = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };
    card.addEventListener("click", (e) => {
      // Don't flip when the Add-to-plan link inside the back face is clicked
      const target = e.target;
      if (target instanceof HTMLElement && target.closest("a, button:not([data-flip-card])")) return;
      flip();
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flip();
      }
    });
  });
})();
