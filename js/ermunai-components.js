export const formatCurrency = (value) => `₹${Number(value || 0).toFixed(Number.isInteger(Number(value || 0)) ? 0 : 2)}`;

export const CATEGORY_LABELS = {
  readyToCookMixes: "Ready-to-Cook Mixes",
  instantSoup: "Instant Soup Mix",
  idliPodi: "Idli Podi",
  instant: "Instant Products",
  readytoserve: "Ready to Serve",
  combo: "Combo Offers",
  herbal: "Herbal Products"
};

export const categoryLabel = (value) => CATEGORY_LABELS[value] || value || "Product";

// Supabase Storage can resize on the fly: swap /object/public/ for /render/image/public/.
// Browsers that accept WebP get WebP automatically. Non-Supabase images are returned unchanged.
const STORAGE_OBJECT = "/storage/v1/object/public/";
const STORAGE_RENDER = "/storage/v1/render/image/public/";
const isStorageImage = (src) => typeof src === "string" && src.includes(STORAGE_OBJECT) && !src.includes("?");

export function imageUrl(src, width, quality = 72) {
  if (!width || !isStorageImage(src)) return src || "";
  return src.replace(STORAGE_OBJECT, STORAGE_RENDER) + `?width=${width}&quality=${quality}&resize=contain`;
}

/** Attributes for a responsive storage image: src, srcset, sizes, and a fallback to the original on error. */
export function imageAttrs(src, { widths = [320, 480, 720], sizes = "100vw", fallback = "./images/logo.jpg" } = {}) {
  const original = src || fallback;
  if (!isStorageImage(original)) return `src="${escapeHtml(original)}"`;
  const srcset = widths.map((w) => `${imageUrl(original, w)} ${w}w`).join(", ");
  return `src="${escapeHtml(imageUrl(original, widths[Math.min(1, widths.length - 1)]))}" srcset="${escapeHtml(srcset)}" sizes="${escapeHtml(sizes)}" data-original="${escapeHtml(original)}" onerror="this.onerror=null;this.removeAttribute('srcset');this.src=this.dataset.original"`;
}

const ICON = {
  search: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20.5" r="1.2"/><circle cx="17" cy="20.5" r="1.2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  logout: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19c3-4 6-6 9-8"/></svg>',
  truck: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M5 8.5h3V19H5zM6.5 4a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10.5 8.5h2.9v1.4c.4-.8 1.4-1.6 3-1.6 3.1 0 3.6 2 3.6 4.7V19h-3v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V19h-3z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>'
};
export const storefrontIcon = name => ICON[name] || "";

export function installStorefrontEnhancements() {
  if (document.documentElement.dataset.eoEnhanced === "true") return;
  document.documentElement.dataset.eoEnhanced = "true";

  const style = document.createElement("style");
  style.textContent = `
    .eo-skip-link {
      position: fixed;
      left: 16px;
      top: 12px;
      z-index: 9999;
      transform: translateY(-160%);
      background: #2d5a27;
      color: #fff;
      border-radius: 999px;
      padding: 10px 16px;
      font: 700 13px/1.2 "Plus Jakarta Sans", Arial, sans-serif;
      transition: transform .18s ease;
    }
    .eo-skip-link:focus { transform: translateY(0); outline: 3px solid #dbe8cf; outline-offset: 2px; }
    :where(a, button, input, select, textarea, summary):focus-visible {
      outline: 3px solid rgba(45, 90, 39, .4);
      outline-offset: 3px;
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-duration: .01ms !important;
      }
    }
  `;
  document.head.appendChild(style);

  if (!document.querySelector(".eo-skip-link")) {
    const skip = document.createElement("a");
    skip.className = "eo-skip-link";
    skip.href = "#mainContent";
    skip.textContent = "Skip to content";
    document.body.prepend(skip);
  }

  const ensureMainId = () => {
    const main = document.querySelector("main");
    if (main && !main.id) main.id = "mainContent";
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensureMainId, { once: true });
  else ensureMainId();

  document.addEventListener("error", event => {
    const target = event.target;
    if (target?.tagName === "IMG" && !target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = "true";
      target.src = "./images/logo.jpg";
    }
  }, true);
}

