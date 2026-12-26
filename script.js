const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector("#book-search");
const categoryButtons = [...document.querySelectorAll(".category-button")];
const productCards = [...document.querySelectorAll(".product-card")];
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const bagCount = document.querySelector(".bag-count");
const bagButton = document.querySelector(".bag-button");
const yearElement = document.querySelector("#copyright-year");

let activeCategory = "All";
let bagItems = 0;

function closeMenu() {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
  siteNav?.classList.remove("is-open");
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelector('[data-scroll-to="search"]')?.addEventListener("click", () => {
  searchInput?.scrollIntoView({ behavior: "smooth", block: "center" });
  searchInput?.focus();
});

function applyFilters() {
  const query = searchInput?.value.trim().toLowerCase() ?? "";
  let visibleCount = 0;

  productCards.forEach((card) => {
    const category = card.dataset.category ?? "";
    const title = card.dataset.title?.toLowerCase() ?? "";
    const author = card.dataset.author?.toLowerCase() ?? "";
    const matchesCategory = activeCategory === "All" || category === activeCategory;
    const matchesSearch = !query || title.includes(query) || author.includes(query);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (resultCount) {
    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "book" : "books"}`;
  }
  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category ?? "All";
    categoryButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    applyFilters();
  });
});

searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
  document.querySelector("#featured")?.scrollIntoView({ behavior: "smooth" });
});

searchInput?.addEventListener("input", applyFilters);

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.getAttribute("aria-pressed") === "true";
    const title = button.closest(".product-card")?.dataset.title ?? "Book";
    button.setAttribute("aria-pressed", String(!isSaved));
    button.classList.toggle("is-saved", !isSaved);
    button.textContent = isSaved ? "♡" : "♥";
    button.setAttribute(
      "aria-label",
      `${isSaved ? "Add" : "Remove"} ${title} ${isSaved ? "to" : "from"} saved books`,
    );
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    bagItems += 1;
    bagCount.textContent = String(bagItems);
    bagButton?.setAttribute(
      "aria-label",
      `Shopping bag with ${bagItems} ${bagItems === 1 ? "item" : "items"}`,
    );
    bagCount?.setAttribute("aria-label", `${bagItems} ${bagItems === 1 ? "item" : "items"}`);
    button.textContent = "Added";
    window.setTimeout(() => {
      button.textContent = "Add to bag";
    }, 900);
  });
});

document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const input = form.querySelector("input");
  if (!input?.checkValidity()) return;
  input.value = "";
  input.placeholder = "You're on the list";
});

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
