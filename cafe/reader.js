// The static city articles carry their own references, without loading the other cities.
function jumpTo(id) {
  const node = document.getElementById(id);
  if (!node) return;
  node.scrollIntoView({ block: "start" });
  node.focus({ preventScroll: true });
}
function showSource(_city, number) {
  const sources = document.querySelectorAll("article > ol > li");
  const source = sources[number - 1];
  if (!source) return;
  const dialog = document.getElementById("source");
  const link = source.querySelector("a").cloneNode(true);
  const heading = document.createElement("h3");
  heading.textContent = link.textContent.replace(/ ↗$/, "");
  const label = document.createElement("div");
  label.className = "gold";
  label.textContent = "SOURCE　" + number + " / " + sources.length;
  const text = document.createElement("p");
  text.className = "body";
  text.textContent = source.querySelector("small").textContent;
  const host = document.createElement("small");
  host.textContent = link.hostname;
  link.className = "cta";
  link.textContent = "資料の原文を開く ↗";
  const close = document.createElement("button");
  close.className = "center";
  close.textContent = "閉じて本文に戻る";
  close.autofocus = true;
  close.onclick = () => dialog.close();
  dialog.replaceChildren(label, heading, text, host, link, close);
  dialog.showModal();
}