export function showStorefrontToast(message, options = {}) {
  let toast = document.getElementById("eoToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "eoToast";
    toast.className = "eo-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>${escapeHtml(message)}</span>${options.linkHref ? `<a href="${escapeHtml(options.linkHref)}">${escapeHtml(options.linkText || "View")}</a>` : ""}`;
  toast.classList.add("is-visible");
  window.clearTimeout(toast._timer);
  toast._timer = window.setTimeout(() => toast.classList.remove("is-visible"), options.duration || 2800);
}

/* Shows a confirmation whenever the header cart count goes up. */
function watchCartCount(root) {
  const counter = root.querySelector("#cartCount");
  if (!counter || typeof MutationObserver === "undefined") return;
  let last = Number(counter.textContent) || 0;
  let ready = false;
  window.setTimeout(() => { ready = true; last = Number(counter.textContent) || 0; }, 1500);
  new MutationObserver(() => {
    const next = Number(counter.textContent) || 0;
    counter.classList.toggle("is-empty", next <= 0);
    if (ready && next > last && !/cart|checkout/.test(location.pathname)) {
      showStorefrontToast("Added to your cart", { linkHref: "cart.html", linkText: "View cart" });
    }
    last = next;
  }).observe(counter, { childList: true, characterData: true, subtree: true });
}

export function renderInto(target, items, component) {
  const element = typeof target === "string" ? document.getElementById(target) : target;
  if (!element) return;
  element.innerHTML = (items || []).map(component).join("");
}

export function getProductImages(product) {
  const images = Array.isArray(product?.images) ? product.images.filter(Boolean) : [];
  if (product?.image && !images.includes(product.image)) images.unshift(product.image);
  return images;
}

export function getMainProductImage(product, fallback = "./images/logo.jpg") {
  return getProductImages(product)[0] || fallback;
}

const NAV_LINKS = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "shop", label: "Shop", href: "shop.html" },
  { id: "about", label: "Our Story", href: "about.html" },
  { id: "blog", label: "Blog", href: "blog.html" },
  { id: "feedback", label: "Certifications", href: "feedback.html" },
  { id: "contact", label: "Contact", href: "contact.html" }
];

