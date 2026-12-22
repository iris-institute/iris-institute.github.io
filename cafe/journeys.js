const app = document.querySelector("#app");
const stops = [
  ["egypt", "カイロ", "cairo"],
  ["vietnam", "ハノイ", "hanoi"],
  ["italy", "ローマ"],
  ["france", "パリ", "paris"],
  ["mexico", "メキシコシティ"],
  ["singapore", "シンガポール"],
  ["portugal", "リスボン"],
  ["uk", "ロンドン"],
];
// Preserve the original #book0–#book3 URLs.
const books = [
  {
    slug: "mexico",
    country: "メキシコ",
    hook: "海の向こうにも、ピラミッド？",
    category: "歴史",
    title: "メキシコを読み解く",
    asin: "B0HC3QQQ5S",
    intro:
      "スペイン統治と革命を経て、北米の生産拠点へ。古代の都市から現代の国境まで、長い時間を見渡したい人へ。",
    notes: [
      "似た輪郭、違う使い道",
      "ギザのピラミッドを眺めたあと、メキシコのチチェン・イッツァに目を移すと、まず正面の階段が目に留まります。上にあるのは神殿。形は似ていても、誰がどこまで上がり、何をする場所だったかを考えると、二つの建物は違って見えてきます。",
      "マヤの遺跡から、アステカの都へ",
      "写真のククルカン神殿はマヤ文明の遺跡です。本の紹介に登場するアステカの都は、今のメキシコ市にありました。まず地図で二つの場所を探すと、メキシコの歴史にいくつもの中心があったことが見えてきます。",
    ],
    next: 1,
  },
  {
    slug: "italy",
    country: "イタリア",
    hook: "クレオパトラとローマ",
    category: "歴史",
    title: "イタリアを読み解く",
    asin: "B0HNJ4CRR8",
    intro:
      "帝国の歴史から各地の都市文化、現代の南北格差まで、イタリアの地域ごとの違いが気になる人へ。",
    notes: [
      "海の反対側から見るクレオパトラ",
      "エジプトの物語では王朝の終わりとして描かれるクレオパトラの死。そのころローマでは、内戦を勝ち抜いたオクタウィアヌスが権力を集めつつありました。",
      "紀元前30年と、その3年後",
      "エジプトがローマの支配下に入ったのは紀元前30年。紀元前27年、オクタウィアヌスはアウグストゥスの称号を得ます。一方の王朝の終幕は、もう一方の帝政の幕開けとほぼ重なっていたのです。",
    ],
    next: 0,
  },
  {
    slug: "mitsubishi",
    country: "日本",
    hook: "スエズ運河と日本の商社",
    category: "経済",
    title: "三菱商事を読み解く",
    asin: "B0HMBYS2PS",
    intro:
      "天然ガス、金属資源、そしてコンビニ。三菱商事の事業が暮らしのどこにつながっているかを知りたい人へ。",
    notes: [
      "遠い運河と、身近な売り場",
      "もし、アジアから欧州へ向かう船がスエズ運河を通れなくなったら。アフリカ南端を回る航路を選べば、余分な日数と燃料が必要になります。",
      "到着が遅れたら、誰が動く？",
      "納品を待つ工場に在庫はどれだけあるか。別の仕入れ先から調達できるか。商品が届くまでの資金をどう確保するか。こうした問いを持って総合商社を見ると、取引の前後にも仕事が広がっていることに気づきます。",
    ],
    next: 3,
  },
  {
    slug: "vietnam",
    country: "ベトナム",
    hook: "路地裏のカフェから見る街の変化",
    category: "暮らし",
    title: "ベトナムを読み解く",
    asin: "B0H8JVNRWG",
    intro:
      "路地裏の風景から、ドイモイ以後の経済や社会の変化まで視野を広げたい人へ。",
    notes: [
      "一杯の値段から街を読む",
      "歩道に椅子を出す店と、大きなガラス窓の向こうにソファを並べた店。同じ通りで、同じ名前のコーヒーが違う値段で売られています。",
      "地図に時間を重ねる",
      "どちらの店に、何時ごろ、どんな人が集まるでしょう。近所の人が出勤前に立ち寄る店と、パソコンを開いて午後を過ごせる店。席の使い方を比べると、働き方や街の変化についても問いが生まれます。",
    ],
    next: 2,
  },
  {
    slug: "france",
    country: "フランス",
    category: "暮らし",
    title: "フランスを読み解く",
    asin: "B0HFWVXW9L",
    intro:
      "EU創設国にして核保有大国。自由・平等・博愛を掲げる共和主義と植民地帝国の遺産——現代フランスを5つの視点で立体的に読み解く。",
    next: 7,
  },
  {
    slug: "singapore",
    country: "シンガポール",
    category: "経済",
    title: "シンガポールを読み解く",
    asin: "B0HBW24JDN",
    intro:
      "小さな都市国家がなぜアジア最高水準の豊かさを実現したのか。多民族共存と開発独裁のリアルな姿。",
    next: 3,
  },
  {
    slug: "portugal",
    country: "ポルトガル",
    category: "歴史",
    title: "ポルトガルを読み解く",
    asin: "B0HS2TMTSJ",
    intro:
      "大航海時代、日本との出会い、カーネーション革命から観光と移住の経済まで。大西洋に開いた小国を、歴史・地理・文化・政治・経済の5つの視点で読み解く。",
    next: 0,
  },
  {
    slug: "uk",
    country: "イギリス",
    category: "暮らし",
    title: "イギリスを読み解く",
    asin: "B0HDKTSBG7",
    intro:
      "帝国の記憶からBrexit後の模索へ。立憲君主制・階級社会・シティ・オブ・ロンドンの現在。",
    next: 4,
  },
  {
    slug: "egypt",
    country: "エジプト",
    asin: "B0HTWY9PGF",
    category: "歴史",
    title: "【図解】エジプトを読み解く",
    hook: "カイロの夜を、本の中へ",
  },
];
const cities = stops.map(([slug, cityName, image = slug]) => {
  const book = books.find((b) => b.slug === slug);
  const story = window.cafeStories[slug];
  const label =
    cityName === book.country ? cityName : book.country + " ｜ " + cityName;
  return [image, label, story.shortTitle || story.title.split("｜")[0]];
});
const longreads = stops.map(([slug]) => window.cafeStories[slug]);
const extracts = longreads.map((d) => d.extracts);
const photoPath = (image, num = 0) => `images/journeys/${image}${num}.webp`;
function pic(k) {
  const src = ["pdf", "club"].includes(k)
    ? `images/journeys/${k}.webp`
    : photoPath(k);
  return `<svg aria-hidden="true"><image width="100%" height="100%" preserveAspectRatio="xMidYMid slice" href="${src}"/></svg>`;
}
function cover(slug) {
  return `<img class="book-cover" loading="lazy" src="images/covers/${slug}.jpg" alt="">`;
}
function insertScene(i, k) {
  const scene = longreads[i].scenes?.[k];
  if (!scene) return "";
  const [num, caption] = scene;
  return `<figure class="scene"><img loading="lazy" width="660" height="435" src="${photoPath(cities[i][0], num)}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`;
}
function placePhotos(i, k) {
  return (window.cafePhotos?.[stops[i][0]] || [])
    .filter((p) => p.sec === k)
    .map((p) => {
      const credit = p.author
        ? `<a target="_blank" rel="noopener" href="${p.url}">${p.author}</a> · ${p.licenseUrl ? `<a target="_blank" rel="noopener" href="${p.licenseUrl}">${p.license}</a>` : p.license || ""}`
        : "";
      return `<figure class="scene place"><img loading="lazy" width="${p.width}" height="${p.height}" src="${p.src}" alt="${p.caption}"><figcaption>${p.caption}${credit ? `<small>${credit}</small>` : ""}</figcaption></figure>`;
    })
    .join("");
}
// Keep #story0–7 usable while giving each city a crawlable article URL.
const storySlugs = ["cairo", "hanoi", "rome", "paris", "mexico-city", "singapore", "lisbon", "london"];
function storyUrl(i) {
  return "/cafe/stories/" + storySlugs[i] + "/";
}
function bookRow(b) {
  const i = stops.findIndex(([slug]) => slug === b.slug);
  return `<a href="${amazonUrl(b)}" target="_blank" rel="noopener sponsored" class="row book-row">${cover(b.slug)}<div><strong>${b.title}</strong><small>${b.hook || cities[i][2]}<br>［PR］<span class="amazon-label">Amazonで見る</span></small></div></a>`;
}
let city = 0,
  category = "すべて",
  timer,
  paused = false;
