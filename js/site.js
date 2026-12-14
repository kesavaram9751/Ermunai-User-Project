/* =========================================================
   ERMUNAI — Storefront logic for the "ermunai 2" design.
   Layout (header, drawers, footer), live catalogue from Supabase,
   cart (same localStorage format the Razorpay checkout and server
   quote use), wishlist, and the page renderers.
   ========================================================= */
import {
  initializeApp, getSupabase, getAuth, onAuthStateChanged, signOut,
  collection, getDocs, doc, getDoc, updateDoc, arrayUnion, arrayRemove, addDoc
} from "./supabase-compat.js?v=20261211";
import { trackStorefront } from "./storefront-analytics.js?v=20261211";

export const app = initializeApp();
export const db = getSupabase(app);
export const auth = getAuth(app);
export { trackStorefront, signOut };

/* ---------- Store details (overridden by Settings → Homepage → Footer in the admin) ---------- */
export const STORE = {
  brand: "Ermunai Organic Farm Foods",
  phone: "+91 98412 31996",
  phoneAlt: "+91 98407 52833",
  whatsapp: "919840752833",
  email: "info@ermunaiorganicfarmfoods.com",
  address: "Plot No. 5, 1/328, Sabari Salai, Ayyappan Nagar, Madipakkam, Chennai - 600091",
  fssai: "12425008002307",
  gstin: "33AKAPR8721K1ZZ",
  currency: "₹",
  socials: {
    insta: "https://www.instagram.com/ermunaiorganic",
    fb: "https://www.facebook.com/ermunaiorganicfoods",
    yt: "https://www.youtube.com/@ermunaiorganicfarm",
    in: "https://www.linkedin.com/in/ermunai-organic-farm-217035363/"
  }
};

/* ---------- Categories: database keys → design presentation ---------- */
export const CATEGORIES = [
  { id: "readyToCookMixes", name: "Ready-to-Cook Mixes", short: "Ready-to-Cook", desc: "Adai, dosa, pongal & more with native millets and pulses", icon: "pot", img: "dosaLeaf", color: "#4f7d3a", color2: "#e6c36a" },
  { id: "idliPodi", name: "Idli Podis", short: "Idli Podis", desc: "Traditional podis for idli, dosa & hot rice", icon: "bowl", img: "idliPodi", color: "#b4472b", color2: "#f7dc93" },
  { id: "instantSoup", name: "Instant Soup Mixes", short: "Soup Mixes", desc: "Warm, herb-rich bowls for busy evenings", icon: "soup", img: "soupGreen", color: "#c8862a", color2: "#f3d79a" },
  { id: "instant", name: "Instant Products", short: "Instant", desc: "Quick breakfast & health-mix staples", icon: "bolt", img: "oatmeal", color: "#6b5b2a", color2: "#e8dcae" },
  { id: "readytoserve", name: "Ready to Serve", short: "Ready to Serve", desc: "Open, heat and enjoy traditional favourites", icon: "plate", img: "thali", color: "#24503a", color2: "#a9d0b4" },
  { id: "herbal", name: "Herbal Products", short: "Herbal", desc: "Traditional herbal products for everyday care", icon: "leaf", img: "chamomile", color: "#3f6b45", color2: "#cfe0a0" },
  { id: "combo", name: "Combo Offers", short: "Combos", desc: "Curated packs of our favourites", icon: "gift", img: "jars", color: "#1d3a2a", color2: "#e0a43a" }
];
const CAT_ALIASES = { readyToCook: "readyToCookMixes", soup: "instantSoup", readyToServe: "readytoserve", "ready-to-serve": "readytoserve", "idli-podi": "idliPodi", "ready-to-cook": "readyToCookMixes" };
export const catOf = id => CATEGORIES.find(c => c.id === (CAT_ALIASES[id] || id)) || { id, name: id || "Products", short: id || "", desc: "", icon: "grain", img: "grains", color: "#4f7d3a", color2: "#e6c36a" };

/* ---------- Decorative photography (Unsplash License, see ermunai 2/IMAGE-CREDITS.md) ---------- */
export const IMG = {
  heroSpread: "1787024231387-edccb8c44700", dosaLeaf: "1694849789325-914b71ab4075", dosaTray: "1743517894265-c86ab035adef",
  dosa3: "1751560455942-f859f1215826", idliPodi: "1788621879512-0aefb7a774ff", idliLeaf: "1741376509047-66dae5df90f9",
  idliCoffee: "1741376509187-0b683c764294", soupGreen: "1626200419199-391ae4be7a41", soupGreen2: "1579812594878-7359f3ce543d",
  turmeric: "1768729340164-7d83fe18384d", spiceSpoons: "1641296834707-bbe46429d945", chili: "1547332226-395d746d139a",
  grains: "1574484272652-79d73e4a3992", porridgeBrown: "1574484292000-0dde0fb1b228", porridgePurple: "1543363364-98d2b51b47fb",
  oatmeal: "1702648982253-8b851013e81f", riceField: "1709412443558-2a83ec415748", farmerTN: "1695566371418-fd617877ab3a",
  farmerHarvest: "1530507629858-e4977d30e9e0", thali: "1742281257707-0c7f7e5ca9c6", curdRice: "1633383718081-22ac93e3db65",
  lemonRice: "1612183078948-11291ada6356", chamomile: "1636406519300-e37e44598da8", jars: "1509043183980-23be96ae4109",
  sesame: "1705026042359-2d5b761845f3"
};
export function imgUrl(key, w) {
  const v = IMG[key] || key;
  if (/^(https?:|\/|\.|images\/)/.test(v)) return v;
  return `https://images.unsplash.com/photo-${v}?auto=format&fit=crop&w=${w || 800}&q=75`;
}

/* ---------- Helpers ---------- */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const money = n => STORE.currency + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
const slug = v => String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
export const productHref = p => window.storefrontSeo?.managed ? `/product/${slug(p.name)}--${encodeURIComponent(p.id)}` : `product.html?id=${encodeURIComponent(p.id)}`;
export const shopHref = catId => `shop.html?category=${encodeURIComponent(catId)}`;
const page = document.body.dataset.page;

/* Supabase Storage resizes on the fly (WebP for browsers that accept it). */
const STORAGE_OBJECT = "/storage/v1/object/public/";
export function storageUrl(src, width) {
  if (!width || typeof src !== "string" || !src.includes(STORAGE_OBJECT) || src.includes("?")) return src || "";
  return src.replace(STORAGE_OBJECT, "/storage/v1/render/image/public/") + `?width=${width}&quality=72&resize=contain`;
}