export function mountStorefrontHeader(target = "siteHeader", options = {}) {
  const element = typeof target === "string" ? document.getElementById(target) : target;
  if (!element) return;
  installStorefrontEnhancements();

  const active = options.active || "";
  const link = item => `<a class="${item.id === active ? "is-active" : ""}" href="${item.href}"${item.id === active ? ' aria-current="page"' : ""}>${item.label}</a>`;

  element.setAttribute("data-storefront-header-host", "");
  element.innerHTML = `
    <style>
      [data-storefront-header-host] { position: sticky; top: -38px; z-index: 60; }
      [data-storefront-header] { font-family: "Plus Jakarta Sans", Arial, sans-serif; line-height: 1.5; text-align: left; color: #1f2a1c; }
      [data-storefront-header] *, [data-storefront-header] *::before, [data-storefront-header] *::after { box-sizing: border-box; }
      [data-storefront-header] a { text-decoration: none; color: inherit; }
      [data-storefront-header] img { display: block; max-width: 100%; }
      [data-storefront-header] button { appearance: none; border: 0; background: transparent; color: inherit; font: inherit; margin: 0; cursor: pointer; }
      [data-storefront-header] .hidden { display: none !important; }
      .eoh-announce { height: 38px; background: #1c3b1d; color: #e8f0de; font-size: 12.5px; font-weight: 600; letter-spacing: .02em; display: flex; align-items: center; justify-content: center; gap: 18px; overflow: hidden; white-space: nowrap; padding: 0 16px; }
      .eoh-announce span { display: inline-flex; align-items: center; gap: 7px; }
      .eoh-announce .sep { width: 1px; height: 14px; background: rgba(232,240,222,.35); }
      .eoh-bar { background: rgba(255,255,255,.97); backdrop-filter: saturate(1.4) blur(14px); -webkit-backdrop-filter: saturate(1.4) blur(14px); border-bottom: 1px solid #ece7db; transition: box-shadow .25s ease; }
      .eoh-bar.is-scrolled { box-shadow: 0 10px 30px -18px rgba(28,59,29,.35); }
      .eoh-inner { max-width: 1280px; margin: 0 auto; padding: 0 24px; height: 76px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 24px; }
      .eoh-brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
      .eoh-brand img { width: 46px; height: 46px; border-radius: 999px; object-fit: cover; border: 1px solid #e7e2d5; }
      .eoh-brand-name { display: flex; flex-direction: column; line-height: 1; }
      .eoh-brand-name strong { font-family: "Fraunces", Georgia, serif; font-weight: 600; font-size: 23px; color: #2d5a27; letter-spacing: -.01em; }
      .eoh-brand-name small { margin-top: 5px; font-size: 9.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #5a6655; }
      .eoh-nav { display: flex; justify-content: center; gap: 30px; }
      .eoh-nav a { position: relative; font-size: 14.5px; font-weight: 600; color: #3d4a39; padding: 8px 0; transition: color .2s ease; }
      .eoh-nav a::after { content: ""; position: absolute; left: 50%; right: 50%; bottom: 0; height: 2px; border-radius: 2px; background: #2d5a27; transition: left .25s ease, right .25s ease; }
      .eoh-nav a:hover, .eoh-nav a.is-active { color: #2d5a27; }
      .eoh-nav a:hover::after, .eoh-nav a.is-active::after { left: 0; right: 0; }
      .eoh-actions { display: flex; align-items: center; gap: 4px; }
      .eoh-icon { position: relative; width: 44px; height: 44px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; color: #1f2a1c; transition: background .2s ease, color .2s ease; }
      .eoh-icon:hover { background: #eef3e7; color: #2d5a27; }
      .eoh-count { position: absolute; top: 4px; right: 2px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 999px; background: #2d5a27; color: #fff; font-size: 10.5px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; border: 2px solid #fff; }
      .eoh-count.is-empty { background: #b9bfb3; }
      .eoh-count:empty { display: none; }
      .eoh-signin { margin-left: 6px; display: inline-flex; align-items: center; height: 40px; padding: 0 18px; border-radius: 999px; background: #2d5a27; color: #fff !important; font-size: 13px; font-weight: 700; transition: background .2s ease; }
      .eoh-signin:hover { background: #23481f; }
      .eoh-avatar { width: 36px; height: 36px; border-radius: 999px; background: #e3edd8; color: #2d5a27; font-weight: 800; font-size: 12.5px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #cfdcc1; }
      .eoh-search { display: none; border-top: 1px solid #ece7db; background: #fff; }
      .eoh-search.is-open { display: block; }
      .eoh-search form { max-width: 760px; margin: 0 auto; padding: 16px 24px; display: flex; gap: 10px; }
      .eoh-search input { flex: 1; min-width: 0; height: 50px; border-radius: 999px; border: 1px solid #e0dbcd; padding: 0 22px; font: 500 15px "Plus Jakarta Sans", Arial, sans-serif; outline: none; background: #faf7f0; }
      .eoh-search input:focus { border-color: #2d5a27; box-shadow: 0 0 0 4px rgba(45,90,39,.12); background: #fff; }
      .eoh-search button[type=submit] { height: 50px; padding: 0 26px; border-radius: 999px; background: #2d5a27; color: #fff; font-weight: 700; font-size: 14px; }
      .eoh-quick { max-width: 760px; margin: -4px auto 0; padding: 0 24px 16px; display: flex; flex-wrap: wrap; gap: 8px; }
      .eoh-quick a { font-size: 12.5px; font-weight: 600; color: #2d5a27; background: #eef3e7; padding: 6px 12px; border-radius: 999px; }
      .eoh-burger { display: none !important; }
      .eoh-mobile { border-top: 1px solid #ece7db; background: #fff; padding: 10px 24px 22px; max-height: calc(100vh - 80px); overflow-y: auto; }
      .eoh-mobile a { display: block; padding: 13px 0; font-size: 16px; font-weight: 600; color: #3d4a39; border-bottom: 1px solid #f1ede3; }
      .eoh-mobile a.is-active { color: #2d5a27; }
      .eoh-mobile-cta { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
      .eoh-mobile .eoh-mobile-cta a { border: 1px solid #2d5a27; border-radius: 999px; text-align: center; padding: 11px 0; color: #2d5a27; font-size: 14px; }
      .eoh-mobile .eoh-mobile-cta a.solid { background: #2d5a27; color: #fff; }
      @media (max-width: 1080px) { .eoh-nav { gap: 20px; } .eoh-nav a { font-size: 14px; } }
      @media (max-width: 960px) {
        .eoh-nav { display: none; }
        .eoh-burger { display: inline-flex !important; }
        .eoh-inner { height: 68px; padding: 0 12px 0 16px; gap: 8px; }
        .eoh-signin { display: none; }
      }
      @media (min-width: 961px) { .eoh-mobile { display: none !important; } }
      @media (max-width: 640px) {
        .eoh-announce .opt { display: none; }
        .eoh-brand img { width: 40px; height: 40px; }
        .eoh-brand-name strong { font-size: 20px; }
        .eoh-brand-name small { font-size: 8px; letter-spacing: .14em; }
        .eoh-icon { width: 40px; height: 40px; }
        .eoh-search form { padding: 14px 16px; }
        .eoh-search button[type=submit] { padding: 0 18px; }
      }
      @media (max-width: 400px) { .eoh-brand-name small { display: none; } .eoh-actions { gap: 0; } }
    </style>
    <div data-storefront-header>
      <div class="eoh-announce" role="note">
        <span>${ICON.leaf} Traditional South Indian foods, made in Chennai</span>
        <span class="sep opt"></span>
        <span class="opt">Delivery across India</span>
        <span class="sep opt"></span>
        <span class="opt">Secure payments via Razorpay</span>
      </div>
      <nav class="eoh-bar" aria-label="Main">
        <div class="eoh-inner">
          <a class="eoh-brand" href="index.html" aria-label="Ermunai Organic Farm and Foods, home">
            <img src="./images/logo-160.jpg" alt="" width="46" height="46"/>
            <span class="eoh-brand-name"><strong>Ermunai</strong><small>Organic Farm &amp; Foods</small></span>
          </a>
          <div class="eoh-nav">
            ${NAV_LINKS.map(link).join("")}
            <a id="dashboardLink" class="hidden${active === "dashboard" ? " is-active" : ""}" href="purchase.html">My Orders</a>
          </div>
          <div class="eoh-actions">
            <button id="headerSearchBtn" class="eoh-icon" type="button" aria-label="Search products" aria-expanded="false" aria-controls="headerSearch">${ICON.search}</button>
            <div id="authLinks" class="eoh-actions">
              <a class="eoh-icon" href="login.html" aria-label="Login to your account">${ICON.user}</a>
              <a class="eoh-signin" href="signup.html">Sign Up</a>
            </div>
            <div id="userProfile" class="eoh-actions hidden">
              <a href="purchase.html" class="eoh-icon" aria-label="My account"><span class="eoh-avatar" id="userAvatar">EO</span></a>
              <button id="logoutBtn" class="eoh-icon" type="button" aria-label="Logout">${ICON.logout}</button>
            </div>
            <a class="eoh-icon" href="cart.html" aria-label="Cart">
              ${ICON.cart}
              <span id="cartCount" class="eoh-count is-empty">0</span>
            </a>
            <button id="mobileMenuBtn" class="eoh-icon eoh-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">${ICON.menu}</button>
          </div>
        </div>
        <div id="headerSearch" class="eoh-search">
          <form role="search" action="shop.html">
            <input id="headerSearchInput" name="search" type="search" placeholder="Search idli podi, millet mix, soup…" autocomplete="off" aria-label="Search products"/>
            <button type="submit">Search</button>
          </form>
          <div class="eoh-quick">
            ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `<a href="shop.html?category=${key}">${label}</a>`).join("")}
          </div>
        </div>
        <div id="mobileMenu" class="eoh-mobile hidden">
          ${NAV_LINKS.map(link).join("")}
          <a id="mobileDashboardLink" class="hidden" href="purchase.html">My Orders</a>
          <div class="eoh-mobile-cta">
            <a href="cart.html">View Cart</a>
            <a class="solid" href="shop.html">Shop Now</a>
          </div>
        </div>
      </nav>
    </div>`;

  const bar = element.querySelector(".eoh-bar");
  const onScroll = () => bar?.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const button = element.querySelector("#mobileMenuBtn");
  const menu = element.querySelector("#mobileMenu");
  button?.addEventListener("click", () => {
    const isOpen = !menu.classList.toggle("hidden");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    button.innerHTML = isOpen ? ICON.close : ICON.menu;
  });

  const searchBtn = element.querySelector("#headerSearchBtn");
  const searchPanel = element.querySelector("#headerSearch");
  searchBtn?.addEventListener("click", () => {
    const isOpen = searchPanel.classList.toggle("is-open");
    searchBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) element.querySelector("#headerSearchInput")?.focus();
  });
  element.querySelector("#headerSearch form")?.addEventListener("submit", event => {
    event.preventDefault();
    const value = element.querySelector("#headerSearchInput")?.value.trim();
    window.location.href = value ? `shop.html?search=${encodeURIComponent(value)}` : "shop.html";
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && searchPanel?.classList.contains("is-open")) {
      searchPanel.classList.remove("is-open");
      searchBtn?.setAttribute("aria-expanded", "false");
      searchBtn?.focus();
    }
  });

  watchCartCount(element);
}