const reduceMotion = matchMedia("(prefers-reduced-motion:reduce)");
const invite =
  '<a class="invite" href="#letter">✉　世界の物語をメールで<b>Iris Café Letter</b><span class="link">お便りの見本を読む →</span></a>';
function amazonUrl(book) {
  return `https://www.amazon.co.jp/dp/${book.asin}?tag=iris-site-22`;
}
function slideBookLink(index) {
  const book = books.find((item) => item.slug === stops[index][0]);
  return `<a class="jump" href="${amazonUrl(book)}" target="_blank" rel="noopener sponsored">
    <img class="slide-cover" src="images/covers/${book.slug}.jpg" width="44" height="70" alt="">
    <span><small>［PR］Amazon</small><span class="book-part">${book.country}</span><wbr><span class="book-part">を読み解く <span aria-hidden="true">↗</span></span><span class="desktop-only book-subtitle">歴史・地理・<span>文化</span>・政治・経済<br>5つの視点で読む、<span>本当の${book.country}</span></span></span>
  </a>`;
}
function slide(n) {
  city = (n + cities.length) % cities.length;
  let [img, loc, title] = cities[city];
  document.querySelector(".hero").innerHTML =
    pic(img) +
    '<div class="intro"><h1>世界を知る。<br>世界とつながる。</h1><p>世界が好きな人のための、<br>もうひとつの居場所。</p><div class="paths"><a class="peek" target="_blank" rel="noopener" href="' +
    lineURL +
    '">世界カフェをのぞく ↗<small>(LINEオープンチャット)</small></a></div></div><div class="caption"><small>⌖　' +
    loc +
    "</small><h2>" +
    title +
    '</h2><div class="actions"><a class="link" href="' +
    storyUrl(city) +
    '">物語を読む →</a>' +
    slideBookLink(city) +
    "</div></div>";
}