/* ---------- Icons (stroke) ---------- */
const I = {
  search: '<path d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/>',
  grain: '<path d="M12 21V8"/><path d="M12 8c-3 0-4-3-4-5 2 0 4 1 4 5zM12 8c3 0 4-3 4-5-2 0-4 1-4 5zM12 13c-3 0-4-3-4-5 2 0 4 1 4 5zM12 13c3 0 4-3 4-5-2 0-4 1-4 5zM12 18c-3 0-4-3-4-5 2 0 4 1 4 5zM12 18c3 0 4-3 4-5-2 0-4 1-4 5z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pot: '<path d="M4 10h16v3a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-3z"/><path d="M2 10h20M9 6c0-1 1-2 1-3M14 6c0-1 1-2 1-3"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c1-2 3-2 4 0s3 2 4 0"/>',
  soup: '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 8V5M12 8V3M16 8V5"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  gift: '<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9S10 4 7.5 5 9 9 12 9zm0 0s2-5 4.5-4S15 9 12 9z"/>',
  hand: '<path d="M7 11V5a2 2 0 0 1 4 0v5"/><path d="M11 10V4a2 2 0 0 1 4 0v6"/><path d="M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3l-2-4a2 2 0 0 1 3-2l1 1"/>',
  mill: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  home: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/>',
  fb: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
  yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6M12 13v4"/>',
  sprout: '<path d="M12 21v-9"/><path d="M12 12C12 7 8 5 4 5c0 4 3 7 8 7zM12 10c0-4 3-7 8-7 0 5-3 7-8 7z"/>',
  logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>'
};
export const ic = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${I[n] || ""}</svg>`;

/* Real Ermunai logo (replaces the design's SVG mark) */
const LOGO = `<img src="./images/logo-160.jpg" alt="" width="46" height="46" decoding="async">`;

/* ---------- Pack illustration (fallback while a photo loads, and decorative uses) ---------- */
export function pack(p, cls = "") {
  const cat = catOf(p.cat);
  return `<div class="pack ${cls}" style="--c:${p.c || cat.color};--c2:${p.c2 || cat.color2}">
    <div class="lbl"><div class="brand">ERMUNAI</div><div class="brand-sub">ORGANIC FARM FOODS</div>
    <div class="win"></div><div class="nm">${esc(p.name)}</div><div class="ta"></div>
    <div class="band">${esc((cat.short || "").toUpperCase())}${p.size ? " · " + esc(p.size) : ""}</div></div></div>`;
}

/* ---------- Photos ---------- */
export function photo(key, { w = 800, cls = "", alt = "", pos = "50% 50%", eager = false } = {}) {
  const sizes = [w / 2, w, w * 1.5].map(Math.round);
  return `<img class="ph ${cls}" src="${imgUrl(key, w)}" srcset="${sizes.map(x => imgUrl(key, x) + " " + x + "w").join(", ")}" sizes="(max-width:640px) 100vw, ${w}px"
    alt="${esc(alt)}" style="object-position:${pos}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.onerror=null;this.classList.add('ph-fail')">`;
}
/** A real product photo from Supabase Storage, resized; falls back to the original file, then to the pack illustration. */
export function productPhoto(src, { w = 520, alt = "", eager = false, cls = "prod" } = {}) {
  if (!src) return "";
  const widths = [Math.round(w * 0.6), w, Math.round(w * 1.6)];
  const resized = storageUrl(src, w);
  const srcset = resized === src ? "" : `srcset="${widths.map(x => storageUrl(src, x) + " " + x + "w").join(", ")}" sizes="(max-width:640px) 50vw, ${w}px"`;
  return `<img class="ph ${cls}" src="${esc(resized)}" ${srcset} data-original="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
    onerror="if(this.dataset.original&&this.src!==this.dataset.original){this.removeAttribute('srcset');this.src=this.dataset.original}else{this.onerror=null;this.classList.add('ph-fail')}">`;
}
export const thumb = p => `<div class="thumb">${pack(p)}${productPhoto(p.img || p.image, { w: 160, alt: p.name })}</div>`;

/* ---------- Live catalogue ---------- */
export let PRODUCTS = [];
let productsPromise;
const toBool = v => v === true || v === "true" || v === 1;
function mapProduct(r) {
  const images = [r.image, ...(Array.isArray(r.images) ? r.images : [])].filter((v, i, a) => typeof v === "string" && v && a.indexOf(v) === i);
  const qv = Number(r.quantityValue) || 0;
  const qt = String(r.quantityType || "").trim();
  const price = Number(r.price ?? r.amount ?? 0);
  const mrp = Number(r.oldPrice || r.mrp || 0);
  const cat = catOf(r.category);
  return {
    id: r.id, name: r.name || "Product", cat: cat.id, price, mrp: mrp > price ? mrp : 0,
    size: qv && qt ? `${qv} ${qt}` : "", quantityValue: qv || "", quantityType: qt,
    stock: Number(r.stock ?? 0), featured: toBool(r.featured), disabled: toBool(r.disabled),
    created: Date.parse(r.createdAt || r.updatedAt || "") || 0,
    desc: r.description || "", ingredients: r.ingredients || "", preparation: r.preparation || "",
    allergens: r.allergens || "", storage: r.storage || "", shelfLife: r.shelfLife || "",
    images, img: images[0] || "", c: cat.color, c2: cat.color2, tag: ""
  };
}
export function loadProducts() {
  productsPromise ||= getDocs(collection(db, "products"))
    .then(snap => snap.docs.map(d => mapProduct({ id: d.id, ...d.data() })).filter(p => !p.disabled))
    .catch(error => { console.warn("Products unavailable:", error); return []; })
    .then(list => {
      const newest = new Set([...list].filter(p => !p.featured).sort((a, b) => b.created - a.created).slice(0, 4).map(p => p.id));
      list.forEach(p => {
        p.tag = p.stock <= 0 ? "Sold out" : p.cat === "combo" ? "Combo" : p.featured ? "Featured" : newest.has(p.id) ? "New" : "";
      });
      PRODUCTS = list;
      refreshCartFromCatalogue();
      return list;
    });
  return productsPromise;
}
const earlyProducts = new Map(); // products fetched on their own before the catalogue finished loading
export const byId = id => PRODUCTS.find(p => p.id === id) || earlyProducts.get(id);

let settingsPromise;
export function loadSettings() {
  settingsPromise ||= getDoc(doc(db, "settings", "homepage"))
    .then(snap => {
      const data = snap.exists() ? snap.data() || {} : {};
      const f = data.footer || {};
      if (f.email) STORE.email = f.email;
      if (f.address) STORE.address = String(f.address).replace(/^Manufacturing Unit:\s*/i, "");
      if (f.phone) {
        const nums = String(f.phone).split("/").map(s => s.trim()).filter(Boolean);
        STORE.phone = nums[0] || STORE.phone;
        STORE.phoneAlt = nums[1] || "";
      }
      fillStoreDetails();
      return data;
    })
    .catch(() => ({}));
  return settingsPromise;
}
export function fillStoreDetails() {
  $$("[data-store]").forEach(el => {
    const key = el.dataset.store;
    if (key === "phones") el.textContent = [STORE.phone, STORE.phoneAlt].filter(Boolean).join(" / ");
    else if (STORE[key]) el.textContent = STORE[key];
  });
  $$("[data-store-href]").forEach(el => {
    const key = el.dataset.storeHref;
    if (key === "tel") el.href = "tel:" + STORE.phone.replace(/\s/g, "");
    if (key === "mail") el.href = "mailto:" + STORE.email;
    if (key === "wa") el.href = "https://wa.me/" + STORE.whatsapp;
  });
}

let blogsPromise;
export function loadBlogs() {
  blogsPromise ||= getDocs(collection(db, "blogs"))
    .then(snap => snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(b => (b.status || "published") === "published")
      .sort((a, b) => String(b.publishedAt || b.updatedAt || "").localeCompare(String(a.publishedAt || a.updatedAt || ""))))
    .catch(() => []);
  return blogsPromise;
}
export function blogDate(v) {
  if (!v) return "";
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
export const blogHref = b => { const k = b.slug || b.id; return window.storefrontSeo?.managed ? `/blog/${encodeURIComponent(k)}` : `blog.html?post=${encodeURIComponent(k)}`; };
export function blogCard(b, i = 0) {
  const media = b.image ? productPhoto(b.image, { w: 600, alt: b.imageAlt || b.title, cls: "" }) : photo("grains", { w: 600 });
  const date = blogDate(b.publishedAt || b.updatedAt);
  return `<a href="${esc(blogHref(b))}" class="rcard rv" style="transition-delay:${(i % 3) * .1}s"><div class="rcard-media">${media}<span class="time">${esc(b.readTime || "5 min read")}</span></div><div class="rcard-body"><small>${esc(b.category || "Farm Stories")}${date ? " · " + esc(date) : ""}</small><h3>${esc(b.title || "Untitled story")}</h3><p>${esc(b.excerpt || "")}</p></div></a>`;
}

/* ---------- Auth ---------- */
export let currentUser = null;
let resolveAuth;
export const authReady = new Promise(r => { resolveAuth = r; });

/* ---------- Cart (shared format with checkout.html and the server quote) ---------- */
const cartKey = () => currentUser ? `cart_${currentUser.uid || currentUser.id}` : "cart_guest";
export const getCartKey = cartKey;
export function getCart() {
  try { const c = JSON.parse(localStorage.getItem(cartKey()) || "[]"); return Array.isArray(c) ? c : []; } catch { return []; }
}
export function setCart(cart) {
  try { localStorage.setItem(cartKey(), JSON.stringify(cart)); } catch { /* storage unavailable */ }
  renderCartUI();
}
export const cartQty = (cart = getCart()) => cart.reduce((s, i) => s + Number(i.qty || 1), 0);
export const cartSubtotal = (cart = getCart()) => cart.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
function refreshCartFromCatalogue() {
  if (!PRODUCTS.length) return;
  const cart = getCart();
  let changed = false;
  cart.forEach(item => {
    const p = byId(item.id);
    if (!p || item.variantName) return;
    if (item.price !== p.price || item.name !== p.name || item.image !== p.img) {
      Object.assign(item, { price: p.price, name: p.name, image: p.img, quantityValue: p.quantityValue, quantityType: p.quantityType });
      changed = true;
    }
  });
  if (changed) setCart(cart); else renderCartUI();
}
export function addToCart(id, qty = 1) {
  const p = byId(id);
  if (!p) return false;
  if (p.stock <= 0) { toast(`${esc(p.name)} is sold out`); return false; }
  const cart = getCart();
  const existing = cart.find(i => i.id === id && !i.variantName);
  const inCart = existing ? Number(existing.qty || 0) : 0;
  if (inCart + qty > p.stock) { toast(`Only ${p.stock} in stock for ${esc(p.name)}`); return false; }
  if (existing) existing.qty = inCart + qty;
  else cart.push({ id: p.id, name: p.name, price: p.price, image: p.img, qty, quantityValue: p.quantityValue, quantityType: p.quantityType, category: p.cat, variantName: "" });
  setCart(cart);
  toast(`${esc(p.name)} added to cart`, true);
  const cc = $(".cart-count"); if (cc) { cc.classList.remove("bump"); void cc.offsetWidth; cc.classList.add("bump"); }
  void trackStorefront("add_to_cart", [{ ...p, qty }]);
  return true;
}
function setQty(idx, q) {
  const cart = getCart();
  if (!cart[idx]) return;
  const p = byId(cart[idx].id);
  if (q < 1) cart.splice(idx, 1);
  else if (p && q > p.stock) { toast(`Only ${p.stock} in stock`); return; }
  else cart[idx].qty = q;
  setCart(cart);
}

/* ---------- Pricing rules (mirror the server quote in checkout-quote.js) ---------- */
export const COUPON = "FARM10";
function weightG(item) {
  const v = Number(item.quantityValue || 0);
  const t = String(item.quantityType || "").toLowerCase();
  if (!v) return 250;
  if (t === "g" || t === "ml") return v;
  if (t === "kg" || t === "l" || t === "lt") return v * 1000;
  return 250;
}
// Test PIN code with ₹0 shipping (keep in sync with FREE_SHIPPING_TEST_PINS in checkout-quote.js).
const FREE_SHIPPING_TEST_PINS = ["123456"];
export function shippingFor(pin, items, express = false) {
  if (!/^\d{6}$/.test(pin || "") || !items.length) return 0;
  if (FREE_SHIPPING_TEST_PINS.includes(pin)) return 0;
  const region = /^60/.test(pin) ? 50 : /^[56]/.test(pin) ? 70 : 100;
  const weight = items.reduce((s, i) => s + weightG(i) * Number(i.qty || 1), 0);
  const extra = weight > 2000 ? 100 : weight > 1000 ? 60 : weight > 500 ? 30 : 0;
  return region + extra + (express ? 50 : 0);
}
export function totals(cart = getCart(), { pin = "", coupon = "", express = false } = {}) {
  const subtotal = cartSubtotal(cart);
  const discount = String(coupon).trim().toUpperCase() === COUPON ? Math.min(35, subtotal) : 0;
  const shipping = shippingFor(pin, cart, express);
  const tax = Math.round(subtotal * 0.05);
  return { subtotal, discount, shipping, tax, total: subtotal - discount + shipping + tax };
}

/* ---------- Wishlist (local, synced to the customer's profile when signed in) ---------- */
let wish = (() => { try { return JSON.parse(localStorage.getItem("erm_wish") || "[]"); } catch { return []; } })();
const saveWish = () => { try { localStorage.setItem("erm_wish", JSON.stringify(wish)); } catch { /* ignore */ } };
export const inWish = id => wish.includes(id);
async function syncWishFromProfile() {
  if (!currentUser) return;
  try {
    const snap = await getDoc(doc(db, "users", currentUser.uid));
    const remote = snap.exists() ? snap.data().wishlist || [] : [];
    const missing = wish.filter(id => !remote.includes(id));
    wish = [...new Set([...remote, ...wish])]; saveWish();
    if (missing.length) await updateDoc(doc(db, "users", currentUser.uid), { wishlist: arrayUnion(...missing) });
    $$(".wish").forEach(b => b.classList.toggle("on", wish.includes(b.dataset.id)));
    window.dispatchEvent(new Event("wishchange"));
  } catch (error) { console.warn("Wishlist sync failed:", error); }
}
function toggleWish(id) {
  const on = !wish.includes(id);
  wish = on ? [...wish, id] : wish.filter(w => w !== id);
  saveWish();
  $$(".wish").forEach(b => { if (b.dataset.id === id) b.classList.toggle("on", on); });
  toast(on ? "Saved to your wishlist" : "Removed from your wishlist");
  if (currentUser) {
    updateDoc(doc(db, "users", currentUser.uid), { wishlist: on ? arrayUnion(id) : arrayRemove(id) })
      .catch(error => console.warn("Wishlist update failed:", error));
  }
  window.dispatchEvent(new Event("wishchange"));
}

/* ---------- Layout ---------- */
const NAV = [["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["about.html", "Our Story", "about"], ["blog.html", "Blog", "blog"], ["feedback.html", "Certifications", "feedback"], ["contact.html", "Contact", "contact"]];
const ANNOUNCE = ["Delivery across India in 3–7 business days", "FSSAI licensed · Made in Chennai", "Secure payments via Razorpay", "Bulk orders welcome on WhatsApp", "Traditional South Indian recipes"];
function layout() {
  const active = document.body.dataset.nav || page;
  const links = NAV.map(([h, t, id]) => `<a href="${h}" class="${active === id ? "active" : ""}">${t}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="preloader"><div class="logo-mark img">${LOGO}</div></div>
  <div class="progress"></div>
  <div class="announce"><div class="announce-track">${Array(2).fill(ANNOUNCE.map(t => `<span>${t}</span>`).join("")).join("")}</div></div>
  <header class="header"><div class="wrap nav">
    <a href="index.html" class="logo" aria-label="Ermunai Organic Farm Foods home"><span class="logo-mark img">${LOGO}</span><span class="logo-text"><b>ERMUNAI</b><small>Organic Farm Foods</small></span></a>
    <nav class="menu">${links}</nav>
    <div class="nav-actions">
      <button class="icon-btn" data-open="search" aria-label="Search">${ic("search")}</button>
      <a class="icon-btn hide-sm" href="shop.html#wishlist" aria-label="Wishlist">${ic("heart")}</a>
      <a class="icon-btn acct hide-sm" id="acctBtn" href="login.html" aria-label="Sign in">${ic("user")}</a>
      <button class="icon-btn" data-open="cart" aria-label="Cart">${ic("bag")}<span class="cart-count">0</span></button>
      <button class="icon-btn burger" data-open="menu" aria-label="Menu">${ic("menu")}</button>
    </div></div></header>
  <div class="scrim"></div>
  <div class="search-ov"><div class="search-box"><input type="search" placeholder="Search millet mixes, podis, soups…" aria-label="Search products"><div class="search-results"></div></div></div>
  <aside class="drawer" id="menuDrawer"><div class="drawer-head"><h3>Menu</h3><button class="icon-btn" data-close aria-label="Close">${ic("x")}</button></div><nav class="mnav">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="cart.html">Cart</a><a href="shop.html#wishlist">Wishlist</a><a href="login.html" id="mnavAcct">Sign in</a></nav></aside>
  <aside class="drawer" id="cartDrawer"><div class="drawer-head"><h3>Your Cart</h3><button class="icon-btn" data-close aria-label="Close">${ic("x")}</button></div><div class="cart-items"></div><div class="cart-foot"></div></aside>
  `);
  const shopLinks = CATEGORIES.slice(0, 6).map(c => `<li><a href="${shopHref(c.id)}">${c.name}</a></li>`).join("");
  document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer"><div class="wrap">
    <div class="foot-grid">
      <div><a href="index.html" class="logo"><span class="logo-mark img">${LOGO}</span><span class="logo-text"><b>ERMUNAI</b><small style="color:var(--turmeric)">Organic Farm Foods</small></span></a>
        <p>Where heritage meets health. Traditional South Indian millet mixes, podis and soups — made in our FSSAI-licensed unit in Chennai.</p>
        <div class="socials"><a href="${STORE.socials.insta}" target="_blank" rel="noopener" aria-label="Instagram">${ic("insta")}</a><a href="${STORE.socials.fb}" target="_blank" rel="noopener" aria-label="Facebook">${ic("fb")}</a><a href="${STORE.socials.yt}" target="_blank" rel="noopener" aria-label="YouTube">${ic("yt")}</a><a href="${STORE.socials.in}" target="_blank" rel="noopener" aria-label="LinkedIn">${ic("in")}</a></div></div>
      <div><h5>Shop</h5><ul>${shopLinks}</ul></div>
      <div><h5>Help</h5><ul><li><a href="about.html">Our Story</a></li><li><a href="blog.html">Farm Stories &amp; Blog</a></li><li><a href="feedback.html">Certifications &amp; Reviews</a></li><li><a href="purchase.html">My Orders</a></li><li><a href="shipping-policy.html">Shipping Policy</a></li><li><a href="cancellation-and-refund-policy.html">Refund Policy</a></li><li><a href="privacy-policy.html">Privacy Policy</a></li><li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li></ul></div>
      <div><h5>Get in touch</h5><ul class="foot-contact">
        <li>${ic("pin")}<span data-store="address">${esc(STORE.address)}</span></li>
        <li>${ic("phone")}<a data-store="phones" data-store-href="tel" href="tel:${STORE.phone.replace(/\s/g, "")}">${esc(STORE.phone)} / ${esc(STORE.phoneAlt)}</a></li>
        <li>${ic("mail")}<a data-store="email" data-store-href="mail" href="mailto:${STORE.email}">${esc(STORE.email)}</a></li>
        <li>${ic("shield")}<span>FSSAI Lic. ${STORE.fssai}</span></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} Ermunai Organic Farm Foods. All rights reserved. · GSTIN ${STORE.gstin}</span><div class="pay"><span>UPI</span><span>VISA</span><span>RuPay</span><span>Razorpay</span></div></div>
  </div></footer>
  <a class="wa" href="https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hi Ermunai! I'd like to place an order.")}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm5.6 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13 13 0 0 1-5-4.4c-.4-.5-1-1.5-1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.2 1.4z"/></svg></a>
  <div class="toast" role="status" aria-live="polite">${ic("check")}<span></span></div>`);

  const scrim = $(".scrim");
  const closeAll = () => { $$(".drawer").forEach(d => d.classList.remove("open")); scrim.classList.remove("show"); $(".search-ov").classList.remove("open"); $(".filters")?.classList.remove("open"); };
  window.closeAll = closeAll;
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o) {
      e.preventDefault();
      const t = o.dataset.open;
      if (t === "search") { $(".search-ov").classList.add("open"); setTimeout(() => $(".search-box input").focus(), 100); }
      else { closeAll(); $(t === "cart" ? "#cartDrawer" : "#menuDrawer").classList.add("open"); scrim.classList.add("show"); }
    }
    if (e.target.closest("[data-close]") || e.target === scrim || e.target.classList.contains("search-ov")) closeAll();
    const a = e.target.closest("[data-add]");
    if (a) {
      e.preventDefault();
      if (addToCart(a.dataset.add)) { a.classList.add("done"); a.innerHTML = ic("check"); setTimeout(() => { a.classList.remove("done"); a.innerHTML = ic("plus"); }, 1400); }
    }
    const w = e.target.closest(".wish"); if (w) { e.preventDefault(); toggleWish(w.dataset.id); }
    const q = e.target.closest("[data-q]"); if (q) { const i = +q.dataset.q; const c = getCart(); if (c[i]) setQty(i, Number(c[i].qty || 1) + +q.dataset.d); }
    const r = e.target.closest("[data-rm]"); if (r) { const c = getCart(); c.splice(+r.dataset.rm, 1); setCart(c); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  const si = $(".search-box input"), sr = $(".search-results");
  const doSearch = () => {
    const q = si.value.trim().toLowerCase();
    const res = (q ? PRODUCTS.filter(p => (p.name + " " + p.desc + " " + catOf(p.cat).name).toLowerCase().includes(q)) : PRODUCTS.filter(p => p.featured)).slice(0, 6);
    sr.innerHTML = res.length
      ? res.map(p => `<a class="sr-item" href="${productHref(p)}">${thumb(p)}<div><b>${esc(p.name)}</b><small>${esc(catOf(p.cat).name)} · ${money(p.price)}</small></div></a>`).join("")
      : (q ? `<p class="empty">No products found for “${esc(si.value)}”.</p>` : "");
  };
  si.addEventListener("input", doSearch);
  si.addEventListener("keydown", e => { if (e.key === "Enter" && si.value.trim()) location.href = "shop.html?q=" + encodeURIComponent(si.value.trim()); });
  loadProducts().then(doSearch);
  renderCartUI();
}

