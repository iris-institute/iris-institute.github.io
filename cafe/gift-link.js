const inlineGiftLink = document.querySelector(".gift .button");
const floatingGift = document.querySelector(".floating-gift");

function updateGiftLink() {
  const inlineBounds = inlineGiftLink.getBoundingClientRect();
  const availableBottom = window.innerHeight - 70;
  const visibleHeight = Math.min(inlineBounds.bottom, availableBottom) - Math.max(inlineBounds.top, 0);
  floatingGift.hidden = visibleHeight >= inlineBounds.height * .8;
}

window.addEventListener("scroll", updateGiftLink, { passive: true });
window.addEventListener("resize", updateGiftLink);
updateGiftLink();