// Manual navigation never changes the explicit Space-key pause preference.
function startCarousel(hero) {
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  let start = null;
  let suppressTap = false;
  let touchInput = false;
  let keyboardFocus = false;
  let resumedHere = false;

  function schedule() {
    clearTimeout(timer);
    if (paused) return;
    timer = setTimeout(() => {
      const bounds = hero.getBoundingClientRect();
      // Mobile Safari and Chrome can keep :hover and focus after a tap.
      const mouseOver = mouse.matches && !touchInput && hero.matches(":hover");
      const reading = keyboardFocus && hero.contains(document.activeElement);
      if (
        !reduceMotion.matches &&
        !document.hidden &&
        !start &&
        bounds.bottom > 0 &&
        bounds.top < innerHeight &&
        !reading &&
        (!mouseOver || (resumedHere && document.activeElement === hero))
      ) {
        slide(city + 1);
      }
      schedule();
    }, 5000);
  }

  function move(delta, keepFocus) {
    const selected = keepFocus
      ? [...hero.querySelectorAll("a")].indexOf(document.activeElement)
      : -1;
    slide(city + delta);
    if (selected >= 0)
      hero.querySelectorAll("a")[selected].focus({ preventScroll: true });
    schedule();
  }
  hero.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") touchInput = false;
  });
  hero.addEventListener("focusin", (event) => {
    keyboardFocus = !touchInput || event.target.matches(":focus-visible");
    resumedHere = false;
  });
  hero.addEventListener("keydown", (event) => {
    touchInput = false;
    keyboardFocus = true;
    resumedHere = false;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1, true);
    } else if (event.key === " " && event.target === hero) {
      event.preventDefault();
      if (event.repeat) return;
      paused = !paused;
      resumedHere = !paused;
      keyboardFocus = paused;
      schedule();
    }
  });
  hero.addEventListener(
    "touchstart",
    (event) => {
      clearTimeout(timer);
      touchInput = true;
      keyboardFocus = false;
      suppressTap = event.touches.length !== 1;
      start = suppressTap ? null : event.touches[0];
    },
    { passive: true },
  );
  hero.addEventListener("touchcancel", () => {
    start = null;
    suppressTap = false;
    schedule();
  });
  hero.addEventListener(
    "touchend",
    (event) => {
      const from = start;
      start = null;
      if (!event.touches.length) schedule();
      if (!from || event.touches.length) return;
      const to = event.changedTouches[0];
      const dx = to.clientX - from.clientX;
      const dy = to.clientY - from.clientY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressTap = true;
        if (event.cancelable) event.preventDefault();
        move(dx < 0 ? 1 : -1, false);
      }
    },
    { passive: false },
  );
  hero.addEventListener(
    "click",
    (event) => {
      if (suppressTap && event.detail && touchInput) {
        event.preventDefault();
        event.stopPropagation();
        suppressTap = false;
      }
    },
    true,
  );
  slide(city);
  schedule();
}
function shelf() {
  return (
    '<section class="pad" id="shelf"><div class="gold">IRIS BOOKSHELF</div><h1>世界を旅する本棚</h1><div class="tabs">' +
    ["すべて", "歴史", "暮らし", "経済"]
      .map(
        (t) =>
          '<button aria-pressed="' +
          (category === t) +
          '" onclick="filterBy(this.textContent)">' +
          t +
          "</button>",
      )
      .join("") +
    "</div>" +
    books
      .filter((b) => category === "すべて" || category === b.category)
      .map(bookRow)
      .join("") +
    '<a class="center link" href="https://iris-institute.com/books/" target="_blank" rel="noopener">すべての本を見る ↗</a>' +
    invite +
    "</section>"
  );
}
function filterBy(t) {
  category = t;
  let s = document.querySelector("#shelf"),
    y = s.getBoundingClientRect().top;
  s.outerHTML = shelf();
  app.scrollBy(
    0,
    document.querySelector("#shelf").getBoundingClientRect().top - y,
  );
}
const official = "/cafe/news-letter/";
function journal() {
  return (
    '<section class="pad journal"><div class="gold">CAFÉ JOURNAL</div><h2>世界の暮らしをのぞく</h2>' +
    cities
      .map(
        (c, i) =>
          '<a class="row" href="' +
          storyUrl(i) +
          '">' +
          pic(c[0]) +
          "<div><small>" +
          c[1] +
          "</small><strong>" +
          c[2].replace("<br>", "") +
          "</strong></div></a>",
      )
      .join("") +
    '<a class="center link" href="/cafe/history-map/">地図で世界史を学ぶ方法 →</a>' +
    '<a class="center link" href="/cafe/travel-journal/">旅行記の書き方と例文 →</a>' +
    '<div style="padding:20px;background:#f4ebd8"><div class="gold">本日の問い</div><h3>なぜ、国境には直線が多いのか？</h3><details><summary>解説を読む</summary><p class="body">川や山に沿った国境もあれば、緯線や経線を使って地図上で決められた国境もあります。たとえばエジプトとリビアの国境の大部分は東経25度に沿っています。地図に一本の線を引いたとき、その両側で暮らしてきた人々の往来はどう変わったのでしょう。</p><a href="#letter" class="link">世界を読み解く50の問いとお便りを見る →</a></details></div></section>'
  );
}
function chatInvite(topic = "思い") {
  return `<a class="cta" target="_blank" rel="noopener" href="${lineURL}">Irisカフェで${topic}を語る ↗</a>
<small class="chat-note">LINEオープンチャットで、世界の話をしませんか。</small>`;
}
function community() {
  const portrait = bio.match(/<svg[\s\S]*?<\/svg>/)[0];
  return `<section class="pad community">
    <div class="gold">IRIS CAFÉ</div>
    <h2>読者と話す</h2>
    <div class="wide">${pic("club")}</div>
    <aside class="talk host">
      <h3>主宰者より</h3>
      <div class="chat">
        <a class="portrait" href="/profile/">${portrait}國本</a>
        <div class="speech"><small>Iris Institute 編集長</small>本を閉じたあと、誰かに話したくなったことはありませんか。同じ本を読んでも、心に残る一行は人それぞれ。<br>気になった一節でも、旅先で出会った一杯の話でも。ぜひ、ここで聞かせてください。</div>
      </div>
    </aside>
    <section class="line-invite" aria-labelledby="community-title">
      <figure>
        <img src="images/community.webp" width="768" height="1152" loading="lazy" alt="カフェのテーブルに置かれたスマートフォンに、世界の歴史や旅について語り合うチャットの画面が表示されています。">
        <figcaption>Irisカフェでの会話例</figcaption>
      </figure>
      <h2 id="community-title">世界が好きな人と、<wbr>つながる。</h2>
      <p class="body">世界の歴史・文化・言語、海外での暮らしや旅。気になったことを自由に語り合えるコミュニティです。</p>
      ${chatInvite()}
    </section>
    <a href="#journal" class="center link">世界の暮らしを読む →</a>
  </section>`;
}
function letter() {
  return (
    '<section class="pad letter"><h1 style="font-family:Georgia;text-align:center">Iris Café Letter</h1><p class="center">世界の暮らしを、メールでお届け。</p><div class="wide">' +
    pic("hanoi") +
    '</div><br><div class="gold">✉　お便りの見本</div><h2>' +
    cities[1][2] +
    "</h2><p>" +
    "朝の歩道に、赤い椅子が並ぶ。腰を下ろすと、いつもの街が少しだけ違って見える。" +
    '</p><details><summary>続きを読む</summary><p class="body">' +
    "フィルターから一滴ずつ落ちるコーヒー。その下には白い練乳が待っている。氷をかき混ぜるあいだにも、自転車の花売りがゆっくりと通り過ぎていく。" +
    '</p><p>朝の一杯を、あなたならどんな景色の前で飲みたいですか。</p></details><div class="form"><div class="bar">' +
    pic("pdf") +
    '<div><small>登録特典・無料 PDF</small><h3>世界を読み解く<br>50の問い</h3></div></div><p>初回のお便りでは「なぜブラジルには日系人が多いのか？」を、一杯のコーヒーからたどります。</p><a href="' +
    official +
    '" class="cta" target="_blank" rel="noopener">無料で購読する ↗</a><small class="center">公式ページでメールアドレスを入力してください。<br>配信はいつでも解除できます。</small></div></section>'
  );
}
const lineURL =
  "https://line.me/ti/g2/YhqufDFjkK3fQH66eJOO0v3pzLHlGz82yctWZw?utm_source=invitation&utm_medium=link_copy&utm_campaign=default";

