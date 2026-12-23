(() => {
  const gift = document.querySelector('.floating-gift');
  gift.classList.add('sticky');
  function reserveSpace() {
    const bounds = gift.getBoundingClientRect();
    document.body.style.paddingBottom = Math.ceil(bounds.height + 2 * (innerHeight - bounds.bottom)) + 'px';
  }
  reserveSpace();
  new ResizeObserver(reserveSpace).observe(gift);
  window.addEventListener('resize', reserveSpace);
})();
