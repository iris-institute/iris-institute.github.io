(() => {
  // 風景と書籍を同じ項目で管理し、画像を読めたときだけ一緒に表示する。
  const scenes = [
    { slug: 'vietnam', asin: 'B0H8JVNRWG', place: 'ベトナム ｜ ムーカンチャイ', title: 'ベトナムを読み解く', theme: '棚田と暮らし' },
    { slug: 'hongkong', asin: 'B0HCZNQCZS', place: '香港 ｜ ビクトリア・ハーバー', title: '香港を読み解く', theme: '高層都市の成り立ち' },
    { slug: 'thailand', asin: 'B0H944Q7SG', place: 'タイ ｜ バンコク', title: 'タイを読み解く', theme: '王都の歴史' },
    { slug: 'singapore', asin: 'B0HBW24JDN', place: 'シンガポール ｜ マリーナベイ', title: 'シンガポールを読み解く', theme: '港から始まった都市国家' },
    { slug: 'france', asin: 'B0HFWVXW9L', place: 'フランス ｜ パリ', title: 'フランスを読み解く', theme: '芸術の都の歩み' },
    { slug: 'italy', asin: 'B0HNJ4CRR8', place: 'イタリア ｜ ヴェネツィア', title: 'イタリアを読み解く', theme: '海の交易の歴史' },
    { slug: 'switzerland', asin: 'B0HPMJL9Y8', place: 'スイス ｜ ラウターブルンネン', title: 'スイスを読み解く', theme: '山とともに生きる文化' },
    { slug: 'netherlands', asin: 'B0HQVZ5Q6H', place: 'オランダ ｜ キンデルダイク', title: 'オランダを読み解く', theme: '水と暮らす知恵' },
    { slug: 'india', asin: 'B0HBRKMF7Y', place: 'インド ｜ アグラ', title: 'インドを読み解く', theme: 'ムガル帝国の歴史' },
    { slug: 'nepal', asin: 'B0HD6F1VJ9', place: 'ネパール ｜ ポカラ', title: 'ネパールを読み解く', theme: 'ヒマラヤの暮らし' },
    { slug: 'cambodia', asin: 'B0H94NM1HJ', place: 'カンボジア ｜ アンコール・ワット', title: 'カンボジアを読み解く', theme: 'クメール文明' },
    { slug: 'laos', asin: 'B0H92BFZ9F', place: 'ラオス ｜ ルアンパバーン', title: 'ラオスを読み解く', theme: '仏教と暮らし' },
    { slug: 'uk', asin: 'B0HDKTSBG7', place: 'イギリス ｜ ロンドン', title: 'イギリスを読み解く', theme: 'テムズ川と都市の歴史' },
    { slug: 'germany', asin: 'B0GYKK1PPZ', place: 'ドイツ ｜ バイエルン', title: 'ドイツを読み解く', theme: '地方の歴史と文化' },
    { slug: 'spain', asin: 'B0HFVWSDKN', place: 'スペイン ｜ バルセロナ', title: 'スペインを読み解く', theme: 'カタルーニャの文化' },
    { slug: 'portugal', asin: 'B0HS2TMTSJ', place: 'ポルトガル ｜ ポルト', title: 'ポルトガルを読み解く', theme: '大西洋に開いた国の歴史' },
    { slug: 'taiwan', asin: 'B0HCLY564K', place: '台湾 ｜ 九份', title: '台湾を読み解く', theme: '山あいの街の歴史' },
    { slug: 'china', asin: 'B0HCM4JLXC', place: '中国 ｜ 万里の長城', title: '中国を読み解く', theme: '王朝と国境の歴史' },
    { slug: 'korea', asin: 'B0H17F73ZR', place: '韓国 ｜ ソウル', title: '韓国を読み解く', theme: '王朝の都の歩み' },
    { slug: 'malaysia', asin: 'B0HBQ8V4MJ', place: 'マレーシア ｜ クアラルンプール', title: 'マレーシアを読み解く', theme: '多民族社会の成り立ち' },
    { slug: 'new-zealand', asin: 'B0HFN393CK', place: 'ニュージーランド ｜ テカポ湖', title: 'ニュージーランドを読み解く', theme: '南島の自然' },
    { slug: 'australia', asin: 'B0HDL9VDD2', place: 'オーストラリア ｜ シドニー', title: 'オーストラリアを読み解く', theme: '港町の歩み' },
    { slug: 'philippines', asin: 'B0H9QS2GRH', place: 'フィリピン ｜ エルニド', title: 'フィリピンを読み解く', theme: '島々の暮らし' },
    { slug: 'indonesia', asin: 'B0H98BNGYL', place: 'インドネシア ｜ バリ島', title: 'インドネシアを読み解く', theme: '信仰と暮らし' },
    { slug: 'brazil', asin: 'B0HKC6HY29', place: 'ブラジル ｜ リオデジャネイロ', title: 'ブラジルを読み解く', theme: '多彩な文化のルーツ' },
    { slug: 'argentina', asin: 'B0HPJ3Q2X4', place: 'アルゼンチン ｜ パタゴニア', title: 'アルゼンチンを読み解く', theme: '南米の大地' },
    { slug: 'mexico', asin: 'B0HC3QQQ5S', place: 'メキシコ ｜ チチェン・イッツァ', title: 'メキシコを読み解く', theme: 'マヤ文明' },
    { slug: 'venezuela', asin: 'B0GZKBD2N5', place: 'ベネズエラ ｜ エンジェルフォール', title: 'ベネズエラを読み解く', theme: 'ギアナ高地の自然' },
    { slug: 'america', asin: 'B0HC2XL2P8', place: 'アメリカ ｜ ニューヨーク', title: 'アメリカを読み解く', theme: '移民と都市の歴史' },
    { slug: 'canada', asin: 'B0GY9TXNN3', place: 'カナダ ｜ モレーン湖', title: 'カナダを読み解く', theme: 'ロッキー山脈の自然' },
    { slug: 'ireland', asin: 'B0HQBTGBPL', place: 'アイルランド ｜ モハーの断崖', title: 'アイルランドを読み解く', theme: '大西洋と島の暮らし' },
    { slug: 'finland', asin: 'B0HFR8WZJN', place: 'フィンランド ｜ ラップランド', title: 'フィンランドを読み解く', theme: '北欧の暮らし' },
    { slug: 'georgia', asin: 'B0HDMNSNCV', place: 'ジョージア ｜ カズベギ', title: 'ジョージアを読み解く', theme: 'コーカサスの文化' },
    { slug: 'malta', asin: 'B0HQ7XCQ24', place: 'マルタ ｜ バレッタ', title: 'マルタを読み解く', theme: '地中海の島の歴史' },
    { slug: 'ukraine', asin: 'B0GXGGHKX9', place: 'ウクライナ ｜ キーウ', title: 'ウクライナを読み解く', theme: '古都の歩み' },
    { slug: 'russia', asin: 'B0GX2QJWQK', place: 'ロシア ｜ モスクワ', title: 'ロシアを読み解く', theme: '首都の歴史' },
    { slug: 'saudi-arabia', asin: 'B0HFRKY9Y9', place: 'サウジアラビア ｜ ヘグラ', title: 'サウジアラビアを読み解く', theme: '砂漠の交易路' },
    { slug: 'bangladesh', asin: 'B0HFV7SCYT', place: 'バングラデシュ ｜ ダッカ', title: 'バングラデシュを読み解く', theme: '大河と暮らし' },
    { slug: 'myanmar', asin: 'B0HBM1BW83', place: 'ミャンマー ｜ バガン', title: 'ミャンマーを読み解く', theme: '仏塔の歴史' },
    { slug: 'paraguay', asin: 'B0HFP4R71N', place: 'パラグアイ ｜ アスンシオン', title: 'パラグアイを読み解く', theme: '南米内陸の暮らし' },
    { slug: 'uae-dubai', asin: 'B0HFHRSFNM', place: 'アラブ首長国連邦 ｜ ドバイ', title: 'UAE・ドバイを読み解く', theme: '砂漠都市の発展' },
    { slug: 'north-korea', asin: 'B0H8T12YRB', place: '北朝鮮 ｜ 平壌', title: '北朝鮮を読み解く', theme: '首都の成り立ち' }
  ];

  const hero = document.querySelector('.hero');
  const photos = hero.querySelector('.photos');
  const book = hero.querySelector('.scene-book');
  const sheen = book.querySelector('.card-shine');
  const controls = document.querySelector('.scene-controls');
  const toggle = controls.querySelector('.gallery-toggle');
  const strip = document.getElementById('scenes');
  const gallery = strip.querySelector('.gallery');
  const player = controls.querySelector('.play');
  const counter = controls.querySelector('output');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'iris.lastScene';
  const count = scenes.length;
  const digits = n => String(n).padStart(2, '0');
  const picture = scene => '/home/scenes/' + scene.slug + '.webp';
  // 一覧は元の並びを保ち、再生順だけを一巡ごとに入れ替える。
  function shuffle(last) {
    const result = scenes.slice();
    for (let i = 0; i < count - 1; i++) {
      const j = i + Math.floor(Math.random() * (count - i));
      [result[i], result[j]] = [result[j], result[i]];
    }
    if (count > 1 && result[0].slug === last) {
      const j = 1 + Math.floor(Math.random() * (count - 1));
      [result[0], result[j]] = [result[j], result[0]];
    }
    return result;
  }

  let last = '';
  try { last = localStorage.getItem(key); } catch { /* First visit. */ }
  let order = shuffle(last);
  let before, after;
  let index = 0;
  let request = 0;
  let timer;
  let playing = !motion.matches;
  let visible = true;

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || document.hidden || !strip.hidden ||
        book.matches(':focus') || document.querySelector('dialog[open]')) return;
    timer = setTimeout(() => show(index + 1), 9750);
  }

  function stopShine() {
    sheen.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
  }

  // 風景が切り替わった後、カードの文字の背面だけを一度光らせる。
  function shine() {
    stopShine();
    if (motion.matches) return;
    sheen.animate({
      backgroundPosition: ['100% 50%', '0% 50%'],
      boxShadow: ['inset 0 0 0 0 transparent', 'inset 0 0 14px 1px #ffda7980', 'inset 0 0 0 0 transparent']
    }, { delay: 1200, duration: 1800 });
    sheen.querySelectorAll('.spark').forEach((spark, i) => {
      spark.animate([
        { opacity: 0, transform: 'scale(.4) rotate(-15deg)' },
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(.45) rotate(15deg)' }
      ], { delay: 1230 + i * 480, duration: 800, easing: 'ease-in-out' });
    });
  }

  function setPlay(on) {
    if (!on) stopShine();
    playing = on;
    player.setAttribute('aria-label', on ? '一時停止' : '再生');
    player.classList.toggle('paused', !on);
    schedule();
  }

  async function show(next, attempts = 0) {
    clearTimeout(timer);
    const token = ++request;
    // 周回をまたいで戻ったときも、直前に見た風景に戻す。
    if (next >= count) {
      before = order;
      order = after || shuffle(order[count - 1].slug);
      after = null;
    } else if (next < 0) {
      after = order;
      order = before || shuffle(order[0].slug).reverse();
      before = null;
    }
    index = (next + count) % count;
    const scene = order[index];
    const img = new Image();
    img.alt = '';
    img.fetchPriority = 'high';
    img.src = picture(scene);
    try {
      await img.decode();
    } catch {
      if (token !== request) return;
      if (attempts + 1 < count) return show(index + 1, attempts + 1);
      setPlay(false);
      return;
    }
    if (token !== request) return;

    const previous = photos.querySelector('img:last-child');
    photos.replaceChildren(img);
    if (previous && !motion.matches) {
      photos.prepend(previous);
      const fade = img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 850 });
      fade.onfinish = () => previous.remove();
    }
    book.href = 'https://www.amazon.co.jp/dp/' + scene.asin + '?tag=iris-site-22';
    book.querySelector('.place').textContent = scene.place;
    book.querySelector('.book-title').textContent = '『' + scene.title + '』';
    book.querySelector('.theme').textContent = scene.theme + 'を知る';
    book.hidden = false;
    shine();
    counter.textContent = digits(index + 1) + ' / ' + count;
    for (const button of gallery.children) {
      button.setAttribute('aria-current', String(button.value === scene.slug));
    }
    try { localStorage.setItem(key, scene.slug); } catch { /* Storage may be disabled. */ }
    schedule();
  }

  function openGallery(open) {
    if (open && !gallery.childElementCount) {
      scenes.forEach(scene => {
        const button = document.createElement('button');
        button.value = scene.slug;
        const img = new Image();
        img.alt = '';
        img.loading = 'lazy';
        img.src = picture(scene);
        const [country, place] = scene.place.split(' ｜ ');
        const label = document.createElement('span');
        label.textContent = place;
        button.append(img, country, label);
        button.setAttribute('aria-current', String(scene === order[index]));
        button.addEventListener('click', () => {
          openGallery(false);
          show(order.indexOf(scene));
          toggle.focus({ preventScroll: true });
          hero.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'start' });
        });
        gallery.append(button);
      });
    }
    toggle.setAttribute('aria-expanded', String(open));
    strip.hidden = !open;
    if (open) {
      const current = gallery.querySelector('[aria-current=true]');
      gallery.scrollLeft = current.offsetLeft - (gallery.clientWidth - current.offsetWidth) / 2;
      syncArrows();
    }
    schedule();
  }

  const back = strip.querySelector('.back');
  const forward = strip.querySelector('.forward');
  function syncArrows() {
    back.disabled = gallery.scrollLeft <= 1;
    forward.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1;
  }
  function scrollGallery(direction) {
    gallery.scrollBy({ left: direction * gallery.clientWidth, behavior: motion.matches ? 'instant' : 'smooth' });
  }
  back.addEventListener('click', () => scrollGallery(-1));
  forward.addEventListener('click', () => scrollGallery(1));
  gallery.addEventListener('scroll', syncArrows);
  new ResizeObserver(syncArrows).observe(gallery);

  toggle.addEventListener('click', () => openGallery(strip.hidden));
  controls.querySelector('.previous').addEventListener('click', () => show(index - 1));
  controls.querySelector('.next').addEventListener('click', () => show(index + 1));
  player.addEventListener('click', () => {
    if (!strip.hidden) openGallery(false);
    setPlay(!playing);
  });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        document.querySelector('dialog[open]') || event.target.closest('input, textarea, [contenteditable]')) return;
    if (event.key === 'Escape' && !strip.hidden) {
      openGallery(false);
      toggle.focus();
    }
    if (strip.contains(event.target)) {
      if (event.key === 'ArrowLeft') event.target.previousElementSibling?.focus();
      if (event.key === 'ArrowRight') event.target.nextElementSibling?.focus();
      return;
    }
    if (!visible) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  let start;
  hero.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
    clearTimeout(timer);
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!start) return schedule();
    const dx = start.clientX - event.changedTouches[0].clientX;
    const dy = start.clientY - event.changedTouches[0].clientY;
    start = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) show(index + Math.sign(dx));
    else schedule();
  }, { passive: true });
  hero.addEventListener('touchcancel', schedule);
  document.addEventListener('visibilitychange', schedule);
  book.addEventListener('focus', () => clearTimeout(timer));
  book.addEventListener('blur', schedule);
  document.querySelector('#search').addEventListener('close', schedule);
  document.querySelector('.magnifier').addEventListener('click', () => clearTimeout(timer));
  motion.addEventListener('change', () => setPlay(false));
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.45;
    schedule();
  }, { threshold: 0.45 }).observe(hero);

  controls.hidden = count < 2;
  setPlay(playing && count > 1);
  show(0);
})();