function jumpTo(id) {
  let elem = document.getElementById(id);
  if (elem) {
    app.scrollTo(0, app.scrollTop + elem.getBoundingClientRect().top - 12);
    elem.focus({ preventScroll: true });
  }
}
function showSource(i, no) {
  const [title, desc, url] = longreads[i].refs[no - 1],
    dlg = document.querySelector("#source");
  dlg.innerHTML = `<div class="gold">SOURCE　${no} / ${longreads[i].refs.length}</div><h3>${title}</h3><p class="body">${desc}</p><small>${new URL(url).hostname}</small><a class="cta" href="${url}" target="_blank" rel="noopener">資料の原文を開く ↗</a><button class="center" autofocus onclick="this.closest('dialog').close()">閉じて本文に戻る</button>`;
  dlg.showModal();
}

const bio = `<section class="bio"><a href="/profile/"><svg viewBox="157 10 53 53" style="width:46px;height:46px;border-radius:50%;flex:none"><image href="images/journeys/editor.webp" width="684" height="210"/></svg><div><small>著者紹介　｜　Iris Institute 編集長</small><br><strong>國本</strong>　<span>プロフィール →</span></div></a><dl><dt>調査・執筆</dt><dd>世界史・国際情勢・地域研究・比較経済</dd><dt>実務分野</dt><dd>ASEANビジネス、グローバルIT・製造DX、海外出版事業</dd><dt>出版実績</dt><dd>世界各国の歴史・文化・経済を中心に約60冊を刊行。<a href="https://iris-institute.com/books/" target="_blank" rel="noopener">Irisの本棚 ↗</a></dd></dl></section>`;
function bookHref(x) {
  // The ASEAN volume is cited in Hanoi but isn't one of the nine shelf books.
  const book = books.find((item) => item.slug === x.k);
  if (book) return amazonUrl(book);
  if (x.k === "asean-culture") return amazonUrl({ asin: "B0HBWF5QWT" });
  return "https://iris-institute.com/books/" + x.k;
}
function chapterLabel(x) {
  const number = x.ch.match(/\d+-\d+/)?.[0];
  const { chapter, section } = window.cafeChapters[x.k][number || x.ch];
  const sectionNumber = number || x.ch.replace("おわりに ", "");
  return `<span class="citation-part">${chapter} ／ ${sectionNumber}</span> ${section}`;
}
function bookTitle(x) {
  const [subject, ending] = x.name.split(/(?=を読み解く$)/);
  const arrow = bookHref(x).startsWith("https://www.amazon.co.jp/") ? "［PR］Amazon ↗" : "↗";
  return `<span class="citation-part">『${subject}</span><wbr><span class="citation-part">${ending || ""}』　${arrow}</span>`;
}
function iriQuote(x) {
  return `<figure class="irisQuote" id="ex${x.sec}" tabindex="-1"><a class="bookhit" href="${bookHref(x)}" target="_blank" rel="noopener sponsored"><div class="gold">IRIS　／　書籍本文より</div><h3>${x.head}</h3><blockquote>${x.q}</blockquote><span class="bybook">${cover(x.k)}<span>${bookTitle(x)}<br>${chapterLabel(x)} より</span></span></a>${x.note ? `<p>${x.note}</p>` : ""}</figure>`;
}
function conversation(i) {
  const face = bio.match(/<svg[\s\S]*?<\/svg>/)[0];
  const b = books.find((b) => b.slug === stops[i][0]);
  const message = longreads[i].prompt.replace(
    /『([^』]+)』/g,
    (_, title) => `<a class="link" href="${amazonUrl(b)}" target="_blank" rel="noopener sponsored">『${title}』［PR］</a>`,
  );
  return `<aside id="talk" class="talk"><small>IRIS CAFÉ　／　読者の交流</small><h3>${b.country}について、<br>話しませんか？</h3><div class="chat"><a class="portrait" href="/profile/">${face}國本</a><div class="speech"><small>Iris Institute 編集長</small>${message}</div></div>${chatInvite(b.country)}</aside>`;
}
let lastEgypt = 0,
  egyptStory = 0;
