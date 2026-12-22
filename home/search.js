(() => {
  const dialog = document.querySelector('#search');
  const button = document.querySelector('.magnifier');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const status = dialog.querySelector('[role=status]');
  const normalize = text => text.normalize('NFKC').toLowerCase().replaceAll('é', 'e').trim();
  let catalog;

  const suggestions = [
    ['Iris Insights', '解説記事', 'https://iris-institute.com/insights/'],
    ['世界を読む本棚', '書籍一覧', '/books/'],
    ['Iris Café', '交流・読み物', '/cafe/'],
    ['ベトナムは、なぜ米の輸出大国に？', '米の輸出とドイモイ政策', 'https://iris-institute.com/insights/vietnam-doi-moi/#s3'],
    ['地図で世界史を学ぶ方法', 'マラッカ海峡と港町の歴史・Iris Café', '/cafe/history-map/'],
    ['旅行記の書き方と例文', '旅の記録・旅行日記・Iris Café', '/cafe/travel-journal/'],
    ['Iris Café Letter', 'メルマガ・世界を読み解く50の問い', '/cafe/news-letter/'],
    ['主宰者プロフィール', 'Iris Café', '/profile/'],
    ['Tianyinzi', '旅・note', 'https://note.com/tianyinzi']
  ];

  function update() {
    const query = normalize(input.value);
    const terms = query.split(/\s+/);
    const results = query ? [...suggestions, ...(catalog || [])].filter(entry => {
      const text = normalize(entry.join(' ').replace('https://iris-institute.com', ''));
      return terms.every(term => text.includes(term));
    }) : suggestions;

    status.textContent = !query ? 'おすすめのページ'
      : !catalog ? '検索データを読み込んでいます…'
      : results.length ? results.length + '件見つかりました'
      : '見つかりませんでした。別のキーワードをお試しください。';
    list.replaceChildren();
    for (const [title, type, url] of results) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const label = document.createElement('small');
      label.textContent = type;
      link.href = url;
      link.append(label, title);
      item.append(link);
      list.append(item);
    }
    list.scrollTop = 0;
  }

  button.hidden = false;
  button.addEventListener('click', async () => {
    input.value = '';
    update();
    dialog.showModal();
    if (catalog) return;
    try {
      const response = await fetch('/home/catalog.json');
      if (!response.ok) throw new Error();
      catalog = await response.json();
      update();
    } catch {
      input.disabled = true;
      status.textContent = '検索を読み込めませんでした。以下の一覧からお探しください。';
    }
  });
  dialog.addEventListener('close', () => { input.disabled = false; });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  input.addEventListener('input', update);
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    const first = list.querySelector('a');
    if (event.key === 'ArrowDown') first?.focus();
    if (event.key === 'Enter' && catalog && input.value.trim()) first?.click();
  });
})();