function renderAccount() {
  const btn = $("#acctBtn"), m = $("#mnavAcct");
  if (!btn) return;
  if (currentUser) {
    const name = currentUser.displayName || (currentUser.email || "Me").split("@")[0];
    btn.href = "purchase.html"; btn.setAttribute("aria-label", "My account");
    btn.innerHTML = `<span class="acct-initials">${esc(name.slice(0, 2).toUpperCase())}</span>`;
    if (m) { m.href = "purchase.html"; m.textContent = "My Orders"; }
  } else {
    btn.href = "login.html"; btn.setAttribute("aria-label", "Sign in");
    btn.innerHTML = ic("user");
    if (m) { m.href = "login.html"; m.textContent = "Sign in"; }
  }
}

/* ---------- Cart drawer ---------- */
const sizeLabel = i => [i.quantityValue && `${i.quantityValue} ${i.quantityType || ""}`.trim(), i.variantName].filter(Boolean).join(" · ");
export function renderCartUI() {
  const cart = getCart();
  const qty = cartQty(cart);
  const cc = $(".cart-count"); if (cc) { cc.textContent = qty; cc.classList.toggle("show", qty > 0); }
  const box = $("#cartDrawer .cart-items"), foot = $("#cartDrawer .cart-foot");
  if (box) {
    if (!cart.length) {
      box.innerHTML = `<div class="empty">${ic("bag")}<p>Your cart is empty.</p></div>`;
      foot.innerHTML = `<a class="btn btn-primary btn-block" href="shop.html">Start shopping ${ic("arrow")}</a>`;
    } else {
      box.innerHTML = cart.map((i, idx) => `<div class="ci">${thumb({ ...i, img: i.image, cat: i.category, size: sizeLabel(i) })}<div><b>${esc(i.name)}</b><small>${esc(sizeLabel(i))}</small><div style="margin-top:.4rem" class="qty"><button data-q="${idx}" data-d="-1" aria-label="Decrease">−</button><span>${Number(i.qty || 1)}</span><button data-q="${idx}" data-d="1" aria-label="Increase">+</button></div></div><div style="text-align:right"><div class="price">${money(Number(i.price || 0) * Number(i.qty || 1))}</div><button class="rm" data-rm="${idx}">Remove</button></div></div>`).join("");
      foot.innerHTML = `<div class="ship-bar">Shipping is calculated from your <b>PIN code</b> at checkout. GST (5%) is added to the order.</div>
        <div class="row"><span>Subtotal</span><span>${money(cartSubtotal(cart))}</span></div>
        <a class="btn btn-primary btn-block" href="checkout.html">Checkout ${ic("arrow")}</a><a class="btn btn-ghost btn-block" href="cart.html">View cart</a>`;
    }
  }
  if (page === "cart") renderCartPage();
  window.dispatchEvent(new CustomEvent("cartchange"));
}