function egyptPage() {
  const egypt = books.find((book) => book.slug === "egypt");
  return `<section class="pad essay long"><a class="link" href="${lastEgypt ? "#story" + egyptStory : "#shelf"}">← ${lastEgypt ? "読んでいた記事へ戻る" : "本棚へ戻る"}</a>${cover("egypt")}<div class="gold">IRIS BOOKS　／　エジプト</div><h1>【図解】エジプトを読み解く</h1><h3>歴史・地理・文化・政治・経済<br>5つの視点で読む、本当のエジプト</h3><p>カフェで流れる歌、日没後の食卓、店の地下室に残る独立運動の記憶。カイロの街角からエジプトの近現代をたどるなら、第1章から第3章を行き来してみてください。</p><a class="cta" href="${amazonUrl(egypt)}" target="_blank" rel="noopener sponsored">［PR］Amazonで見る ↗</a><h2>カイロの夜から読む8つの一節</h2>${extracts[0]
    .filter((x) => x.k === "egypt")
    .map(
      (x) =>
        `<a class="preview" href="#story0" onclick="egyptStory=0;lastEgypt=${x.sec + 1}"><span class="bybook">${cover("egypt")}<span>${chapterLabel(x)}</span></span><h3>${x.head}</h3><blockquote>${x.q}</blockquote><span class="read-preview">記事の中で読む →</span></a>`,
    )
    .join("")}${invite}</section>`;
}
app.addEventListener("click", (e) => {
  const a = e.target.closest('a[href="#egypt"]');
  if (a) {
    egyptStory = Number(location.hash.slice(-1)) || 0;
    lastEgypt = location.hash.startsWith("#story")
      ? a.closest("figure")
        ? 1 + Number(a.closest("figure").id.slice(2))
        : 99
      : 0;
  }
});
function article(i) {
  const ex = extracts[i];

  const c = cities[i],
    d = longreads[i],
    n = (i + 1) % cities.length,
    b = books.find((b) => b.slug === stops[i][0]),
    sheet = d.sheet;
  const cite = (t) =>
    t.replace(
      /\[(\d+)\]/g,
      (_, a) =>
        `<button class="ref" aria-label="出典 ${a}" onclick="showSource(${i},${a})">[${a}]</button>`,
    );
  const nav = (id, label) =>
    `<button onclick="jumpTo('${id}')">${label}</button>`;
  const toc = `<details class="contents" id="toc" tabindex="-1"><summary>目次　${d.sections.length - 1}章とよくある質問</summary>${d.sections
    .slice(1)
    .map(([t], k) => nav("ch" + (k + 1), k + 1 + "　" + t))
    .join(
      "",
    )}${nav("questions", "よくある質問")}${nav("sources", "書籍引用・参考資料")}</details>`;
  const box = `<section class="sheet"><div class="gold">IRIS NOTES</div><h3>${sheet[0]}</h3>${sheet
    .slice(1)
    .map((x) => {
      let [l, r] = x.split("|");
      return (
        "<div><strong>" + l + "</strong><span>" + cite(r) + "</span></div>"
      );
    })
    .join("")}</section>`;
  const body = d.sections
    .map(([title, ps], k) => {
      let q = d.quotes?.find((x) => +x[0] === k);
      return (
        (k
          ? `<section><h2 id="ch${k}" tabindex="-1"><em>${String(k).padStart(2, "0")}</em>${title}</h2>`
          : "<section>") +
        insertScene(i, k) +
        ps
          .map(
            (p, z) =>
              "<p>" +
              cite(p) +
              "</p>" +
              (z === 0 ? placePhotos(i, k) : "") +
              (q && z === Math.min(1, ps.length - 1)
                ? `<blockquote><small>原文より　${cite("[" + q[1] + "]")}</small><div lang="${i === 3 && !["3", "4"].includes(q[1]) ? "fr" : "en"}">“${q[2]}”</div><p>${q[3]}</p><small>${d.refs[q[1] - 1][0].split("｜")[0]} ／ 抜粋・日本語訳</small></blockquote>`
                : ""),
          )
          .join("") +
        ex
          .filter((x) => x.sec === k)
          .map(iriQuote)
          .join("") +
        "</section>" +
        (!k
          ? toc
          : k === ([7, 5, null, 8][i] ?? Math.ceil((d.sections.length - 1) / 2))
            ? box
            : "") +
        (k && k % 3 === 0
          ? '<div class="up">' + nav("toc", "目次へ ↑") + "</div>"
          : "")
      );
    })
    .join("");
  const [title, sub] = d.title.split("｜");
  return `<article class="pad essay long"><a class="link" href="#journal">← 読みもの一覧</a><div class="photo">${pic(c[0])}</div><div class="gold">${c[1]}</div><h1>${title}</h1>${sub ? `<h3>${sub}</h3>` : ""}<div class="date">作成　2026年12月22日</div>${bio}${body}<div class="summary"><div class="gold">読後のひとこと</div>${d.takeaway}</div>
 <h2 id="questions" tabindex="-1">よくある質問</h2>${d.faq.map(([q, a]) => `<details class="qa"><summary>${q}</summary><p>${cite(a)}</p></details>`).join("")}
 ${conversation(i)}
 <div class="gold">次の一冊</div>${bookRow(b)}<a class="row" href="${storyUrl(n)}">${pic(cities[n][0])}<div><small>次の街へ</small><br>${cities[n][1]}</div></a><a class="center link" href="#shelf">世界を旅する本棚へ →</a>${invite}
 <h2 id="sources" tabindex="-1">書籍本文からの引用</h2><div class="contents citations">${ex.map((x) => nav("ex" + x.sec, "『" + x.name + "』 " + chapterLabel(x) + " ↑")).join("")}</div><h2>照合先・参考資料（${d.refs.length}件）</h2><small>資料の確認日　2026年12月22日</small><ol>${d.refs.map(([t, m, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t} ↗</a><small>${m}</small></li>`).join("")}</ol><div class="up">${nav("toc", "目次へ戻る ↑")}</div><a class="cta" href="#journal">ほかの街を読む →</a></article>`;
}
function detail(i) {
  const b = books[i],
    j = stops.findIndex(([slug]) => slug === b.slug);
  const story = longreads[j];
  const more = b.notes
    ? `<div class="gold">本を開く前に</div><h2>${b.notes[0]}</h2><p>${b.notes[1]}</p><h3>${b.notes[2]}</h3><p>${b.notes[3]}</p>`
    : "";
  return `<section class="pad essay"><a class="link" href="#shelf">← 本棚へ</a>${cover(b.slug)}
 <div class="gold">${b.country}　／　${b.category}</div><h1 style="font-size:clamp(22px,6.6vw,32px)">${b.title}</h1>
 <p>${b.intro}</p>
 <a class="cta" href="${amazonUrl(b)}" target="_blank" rel="noopener sponsored">［PR］Amazonで見る ↗</a>
 <a class="center link" href="https://iris-institute.com/books/${b.slug}" target="_blank" rel="noopener">Iris Institute の書籍紹介 ↗</a>
 ${more}${story ? `<a class="row" href="${storyUrl(j)}">${pic(cities[j][0])}<div><small>街の物語を読む</small>${cities[j][2]}</div></a>` : ""}
 ${invite}<br><div class="gold">本棚をもう一歩</div>${bookRow(books[b.next])}<a class="center link" href="#shelf">本棚に戻る →</a></section>`;
}
const homeTitle = document.title;
const desktop = matchMedia("(min-width: 700px)");
function cafeEntrance() {
  return `    <div class="themes" id="explore">
      <ul class="cards" aria-label="Iris Caféのテーマ">
        <li><a href="/cafe/history-map/"><img src="images/culture.webp" width="479" height="197" alt="" loading="lazy"><span>世界の文化を知る <b aria-hidden="true">→</b></span></a></li>
        <li><a href="#journal"><img src="images/travel.webp" width="469" height="197" alt="" loading="lazy"><span>旅と暮らし <b aria-hidden="true">→</b></span></a></li>
        <li><a href="#shelf"><img src="images/books.webp" width="479" height="197" alt="" loading="lazy"><span>世界を読む本棚 <b aria-hidden="true">→</b></span></a></li>
      </ul>
