const form = document.querySelector("#filters");
const query = document.querySelector("#query");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const buttons = [...form.querySelectorAll("[data-category]")];
let category = "all";

function normalize(value) {
  return value.normalize("NFKC").toLocaleLowerCase("ja").trim();
}

const books = [...document.querySelectorAll(".book")].map(element => ({
  element,
  search: normalize(element.textContent + " " + element.dataset.keywords),
  groups: element.dataset.groups.split(" ")
}));

function updateCatalog() {
  const terms = normalize(query.value).split(/\s+/u).filter(Boolean);
  let visible = 0;

  for (const book of books) {
    const matchesCategory = category === "all" || book.groups.includes(category);
    const matchesSearch = terms.every(term => book.search.includes(term));
    book.element.hidden = !matchesCategory || !matchesSearch;
    if (!book.element.hidden) visible += 1;
  }
  count.textContent = `${visible}冊`;
  empty.hidden = visible !== 0;
}

function updateCategory() {
  const requested = location.hash.slice(1);
  category = buttons.some(button => button.dataset.category === requested) ? requested : "all";
  for (const button of buttons) {
    button.setAttribute("aria-pressed", button.dataset.category === category);
  }
  updateCatalog();
}

form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  const value = button.dataset.category;
  history.replaceState(null, "", value === "all" ? location.pathname + location.search : `#${value}`);
  updateCategory();
});
query.addEventListener("input", updateCatalog);
window.addEventListener("hashchange", updateCategory);
updateCategory();
form.hidden = false;