/* ---------- Toast ---------- */
let tt;
export function toast(msg, withCart) {
  const t = $(".toast"); if (!t) return;
  t.querySelector("span").innerHTML = msg + (withCart ? `<a href="#" data-open="cart">View cart</a>` : "");
  t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2800);
}
window.toast = toast;

/* ---------- Product card ---------- */
export function card(p, i = 0) {
  const cat = catOf(p.cat);
  const sold = p.stock <= 0;
  const tagCls = sold ? "sold" : p.tag === "New" ? "new" : p.tag === "Combo" ? "combo" : "";
  const href = productHref(p);
  return `<article class="pcard rv${sold ? " sold" : ""}" style="transition-delay:${(i % 4) * .08}s">
    <a href="${href}" class="pcard-media${p.img ? " has-photo" : ""}">${p.tag ? `<span class="tag ${tagCls}">${esc(p.tag)}</span>` : ""}<div class="pm-fallback">${pack(p)}</div>${productPhoto(p.img, { w: 520, alt: p.name })}
      <span class="quick"><span class="btn btn-light btn-block" style="padding:.7rem">Quick view</span></span></a>
    <button class="wish ${inWish(p.id) ? "on" : ""}" data-id="${esc(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${ic("heart")}</button>
    <div class="pcard-body"><span class="pcard-cat">${esc(cat.short)}</span><h3><a href="${href}">${esc(p.name)}</a></h3>
      <div class="pcard-foot"><div><span class="price">${money(p.price)}${p.mrp > p.price ? `<s>${money(p.mrp)}</s>` : ""}</span><br><span class="size">${esc(sold ? "Sold out" : p.size)}</span></div>
      <button class="add" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to cart" ${sold ? "disabled" : ""}>${ic("plus")}</button></div></div></article>`;
}
const skeletons = n => Array.from({ length: n }, () => `<div class="skel"></div>`).join("");