</div>`;
}
function render() {
  document.querySelector("#source")?.close();
  clearTimeout(timer);
  let r = location.hash.slice(1),
    html = "",
    home = false;
  r =
    {
      culture: "journal",
      travel: "journal",
      community: "club",
      books: "shelf",
      explore: "journal",
    }[r] || r;
  if (r === "egypt") html = egyptPage();
  else if (/^book[0-7]$/.test(r)) html = detail(+r.slice(-1));
  else if (/^story[0-7]$/.test(r)) html = article(+r.slice(-1));
  else if (r === "journal") html = journal() + invite;
  else if (r === "letter") html = letter();
  else if (r === "club") html = community();
  else if (r === "shelf") html = shelf();
  else if (r === "menu")
    html =
      '<div class="pad menu"><div class="gold">IRIS CAFÉ</div><a href="#home">世界のカフェ</a><a href="#journal">読みもの</a><a href="#shelf">世界を旅する本棚</a><a href="#letter">Iris Café Letter</a><a href="#club">交流・主宰者より</a><a href="/cafe/history-map/">地図で世界史を学ぶ方法</a><a href="/profile/#works">主宰者の本棚</a><a href="/">Iris トップ</a><a href="/profile/">主宰者プロフィール</a><a href="/cafe/news-letter/">ニュースレター登録</a><a href="https://iris-institute.com/" target="_blank" rel="noopener">Iris Institute ↗</a></div>';
  else {
    home = true;
    html =
      '<section class="hero" tabindex="0" aria-label="世界のカフェ。左右キーで街を切り替え、スペースキーで自動送りを停止・再開"></section>' +
      (desktop.matches ? cafeEntrance() : "") +
      journal() +
      shelf() +
      community();
  }
  app.innerHTML =
    '<div class="mast"><header><a href="#home" class="brand">' +
    'Iris Café</a><a style="font-size:25px" aria-label="メニュー" href="#' +
    (r === "menu" ? "home" : "menu") +
    '">' +
    (r === "menu" ? "×" : "☰") +
    '</a></header><nav aria-label="メインナビゲーション"><a href="#home">世界のカフェ</a><a href="#journal">読みもの</a><a href="#shelf">本棚</a><a href="#club">交流</a></nav></div><main tabindex="-1">' +
    html +
    '</main><footer><a href="#home">Iris Café</a><a href="/" class="desktop-only">Iris トップ</a><a class="desktop-only" href="#shelf">本棚</a><a class="desktop-only" href="/profile/#works">主宰者の本棚</a><a href="/profile/">主宰者より</a><a href="#letter">お便り</a><a href="/sitemap.html">サイトマップ</a><a href="https://iris-institute.com/" target="_blank" rel="noopener">Iris Institute ↗</a><p class="disclosure">Amazonのアソシエイトとして、Iris Caféは適格販売により収入を得ています。</p></footer>';
  if (home) startCarousel(document.querySelector(".hero"));
  layoutObserver.disconnect();
  layoutObserver.observe(app.querySelector("main"));
  app.scrollTo(0, 0);
  positionGift();
  if (r === "story" + egyptStory && lastEgypt) {
    let target = lastEgypt === 99 ? "talk" : "ex" + (lastEgypt - 1);
    lastEgypt = 0;
    requestAnimationFrame(() =>
      document.getElementById(target)?.scrollIntoView({ block: "center" }),
    );
  }
  document.title = home
    ? homeTitle
    : (app.querySelector("h1,h2")?.textContent || "メニュー") + "｜Iris Café";
}
const closeGiftButton = '<button type="button" class="gift-close" aria-label="メルマガの案内を閉じる">×</button>';
document.body.insertAdjacentHTML(
  "beforeend",
  `<aside id="gift" aria-label="メルマガ登録特典">${closeGiftButton}<a href="#letter" class="sample"><span>✉</span>見本を読む</a><a href="${official}" target="_blank" rel="noopener">${pic("pdf")}<div><small>メルマガ登録特典・無料 PDF</small><b>世界を読み解く50の問いを受け取る ↗</b></div></a></aside>`,
);
document.body.insertAdjacentHTML(
  "beforeend",
  '<dialog id="source" aria-label="引用と参考資料"></dialog>',
);
document.body.insertAdjacentHTML(
  "beforeend",
  `<aside class="wide-gift" aria-label="メルマガ登録特典">${closeGiftButton}<a href="${official}"><img src="news-letter/images/cover.jpg" width="466" height="660" alt=""><span>世界を読み解く50の問い<strong>メルマガで受け取る →</strong></span></a></aside>`,
);
const gift = document.querySelector(".wide-gift");
function positionGift() {
  if (!desktop.matches || document.documentElement.classList.contains("gift-closed")) return;
  const reserve = gift.getBoundingClientRect();
  const touches = (el) => {
    const r = el.getBoundingClientRect();
    return (
      r.top < reserve.bottom + 4 &&
      r.bottom > reserve.top - 4 &&
      r.left < reserve.right + 4 &&
      r.right > reserve.left - 4
    );
  };
  gift.classList.toggle(
    "away",
    !!app.querySelector(".letter") ||
      Array.from(
        app.querySelectorAll(
          "footer, .hero .caption, .themes span, .journal .row div, .journal details, .community .line-invite, #shelf a, .essay, .menu, .invite",
        ),
      ).some(touches),
  );
}
const layoutObserver = new ResizeObserver(positionGift);
layoutObserver.observe(app);
app.addEventListener("scroll", positionGift, { passive: true });
window.addEventListener("resize", positionGift);
desktop.addEventListener("change", () => {
  if (app.querySelector(".hero")) render();
});
history.scrollRestoration = "manual";
onhashchange = render;
render();
