(() => {
  const key = 'iris.cafe.giftClosed';
  const hide = () => document.documentElement.classList.add('gift-closed');
  function restore() {
    try {
      if (sessionStorage.getItem(key) === '1') hide();
    } catch { /* Storage may be disabled. */ }
  }
  restore();
  window.addEventListener('pageshow', restore);
  document.addEventListener('click', event => {
    if (!event.target.closest('.gift-close')) return;
    hide();
    try { sessionStorage.setItem(key, '1'); } catch { /* Closed for this page. */ }
  });
})();
