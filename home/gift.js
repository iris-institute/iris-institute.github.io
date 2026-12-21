(() => {
  const gift = document.querySelector('.floating-gift');
  const obstacles = document.querySelectorAll(
    '.actions a, .scene-book, .gallery-toggle, .scene-tools, .gallery-strip, ' +
    '.feature h2 a, .feature > p, .story h3, .more, .banner h2, .travel p, .affiliate-note'
  );
  let full, compact;

  function update() {
    const bounds = Array.from(obstacles, el => el.getBoundingClientRect());
    const conflicts = (item, box, offset = 0) => item.width && item.right > box.left - 6 &&
      item.left < box.right + 6 && item.bottom > box.top - offset - 6 && item.top < box.bottom - offset + 6;

    const small = bounds.some(item => conflicts(item, full));
    let offset = 0;
    if (small) {
      // 右下がふさがっている間だけ、小型の案内を空いている位置まで上げる。
      for (const item of bounds.sort((a, b) => b.top - a.top)) {
        if (conflicts(item, compact, offset)) {
          offset = compact.bottom - item.top + 8;
        }
      }
    }
    gift.classList.toggle('compact', small);
    gift.style.translate = '0 -' + Math.max(0, Math.min(offset, compact.top - 6)) + 'px';
  }

  function measure() {
    gift.style.translate = 'none';
    gift.classList.remove('compact');
    full = gift.getBoundingClientRect();
    document.body.style.paddingBottom = Math.ceil(full.height + 2 * (innerHeight - full.bottom)) + 'px';
    gift.classList.add('compact');
    compact = gift.getBoundingClientRect();
    update();
  }

  gift.classList.add('sticky');
  measure();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  document.fonts.ready.then(measure);
  const observer = new ResizeObserver(update);
  observer.observe(document.querySelector('main'));
  observer.observe(document.querySelector('.scene-book'));
})();