export function mountStorefrontFooter(target = "siteFooter", options = {}) {
  const element = typeof target === "string" ? document.getElementById(target) : target;
  if (!element) return;

  const year = options.year || new Date().getFullYear();
  const phone = options.phone || "+91 98412 31996";
  const email = options.email || "info@ermunaiorganicfarmfoods.com";
  const address = options.address || "Manufacturing Unit: Plot No. 5, 1/328, Sabari Salai, Ayyappan Nagar, Madipakkam, Chennai - 600091.";
  const gstin = options.gstin || "33AKAPR8721K1ZZ";
  const fssai = options.fssai || "12425008002307";
  const whatsappNumber = String(options.whatsappNumber || "919840752833").replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(options.whatsappMessage || "Hello Ermunai Organic, I need help with your products.");
  const showTrust = options.trust !== false;
  const smallIcon = name => ICON[name].replace('width="22" height="22"', 'width="18" height="18"');

  element.innerHTML = `
    <footer data-storefront-footer>
      <style>
        [data-storefront-footer] { font-family: "Plus Jakarta Sans", Arial, sans-serif; font-size: 15px; line-height: 1.6; text-align: left; }
        [data-storefront-footer] *, [data-storefront-footer] *::before, [data-storefront-footer] *::after { box-sizing: border-box; }
        [data-storefront-footer] a { color: inherit; text-decoration: none; }
        .eof-trust-wrap { padding: 24px 0 0; }
        .eof-shell { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
        .eof-main { background: #1c3b1d; color: #d7e2cf; margin-top: 56px; position: relative; overflow: hidden; }
        .eof-main::before { content: ""; position: absolute; right: -120px; top: -120px; width: 420px; height: 420px; border-radius: 999px; background: radial-gradient(circle, rgba(219,232,207,.09), transparent 70%); pointer-events: none; }
        .eof-cta { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; padding: 44px 0; border-bottom: 1px solid rgba(219,232,207,.14); }
        .eof-cta h2 { font-family: "Fraunces", Georgia, serif; font-weight: 500; font-size: clamp(24px, 3vw, 32px); line-height: 1.2; color: #fff; margin: 0; }
        .eof-cta h2 em { font-style: italic; color: #e9c6ab; font-weight: 400; }
        .eof-cta p { margin: 8px 0 0; color: #b9c8b0; }
        .eof-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .eof-btn { display: inline-flex; align-items: center; gap: 8px; height: 48px; padding: 0 24px; border-radius: 999px; font-weight: 700; font-size: 14px; transition: background .2s ease, color .2s ease; }
        .eof-btn.solid { background: #fff; color: #1c3b1d !important; }
        .eof-btn.solid:hover { background: #e3edd8; }
        .eof-btn.wa { background: #25d366; color: #fff !important; }
        .eof-btn.wa:hover { background: #1ebe5d; }
        .eof-grid { position: relative; display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr 1.4fr; gap: 36px; padding: 56px 0 44px; }
        .eof-brand { display: flex; align-items: center; gap: 12px; }
        .eof-brand img { width: 52px; height: 52px; border-radius: 999px; object-fit: cover; border: 2px solid rgba(255,255,255,.2); }
        .eof-brand strong { display: block; font-family: "Fraunces", Georgia, serif; font-size: 24px; font-weight: 600; color: #fff; line-height: 1; }
        .eof-brand small { display: block; margin-top: 6px; font-size: 9.5px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #b9c8b0; }
        .eof-about { margin: 18px 0 20px; color: #b9c8b0; font-size: 14px; max-width: 320px; }
        .eof-social { display: flex; gap: 10px; }
        .eof-social a { width: 38px; height: 38px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid rgba(219,232,207,.25); color: #e8f0de; transition: background .2s ease, color .2s ease, border-color .2s ease; }
        .eof-social a:hover { background: #fff; color: #1c3b1d; border-color: #fff; }
        [data-storefront-footer] h4 { margin: 4px 0 18px; font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #fff; }
        [data-storefront-footer] ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 11px; }
        [data-storefront-footer] li a, .eof-contact a { color: #b9c8b0; font-size: 14px; transition: color .2s ease; }
        [data-storefront-footer] li a:hover, .eof-contact a:hover { color: #fff; }
        .eof-contact { display: grid; gap: 14px; font-size: 14px; color: #b9c8b0; }
        .eof-contact > div { display: grid; grid-template-columns: 20px 1fr; gap: 10px; align-items: start; }
        .eof-contact svg { color: #e9c6ab; margin-top: 2px; }
        .eof-license { margin-top: 18px; display: inline-flex; flex-direction: column; gap: 2px; border: 1px solid rgba(219,232,207,.2); border-radius: 12px; padding: 10px 14px; }
        .eof-license span { font-size: 10px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #9fb294; }
        .eof-license strong { font-size: 13px; color: #fff; }
        .eof-bottom { position: relative; border-top: 1px solid rgba(219,232,207,.14); padding: 22px 0; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 12.5px; color: #9fb294; }
        .eof-legal { display: flex; flex-wrap: wrap; gap: 20px; }
        .eof-legal a:hover { color: #fff; }
        .whatsapp-float { position: fixed; right: 22px; bottom: 22px; z-index: 1000; width: 58px; height: 58px; border-radius: 999px; background: #25d366; color: #fff !important; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 18px 40px rgba(0,0,0,.22); transition: transform .18s ease, background .18s ease; }
        .whatsapp-float:hover { background: #1ebe5d; transform: translateY(-3px); }
        .whatsapp-float svg { width: 30px; height: 30px; display: block; }
        .whatsapp-float-label { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
        @media (max-width: 1080px) { .eof-grid { grid-template-columns: 1fr 1fr 1fr; } .eof-grid > :first-child { grid-column: 1 / -1; } }
        @media (max-width: 640px) { .eof-grid { grid-template-columns: 1fr 1fr; gap: 28px; } .eof-grid > :last-child { grid-column: 1 / -1; } .whatsapp-float { right: 16px; bottom: 16px; width: 52px; height: 52px; } }
      </style>
      ${showTrust ? `
      <div class="eof-trust-wrap">
        <div class="eof-shell">
          <div class="eo-trust">
            <div><span class="eo-trust-icon">${ICON.truck}</span><div><strong>Delivery across India</strong><span class="small">Shipping cost shown at checkout</span></div></div>
            <div><span class="eo-trust-icon">${ICON.shield}</span><div><strong>FSSAI licensed</strong><span class="small">Made in our Chennai unit</span></div></div>
            <div><span class="eo-trust-icon">${ICON.lock}</span><div><strong>Secure payments</strong><span class="small">UPI, cards &amp; netbanking via Razorpay</span></div></div>
            <div><span class="eo-trust-icon">${ICON.chat}</span><div><strong>Friendly support</strong><span class="small">Reach us on WhatsApp or email</span></div></div>
          </div>
        </div>
      </div>` : ""}
      <div class="eof-main">
        <div class="eof-shell">
          <div class="eof-cta">
            <div>
              <h2>Bring home the taste of <em>tradition</em>.</h2>
              <p>Questions about a product or a bulk order? We're happy to help.</p>
            </div>
            <div class="eof-cta-actions">
              <a class="eof-btn solid" href="shop.html">Shop the range ${ICON.arrow}</a>
              <a class="eof-btn wa" href="https://wa.me/${whatsappNumber}?text=${whatsappMessage}" target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
          </div>
          <div class="eof-grid">
            <div>
              <a class="eof-brand" href="index.html">
                <img src="./images/logo-160.jpg" alt="" width="52" height="52" loading="lazy"/>
                <span><strong>Ermunai</strong><small>Organic Farm &amp; Foods</small></span>
              </a>
              <p class="eof-about">Millet mixes, idli podis, soups and herbal products made from traditional South Indian recipes.</p>
              <div class="eof-social">
                <a href="https://www.facebook.com/ermunaiorganicfoods" target="_blank" rel="noopener" aria-label="Facebook">${ICON.facebook}</a>
                <a href="https://www.instagram.com/ermunaiorganic" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
                <a href="https://www.linkedin.com/in/ermunai-organic-farm-217035363/" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.linkedin}</a>
                <a href="https://www.youtube.com/@ermunaiorganicfarm" target="_blank" rel="noopener" aria-label="YouTube">${ICON.youtube}</a>
              </div>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `<li><a href="shop.html?category=${key}">${label}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">Our Story</a></li>
                <li><a href="blog.html">Farm Blog</a></li>
                <li><a href="feedback.html">Certifications &amp; Feedback</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="purchase.html">My Orders</a></li>
              </ul>
            </div>
            <div>
              <h4>Help</h4>
              <ul>
                <li><a href="shipping-policy.html">Shipping Policy</a></li>
                <li><a href="cancellation-and-refund-policy.html">Refunds &amp; Cancellation</a></li>
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="terms-and-conditions.html">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4>Get in touch</h4>
              <div class="eof-contact">
                <div><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span id="footerAddress">${escapeHtml(address)}</span></div>
                <div><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span id="footerPhone">${escapeHtml(phone)}</span></div>
                <div><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span id="footerEmail">${escapeHtml(email)}</span></div>
                <div>${smallIcon("chat")}<a href="https://wa.me/${whatsappNumber}">WhatsApp +${whatsappNumber}</a></div>
              </div>
              <div class="eof-license"><span>FSSAI License</span><strong>${escapeHtml(fssai)}</strong></div>
            </div>
          </div>
          <div class="eof-bottom">
            <span>© ${escapeHtml(year)} Ermunai Organic Farm Foods. All rights reserved. · GSTIN ${escapeHtml(gstin)}</span>
            <div class="eof-legal">
              <a href="privacy-policy.html">Privacy</a>
              <a href="terms-and-conditions.html">Terms</a>
              <a href="shipping-policy.html">Shipping</a>
              <a href="cancellation-and-refund-policy.html">Refunds</a>
            </div>
          </div>
        </div>
      </div>
      <a class="whatsapp-float" href="https://wa.me/${whatsappNumber}?text=${whatsappMessage}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <span class="whatsapp-float-label">Chat with us on WhatsApp</span>
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M16.04 4.5c-6.32 0-11.46 5.1-11.46 11.37 0 2.15.61 4.24 1.77 6.04L4.5 27.5l5.84-1.82a11.56 11.56 0 0 0 5.7 1.5c6.32 0 11.46-5.1 11.46-11.37S22.36 4.5 16.04 4.5Zm0 20.72c-1.78 0-3.51-.5-5.02-1.44l-.37-.23-3.15.98 1-3.02-.25-.39a9.18 9.18 0 0 1-1.7-5.25c0-5.19 4.25-9.41 9.49-9.41s9.49 4.22 9.49 9.41-4.25 9.35-9.49 9.35Zm5.22-7.01c-.28-.14-1.66-.81-1.92-.9-.26-.1-.45-.14-.64.14-.19.28-.74.9-.91 1.09-.17.19-.34.21-.62.07-.28-.14-1.19-.43-2.26-1.39-.83-.74-1.39-1.65-1.56-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.43-.51.14-.17.19-.28.28-.47.09-.19.05-.36-.02-.5-.07-.14-.64-1.53-.88-2.1-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.28-1 1-1 2.44 0 1.44 1.05 2.83 1.2 3.02.14.19 2.07 3.13 5.01 4.39.7.3 1.25.48 1.68.61.7.22 1.34.19 1.85.12.56-.08 1.66-.67 1.9-1.32.24-.65.24-1.2.17-1.32-.07-.12-.26-.19-.54-.33Z"/>
        </svg>
      </a>
    </footer>`;

  if (options.loadRemoteFooter !== false) {
    loadStorefrontFooterSettings(element).catch(() => {});
  }
}

async function loadStorefrontFooterSettings(root) {
  const { initializeApp, getSupabase, doc, getDoc } = await import("./supabase-compat.js?v=20261211");
  const db = getSupabase(initializeApp());
  const snap = await getDoc(doc(db, "settings", "homepage"));
  const footer = snap.exists() ? snap.data()?.footer || {} : {};
  const setFooterText = (id, value) => {
    const node = root.querySelector(`#${id}`);
    if (node && value) node.textContent = value;
  };
  setFooterText("footerAddress", footer.address);
  setFooterText("footerPhone", footer.phone);
  setFooterText("footerEmail", footer.email);
}

