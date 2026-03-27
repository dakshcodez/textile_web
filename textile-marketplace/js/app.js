import { applyTranslations, getLanguage, setLanguage, t } from "./i18n.js";
import { ensureWishlistInitialized, wishlistCount } from "./wishlist.js";

function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    const target = href.split("/").pop();
    if (target === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function setWishlistBadges() {
  const count = wishlistCount();
  document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
    el.textContent = String(count);
  });
}

function setupMobileNav() {
  const btn = document.querySelector("[data-mobile-toggle]");
  const nav = document.querySelector(".nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

function setupLanguageToggle() {
  const btn = document.querySelector("[data-lang-toggle]");
  const label = document.querySelector("[data-lang-label]");
  if (!btn) return;

  const render = () => {
    const lang = getLanguage();
    if (label) label.textContent = lang === "hi" ? t("common.hindi") : t("common.english");
    btn.setAttribute("aria-label", t("common.language"));
  };

  btn.addEventListener("click", () => {
    const next = getLanguage() === "hi" ? "en" : "hi";
    setLanguage(next);
    applyTranslations(document);
    render();
  });

  render();
}

export async function initApp({ wishlistDefaultPath } = {}) {
  if (wishlistDefaultPath) {
    await ensureWishlistInitialized(wishlistDefaultPath);
  }
  applyTranslations(document);
  setActiveNav();
  setWishlistBadges();
  setupMobileNav();
  setupLanguageToggle();

  window.addEventListener("storage", () => {
    setWishlistBadges();
  });
}

