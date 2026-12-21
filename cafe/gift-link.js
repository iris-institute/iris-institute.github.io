const inlineGiftLink = document.querySelector(".gift .button");
const communityLink = document.querySelector(".community .button");
const floatingGift = document.querySelector(".floating-gift");

function updateGiftLink() {
  const inlineBounds = inlineGiftLink.getBoundingClientRect();
  const inlineVisible = inlineBounds.top < window.innerHeight && inlineBounds.bottom > 0;
  const atCommunityLink = communityLink.getBoundingClientRect().top < window.innerHeight;
  floatingGift.hidden = inlineVisible || atCommunityLink;
}

window.addEventListener("scroll", updateGiftLink, { passive: true });
window.addEventListener("resize", updateGiftLink);
updateGiftLink();