/* ---------- Scroll FX ---------- */
const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px" });
export function observeRv() { $$(".rv:not(.in)").forEach(el => rvIO.observe(el)); }
/** Plain-text teaser from a (possibly markdown) description: strips markup, cuts at a sentence or word boundary. */
export function summary(text, max = 160) {
  const plain = String(text || "").replace(/[*_#>`]+/g, "").replace(/\s+/g, " ").trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  const stop = cut.lastIndexOf(". ");
  return stop > max * 0.5 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
function startCounters() {
  $$("[data-count]:not([data-counting])").forEach(el => {
    el.dataset.counting = "1";
    const io2 = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io2.disconnect();
      const end = +el.dataset.count; let s = null;
      const step = t => { s ??= t; const k = Math.min(1, (t - s) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (el.dataset.suffix || ""); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }); io2.observe(el);
  });
}
function fx() {
  observeRv();
  const header = $(".header"), prog = $(".progress");
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 10);
    prog.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    $$("[data-speed]").forEach(el => { const r = el.parentElement.getBoundingClientRect(); const off = (r.top + r.height / 2 - innerHeight / 2); const v = Math.max(-160, Math.min(160, off * -parseFloat(el.dataset.speed))); el.style.transform = `translate3d(0,${v}px,0)`; });
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true }); onScroll();
  const art = $(".hero-art");
  if (art && matchMedia("(pointer:fine)").matches) {
    $(".hero").addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $$(".hero-packs .pack", art).forEach((p, i) => p.parentElement.style.transform = `translate(${x * (i + 1) * 14}px,${y * (i + 1) * 12}px)`);
    });
  }
  startCounters();
  $$(".faq button").forEach(b => b.addEventListener("click", () => { const f = b.parentElement, o = f.classList.contains("open"); $$(".faq").forEach(x => x.classList.remove("open")); if (!o) f.classList.add("open"); }));
}

