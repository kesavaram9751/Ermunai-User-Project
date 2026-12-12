/* =========================================================
   ERMUNAI — Storefront logic (layout, cart, shop, PDP, checkout)
   ========================================================= */
(function(){
const S = window.STORE, P = window.PRODUCTS, C = window.CATEGORIES;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const money = n => S.currency + Number(n).toLocaleString("en-IN");
const byId = id => P.find(p=>p.id===id);
const catOf = id => C.find(c=>c.id===id) || {};
const page = document.body.dataset.page;

/* ---------- Icons (stroke) ---------- */
const I = {
  search:'<path d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"/>',
  bag:'<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  heart:'<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  leaf:'<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/>',
  grain:'<path d="M12 21V8"/><path d="M12 8c-3 0-4-3-4-5 2 0 4 1 4 5zM12 8c3 0 4-3 4-5-2 0-4 1-4 5zM12 13c-3 0-4-3-4-5 2 0 4 1 4 5zM12 13c3 0 4-3 4-5-2 0-4 1-4 5zM12 18c-3 0-4-3-4-5 2 0 4 1 4 5zM12 18c3 0 4-3 4-5-2 0-4 1-4 5z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pot:'<path d="M4 10h16v3a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-3z"/><path d="M2 10h20M9 6c0-1 1-2 1-3M14 6c0-1 1-2 1-3"/>',
  bowl:'<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c1-2 3-2 4 0s3 2 4 0"/>',
  soup:'<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M8 8V5M12 8V3M16 8V5"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  plate:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  gift:'<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12"/><path d="M12 9S10 4 7.5 5 9 9 12 9zm0 0s2-5 4.5-4S15 9 12 9z"/>',
  hand:'<path d="M7 11V5a2 2 0 0 1 4 0v5"/><path d="M11 10V4a2 2 0 0 1 4 0v6"/><path d="M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3l-2-4a2 2 0 0 1 3-2l1 1"/>',
  mill:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  home:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin:'<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/>',
  fb:'<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
  yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  filter:'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  medal:'<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6M12 13v4"/>',
  sprout:'<path d="M12 21v-9"/><path d="M12 12C12 7 8 5 4 5c0 4 3 7 8 7zM12 10c0-4 3-7 8-7 0 5-3 7-8 7z"/>'
};
const ic = (n,extra="") => `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${I[n]||""}</svg>`;
window.ic = ic;

const LOGO = `<svg viewBox="0 0 40 40"><path fill="#e0a43a" d="M20 34c-1 0-1-1-1-2V18c-5-1-8-5-8-10 5 0 8 3 9 7 1-4 4-7 9-7 0 5-3 9-8 10v14c0 1 0 2-1 2z"/><path fill="#a9bf8e" d="M19 26c-4 0-7-2-8-6 4 0 7 2 8 6zm2 0c4 0 7-2 8-6-4 0-7 2-8 6z"/></svg>`;

/* ---------- Pack illustration ---------- */
function pack(p, cls=""){
  const cat = catOf(p.cat);
  return `<div class="pack ${cls}" style="--c:${p.c};--c2:${p.c2}">
    <div class="lbl"><div class="brand">ERMUNAI</div><div class="brand-sub">ORGANIC FARM FOODS</div>
    <div class="win"></div><div class="nm">${p.name}</div><div class="ta">${p.ta||""}</div>
    <div class="band">${(cat.short||"").toUpperCase()} · ${p.size}</div></div></div>`;
}
window.packHTML = pack;

/* ---------- Photo helper (responsive, lazy, graceful fallback) ---------- */
function photo(key, {w=800, cls="", alt="", pos="50% 50%", eager=false}={}){
  const sizes=[w/2,w,w*1.5].map(Math.round);
  return `<img class="ph ${cls}" src="${imgUrl(key,w)}" srcset="${sizes.map(x=>imgUrl(key,x)+" "+x+"w").join(", ")}" sizes="(max-width:640px) 100vw, ${w}px"
    alt="${alt}" style="object-position:${pos}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" onerror="this.onerror=null;this.classList.add('ph-fail')">`;
}
window.photoHTML = photo;
const thumb = p => `<div class="thumb">${pack(p)}${photo(p.img,{w:160,alt:p.name,pos:p.pos})}</div>`;

/* ---------- Storage (safe) ---------- */
const store = {
  get(k,d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)) }catch(e){} }
};
let cart = store.get("erm_cart",[]);   // [{id,size,qty}]
let wish = store.get("erm_wish",[]);
const priceOf = (p,size)=> (p.sizes && p.sizes[size]) || p.price;
const cartTotal = ()=> cart.reduce((s,i)=>{const p=byId(i.id);return p? s+priceOf(p,i.size)*i.qty : s},0);
const cartQty = ()=> cart.reduce((s,i)=>s+i.qty,0);
function saveCart(){ store.set("erm_cart",cart); renderCartUI(); }
function addToCart(id,size,qty=1){
  const p = byId(id); if(!p) return; size = size||p.size;
  const ex = cart.find(i=>i.id===id && i.size===size);
  ex ? ex.qty+=qty : cart.push({id,size,qty});
  saveCart(); toast(`${p.name} added to cart`, true);
  const cc=$(".cart-count"); if(cc){cc.classList.remove("bump");void cc.offsetWidth;cc.classList.add("bump")}
}
function setQty(idx,q){ if(q<1) cart.splice(idx,1); else cart[idx].qty=q; saveCart(); }
function toggleWish(id){ wish = wish.includes(id)? wish.filter(w=>w!==id) : [...wish,id]; store.set("erm_wish",wish); $$(`.wish[data-id="${id}"]`).forEach(b=>b.classList.toggle("on",wish.includes(id))); }