export function syncStorefrontAuth(user) {
  const authLinks = document.getElementById("authLinks");
  const userProfile = document.getElementById("userProfile");
  const dashboardLink = document.getElementById("dashboardLink");
  const mobileDashboardLink = document.getElementById("mobileDashboardLink");
  if (!authLinks || !userProfile) return;

  if (user) {
    localStorage.removeItem("cart_undefined");
    authLinks.classList.add("hidden");
    userProfile.classList.remove("hidden");
    userProfile.classList.add("flex");
    dashboardLink?.classList.remove("hidden");
    mobileDashboardLink?.classList.remove("hidden");
    const avatar = document.getElementById("userAvatar");
    if (avatar) {
      const name = user.displayName || (user.email ? user.email.split("@")[0] : "User");
      avatar.textContent = name.slice(0, 2).toUpperCase();
    }
  } else {
    authLinks.classList.remove("hidden");
    userProfile.classList.add("hidden");
    userProfile.classList.remove("flex");
    dashboardLink?.classList.add("hidden");
    mobileDashboardLink?.classList.add("hidden");
  }
}

export function getStorefrontUserId(user) {
  return user?.uid || user?.id || "";
}

export function getStorefrontCartKey(user) {
  const userId = getStorefrontUserId(user);
  return userId ? `cart_${userId}` : "cart_guest";
}