/* ---------- HOME ---------- */
async function home() {
  const grid = $("#featured"); if (!grid) return;
  grid.innerHTML = skeletons(4);
  const na = $("#newArrivals"); if (na) na.innerHTML = skeletons(4);
  const P = await loadProducts();
  const draw = cat => {
    const featured = P.filter(p => p.featured);
    const list = (cat === "all" ? (featured.length ? featured.concat(P.filter(p => !p.featured && p.stock > 0)) : P) : P.filter(p => p.cat === cat)).slice(0, 8);
    grid.innerHTML = list.length ? list.map(card).join("") : `<div class="no-res"><h3>Coming soon</h3><p>New products in this range are on the way.</p></div>`;
    observeRv();
  };
  $$("#featTabs .tab").forEach(t => {
    if (t.dataset.cat !== "all" && !P.some(p => p.cat === t.dataset.cat)) t.remove();
    else t.addEventListener("click", () => { $$("#featTabs .tab").forEach(x => x.classList.remove("active")); t.classList.add("active"); draw(t.dataset.cat); });
  });
  draw("all");
  if (na) { na.innerHTML = [...P].sort((a, b) => b.created - a.created).slice(0, 4).map(card).join(""); observeRv(); }
  $$("[data-cat-count]").forEach(el => {
    const n = P.filter(p => p.cat === el.dataset.catCount).length;
    el.textContent = `${n} product${n === 1 ? "" : "s"}`;
    if (!n && P.length) el.closest(".cat")?.remove();
  });
  $$("[data-pack]").forEach(el => { const p = P.find(x => x.featured) || P[0]; if (p) el.outerHTML = pack(p, el.className); });
  const total = $("#productTotal"); if (total && P.length) { total.dataset.count = P.length; startCounters(); }
  const combo = P.find(p => p.cat === "combo" && p.stock > 0) || P.find(p => p.cat === "combo");
  if (combo) {
    $("#comboTitle").textContent = combo.name;
    $("#comboDesc").textContent = summary(combo.desc, 150) || "A curated pack of Ermunai favourites at one price.";
    $("#comboLink").href = productHref(combo);
    $("#comboPrice").innerHTML = combo.mrp > combo.price ? `<b>${Math.round((1 - combo.price / combo.mrp) * 100)}%</b>OFF` : `<b>${money(combo.price)}</b>${esc(combo.size || "Combo")}`;
  }
  const soups = P.filter(p => p.cat === "instantSoup").slice(0, 3).map(p => p.name.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim());
  if (soups.length) $("#soupList").textContent = soups.join(", ") + " — warmth in every bowl.";
  const blogBox = $("#homeBlogs");
  if (blogBox) {
    const blogs = await loadBlogs();
    blogBox.innerHTML = blogs.slice(0, 3).map(blogCard).join("") || `<p class="muted">Stories coming soon.</p>`;
    observeRv();
  }
}
function newsletter() {
  $("#newsletterForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.currentTarget, email = form.email.value.trim();
    if (!email) return;
    try {
      await addDoc(collection(db, "newsletter"), { email, subscribedAt: new Date().toISOString() });
      form.reset(); toast("Thank you for subscribing!");
    } catch (error) { console.warn("Newsletter error:", error); toast("Sorry, we couldn't subscribe you right now. Please try again."); }
  });
}

/* ---------- SHOP ---------- */
async function shop() {
  const params = new URLSearchParams(location.search);
  const initialCat = window.storefrontSeo?.category || params.get("category") || params.get("cat") || "all";
  const state = { cat: CAT_ALIASES[initialCat] || initialCat, max: Infinity, sort: "popular", q: params.get("q") || params.get("search") || "", tags: [], wishOnly: location.hash === "#wishlist" };
  $("#shopGrid").innerHTML = skeletons(6);
  const P = await loadProducts();
  const fc = $("#fcats");
  const cats = CATEGORIES.filter(c => P.some(p => p.cat === c.id));
  fc.innerHTML = `<button class="fcat" data-c="all">All products <small>${P.length}</small></button>` + cats.map(c => `<button class="fcat" data-c="${c.id}">${c.name} <small>${P.filter(p => p.cat === c.id).length}</small></button>`).join("");
  const range = $("#price"), rv = $("#priceVal");
  const top = Math.max(100, Math.ceil(Math.max(0, ...P.map(p => p.price)) / 50) * 50);
  range.min = 0; range.max = top; range.step = 10; range.value = top; rv.textContent = money(top);
  $(".range-val span").textContent = money(0);
  const managedCat = window.storefrontSeo?.category;
  const draw = () => {
    const list = P.filter(p => (state.cat === "all" || p.cat === state.cat) && p.price <= state.max &&
      (!state.q || (p.name + " " + p.desc + " " + catOf(p.cat).name).toLowerCase().includes(state.q.toLowerCase())) &&
      (!state.tags.length || state.tags.includes(p.tag)) && (!state.wishOnly || inWish(p.id)));
    const sorters = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name), popular: (a, b) => ((b.featured ? 2 : 0) + (b.stock > 0 ? 1 : 0)) - ((a.featured ? 2 : 0) + (a.stock > 0 ? 1 : 0)) };
    list.sort(sorters[state.sort]);
    $("#shopGrid").innerHTML = list.length ? list.map(card).join("") : `<div class="no-res"><h3>${state.wishOnly ? "Your wishlist is empty" : "No products match"}</h3><p>${state.wishOnly ? "Tap the heart on any product to save it here." : "Try a different filter or search."}</p></div>`;
    $("#resCount").innerHTML = `Showing <b>${list.length}</b> of ${P.length} products${state.wishOnly ? " in your wishlist" : ""}`;
    $$(".fcat").forEach(b => b.classList.toggle("active", b.dataset.c === state.cat && !state.wishOnly));
    // the server already wrote the SEO title for /category/… pages; keep it unless the shopper changes filters
    if (!(managedCat && state.cat === managedCat && !state.wishOnly)) {
      const cat = catOf(state.cat);
      $("#shopTitle").textContent = state.wishOnly ? "Your Wishlist" : state.cat === "all" ? "Shop the Harvest" : cat.name;
      $("#shopSub").textContent = state.wishOnly ? "Products you've saved for later." : state.cat === "all" ? "Millet mixes, idli podis, instant soups and herbal goodness — made the heritage way." : cat.desc;
    }
    observeRv();
  };
  fc.addEventListener("click", e => {
    const b = e.target.closest(".fcat"); if (!b) return;
    state.cat = b.dataset.c; state.wishOnly = false;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (!window.storefrontSeo?.managed) history.replaceState(null, "", state.cat === "all" ? "shop.html" : `shop.html?category=${state.cat}`);
    draw(); window.closeAll?.();
  });
  range.addEventListener("input", () => { state.max = +range.value; rv.textContent = money(range.value); draw(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; draw(); });
  $("#shopSearch").value = state.q; $("#shopSearch").addEventListener("input", e => { state.q = e.target.value; draw(); });
  $$(".ftag").forEach(c => c.addEventListener("change", () => { state.tags = $$(".ftag:checked").map(x => x.value); draw(); }));
  $(".filter-btn").addEventListener("click", () => { $(".filters").classList.add("open"); $(".scrim").classList.add("show"); });
  addEventListener("hashchange", () => { state.wishOnly = location.hash === "#wishlist"; draw(); });
  addEventListener("wishchange", () => { if (state.wishOnly) draw(); });
  draw();
}