/* ---------- Layout injection ---------- */
const NAV = [["index.html","Home"],["shop.html","Shop"],["about.html","Our Story"],["recipes.html","Recipes"],["contact.html","Contact"]];
function layout(){
  const cur = location.pathname.split("/").pop() || "index.html";
  const links = NAV.map(([h,t])=>`<a href="${h}" class="${cur===h?"active":""}">${t}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin",`
  <div class="preloader"><div class="logo-mark">${LOGO}</div></div>
  <div class="progress"></div>
  <div class="announce"><div class="announce-track">${Array(2).fill(`<span>Free shipping on orders above ${money(S.freeShipAt)}</span><span>FSSAI licensed · Made in Chennai</span><span>No preservatives · No artificial colours</span><span>Bulk orders welcome on WhatsApp</span><span>Delivery in 3–7 business days</span>`).join("")}</div></div>
  <header class="header"><div class="wrap nav">
    <a href="index.html" class="logo"><span class="logo-mark">${LOGO}</span><span class="logo-text"><b>ERMUNAI</b><small>Organic Farm Foods</small></span></a>
    <nav class="menu">${links}</nav>
    <div class="nav-actions">
      <button class="icon-btn" data-open="search" aria-label="Search">${ic("search")}</button>
      <a class="icon-btn" href="shop.html#wishlist" aria-label="Wishlist">${ic("heart")}</a>
      <button class="icon-btn" data-open="cart" aria-label="Cart">${ic("bag")}<span class="cart-count">0</span></button>
      <button class="icon-btn burger" data-open="menu" aria-label="Menu">${ic("menu")}</button>
    </div></div></header>
  <div class="scrim"></div>
  <div class="search-ov"><div class="search-box"><input type="search" placeholder="Search millet mixes, podis, soups…" aria-label="Search products"><div class="search-results"></div></div></div>
  <aside class="drawer" id="menuDrawer"><div class="drawer-head"><h3>Menu</h3><button class="icon-btn" data-close>${ic("x")}</button></div><nav class="mnav">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="cart.html">Cart</a></nav></aside>
  <aside class="drawer" id="cartDrawer"><div class="drawer-head"><h3>Your Cart</h3><button class="icon-btn" data-close>${ic("x")}</button></div><div class="cart-items"></div><div class="cart-foot"></div></aside>
  `);
  document.body.insertAdjacentHTML("beforeend",`
  <footer class="footer"><div class="wrap">
    <div class="foot-grid">
      <div><a href="index.html" class="logo"><span class="logo-mark">${LOGO}</span><span class="logo-text"><b>ERMUNAI</b><small style="color:var(--turmeric)">Organic Farm Foods</small></span></a>
        <p>Where heritage meets health. Traditional South Indian millet mixes, podis and soups — made in our FSSAI-licensed unit in Chennai.</p>
        <div class="socials"><a href="#" aria-label="Instagram">${ic("insta")}</a><a href="#" aria-label="Facebook">${ic("fb")}</a><a href="#" aria-label="YouTube">${ic("yt")}</a></div></div>
      <div><h5>Shop</h5><ul>${C.slice(0,6).map(c=>`<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h5>Help</h5><ul><li><a href="about.html">Our Story</a></li><li><a href="recipes.html">Recipes & Blog</a></li><li><a href="index.html#faq">FAQs</a></li><li><a href="contact.html">Contact Us</a></li><li><a href="#">Shipping Policy</a></li><li><a href="#">Refund Policy</a></li></ul></div>
      <div><h5>Get in touch</h5><ul class="foot-contact">
        <li>${ic("pin")}<span>${S.address}</span></li>
        <li>${ic("phone")}<a href="tel:${S.phone.replace(/\s/g,"")}">${S.phone}</a></li>
        <li>${ic("mail")}<a href="mailto:${S.email}">${S.email}</a></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} Ermunai Organic Farm Foods. All rights reserved.</span><div class="pay"><span>UPI</span><span>VISA</span><span>RuPay</span><span>Razorpay</span></div></div>
  </div></footer>
  <a class="wa" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hi Ermunai! I'd like to place an order.")}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm5.6 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13 13 0 0 1-5-4.4c-.4-.5-1-1.5-1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.2 1.4z"/></svg></a>
  <div class="toast">${ic("check")}<span></span></div>`);

  // Openers
  const scrim=$(".scrim");
  const closeAll=()=>{$$(".drawer").forEach(d=>d.classList.remove("open"));scrim.classList.remove("show");$(".search-ov").classList.remove("open");$(".filters")?.classList.remove("open")};
  window.closeAll=closeAll;
  document.addEventListener("click",e=>{
    const o=e.target.closest("[data-open]");
    if(o){const t=o.dataset.open;
      if(t==="search"){$(".search-ov").classList.add("open");setTimeout(()=>$(".search-box input").focus(),100)}
      else{closeAll();$(t==="cart"?"#cartDrawer":"#menuDrawer").classList.add("open");scrim.classList.add("show")}}
    if(e.target.closest("[data-close]")||e.target===scrim||e.target.classList.contains("search-ov")) closeAll();
    const a=e.target.closest("[data-add]"); if(a){e.preventDefault();addToCart(a.dataset.add);a.classList.add("done");a.innerHTML=ic("check");setTimeout(()=>{a.classList.remove("done");a.innerHTML=ic("plus")},1400)}
    const w=e.target.closest(".wish"); if(w){e.preventDefault();toggleWish(w.dataset.id)}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});

  // Search
  const si=$(".search-box input"), sr=$(".search-results");
  const doSearch=()=>{const q=si.value.trim().toLowerCase();
    const res=(q?P.filter(p=>(p.name+p.ta+p.desc+catOf(p.cat).name).toLowerCase().includes(q)):P.filter(p=>p.feat)).slice(0,6);
    sr.innerHTML=res.length?res.map(p=>`<a class="sr-item" href="product.html?id=${p.id}">${thumb(p)}<div><b>${p.name}</b><small>${catOf(p.cat).name} · ${money(p.price)}</small></div></a>`).join(""):`<p class="empty">No products found for “${si.value}”.</p>`};
  si.addEventListener("input",doSearch); doSearch();

  renderCartUI();
}

/* ---------- Cart drawer UI ---------- */
function renderCartUI(){
  const cc=$(".cart-count"); if(cc){cc.textContent=cartQty();cc.classList.toggle("show",cartQty()>0)}
  const box=$("#cartDrawer .cart-items"), foot=$("#cartDrawer .cart-foot"); if(!box) return;
  if(!cart.length){ box.innerHTML=`<div class="empty">${ic("bag")}<p>Your cart is empty.</p></div>`; foot.innerHTML=`<a class="btn btn-primary btn-block" href="shop.html">Start shopping ${ic("arrow")}</a>`; }
  else{
    box.innerHTML=cart.map((i,idx)=>{const p=byId(i.id);if(!p)return"";return `<div class="ci">${thumb(p)}<div><b>${p.name}</b><small>${i.size}</small><div style="margin-top:.4rem" class="qty"><button data-q="${idx}" data-d="-1">−</button><span>${i.qty}</span><button data-q="${idx}" data-d="1">+</button></div></div><div style="text-align:right"><div class="price">${money(priceOf(p,i.size)*i.qty)}</div><button class="rm" data-rm="${idx}">Remove</button></div></div>`}).join("");
    const t=cartTotal(), left=Math.max(0,S.freeShipAt-t);
    foot.innerHTML=`<div class="ship-bar">${left?`Add <b>${money(left)}</b> more for <b>free shipping</b>`:`🎉 You've unlocked <b>free shipping!</b>`}<div class="track"><div class="fill" style="width:${Math.min(100,t/S.freeShipAt*100)}%"></div></div></div>
      <div class="row"><span>Subtotal</span><span>${money(t)}</span></div>
      <a class="btn btn-primary btn-block" href="checkout.html">Checkout ${ic("arrow")}</a><a class="btn btn-ghost btn-block" href="cart.html">View cart</a>`;
  }
  page==="cart" && renderCartPage();
  page==="checkout" && renderCheckoutSummary();
}
document.addEventListener("click",e=>{
  const q=e.target.closest("[data-q]"); if(q){const i=+q.dataset.q;setQty(i,cart[i].qty+ +q.dataset.d)}
  const r=e.target.closest("[data-rm]"); if(r){cart.splice(+r.dataset.rm,1);saveCart()}
});

/* ---------- Toast ---------- */
let tt; function toast(msg,withCart){const t=$(".toast");if(!t)return;t.querySelector("span").innerHTML=msg+(withCart?`<a href="#" data-open="cart">View cart</a>`:"");t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2800)}
window.toast=toast;

/* ---------- Product card ---------- */
function card(p,i=0){
  const cat=catOf(p.cat), tagCls=p.tag==="New"?"new":p.tag==="Combo"?"combo":"";
  return `<article class="pcard rv" style="transition-delay:${(i%4)*.08}s">
    <a href="product.html?id=${p.id}" class="pcard-media">${p.tag?`<span class="tag ${tagCls}">${p.tag}</span>`:""}<div class="pm-fallback">${pack(p)}</div>${photo(p.img,{w:520,alt:p.name,pos:p.pos})}<span class="mini-pack">${pack(p)}</span>
      <span class="quick"><span class="btn btn-light btn-block" style="padding:.7rem">Quick view</span></span></a>
    <button class="wish ${wish.includes(p.id)?"on":""}" data-id="${p.id}" aria-label="Wishlist">${ic("heart")}</button>
    <div class="pcard-body"><span class="pcard-cat">${cat.short}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><span class="ta">${p.ta}</span>
      <div class="pcard-foot"><div><span class="price">${money(p.price)}${p.mrp>p.price?`<s>${money(p.mrp)}</s>`:""}</span><br><span class="size">${p.size}</span></div>
      <button class="add" data-add="${p.id}" aria-label="Add to cart">${ic("plus")}</button></div></div></article>`;
}
window.cardHTML = card;

/* ---------- Scroll FX ---------- */
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rvIO.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px"});
function observeRv(){ $$(".rv:not(.in)").forEach(el=>rvIO.observe(el)); }
window.observeRv=observeRv;
function fx(){
  observeRv();
  const header=$(".header"), prog=$(".progress"), par=$$("[data-speed]");
  let ticking=false;
  const onScroll=()=>{
    const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle("scrolled",y>10);
    prog.style.width=(y/h*100)+"%";
    par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const off=(r.top+r.height/2-innerHeight/2);const v=Math.max(-160,Math.min(160,off*-parseFloat(el.dataset.speed)));el.style.transform=`translate3d(0,${v}px,0)`});
    ticking=false;
  };
  addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true}); onScroll();
  // mouse tilt on hero art
  const art=$(".hero-art"); if(art && matchMedia("(pointer:fine)").matches){
    $(".hero").addEventListener("mousemove",e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
      $$(".hero-packs .pack",art).forEach((p,i)=>p.parentElement.style.transform=`translate(${x*(i+1)*14}px,${y*(i+1)*12}px)`)});
  }
  // counters
  $$("[data-count]").forEach(el=>{const io2=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io2.disconnect();const end=+el.dataset.count;let s=null;const step=t=>{s??=t;const k=Math.min(1,(t-s)/1600);el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+(el.dataset.suffix||"");k<1&&requestAnimationFrame(step)};requestAnimationFrame(step)});io2.observe(el)});
  // FAQ
  $$(".faq button").forEach(b=>b.addEventListener("click",()=>{const f=b.parentElement,o=f.classList.contains("open");$$(".faq").forEach(x=>x.classList.remove("open"));!o&&f.classList.add("open")}));
}

/* ---------- HOME ---------- */
function home(){
  const grid=$("#featured"); if(!grid) return;
  const draw=(cat)=>{const list=(cat==="all"?P.filter(p=>p.feat):P.filter(p=>p.cat===cat)).slice(0,8);grid.innerHTML=list.map(card).join("");observeRv()};
  $$("#featTabs .tab").forEach(t=>t.addEventListener("click",()=>{$$("#featTabs .tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");draw(t.dataset.cat)}));
  draw("all");
  const na=$("#newArrivals"); if(na){na.innerHTML=P.filter(p=>p.tag==="New").concat(P.filter(p=>p.cat==="herbal")).slice(0,4).map(card).join("")}
  // inject packs into placeholders
  $$("[data-pack]").forEach(el=>{const p=byId(el.dataset.pack);if(p)el.outerHTML=pack(p,el.className)});
}

/* ---------- SHOP ---------- */
function shop(){
  const params=new URLSearchParams(location.search);
  let state={cat:params.get("cat")||"all",max:1000,sort:"popular",q:params.get("q")||"",tags:[],wishOnly:location.hash==="#wishlist"};
  const fc=$("#fcats");
  fc.innerHTML=`<button class="fcat" data-c="all">All products <small>${P.length}</small></button>`+C.map(c=>`<button class="fcat" data-c="${c.id}">${c.name} <small>${P.filter(p=>p.cat===c.id).length}</small></button>`).join("");
  const range=$("#price"), rv=$("#priceVal");
  const draw=()=>{
    let list=P.filter(p=>(state.cat==="all"||p.cat===state.cat)&&p.price<=state.max&&(!state.q||(p.name+p.ta+p.desc).toLowerCase().includes(state.q.toLowerCase()))&&(!state.tags.length||state.tags.includes(p.tag))&&(!state.wishOnly||wish.includes(p.id)));
    const s={low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,name:(a,b)=>a.name.localeCompare(b.name),popular:(a,b)=>(b.feat?1:0)-(a.feat?1:0)}[state.sort];
    list.sort(s);
    $("#shopGrid").innerHTML=list.length?list.map(card).join(""):`<div class="no-res"><h3>No products match</h3><p>Try a different filter or search.</p></div>`;
    $("#resCount").innerHTML=`Showing <b>${list.length}</b> of ${P.length} products${state.wishOnly?" in your wishlist":""}`;
    $$(".fcat").forEach(b=>b.classList.toggle("active",b.dataset.c===state.cat));
    const cat=catOf(state.cat);
    $("#shopTitle").textContent=state.wishOnly?"Your Wishlist":state.cat==="all"?"Shop the Harvest":cat.name;
    $("#shopSub").textContent=state.wishOnly?"Products you've saved for later.":state.cat==="all"?"Millet mixes, idli podis, instant soups and herbal goodness — made the heritage way.":cat.desc;
    observeRv();
  };
  fc.addEventListener("click",e=>{const b=e.target.closest(".fcat");if(!b)return;state.cat=b.dataset.c;state.wishOnly=false;history.replaceState(null,"",state.cat==="all"?"shop.html":`?cat=${state.cat}`);draw();closeAll()});
  range.addEventListener("input",()=>{state.max=+range.value;rv.textContent=money(range.value);draw()});
  $("#sort").addEventListener("change",e=>{state.sort=e.target.value;draw()});
  $("#shopSearch").value=state.q;$("#shopSearch").addEventListener("input",e=>{state.q=e.target.value;draw()});
  $$(".ftag").forEach(c=>c.addEventListener("change",()=>{state.tags=$$(".ftag:checked").map(x=>x.value);draw()}));
  $(".filter-btn").addEventListener("click",()=>{$(".filters").classList.add("open");$(".scrim").classList.add("show")});
  draw();
}

/* ---------- PRODUCT ---------- */
function product(){
  const p=byId(new URLSearchParams(location.search).get("id"))||P[0];
  const cat=catOf(p.cat); let size=p.size, qty=1;
  document.title=`${p.name} | Ermunai Organic Farm Foods`;
  $("#crumbCat").textContent=cat.name;$("#crumbCat").href=`shop.html?cat=${cat.id}`;$("#crumbName").textContent=p.name;
  const sizes=Object.keys(p.sizes||{[p.size]:p.price});
  const second={"idli-podi":"spiceSpoons","soup":"turmeric","herbal":"turmeric","ready-to-serve":"curdRice","combo":"heroSpread"}[p.cat]||"grains";
  const gal=[{k:p.img,pos:p.pos},{k:"pack"},{k:cat.img},{k:second}];
  const showG=i=>{const g=gal[i],m=$("#pdMain");$$(".pd-view",m).forEach(x=>x.remove());
    m.insertAdjacentHTML("beforeend",g.k==="pack"?`<div class="pd-view pd-packview">${pack(p)}</div>`:`<div class="pd-view">${pack(p)}${photo(g.k,{w:900,pos:g.pos||"50% 50%",alt:p.name,eager:true})}</div>`)};
  const upd=()=>{const pr=priceOf(p,size), mrp=Math.round(p.mrp*pr/p.price);
    $("#pdPrice").innerHTML=`<span class="price">${money(pr)}</span>${mrp>pr?`<s style="color:var(--muted)">${money(mrp)}</s><span class="save">Save ${Math.round((1-pr/mrp)*100)}%</span>`:""}<small>Inclusive of all taxes</small>`;
    $("#qtyVal").textContent=qty};
  $("#pd").innerHTML=`
   <div class="pd-gallery rv l"><div class="pd-main" id="pdMain">${p.tag?`<span class="tag ${p.tag==="New"?"new":p.tag==="Combo"?"combo":""}" style="top:20px;left:20px">${p.tag}</span>`:""}</div>
     <div class="pd-thumbs">${gal.map((g,i)=>`<button class="${i?"":"active"}" data-t="${i}">${g.k==="pack"?`<span class="pk">${pack(p)}</span>`:photo(g.k,{w:200,pos:g.pos||"50% 50%",alt:""})}</button>`).join("")}</div></div>
   <div class="pd-info rv r"><span class="pcard-cat">${cat.name}</span><h1>${p.name}</h1><div class="ta">${p.ta}</div>
     <div class="pd-price" id="pdPrice"></div>
     <p class="pd-desc">${p.desc}</p>
     <div class="label">Pack size</div><div class="variants">${sizes.map(s=>`<button class="variant ${s===size?"active":""}" data-s="${s}">${s}</button>`).join("")}</div>
     <div class="buy-row"><div class="qty lg"><button id="qm">−</button><span id="qtyVal">1</span><button id="qp">+</button></div>
       <button class="btn btn-primary" id="addBtn">${ic("bag")} Add to cart</button><button class="btn btn-gold" id="buyBtn">Buy now</button></div>
     <div class="label" style="margin-bottom:.5rem">Check delivery</div>
     <div class="pin-check"><input class="inp" id="pin" maxlength="6" placeholder="Enter PIN code" inputmode="numeric"><button class="btn btn-ghost" id="pinBtn">Check</button></div><div class="pin-msg" id="pinMsg"></div>
     <div class="pd-perks"><div>${ic("leaf")}No preservatives</div><div>${ic("shield")}FSSAI licensed</div><div>${ic("truck")}3–7 day delivery</div></div>
     <div class="pd-tabs"><div class="pd-tabs-h"><button class="active" data-tab="0">Ingredients</button><button data-tab="1">How to cook</button><button data-tab="2">Details</button></div>
       <div class="pd-tab active"><ul>${p.ing.map(x=>`<li>${x}</li>`).join("")}</ul></div>
       <div class="pd-tab"><p>${p.how}</p></div>
       <div class="pd-tab"><table><tr><td>Net weight</td><td>${size}</td></tr><tr><td>Shelf life</td><td>6 months</td></tr><tr><td>Storage</td><td>Cool, dry place</td></tr><tr><td>Made in</td><td>Chennai, India</td></tr><tr><td>Diet</td><td>100% Vegetarian</td></tr></table></div></div>
   </div>`;
  upd(); showG(0);
  $$(".variant").forEach(b=>b.addEventListener("click",()=>{size=b.dataset.s;$$(".variant").forEach(x=>x.classList.toggle("active",x===b));upd()}));
  $("#qm").onclick=()=>{qty=Math.max(1,qty-1);upd()};$("#qp").onclick=()=>{qty++;upd()};
  $("#addBtn").onclick=()=>addToCart(p.id,size,qty);
  $("#buyBtn").onclick=()=>{addToCart(p.id,size,qty);location.href="checkout.html"};
  $("#pinBtn").onclick=()=>{const v=$("#pin").value.trim(),m=$("#pinMsg");if(!/^\d{6}$/.test(v)){m.style.color="var(--chilli)";m.textContent="Please enter a valid 6-digit PIN code.";return}
    m.style.color="var(--leaf)";m.textContent=v.startsWith("6")?"✓ Delivers in 2–4 business days (Tamil Nadu)":"✓ Delivers in 4–7 business days"};
  $$(".pd-tabs-h button").forEach(b=>b.addEventListener("click",()=>{$$(".pd-tabs-h button").forEach(x=>x.classList.toggle("active",x===b));$$(".pd-tab").forEach((t,i)=>t.classList.toggle("active",i==b.dataset.tab))}));
  $$(".pd-thumbs button").forEach(b=>b.addEventListener("click",()=>{$$(".pd-thumbs button").forEach(x=>x.classList.toggle("active",x===b));showG(+b.dataset.t)}));
  const rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.feat&&x.cat!==p.cat)).slice(0,4);
  $("#related").innerHTML=rel.map(card).join("");
}

/* ---------- CART PAGE ---------- */
let coupon=store.get("erm_coupon",null);
const discount=()=>coupon==="HERITAGE10"?Math.round(cartTotal()*.1):0;
const shipping=()=>cartTotal()-discount()>=S.freeShipAt||!cart.length?0:60;
function summaryRows(){const t=cartTotal(),d=discount(),s=shipping();
  return `<div class="sum-row"><span>Subtotal (${cartQty()} items)</span><span>${money(t)}</span></div>
  ${d?`<div class="sum-row" style="color:var(--leaf)"><span>Discount (HERITAGE10)</span><span>−${money(d)}</span></div>`:""}
  <div class="sum-row"><span>Shipping</span><span>${s?money(s):"<b style='color:var(--leaf)'>FREE</b>"}</span></div>
  <div class="sum-row total"><span>Total</span><span>${money(t-d+s)}</span></div>`}
function renderCartPage(){
  const box=$("#cartBox"); if(!box) return;
  if(!cart.length){box.innerHTML=`<div class="panel empty" style="grid-column:1/-1">${ic("bag")}<h3>Your cart is empty</h3><p style="margin-bottom:1.4rem">Explore our heritage range and fill your pantry.</p><a class="btn btn-primary" href="shop.html">Shop the Harvest ${ic("arrow")}</a></div>`;return}
  box.innerHTML=`<div class="panel"><h3>Shopping Cart</h3><table class="ctable"><thead><tr><th>Product</th><th class="c-price">Price</th><th>Qty</th><th style="text-align:right">Total</th></tr></thead><tbody>
   ${cart.map((i,idx)=>{const p=byId(i.id);if(!p)return"";const pr=priceOf(p,i.size);return `<tr><td><div class="prod">${thumb(p)}<div><b><a href="product.html?id=${p.id}">${p.name}</a></b><small>${i.size}</small><br><button class="rm" data-rm="${idx}">Remove</button></div></div></td><td class="c-price">${money(pr)}</td><td><div class="qty"><button data-q="${idx}" data-d="-1">−</button><span>${i.qty}</span><button data-q="${idx}" data-d="1">+</button></div></td><td style="text-align:right;font-weight:800;color:var(--forest)">${money(pr*i.qty)}</td></tr>`}).join("")}
   </tbody></table><a href="shop.html" class="link-arrow" style="margin-top:1.4rem">← Continue shopping</a></div>
   <div class="panel summary"><h3>Order Summary</h3>${summaryRows()}
   <div class="coupon"><input class="inp" id="cpn" placeholder="Coupon code" value="${coupon||""}"><button class="btn btn-ghost" id="cpnBtn">Apply</button></div>
   <small style="color:var(--muted)">Try <b>HERITAGE10</b> for 10% off (demo)</small>
   <a class="btn btn-primary btn-block" style="margin-top:1.2rem" href="checkout.html">Proceed to checkout ${ic("arrow")}</a>
   <div class="secure">${ic("lock")} Secure payments via Razorpay</div></div>`;
  $("#cpnBtn").onclick=()=>{const v=$("#cpn").value.trim().toUpperCase();if(v==="HERITAGE10"){coupon=v;store.set("erm_coupon",v);toast("Coupon applied — 10% off");renderCartPage()}else{toast("Invalid coupon code")}};
}

/* ---------- CHECKOUT ---------- */
function renderCheckoutSummary(){
  const box=$("#coSummary"); if(!box) return;
  if(!cart.length){box.innerHTML=`<h3>Order Summary</h3><p class="empty">Your cart is empty.<br><a class="link-arrow" href="shop.html">Shop now</a></p>`;return}
  box.innerHTML=`<h3>Order Summary</h3><div class="mini">${cart.map(i=>{const p=byId(i.id);return p?`<div class="ci">${thumb(p)}<span class="q">${i.qty}</span><div><b>${p.name}</b><small>${i.size}</small></div><div class="price">${money(priceOf(p,i.size)*i.qty)}</div></div>`:""}).join("")}</div>${summaryRows()}
  <button class="btn btn-primary btn-block" style="margin-top:1.2rem" form="coForm">Place order ${ic("arrow")}</button><div class="secure">${ic("lock")} 100% secure checkout</div>`;
}
function checkout(){
  renderCheckoutSummary();
  $("#coForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){toast("Your cart is empty");return}
    const id="ERM"+Date.now().toString().slice(-6);
    cart=[];coupon=null;store.set("erm_coupon",null);saveCart();
    $("#coWrap").innerHTML=`<div class="panel success" style="grid-column:1/-1"><div class="tick">${ic("check")}</div><h2>Thank you for your order!</h2><p style="color:var(--muted);margin:.8rem 0 .4rem">Order <b>#${id}</b> has been placed. A confirmation will be sent on WhatsApp & email.</p><p style="color:var(--muted);margin-bottom:2rem">Expected delivery in 3–7 business days.</p><a class="btn btn-primary" href="shop.html">Continue shopping ${ic("arrow")}</a></div>`;
    $(".stepper span:nth-of-type(3)")?.classList.add("on");scrollTo({top:0,behavior:"smooth"})});
}

/* ---------- Boot ---------- */
addEventListener("load",()=>document.body.classList.add("loaded"));
setTimeout(()=>document.body.classList.add("loaded"),1800);
layout();
({home,shop,product,checkout})[page]?.();
page==="cart"&&renderCartPage();
// generic: fill category grids / pack placeholders on any page
$$("[data-pack]").forEach(el=>{const p=byId(el.dataset.pack);if(p)el.outerHTML=pack(p,el.className)});
$$("[data-ic]").forEach(el=>el.innerHTML=ic(el.dataset.ic));
$$("[data-img]").forEach(el=>{el.outerHTML=photo(el.dataset.img,{w:+el.dataset.w||900,cls:el.className,alt:el.dataset.alt||"",pos:el.dataset.pos||"50% 50%",eager:el.hasAttribute("data-eager")})});
$$("[data-bg]").forEach(el=>{el.style.backgroundImage=`url("${imgUrl(el.dataset.bg,+el.dataset.w||1600)}")`});
fx();
})();
