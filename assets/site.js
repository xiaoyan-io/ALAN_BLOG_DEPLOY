import { catalog } from "./catalog.mjs";
import { initCases } from "./case-review.js";
import { initWorkbench } from "./workbench.js";

const catalogBySlug = new Map(catalog.map(article => [article.slug, article]));
const titleFor = slug => catalogBySlug.get(slug)?.title;
const articlePath = slug => "/articles/" + slug + "/";
const bookmarkKey = "alan-blog:bookmarks";
const historyKey = "alan-blog:reading-history";
const sessionValues = new Map();
const toast = document.querySelector("[data-toast]");
let toastTimer;

function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
    toast.textContent = "";
  }, 2600);
}

function readArray(key) {
  try {
    const data = sessionValues.has(key) ? sessionValues.get(key) : JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function storeArray(key, value) {
  sessionValues.set(key, value);
  try {
    localStorage.setItem(key, JSON.stringify(value));
    sessionValues.delete(key);
    return true;
  } catch {
    return false;
  }
}

function pressSelected(buttons, dataKey, value) {
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset[dataKey] === value)));
}

function selectText(node) {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
}

async function copyPrompt(node) {
  const text = node.textContent.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    notify("已复制提示词");
    return;
  } catch {
    // Clipboard permission may be unavailable inside an embedded preview.
  }
  const active = document.activeElement;
  const buffer = document.createElement("textarea");
  buffer.className = "copy-buffer";
  buffer.value = text;
  buffer.readOnly = true;
  document.body.append(buffer);
  buffer.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // Leave the original text selected for manual copying below.
  } finally {
    buffer.remove();
    active?.focus({ preventScroll: true });
  }
  if (!copied) selectText(node);
  notify(copied ? "已复制提示词" : "已选中提示词，可手动复制");
}

function refreshBookmarks() {
  const saved = new Set(readArray(bookmarkKey));
  document.querySelectorAll("[data-bookmark]").forEach(button => {
    const slug = button.dataset.bookmark;
    const isSaved = saved.has(slug);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", (isSaved ? "取消收藏《" : "收藏《") + titleFor(slug) + "》");
    const label = button.querySelector("span");
    if (label) {
      const removeAction = button.closest("[data-saved-list]");
      label.textContent = isSaved ? (removeAction ? "取消收藏" : "已收藏") : "收藏文章";
    }
  });
}

function articleEntry(article, detail, canRemove) {
  const row = document.createElement("article");
  row.className = "personal-entry";
  const info = document.createElement("div");
  const category = document.createElement("p");
  category.className = "category-label";
  category.textContent = article.categoryLabel;
  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = articlePath(article.slug);
  link.textContent = article.title;
  heading.append(link);
  info.append(category, heading);
  row.append(info);

  if (detail) {
    const time = document.createElement("time");
    time.dateTime = detail.toISOString();
    time.textContent = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeStyle: "short" }).format(detail);
    info.append(time);
  }
  if (canRemove) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary small";
    button.dataset.bookmark = article.slug;
    const label = document.createElement("span");
    button.append(label);
    row.append(button);
  }
  return row;
}

function refreshReadingPage() {
  const page = document.querySelector("[data-personal]");
  if (!page) return;

  const saved = readArray(bookmarkKey)
    .map(slug => catalogBySlug.get(slug))
    .filter(Boolean)
    .map(article => articleEntry(article, null, true));
  const recent = readArray(historyKey)
    .filter(entry => catalogBySlug.has(entry?.slug) && Number.isFinite(Date.parse(entry?.time)))
    .map(entry => articleEntry(catalogBySlug.get(entry.slug), new Date(entry.time), false));

  page.querySelector("[data-saved-list]").replaceChildren(...saved);
  page.querySelector("[data-recent-list]").replaceChildren(...recent);
  page.querySelector("[data-saved-empty]").hidden = saved.length > 0;
  page.querySelector("[data-recent-empty]").hidden = recent.length > 0;
}