/* ---------- PRODUCT ---------- */
async function product() {
  const id = window.storefrontSeo?.productId || new URLSearchParams(location.search).get("id");
  // Fetch this one product directly so the page renders before the whole catalogue arrives.
  const catalogue = loadProducts();
  const single = id ? getDoc(doc(db, "products", id)).then(s => s.exists() ? mapProduct({ id: s.id, ...s.data() }) : null).catch(() => null) : null;
  let p = single ? await single : null;
  if (p && p.disabled) p = null;
  if (p) { p.tag = p.stock <= 0 ? "Sold out" : p.cat === "combo" ? "Combo" : p.featured ? "Featured" : ""; earlyProducts.set(p.id, p); }
  if (!p) { const all = await catalogue; p = (id && byId(id)) || (!id && all[0]) || null; }
  if (!p) {
    $("#pd").innerHTML = `<div class="panel empty" style="grid-column:1/-1">${ic("bag")}<h3>Product not found</h3><p style="margin-bottom:1.4rem">It may have been removed or renamed.</p><a class="btn btn-primary" href="shop.html">Browse the shop ${ic("arrow")}</a></div>`;
    return;
  }
  const cat = catOf(p.cat);
  let qty = 1;
  if (!window.storefrontSeo?.managed) {
    document.title = `${p.name} | Ermunai Organic Farm Foods`;
    const md = $('meta[name="description"]'); if (md && p.desc) md.content = p.desc.slice(0, 160);
  }
  const crumbCat = $("#crumbCat"), crumbName = $("#crumbName");
  if (crumbCat) { crumbCat.textContent = cat.name; crumbCat.href = shopHref(cat.id); }
  if (crumbName) crumbName.textContent = p.name;
  const gal = p.images.map(src => ({ src }));
  if (gal.length < 2) gal.push({ pack: true });
  const showG = i => {
    const g = gal[i], m = $("#pdMain"); $$(".pd-view", m).forEach(x => x.remove());
    m.insertAdjacentHTML("beforeend", g.pack ? `<div class="pd-view pd-packview">${pack(p)}</div>` : `<div class="pd-view">${pack(p)}${productPhoto(g.src, { w: 900, alt: window.storefrontSeo?.alt || p.name, eager: true })}</div>`);
  };
  const sold = p.stock <= 0;
  const details = [["Net weight", p.size], ["Shelf life", p.shelfLife], ["Storage", p.storage], ["Allergens", p.allergens], ["Made in", "Chennai, Tamil Nadu"], ["FSSAI licence", STORE.fssai]].filter(([, v]) => v);
  const ingredients = String(p.ingredients || "").split(/,|\n/).map(s => s.trim()).filter(Boolean);
  const tabs = [
    ingredients.length && ["Ingredients", `<ul>${ingredients.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`],
    p.preparation && ["How to prepare", `<p>${esc(p.preparation)}</p>`],
    ["Details", `<table>${details.map(([k, v]) => `<tr><td>${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>`]
  ].filter(Boolean);
  $("#pd").innerHTML = `
   <div class="pd-gallery rv l"><div class="pd-main" id="pdMain">${p.tag ? `<span class="tag ${sold ? "sold" : p.tag === "New" ? "new" : p.tag === "Combo" ? "combo" : ""}" style="top:20px;left:20px">${esc(p.tag)}</span>` : ""}</div>
     <div class="pd-thumbs">${gal.map((g, i) => `<button class="${i ? "" : "active"}" data-t="${i}" aria-label="Show image ${i + 1}">${g.pack ? `<span class="pk">${pack(p)}</span>` : productPhoto(g.src, { w: 200, alt: "" })}</button>`).join("")}</div></div>
   <div class="pd-info rv r"><span class="pcard-cat">${esc(cat.name)}</span><h1>${esc(p.name)}</h1>
     <div class="pd-price" id="pdPrice"><span class="price">${money(p.price)}</span>${p.mrp > p.price ? `<s style="color:var(--muted)">${money(p.mrp)}</s><span class="save">Save ${Math.round((1 - p.price / p.mrp) * 100)}%</span>` : ""}<small>+ 5% GST · shipping calculated at checkout</small></div>
     ${p.desc ? `<p class="pd-desc">${esc(p.desc)}</p>` : ""}
     ${p.size ? `<div class="label">Pack size</div><div class="variants"><button class="variant active" type="button">${esc(p.size)}</button></div>` : ""}
     <div class="buy-row"><div class="qty lg"><button id="qm" aria-label="Decrease quantity">−</button><span id="qtyVal">1</span><button id="qp" aria-label="Increase quantity">+</button></div>
       <button class="btn btn-primary" id="addBtn" ${sold ? "disabled" : ""}>${ic("bag")} ${sold ? "Sold out" : "Add to cart"}</button><button class="btn btn-gold" id="buyBtn" ${sold ? "disabled" : ""}>Buy now</button></div>
     ${!sold && p.stock <= 10 ? `<p class="pin-msg" style="color:var(--chilli);margin:-.6rem 0 1rem">Only ${p.stock} left in stock</p>` : ""}
     <div class="label" style="margin-bottom:.5rem">Check delivery</div>
     <div class="pin-check"><input class="inp" id="pin" maxlength="6" placeholder="Enter PIN code" inputmode="numeric" aria-label="PIN code"><button class="btn btn-ghost" id="pinBtn">Check</button></div><div class="pin-msg" id="pinMsg"></div>
     <div class="pd-perks"><div>${ic("leaf")}Made in Chennai</div><div>${ic("shield")}FSSAI licensed</div><div>${ic("truck")}3–7 day delivery</div></div>
     <div class="pd-tabs"><div class="pd-tabs-h">${tabs.map(([t], i) => `<button class="${i ? "" : "active"}" data-tab="${i}">${t}</button>`).join("")}</div>
       ${tabs.map(([, body], i) => `<div class="pd-tab ${i ? "" : "active"}">${body}</div>`).join("")}</div>
     <a class="link-arrow" style="margin-top:1.6rem" href="https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hi Ermunai! I have a question about " + p.name)}" target="_blank" rel="noopener">Ask about this product on WhatsApp →</a>
   </div>`;
  showG(0);
  const savedPin = localStorage.getItem("checkout_pin"); if (savedPin) $("#pin").value = savedPin;
  const upd = () => { $("#qtyVal").textContent = qty; };
  $("#qm").onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $("#qp").onclick = () => { qty = Math.min(Math.max(1, p.stock), qty + 1); upd(); };
  $("#addBtn").onclick = () => addToCart(p.id, qty);
  $("#buyBtn").onclick = () => { const inCart = getCart().some(i => i.id === p.id && !i.variantName); if (inCart || addToCart(p.id, qty)) location.href = "checkout.html"; };
  // Floating buy bar: always on mobile, on desktop once the main buttons scroll out of view.
  $(".pd-buybar")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<div class="pd-buybar" role="region" aria-label="Quick buy">
    <div class="pd-buybar-in"><div class="pd-buybar-info"><b>${esc(p.name)}</b><span>${money(p.price)}${p.mrp > p.price ? ` <s>${money(p.mrp)}</s>` : ""}</span></div>
    <button class="btn btn-ghost pd-buybar-add" type="button" ${sold ? "disabled" : ""} aria-label="Add to cart">${ic("bag")}<span>Add</span></button>
    <button class="btn btn-gold pd-buybar-buy" type="button" ${sold ? "disabled" : ""}>${sold ? "Sold out" : "Buy now"}</button></div></div>`);
  document.body.classList.add("has-buybar");
  $(".pd-buybar-add").onclick = () => $("#addBtn").click();
  $(".pd-buybar-buy").onclick = () => $("#buyBtn").click();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => $(".pd-buybar")?.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top > innerHeight))
      .observe($(".buy-row"));
  }
  $("#pinBtn").onclick = () => {
    const v = $("#pin").value.trim(), m = $("#pinMsg");
    if (!/^\d{6}$/.test(v)) { m.style.color = "var(--chilli)"; m.textContent = "Please enter a valid 6-digit PIN code."; return; }
    const base = /^60/.test(v) ? 50 : /^[56]/.test(v) ? 70 : 100;
    const region = /^60/.test(v) ? "Chennai" : /^[56]/.test(v) ? "South India" : "the rest of India";
    m.style.color = "var(--leaf)";
    m.textContent = `✓ We deliver to ${v}. Shipping to ${region} starts at ${money(base)} (more for heavier orders) · 3–7 business days.`;
    try { localStorage.setItem("checkout_pin", v); } catch { /* ignore */ }
  };
  $$(".pd-tabs-h button").forEach(b => b.addEventListener("click", () => { $$(".pd-tabs-h button").forEach(x => x.classList.toggle("active", x === b)); $$(".pd-tab").forEach((t, i) => t.classList.toggle("active", i == b.dataset.tab)); }));
  $$(".pd-thumbs button").forEach(b => b.addEventListener("click", () => { $$(".pd-thumbs button").forEach(x => x.classList.toggle("active", x === b)); showG(+b.dataset.t); }));
  $("#related").innerHTML = skeletons(4);
  const P = await catalogue;
  const rel = P.filter(x => x.cat === p.cat && x.id !== p.id).concat(P.filter(x => x.featured && x.cat !== p.cat)).slice(0, 4);
  $("#related").innerHTML = rel.map(card).join("");
  observeRv();
  void trackStorefront("view_item", [p], { value: p.price });
}

