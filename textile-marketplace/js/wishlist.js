import { fetchJson } from "./api.js";

const KEY = "tm_wishlist";

export async function ensureWishlistInitialized(dataPath) {
  const current = readWishlist();
  if (current.length > 0) return current;
  const fallback = await fetchJson(dataPath);
  saveWishlist(fallback);
  return fallback;
}

export function readWishlist() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWishlist(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function isInWishlist(id) {
  const items = readWishlist();
  return items.some((x) => Number(x.id) === Number(id));
}

export function addToWishlist(item) {
  const items = readWishlist();
  if (items.some((x) => Number(x.id) === Number(item.id))) return items;
  const next = [{ id: item.id, name: item.name, price: item.price, image: item.image }, ...items];
  saveWishlist(next);
  return next;
}

export function removeFromWishlist(id) {
  const items = readWishlist();
  const next = items.filter((x) => Number(x.id) !== Number(id));
  saveWishlist(next);
  return next;
}

export function wishlistCount() {
  return readWishlist().length;
}