export function readStorefrontCart(user) {
  const key = getStorefrontCartKey(user);
  try {
    const cart = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

export function writeStorefrontCart(user, cart) {
  const key = getStorefrontCartKey(user);
  localStorage.setItem(key, JSON.stringify(Array.isArray(cart) ? cart : []));
  return key;
}

export function productCard(product, options = {}) {
  const id = product.id || "";
  const name = product.name || "Product";
  const category = categoryLabel(product.categoryLabel || product.category);
  const price = Number(product.price ?? product.amount ?? 0);
  const tag = product.tag || (product.featured ? "Featured" : (product.offer ? "Offer" : ""));
  const stock = Number(product.stock ?? 0);
  const rating = product.rating;
  const oldPrice = Number(product.oldPrice || product.mrp || 0);
  const discount = oldPrice > price && price > 0 ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  const image = getMainProductImage(product);
  const packSize = product.quantityValue && product.quantityType ? `${product.quantityValue} ${product.quantityType}` : "";
  const addAction = options.addAction || `addToCart('${id}')`;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
  const href = window.storefrontSeo?.managed
    ? "/product/" + slug + "--" + encodeURIComponent(id)
    : "product.html?id=" + encodeURIComponent(id);
  const quickAction = options.quickAction || `window.location.href='product.html?id=${encodeURIComponent(id)}'`;
  const showTag = tag && tag !== "Product";

  return `
    <article class="eo-pcard" data-product-id="${escapeHtml(id)}">
      <div class="eo-pcard-media" onclick="${quickAction}">
        <img ${imageAttrs(image, { sizes: "(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw" })} alt="${escapeHtml(name)}" width="400" height="400" loading="${options.eager ? "eager" : "lazy"}" decoding="async">
        <div class="eo-pcard-badges">
          ${stock <= 0 ? `<span class="eo-badge is-out">Sold out</span>` : ""}
          ${discount ? `<span class="eo-badge is-sale">${discount}% off</span>` : ""}
          ${showTag && stock > 0 ? `<span class="eo-badge">${escapeHtml(tag)}</span>` : ""}
        </div>
        <button class="eo-pcard-quick" type="button" onclick="event.stopPropagation(); ${quickAction}" aria-label="View ${escapeHtml(name)}">
          <span class="material-symbols-outlined text-[19px]">visibility</span>
        </button>
      </div>
      <div class="eo-pcard-body">
        <span class="eo-pcard-cat">${escapeHtml(category)}</span>
        <h3 class="eo-pcard-title"><a href="${escapeHtml(href)}">${escapeHtml(name)}</a></h3>
        <div class="flex items-center justify-between gap-2">
          <span class="eo-pcard-meta">${escapeHtml(packSize || (stock > 0 ? "In stock" : "Currently unavailable"))}</span>
          ${rating ? `<span class="eo-stars"><span class="material-symbols-outlined is-filled text-[15px]">star</span>${escapeHtml(String(rating))}</span>` : ""}
        </div>
        <div class="eo-pcard-price">
          <strong>${formatCurrency(price)}</strong>
          ${oldPrice > price ? `<s>${formatCurrency(oldPrice)}</s>` : ""}
        </div>
        <div class="eo-pcard-cta">
          <button type="button" onclick="${addAction}" ${stock <= 0 ? "disabled" : ""}>
            <span class="material-symbols-outlined text-[18px]">shopping_bag</span>${stock <= 0 ? "Sold out" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>`;
}

export function categoryCard(category) {
  const link = category.link || `shop.html?category=${category.category || ""}`;
  return `
    <a href="${escapeHtml(link)}" class="eo-cat">
      <span class="eo-cat-img"><img ${imageAttrs(category.image, { widths: [240], sizes: "120px" })} alt="${escapeHtml(category.alt || category.title)}" loading="lazy" decoding="async"></span>
      <span class="eo-cat-name">${escapeHtml(category.title)}</span>
      ${category.tag ? `<span class="eo-cat-tag">${escapeHtml(category.tag)}</span>` : ""}
    </a>`;
}

export function formatBlogDate(value) {
  if (!value) return "Farm Journal";
  const date = value?.toDate ? value.toDate() : new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export function blogPostLink(blog) {
  const key = blog.slug || blog.id;
  return key ? (window.storefrontSeo?.managed ? `/blog/${encodeURIComponent(key)}` : `blog.html?post=${encodeURIComponent(key)}`) : "blog.html";
}

export function normalizeBlog(blog) {
  return {
    ...blog,
    title: blog.title || "Untitled Story",
    date: formatBlogDate(blog.publishedAt || blog.updatedAt || blog.date),
    desc: blog.excerpt || blog.description || blog.desc || "",
    category: blog.category || blog.eyebrow || "Farm Stories",
    readTime: blog.readTime || "5 min read",
    author: blog.author || "Ermunai Organic Team",
    authorRole: blog.authorRole || "Farm Foods Journal",
    authorImage: blog.authorImage || "./images/logo.jpg",
    image: blog.image || "./images/logo.jpg",
    link: blogPostLink(blog)
  };
}

export function blogCard(blog) {
  const item = normalizeBlog(blog);
  return `
    <article>
      <a href="${escapeHtml(item.link)}" class="eo-blog">
        <div class="eo-blog-media">
          <img ${imageAttrs(item.image, { widths: [480, 800], sizes: "(min-width: 768px) 33vw, 100vw" })} alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">
          <span class="eo-badge is-light" style="position:absolute;top:14px;left:14px">${escapeHtml(item.category)}</span>
        </div>
        <div class="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
          <span>${escapeHtml(item.date)}</span><span aria-hidden="true">·</span><span>${escapeHtml(item.readTime)}</span>
        </div>
        <h3 class="eo-blog-title">${escapeHtml(item.title)}</h3>
        ${item.desc ? `<p class="text-sm text-on-surface-variant leading-relaxed" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${escapeHtml(item.desc)}</p>` : ""}
        <span class="eo-link-arrow">Read more ${ICON.arrow}</span>
      </a>
    </article>`;
}

export function summaryRow(row) {
  return `
    <div class="flex justify-between items-center py-3 ${row.total ? "pt-4 mt-1 border-t border-outline-variant text-on-surface text-lg font-extrabold" : "text-on-surface-variant text-sm"}">
      <span>${escapeHtml(row.label)}</span>
      <strong class="${row.total ? "text-primary text-xl" : "text-on-surface font-semibold"}">${escapeHtml(String(row.value))}</strong>
    </div>`;
}

export function cartItemRow(item) {
  const name = item.name || "Product";
  const qty = Number(item.qty || item.quantity || 1);
  const price = Number(item.price || 0);
  const pack = item.quantityValue && item.quantityType ? `${item.quantityValue} ${item.quantityType}` : "";
  return `
    <div class="flex gap-4 sm:gap-5 items-center py-5 border-b border-outline-variant last:border-b-0">
      <img class="w-20 h-20 sm:w-24 sm:h-24 shrink-0 object-contain bg-surface-container-low rounded-2xl p-2" ${imageAttrs(item.image, { widths: [200], sizes: "96px" })} alt="${escapeHtml(name)}" width="96" height="96" loading="lazy" decoding="async">
      <div class="flex-grow min-w-0">
        <span class="eo-pcard-cat">${escapeHtml(categoryLabel(item.category))}</span>
        <p class="font-semibold text-[15px] sm:text-base text-on-surface leading-snug mt-1">${escapeHtml(name)}</p>
        <p class="text-xs text-on-surface-variant mt-1">${pack ? `${escapeHtml(pack)} · ` : ""}${formatCurrency(price)} each</p>
        <div class="mt-3 inline-flex items-center rounded-full border border-outline-variant bg-white">
          <button class="w-9 h-9 rounded-full text-primary font-bold hover:bg-sage" type="button" onclick="updateQty('${item.id}', -1)" aria-label="Decrease quantity">−</button>
          <span class="w-8 text-center text-sm font-bold text-on-surface">${qty}</span>
          <button class="w-9 h-9 rounded-full text-primary font-bold hover:bg-sage" type="button" onclick="updateQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <strong class="shrink-0 self-start sm:self-center text-base sm:text-lg font-extrabold text-on-surface">${formatCurrency(price * qty)}</strong>
    </div>`;
}

export function statusChip(status) {
  let classes = "bg-sage text-primary";
  if (status === "Delivered") classes = "bg-[#dcefd8] text-[#1f5a1c]";
  else if (status === "Cancelled") classes = "bg-[#fbe3e1] text-[#8a1c14]";
  else if (status === "Shipped") classes = "bg-[#e0eef6] text-[#1b4d6b]";
  else if (status === "Processing") classes = "bg-accent-soft text-[#8f4a20]";
  return `<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${classes}">${escapeHtml(status || "Pending")}</span>`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