/* ---------- CART PAGE ---------- */
export function summaryRows(t, { pinEntered, coupon = COUPON } = {}) {
  return `<div class="sum-row"><span>Subtotal (${cartQty()} items)</span><span>${money(t.subtotal)}</span></div>
  ${t.discount ? `<div class="sum-row" style="color:var(--leaf)"><span>Discount (${esc(coupon)})</span><span>−${money(t.discount)}</span></div>` : ""}
  <div class="sum-row"><span>Shipping</span><span>${pinEntered ? money(t.shipping) : "Enter PIN code"}</span></div>
  <div class="sum-row"><span>GST (5%)</span><span>${money(t.tax)}</span></div>
  <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>`;
}
function renderCartPage() {
  const box = $("#cartBox"); if (!box) return;
  const cart = getCart();
  if (!cart.length) {
    box.innerHTML = `<div class="panel empty" style="grid-column:1/-1">${ic("bag")}<h3>Your cart is empty</h3><p style="margin-bottom:1.4rem">Explore our heritage range and fill your pantry.</p><a class="btn btn-primary" href="shop.html">Shop the Harvest ${ic("arrow")}</a></div>`;
    return;
  }
  const coupon = localStorage.getItem("checkout_coupon") || "";
  const pin = localStorage.getItem("checkout_pin") || "";
  const focused = document.activeElement?.id;
  box.innerHTML = `<div class="panel"><h3>Shopping Cart</h3><table class="ctable"><thead><tr><th>Product</th><th class="c-price">Price</th><th>Qty</th><th style="text-align:right">Total</th></tr></thead><tbody>
   ${cart.map((i, idx) => `<tr><td><div class="prod">${thumb({ ...i, img: i.image, cat: i.category, size: sizeLabel(i) })}<div><b><a href="${productHref({ id: i.id, name: i.name })}">${esc(i.name)}</a></b><small>${esc(sizeLabel(i))}</small><br><button class="rm" data-rm="${idx}">Remove</button></div></div></td><td class="c-price">${money(i.price)}</td><td><div class="qty"><button data-q="${idx}" data-d="-1" aria-label="Decrease">−</button><span>${Number(i.qty || 1)}</span><button data-q="${idx}" data-d="1" aria-label="Increase">+</button></div></td><td style="text-align:right;font-weight:800;color:var(--forest)">${money(Number(i.price || 0) * Number(i.qty || 1))}</td></tr>`).join("")}
   </tbody></table><a href="shop.html" class="link-arrow" style="margin-top:1.4rem">← Continue shopping</a></div>
   <div class="panel summary"><h3>Order Summary</h3><div id="sumRows"></div>
   <div class="field-l" style="margin-top:1rem"><label for="cartPin">Delivery PIN code</label><input class="inp" id="cartPin" maxlength="6" inputmode="numeric" placeholder="6-digit PIN" value="${esc(pin)}"></div>
   <div class="coupon"><input class="inp" id="cpn" placeholder="Coupon code" value="${esc(coupon)}" aria-label="Coupon code"><button class="btn btn-ghost" id="cpnBtn">Apply</button></div>
   <small style="color:var(--muted)">Use <b>${COUPON}</b> for ₹35 off your order</small>
   <a class="btn btn-primary btn-block" style="margin-top:1.2rem" href="checkout.html">Proceed to checkout ${ic("arrow")}</a>
   <div class="secure">${ic("lock")} Secure payments via Razorpay</div></div>`;
  const refresh = () => {
    const pinV = $("#cartPin").value.trim(), cpnV = localStorage.getItem("checkout_coupon") || "";
    try { localStorage.setItem("checkout_pin", pinV); } catch { /* ignore */ }
    $("#sumRows").innerHTML = summaryRows(totals(getCart(), { pin: pinV, coupon: cpnV }), { pinEntered: /^\d{6}$/.test(pinV) });
  };
  refresh();
  $("#cartPin").addEventListener("input", refresh);
  $("#cpnBtn").onclick = () => {
    const v = $("#cpn").value.trim().toUpperCase();
    if (!v) { localStorage.removeItem("checkout_coupon"); refresh(); return; }
    if (v === COUPON) { localStorage.setItem("checkout_coupon", v); toast("Coupon applied — ₹35 off"); }
    else { localStorage.removeItem("checkout_coupon"); toast("Invalid coupon code"); }
    refresh();
  };
  if (focused === "cartPin") { const el = $("#cartPin"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
}

/* ---------- Generic page decorations ---------- */
function decorate() {
  $$("[data-ic]").forEach(el => { el.innerHTML = ic(el.dataset.ic); });
  $$("[data-img]").forEach(el => { el.outerHTML = photo(el.dataset.img, { w: +el.dataset.w || 900, cls: el.className, alt: el.dataset.alt || "", pos: el.dataset.pos || "50% 50%", eager: el.hasAttribute("data-eager") }); });
  $$("[data-bg]").forEach(el => { el.style.backgroundImage = `url("${imgUrl(el.dataset.bg, +el.dataset.w || 1600)}")`; });
}

/* ---------- Boot ---------- */
addEventListener("load", () => document.body.classList.add("loaded"));
setTimeout(() => document.body.classList.add("loaded"), 1800);
layout();
decorate();
fillStoreDetails();
void loadSettings();
onAuthStateChanged(auth, user => {
  const changed = (user?.uid || "") !== (currentUser?.uid || "");
  currentUser = user;
  renderAccount();
  if (changed) renderCartUI();
  if (user) { localStorage.removeItem("cart_undefined"); void syncWishFromProfile(); }
  resolveAuth(user);
});
newsletter();
({ home, shop, product })[page]?.();
if (page === "cart") authReady.then(renderCartPage);
fx();