function initReading() {
  const opened = document.querySelector("[data-reading-article]")?.dataset.readingArticle;
  if (opened && catalogBySlug.has(opened)) {
    const old = readArray(historyKey).filter(item => item?.slug !== opened);
    storeArray(historyKey, [{ slug: opened, time: new Date().toISOString() }, ...old]);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-bookmark]");
    if (!button) return;
    const slug = button.dataset.bookmark;
    const saved = new Set(readArray(bookmarkKey));
    const isSaved = saved.delete(slug);
    if (!isSaved) saved.add(slug);
    const stored = storeArray(bookmarkKey, [...saved]);
    const insideReadingPage = Boolean(button.closest("[data-saved-list]"));
    refreshReadingPage();
    refreshBookmarks();
    if (insideReadingPage) {
      document.querySelector("[data-saved-list] button, [data-saved-empty]:not([hidden]) a")?.focus();
    }
    notify(stored ? (isSaved ? "已取消收藏" : "已加入收藏") : "浏览器存储不可用，仅在当前页生效");
  });

  const refresh = () => {
    refreshReadingPage();
    refreshBookmarks();
  };
  refresh();
  window.addEventListener("storage", event => {
    if ([bookmarkKey, historyKey].includes(event.key)) refresh();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) refresh();
  });
}

function initFilters() {
  const area = document.querySelector("[data-filters]");
  if (!area) return;
  const search = area.querySelector("input[type=search]");
  const buttons = [...area.querySelectorAll("[data-category]")];
  const cards = [...area.querySelectorAll("[data-article]")];
  const count = area.querySelector("[data-result-count]");
  const empty = area.querySelector("[data-no-results]");
  const url = new URL(location.href);
  const available = new Set(buttons.map(button => button.dataset.category));
  const initialCategory = url.searchParams.get("category");
  let category = available.has(initialCategory) ? initialCategory : "all";

  search.value = url.searchParams.get("q") || "";

  function update() {
    const query = search.value.trim();
    const words = query.normalize("NFKC").toLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    cards.forEach(card => {
      const article = catalogBySlug.get(card.dataset.article);
      const inCategory = category === "all" || article.category === category;
      const shown = inCategory && words.every(word => article.searchText.includes(word));
      card.hidden = !shown;
      if (shown) matches += 1;
    });
    count.textContent = matches + " 篇文章";
    empty.hidden = matches > 0;
    pressSelected(buttons, "category", category);

    const next = new URL(location.href);
    if (query) next.searchParams.set("q", query);
    else next.searchParams.delete("q");
    if (category === "all") next.searchParams.delete("category");
    else next.searchParams.set("category", category);
    next.searchParams.delete("focus");
    if (next.href !== location.href) history.replaceState(null, "", next);
  }

  search.addEventListener("input", update);
  buttons.forEach(button => button.addEventListener("click", () => {
    category = button.dataset.category;
    update();
  }));
  area.querySelector("[data-reset-filters]").addEventListener("click", () => {
    search.value = "";
    category = "all";
    update();
    search.focus();
  });
  update();
  if (url.searchParams.get("focus") === "search") search.focus();
}

function initArticleTools() {
  document.querySelectorAll("[data-template]").forEach(panel => {
    const buttons = [...panel.querySelectorAll("[data-template-lang]")];
    const blocks = [...panel.querySelectorAll("[data-template-text]")];
    let lang = blocks[0].dataset.templateText;
    buttons.forEach(button => button.addEventListener("click", () => {
      lang = button.dataset.templateLang;
      pressSelected(buttons, "templateLang", lang);
      blocks.forEach(block => { block.hidden = block.dataset.templateText !== lang; });
    }));
    panel.querySelector("[data-copy-template]").addEventListener("click", () => {
      copyPrompt(blocks.find(block => block.dataset.templateText === lang));
    });
  });
  document.querySelectorAll("[data-checklist]").forEach(list => {
    const key = "alan-blog:checklist:" + list.dataset.checklist;
    const checked = new Set(readArray(key));
    const items = Array.from(list.querySelectorAll("input"));
    items.forEach(input => { input.checked = checked.has(input.value); });
    list.addEventListener("change", () => {
      storeArray(key, items.filter(input => input.checked).map(input => input.value));
    });
  });
}

initReading();
initFilters();
initArticleTools();
initWorkbench({ copyPrompt, pressSelected });
initCases({ copyPrompt, pressSelected });
