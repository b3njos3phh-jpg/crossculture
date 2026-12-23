// Full script.js. Restored interactions and final checkout flow
'use strict';

/* ================= PRODUCT DATA =================
   Use your existing product list. Kept as provided.
*/
const PRODUCTS = [
  {
    name: "Walk by Faith",
    price: "Rp 199.000",
    tag: "",
    image: "assets/products/walk-by-faith.jpg",
    gallery: ["", "", ""]
  },
  {
    name: "Jesus Loves You Tee",
    price: "Rp 199.000",
    tag: "",
    image: "assets/products/jesus-loves-you.jpg",
    gallery: ["", "", ""]
  },
  {
    name: "Rooted in Christ Tee",
    price: "Rp 199.000",
    tag: "",
    image: "assets/products/rooted-in-christ.jpg",
    gallery: ["", "", ""]
  },
  {
    name: "Romans 8:37 Tee",
    price: "Rp 199.000",
    tag: "",
    image: "assets/products/romans-8-37.jpg",
    gallery: ["", "", ""]
  },
  {
    name: "Faith Over Fear Tee",
    price: "Rp 199.000",
    tag: "",
    image: "",
    gallery: ["", "", ""]
  },
  {
    name: "Colossians 3:2 Tee",
    price: "Rp 199.000",
    tag: "",
    image: "",
    gallery: ["", "", ""]
  },
];

/* ======= Safe DOM references ======= */
const dropGrid = document.getElementById("dropGrid");
const galleryGrid = document.getElementById("galleryGrid");
const bagCount = document.getElementById("bagCount");
const bagCountMobile = document.getElementById("bagCountMobile");
const cartOverlay = document.getElementById("cartOverlay");
const cartBody = document.getElementById("cartBody");
const cartFooter = document.getElementById("cartFooter");
const cartHeadTitle = document.getElementById("cartHeadTitle");
const qvOverlay = document.getElementById("qvOverlay");
const qvSlidesEl = document.getElementById("qvSlides");
const qvDotsEl = document.getElementById("qvDots");
const qvPrev = document.getElementById("qvPrev");
const qvNext = document.getElementById("qvNext");
const qvClose = document.getElementById("qvClose");
const qvTag = document.getElementById("qvTag");
const qvName = document.getElementById("qvName");
const qvPrice = document.getElementById("qvPrice");
const qvDesc = document.getElementById("qvDesc");
const qvAddToBag = document.getElementById("qvAddToBag");
const qvAddedMsg = document.getElementById("qvAddedMsg");
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchBtn = document.getElementById("searchBtn");
const searchBtnMobile = document.getElementById("searchBtnMobile");
const searchClose = document.getElementById("searchClose");
const burger = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const railPrev = document.getElementById("railPrev");
const railNext = document.getElementById("railNext");
const railProgressBar = document.getElementById("railProgressBar");
const viewAllBtn = document.getElementById("viewAllBtn");
const shopRailOuter = document.getElementById("shopRailOuter");
const railProgress = document.getElementById("railProgress");
const bagBtn = document.getElementById("bagBtn");
const bagBtnMobile = document.getElementById("bagBtnMobile");
const cartClose = document.getElementById("cartClose");

/* ======= Helpers ======= */
function priceToNumber(priceStr) { return Number(String(priceStr).replace(/[^\d]/g, "")) || 0; }
function formatRupiah(n) { return "Rp " + n.toLocaleString("id-ID"); }
/* Anything a visitor types gets escaped before it goes back into the DOM. */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function disableBodyScroll() { document.body.style.overflow = "hidden"; }
function enableBodyScroll() { document.body.style.overflow = ""; }

/* Ensure overlays closed at load */
(function closeOverlaysOnLoad(){
  try {
    if (cartOverlay) cartOverlay.classList.remove("is-open");
    if (qvOverlay) qvOverlay.classList.remove("is-open");
    if (searchOverlay) searchOverlay.classList.remove("is-open");
    if (mobileMenu) mobileMenu.classList.remove("is-open");
    enableBodyScroll();
  } catch(e){}
})();

/* ======= Render products & gallery (unchanged look) ======= */
if (dropGrid) {
  dropGrid.innerHTML = PRODUCTS.map((p,i) => `
    <div class="product-card reveal" data-index="${i}">
      <div class="product-card__media">
        ${p.image ? `<img class="product-card__img" src="${p.image}" alt="${p.name}">` : `<div class="product-card__bg"></div><div class="product-card__letter">${p.name.charAt(0)}</div>`}
        ${p.tag ? `<span class="product-card__tag">${p.tag}</span>` : ""}
        <button class="product-card__quickview eyebrow" data-index="${i}">Quick View</button>
      </div>
      <div class="product-card__name">${p.name}</div>
      <div class="product-card__price">${p.price}</div>
    </div>
  `).join("");
}
if (galleryGrid) {
  const GALLERY = [
    { label: "", tall: true,  img: "assets/products/walk-by-faith.jpg",    alt: "Cross Culture 'Walk by Faith' tee worn at a playground" },
    { label: "", tall: false, img: "assets/products/jesus-loves-you.jpg",  alt: "Cross Culture 'Jesus Loves You' tee worn outdoors" },
    { label: "", tall: false, img: "assets/products/rooted-in-christ.jpg", alt: "Cross Culture 'Rooted in Christ' tee worn on a lawn" },
    { label: "", tall: true,  img: "assets/products/romans-8-37.jpg",      alt: "Cross Culture 'Romans 8:37' tee worn beside a garden" },
    { label: "", tall: false, img: "" },
    { label: "", tall: false, img: "" },
  ];
  const placeholder = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`;
  galleryGrid.innerHTML = GALLERY.map(g => `
    <div class="gallery-tile reveal ${g.tall ? "tall" : ""}${g.img ? " gallery-tile--filled" : ""}">
      ${g.img ? `<img class="gallery-tile__img" src="${g.img}" alt="${g.alt || ""}" loading="lazy">` : `<div class="gallery-tile__placeholder">${placeholder}<span>Lifestyle photo coming soon</span></div>`}
      <div class="gallery-tile__overlay"></div>
      ${g.label ? `<span class="gallery-tile__label eyebrow">${g.label}</span>` : ""}
    </div>
  `).join("");
}

/* ======= Nav / CTA / Footer links (restored) ======= */
function scrollToSection(targetId) {
  const el = document.getElementById(targetId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    scrollToSection(target);
    burger && burger.classList.remove('is-open');
    mobileMenu && mobileMenu.classList.remove('is-open');
  });
});
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    scrollToSection(target);
    burger && burger.classList.remove('is-open');
    mobileMenu && mobileMenu.classList.remove('is-open');
  });
});
document.querySelectorAll('.scroll-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-target');
    scrollToSection(target);
  });
});
document.querySelectorAll('.footer-link').forEach(link => {
  link.addEventListener('click', () => {
    const target = link.getAttribute('data-target');
    scrollToSection(target);
  });
});
if (burger) burger.addEventListener("click", () => { burger.classList.toggle("is-open"); mobileMenu && mobileMenu.classList.toggle("is-open"); });

/* ======= Nav writing contrast =======
   The header floats over dark and light sections in turn, so its text flips
   between white and ink depending on which section sits behind it. */
const siteNav = document.getElementById("siteNav");
const navSections = document.querySelectorAll("[data-nav-theme]");
const NAV_PROBE_Y = 48; // point inside the header used to sample the section behind it

function updateNavContrast() {
  if (!siteNav || !navSections.length) return;
  let sitsOnLight = false;
  navSections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= NAV_PROBE_Y && rect.bottom > NAV_PROBE_Y) {
      sitsOnLight = section.dataset.navTheme === "light";
    }
  });
  siteNav.classList.toggle("is-scrolled", sitsOnLight);
}

let navFrameQueued = false;
function queueNavContrast() {
  if (navFrameQueued) return;
  navFrameQueued = true;
  window.requestAnimationFrame(() => { updateNavContrast(); navFrameQueued = false; });
}
window.addEventListener("scroll", queueNavContrast, { passive: true });
window.addEventListener("resize", queueNavContrast);
updateNavContrast();

/* ======= Reveal observer ======= */
try {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
} catch(e){}

/* ======= Shop rail controls (restored) ======= */
function railStep() {
  const card = dropGrid && dropGrid.querySelector(".product-card");
  return card ? card.getBoundingClientRect().width + 22 : 300;
}
railPrev && railPrev.addEventListener("click", () => { dropGrid && dropGrid.scrollBy({ left: -railStep(), behavior: "smooth" }); });
railNext && railNext.addEventListener("click", () => { dropGrid && dropGrid.scrollBy({ left: railStep(), behavior: "smooth" }); });
function updateRailProgress() {
  if (!dropGrid || !railProgressBar) return;
  const max = dropGrid.scrollWidth - dropGrid.clientWidth;
  const pct = max > 0 ? (dropGrid.scrollLeft / max) : 0;
  const barWidth = Math.max(15, 100 / Math.max(1, PRODUCTS.length));
  railProgressBar.style.width = barWidth + "%";
  railProgressBar.style.transform = `translateX(${pct * 100}%)`;
}
dropGrid && dropGrid.addEventListener("scroll", updateRailProgress, { passive: true });
updateRailProgress();

let isGridView = false;
viewAllBtn && viewAllBtn.addEventListener("click", (e) => {
  e.preventDefault();
  isGridView = !isGridView;
  dropGrid && dropGrid.classList.toggle("is-grid-view", isGridView);
  shopRailOuter && shopRailOuter.classList.toggle("is-grid-view", isGridView);
  railProgress && railProgress.classList.toggle("is-hidden", isGridView);
  viewAllBtn.classList.toggle("is-active", isGridView);
  viewAllBtn.textContent = isGridView ? "Show Less" : "View All";
  scrollToSection("shop");
});

/* ======= Quick View (kept) ======= */
let currentSlides = [], currentSlide = 0, currentProductIndex = 0;
function buildSlide(src, altText) {
  if (src) return `<div class="qv-slide"><img src="${src}" alt="${altText || ""}"></div>`;
  return `<div class="qv-slide"><div class="qv-slide__placeholder"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg><span>Model photo goes here</span></div></div>`;
}
function renderQV(index) {
  const p = PRODUCTS[index];
  currentProductIndex = index;
  const photos = [p.image, ...p.gallery].filter(Boolean);
  currentSlides = photos.length ? photos : [""];
  currentSlide = 0;
  const hasSeveral = currentSlides.length > 1;
  qvSlidesEl && (qvSlidesEl.innerHTML = currentSlides.map(src => buildSlide(src, p.name)).join(""));
  qvDotsEl && (qvDotsEl.innerHTML = hasSeveral ? currentSlides.map((_,i) => `<span class="qv-dot ${i===0?"is-active":""}" data-i="${i}"></span>`).join("") : "");
  qvPrev && (qvPrev.style.display = hasSeveral ? "" : "none");
  qvNext && (qvNext.style.display = hasSeveral ? "" : "none");
  qvTag && (qvTag.textContent = p.tag || "Cross Culture");
  qvName && (qvName.textContent = p.name);
  qvPrice && (qvPrice.textContent = p.price);
  qvDesc && (qvDesc.textContent = "Premium heavyweight cotton, built for everyday wear.");
}
function updateQVSlidePosition() { qvSlidesEl && (qvSlidesEl.style.transform = `translateX(-${currentSlide*100}%)`); qvDotsEl && qvDotsEl.querySelectorAll(".qv-dot").forEach((d,i)=>d.classList.toggle("is-active", i===currentSlide)); }
function qvGo(delta){ const total = currentSlides.length; currentSlide = (currentSlide + delta + total) % total; updateQVSlidePosition(); }
function openQV(index){ renderQV(index); qvOverlay && (qvOverlay.classList.add("is-open"), disableBodyScroll()); }
function closeQV(){ qvOverlay && (qvOverlay.classList.remove("is-open"), enableBodyScroll()); }

dropGrid && dropGrid.addEventListener("click", (e) => { const trigger = e.target.closest("[data-index]"); if (!trigger) return; openQV(Number(trigger.dataset.index)); });
qvPrev && qvPrev.addEventListener("click", () => qvGo(-1));
qvNext && qvNext.addEventListener("click", () => qvGo(1));
qvClose && qvClose.addEventListener("click", closeQV);
qvOverlay && qvOverlay.addEventListener("click", (e) => { if (e.target === qvOverlay) closeQV(); });
qvDotsEl && qvDotsEl.addEventListener("click", (e) => { const dot = e.target.closest(".qv-dot"); if (!dot) return; currentSlide = Number(dot.dataset.i); updateQVSlidePosition(); });
const qvGallery = document.getElementById("qvGallery");
let touchStartX = 0;
qvGallery && qvGallery.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
qvGallery && qvGallery.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - touchStartX; if (Math.abs(dx) > 40) dx < 0 ? qvGo(1) : qvGo(-1); }, { passive: true });

/* Quick view add to bag */
qvAddToBag && qvAddToBag.addEventListener("click", () => {
  addToCart(currentProductIndex, 1);
  const launch = qvAddToBag.getBoundingClientRect();
  const bagEl = window.innerWidth < 1024 ? document.getElementById("bagBtnMobile") : document.getElementById("bagBtn");
  if (bagEl) {
    const end = bagEl.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.className = "fly-dot";
    dot.style.left = (launch.left + launch.width / 2 - 7) + "px";
    dot.style.top = (launch.top + launch.height / 2 - 7) + "px";
    dot.style.setProperty("--fly-x", (end.left + end.width / 2 - (launch.left + launch.width / 2)) + "px");
    dot.style.setProperty("--fly-y", (end.top + end.height / 2 - (launch.top + launch.height / 2)) + "px");
    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }
  qvAddToBag.classList.add("is-added");
  qvAddToBag.innerHTML = `<span class="btn__check">Added</span>`;
  qvAddedMsg && (qvAddedMsg.classList.add("is-visible"), setTimeout(()=>qvAddedMsg.classList.remove("is-visible"), 2000));
  setTimeout(()=>{ qvAddToBag.classList.remove("is-added"); qvAddToBag.innerHTML = "Add To Bag"; }, 1600);
});

/* ======= Search overlay (kept) ======= */
function openSearch(){ searchOverlay && (searchOverlay.classList.add("is-open"), disableBodyScroll(), setTimeout(()=>searchInput && searchInput.focus(),50)); }
function closeSearch(){ searchOverlay && (searchOverlay.classList.remove("is-open"), enableBodyScroll(), searchInput && (searchInput.value="")); }
searchBtn && searchBtn.addEventListener("click", openSearch);
searchBtnMobile && searchBtnMobile.addEventListener("click", ()=>{ openSearch(); mobileMenu && mobileMenu.classList.remove("is-open"); burger && burger.classList.remove("is-open"); });
searchClose && searchClose.addEventListener("click", closeSearch);
searchOverlay && searchOverlay.addEventListener("click", (e) => { if (e.target === searchOverlay) closeSearch(); });
function renderSearchResults(query) {
  if (!searchResults) return;
  const q = String(query||"").trim().toLowerCase();
  let matches = PRODUCTS.map((p,i)=>({p,i}));
  if (q) matches = matches.filter(m => m.p.name.toLowerCase().includes(q));
  if (matches.length === 0) { searchResults.innerHTML = `<div class="search-panel__empty">No products match "${escapeHtml(query)}".</div>`; return; }
  searchResults.innerHTML = matches.map(({p,i}) => `
    <div class="search-result" data-index="${i}">
      <div class="search-result__media">${p.image?`<img src="${p.image}" alt="${p.name}">`:''}</div>
      <div><div class="search-result__name">${p.name}</div><div class="search-result__price">${p.price}</div></div>
    </div>
  `).join("");
}
searchInput && searchInput.addEventListener("input", (e)=>renderSearchResults(e.target.value));
searchResults && searchResults.addEventListener("click", (e)=>{ const r = e.target.closest("[data-index]"); if (!r) return; closeSearch(); openQV(Number(r.dataset.index)); });

/* ======= Cart state & render (checkout flow integrated) ======= */
let cart = []; // { index, qty }
function cartTotalQty() { return cart.reduce((s,c)=>s+c.qty,0); }
function updateBagBadge() { const n = cartTotalQty(); bagCount && (bagCount.textContent = n); bagCountMobile && (bagCountMobile.textContent = n); bagCount && (bagCount.classList.add("is-bumped"), setTimeout(()=>bagCount.classList.remove("is-bumped"),1200)); }
function addToCart(index, qty=1) { const ex = cart.find(c=>c.index===index); if (ex) ex.qty+=qty; else cart.push({index, qty}); updateBagBadge(); renderCart(); }
function changeQty(index, delta) { const it = cart.find(c=>c.index===index); if (!it) return; it.qty+=delta; if (it.qty<=0) cart=cart.filter(c=>c.index!==index); updateBagBadge(); renderCart(); }
function removeFromCart(index){ cart = cart.filter(c=>c.index!==index); updateBagBadge(); renderCart(); }

/* ======= Store payment details =======
   Placeholders. Replace every value below with your real details before
   going live, and drop your own QRIS image in at assets/qris.png. */
const SHIPPING_FEE = 25000;
const MERCHANT_WHATSAPP = "6281234567890";        // your WhatsApp number
const BCA_NUMBER = "1234567890";                  // your BCA account number
const BCA_NAME = "Store Name";                    // account holder name
const GOPAY_NUMBER = "6281234567890";             // your GoPay number
const QRIS_IMAGE = "assets/qris.png"; // your QRIS image goes here
let checkoutSelections = {}; // sizes, __method, __customer, __proof
let lastOrderSaved = true;

function calculateTotals(){ const subtotal = cart.reduce((s,c)=> s + priceToNumber(PRODUCTS[c.index].price)*c.qty, 0); const shipping = SHIPPING_FEE; const total = subtotal + shipping; return { subtotal, shipping, total }; }

let cartView = "bag"; // 'bag' | 'checkout'
function renderCart() {
  cartHeadTitle && (cartHeadTitle.textContent = cartView === "checkout" ? "Checkout" : "Your Bag");
  if (cartView === "checkout") { renderCheckout(); return; }
  if (!cartBody || !cartFooter) return;
  if (cart.length === 0) { cartBody.innerHTML = `<div class="cart-empty"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4.5 2H2"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg><span>Cart empty</span><small>Add a piece from the shop to see it here.</small></div>`; cartFooter.innerHTML = ""; return; }
  cartBody.innerHTML = cart.map(c => {
    const p = PRODUCTS[c.index];
    const lineTotal = priceToNumber(p.price) * c.qty;
    return `<div class="cart-item"><div class="cart-item__media">${p.image?`<img src="${p.image}" alt="${p.name}">`:''}</div><div class="cart-item__info"><div><div class="cart-item__name">${p.name}</div><div class="cart-item__price">${formatRupiah(lineTotal)}</div></div><div class="cart-item__row"><div class="cart-item__qty"><button data-action="dec" data-index="${c.index}">−</button><span>${c.qty}</span><button data-action="inc" data-index="${c.index}">+</button></div><span class="cart-item__remove" data-action="remove" data-index="${c.index}">Remove</span></div></div></div>`;
  }).join("");
  const subtotal = cart.reduce((s,c)=> s + priceToNumber(PRODUCTS[c.index].price)*c.qty, 0);
  cartFooter.innerHTML = `<div class="cart-drawer__subtotal"><span>Subtotal</span><strong>${formatRupiah(subtotal)}</strong></div><button class="btn btn--navy" style="width:100%;" id="checkoutBtn">Checkout</button>`;
  const checkoutBtn = document.getElementById("checkoutBtn");
  checkoutBtn && checkoutBtn.addEventListener("click", ()=>{ cartView = "checkout"; renderCart(); });
}

/* Checkout multi-step (keeps payment methods + proof) */
let checkoutStep = 1;
function goToCheckoutStep(n){ checkoutStep = n; renderCheckout(); }

/* The customer form only exists on step 1, so it has to be read there and
   kept in checkoutSelections, because by step 2 those inputs are gone. */
function readCustomerForm(){
  const nameField = document.getElementById("custName");
  const phoneField = document.getElementById("custPhone");
  const addressField = document.getElementById("custAddress");
  const cityField = document.getElementById("custCity");
  const postalField = document.getElementById("custPostal");
  if (!nameField || !phoneField || !addressField || !cityField || !postalField) { alert("Customer form not found. Please go back and complete your information."); return null; }
  const name = nameField.value.trim(), phone = phoneField.value.trim(), address = addressField.value.trim(), city = cityField.value.trim(), postal = postalField.value.trim();
  if (!name || !phone || !address || !city || !postal) { alert("Please fill name, phone, address, city and postal code before continuing."); return null; }
  const emailField = document.getElementById("custEmail");
  const notesField = document.getElementById("custNotes");
  return { name, phone, email: emailField ? emailField.value.trim() : "", address, city, postal, notes: notesField ? notesField.value.trim() : "" };
}

function renderCheckout(){
  if (!cartBody || !cartFooter) return;
  if (!cart || cart.length === 0) { cartView="bag"; renderCart(); return; }
  const { subtotal, shipping, total } = calculateTotals();
  const itemsHtml = cart.map(c=>{ const p=PRODUCTS[c.index]; const sel = (checkoutSelections[c.index] && checkoutSelections[c.index].size) || ""; return `<div class="checkout-item" data-index="${c.index}"><div style="display:flex;gap:12px;align-items:center;"><div style="width:64px;height:64px;flex:0 0 64px">${p.image?`<img src="${p.image}" alt="${p.name}" style="width:64px;height:64px;object-fit:cover;border-radius:6px;">`:''}</div><div style="flex:1;"><div style="font-weight:600">${p.name}</div><div class="small">${formatRupiah(priceToNumber(p.price))} × ${c.qty}</div><div style="margin-top:8px;"><label class="small" style="display:block;margin-bottom:6px;">Size</label><select class="size-select" data-index="${c.index}"><option value="">Choose size</option><option value="S" ${sel==="S"?"selected":""}>S</option><option value="M" ${sel==="M"?"selected":""}>M</option><option value="L" ${sel==="L"?"selected":""}>L</option><option value="XL" ${sel==="XL"?"selected":""}>XL</option><option value="XXL" ${sel==="XXL"?"selected":""}>XXL</option></select></div></div></div></div>`; }).join("");
  const savedCustomer = checkoutSelections.__customer || {};
  const customerFormHtml = `<form id="customerForm" class="checkout-form"><input type="text" id="custName" placeholder="Full name" value="${escapeHtml(savedCustomer.name || "")}" required><input type="tel" id="custPhone" placeholder="Phone number" value="${escapeHtml(savedCustomer.phone || "")}" required><input type="email" id="custEmail" placeholder="Email (optional)" value="${escapeHtml(savedCustomer.email || "")}"><input type="text" id="custAddress" placeholder="Address (street, number)" value="${escapeHtml(savedCustomer.address || "")}" required><input type="text" id="custCity" placeholder="City" value="${escapeHtml(savedCustomer.city || "")}" required><input type="text" id="custPostal" placeholder="Postal code" value="${escapeHtml(savedCustomer.postal || "")}" required><textarea id="custNotes" placeholder="Notes (optional)">${escapeHtml(savedCustomer.notes || "")}</textarea></form>`;
  function paymentMethodsHtml(){ return `<div class="payment-methods"><div class="pm-option" data-method="bca"><div><strong>BCA</strong><div class="small">Bank transfer. Details below.</div></div><div>Choose</div></div><div class="pm-option" data-method="gopay"><div><strong>GoPay</strong><div class="small">E-wallet number below</div></div><div>Choose</div></div><div class="pm-option" data-method="qris"><div><strong>QRIS</strong><div class="small">Scan QR to pay</div></div><div>Choose</div></div></div>`; }
  function pmDetailsHtml(method){ if(!method) return ""; if(method==="bca"){ return `<div class="pm-details"><div class="pm-account"><div><strong>Account name:</strong> Cross Culture</div><div class="small">a/n ${BCA_NAME}</div></div><div class="pm-account"><div><strong>Account number:</strong> <span id="bcaNumber">${BCA_NUMBER}</span></div><button class="btn-copy" id="copyBca">Copy</button></div><div class="small">Amount to transfer: <strong id="bcaAmount">${formatRupiah(total)}</strong></div></div>`; } if(method==="gopay"){ return `<div class="pm-details"><div class="pm-account"><div><strong>GoPay number:</strong> <span id="gopayNumber">${GOPAY_NUMBER}</span></div><button class="btn-copy" id="copyGopay">Copy</button></div><div class="small">Amount to transfer: <strong id="gopayAmount">${formatRupiah(total)}</strong></div></div>`; } if(method==="qris"){ return `<div class="pm-details"><div style="display:flex;gap:12px;align-items:center;"><div><img src="${QRIS_IMAGE}" alt="QRIS payment code" class="qris-placeholder"></div><div class="small">Amount to pay: <strong>${formatRupiah(total)}</strong></div></div></div>`; } return ""; }
  const orderSummaryHtml = `<div class="order-summary" id="orderSummaryPreview">${cart.map(c=>{ const p=PRODUCTS[c.index]; const s=(checkoutSelections[c.index] && checkoutSelections[c.index].size) || "-"; const line=priceToNumber(p.price)*c.qty; return `<div class="order-row"><div>${p.name} ${s?`(${s})`:''} × ${c.qty}</div><div>${formatRupiah(line)}</div></div>`; }).join('')}<div class="order-row"><div>Shipping</div><div>${formatRupiah(shipping)}</div></div><div class="order-row"><strong>Total</strong><strong>${formatRupiah(total)}</strong></div><div class="small">Payment method: <span id="orderPaymentMethod">${checkoutSelections.__method ? checkoutSelections.__method.toUpperCase() : "Not chosen"}</span></div></div>`;
  let footerHtml = "";
  if (checkoutStep === 1) footerHtml = `<button class="btn btn--outline" id="backToBag">Back to bag</button><button class="btn btn--navy" id="toCustomerInfo" style="width:48%;">Continue</button>`;
  else if (checkoutStep === 2) footerHtml = `<button class="btn btn--outline" id="checkoutPrev" style="width:48%;">Back</button><button class="btn btn--navy" id="toPayment" style="width:48%;">Choose payment</button>`;
  else if (checkoutStep === 3) footerHtml = `<button class="btn btn--outline" id="checkoutPrev2" style="width:48%;">Back</button><button class="btn btn--navy" id="completedPayment" style="width:48%;">I've Completed Payment</button>`;
  else footerHtml = `<button class="btn btn--outline" id="checkoutDone" style="width:48%;">Done</button><button class="btn btn-wa" id="sendWhatsApp" style="width:48%;">Proceed to WhatsApp</button>`;
  let bodyHtml = "";
  if (checkoutStep === 1) {
    bodyHtml = `<div class="checkout-panel"><div class="checkout-panel__back" id="checkoutBack"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>Back to bag</div><div class="checkout-step"><p class="checkout-step__label">Step 1: Customer information</p><p class="checkout-note">Tell us where to ship and how to contact you.</p><div style="margin-top:12px;">${itemsHtml}</div></div><div class="checkout-step"><p class="checkout-step__label">Contact & shipping</p>${customerFormHtml}</div></div>`;
  } else if (checkoutStep === 2) {
    bodyHtml = `<div class="checkout-panel"><div class="checkout-step"><p class="checkout-step__label">Step 2: Choose payment method</p>${paymentMethodsHtml()}</div><div class="checkout-step" id="pmDetailsWrap"><p class="checkout-step__label">Payment details</p><div id="pmDetailsInner" class="small">Select a payment method to see details and account numbers</div></div><div class="checkout-step"><p class="checkout-step__label">Order summary</p>${orderSummaryHtml}</div></div>`;
  } else if (checkoutStep === 3) {
    const chosen = checkoutSelections.__method || null;
    bodyHtml = `<div class="checkout-panel"><div class="checkout-step"><p class="checkout-step__label">Step 3: Payment instructions</p><div id="pmInstructions">${pmDetailsHtml(chosen)}</div><div class="payment-proof" id="paymentProofWrap"><label for="proofFile">Upload payment proof (transfer receipt)</label><input type="file" id="proofFile" accept="image/*"><div class="proof-preview" id="proofPreview"></div></div><p class="checkout-note" style="margin-top:12px;">Please upload an image of your transfer receipt. After uploading, tap "I've Completed Payment" then "Proceed to WhatsApp" and attach the image to the chat.</p></div><div class="checkout-step"><p class="checkout-step__label">Confirm & finish</p><p class="checkout-note">After paying, tap "I've Completed Payment" and then send your order via WhatsApp so we can process it quickly.</p>${orderSummaryHtml}</div></div>`;
  } else {
    const saved = buildOrderPayloadPreview();
    bodyHtml = `<div class="checkout-panel"><div class="checkout-step"><p class="checkout-step__label">Order ready to send</p><p class="checkout-note">Tap the WhatsApp button to open a chat with us. Attach the payment proof image in the WhatsApp message if you uploaded it here.</p><div style="margin-top:8px;">${saved.html}</div></div></div>`;
  }
  cartBody.innerHTML = bodyHtml;
  cartFooter.innerHTML = footerHtml;
  document.getElementById("backToBag") && document.getElementById("backToBag").addEventListener("click", ()=>{ cartView="bag"; renderCart(); });
  document.getElementById("checkoutBack") && document.getElementById("checkoutBack").addEventListener("click", ()=>{ cartView="bag"; renderCart(); });
  const toCustomerInfo = document.getElementById("toCustomerInfo");
  toCustomerInfo && toCustomerInfo.addEventListener("click", ()=>{
    const selects = cartBody.querySelectorAll(".size-select");
    let allSizes = true;
    selects.forEach(s => { const idx = Number(s.dataset.index); if (!s.value) allSizes=false; checkoutSelections[idx] = { size: s.value }; });
    if (!allSizes) { alert("Please select sizes for all items before continuing."); return; }
    const customer = readCustomerForm();
    if (!customer) return;
    checkoutSelections.__customer = customer;
    goToCheckoutStep(2);
  });
  const pmOptions = cartBody.querySelectorAll(".pm-option");
  pmOptions.forEach(opt => opt.addEventListener("click", ()=>{
    pmOptions.forEach(o => o.classList.remove("is-active")); opt.classList.add("is-active");
    checkoutSelections.__method = opt.dataset.method;
    const methodLabel = document.getElementById("orderPaymentMethod");
    if (methodLabel) methodLabel.textContent = opt.dataset.method.toUpperCase();
    const pmDetailsInner = document.getElementById("pmDetailsInner");
    if (pmDetailsInner) pmDetailsInner.innerHTML = pmDetailsHtml(opt.dataset.method);
    bindCopyButtons();
  }));
  const toPayment = document.getElementById("toPayment");
  toPayment && toPayment.addEventListener("click", ()=>{
    const customer = checkoutSelections.__customer;
    if (!customer || !customer.name || !customer.phone || !customer.address || !customer.city || !customer.postal) {
      alert("Your contact and shipping details are missing. Please go back and fill them in.");
      return;
    }
    goToCheckoutStep(3);
    setTimeout(()=>{ bindCopyButtons(); bindProofUpload(); }, 60);
  });
  document.getElementById("checkoutPrev") && document.getElementById("checkoutPrev").addEventListener("click", ()=>goToCheckoutStep(1));
  document.getElementById("checkoutPrev2") && document.getElementById("checkoutPrev2").addEventListener("click", ()=>goToCheckoutStep(2));
  const completedPayment = document.getElementById("completedPayment");
  completedPayment && completedPayment.addEventListener("click", ()=>{
    if (!checkoutSelections.__method) { alert("Please choose a payment method before confirming payment."); return; }
    const selects = cartBody.querySelectorAll(".size-select"); selects.forEach(s=>{ const idx=Number(s.dataset.index); checkoutSelections[idx] = { size: s.value }; });
    const payload = buildOrderPayload();
    lastOrderSaved = saveOrderLocally(payload);
    goToCheckoutStep(4);
  });
  const sendWhatsApp = document.getElementById("sendWhatsApp");
  sendWhatsApp && sendWhatsApp.addEventListener("click", ()=>{
    const payload = buildOrderPayload(); let message = buildWhatsAppMessage(payload); message += "\n\n[Payment proof attached]"; const url = `https://wa.me/${MERCHANT_WHATSAPP}?text=${encodeURIComponent(message)}`; window.open(url, "_blank", "noopener");
  });
  document.getElementById("checkoutDone") && document.getElementById("checkoutDone").addEventListener("click", ()=>{ cart=[]; checkoutSelections={}; updateBagBadge(); cartView="bag"; renderCart(); closeCart(); alert(lastOrderSaved ? "Order saved on this device. Send the WhatsApp message with your receipt to complete it." : "Send the WhatsApp message with your receipt to complete it. This browser blocked local storage, so nothing was saved on this device."); });
  cartBody.querySelectorAll(".size-select").forEach(s=> s.addEventListener("change", ()=>{ const idx = Number(s.dataset.index); checkoutSelections[idx] = { size: s.value }; }));
  bindCopyButtons(); bindProofUpload();
}

/* Copy helpers */
function bindCopyButtons() {
  const copyBca = document.getElementById("copyBca");
  copyBca && copyBca.addEventListener("click", ()=>{ navigator.clipboard.writeText(BCA_NUMBER).then(()=>{ copyBca.textContent="Copied"; copyBca.classList.add("copy-success"); setTimeout(()=>{ copyBca.textContent="Copy"; copyBca.classList.remove("copy-success"); },1500); }); });
  const copyGopay = document.getElementById("copyGopay");
  copyGopay && copyGopay.addEventListener("click", ()=>{ navigator.clipboard.writeText(GOPAY_NUMBER).then(()=>{ copyGopay.textContent="Copied"; copyGopay.classList.add("copy-success"); setTimeout(()=>{ copyGopay.textContent="Copy"; copyGopay.classList.remove("copy-success"); },1500); }); });
}

/* Proof upload */
function bindProofUpload() {
  const proofFile = document.getElementById("proofFile");
  const proofPreview = document.getElementById("proofPreview");
  if (!proofFile) return;
  const ALLOWED_RECEIPT_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const MAX_RECEIPT_BYTES = 5 * 1024 * 1024;
  proofFile.addEventListener("change", (e)=> {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!ALLOWED_RECEIPT_TYPES.includes(file.type)) {
      alert("Please upload a JPG, PNG, WebP or GIF image.");
      proofFile.value = "";
      return;
    }
    if (file.size > MAX_RECEIPT_BYTES) {
      alert("That image is larger than 5 MB. Please pick a smaller photo.");
      proofFile.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => { checkoutSelections.__proof = ev.target.result; proofPreview && (proofPreview.innerHTML = `<img src="${ev.target.result}" alt="Payment proof">`); };
    reader.readAsDataURL(file);
  });
}

/* Order helpers */
function buildOrderPayload() {
  const { subtotal, shipping, total } = calculateTotals();
  const customer = checkoutSelections.__customer || { name:"", phone:"", email:"", address:"", city:"", postal:"", notes:"" };
  const method = checkoutSelections.__method || "qris";
  const items = cart.map(c=> ({ name: PRODUCTS[c.index].name, index: c.index, qty: c.qty, size: (checkoutSelections[c.index] && checkoutSelections[c.index].size) || "-" }));
  return { id:`ORD-${Date.now()}`, created_at: new Date().toISOString(), customer, method, items, subtotal, shipping, total, proof: checkoutSelections.__proof || null };
}
function buildOrderPayloadPreview(){
  const payload = buildOrderPayload(); const itemsHtml = payload.items.map(it=>`<div class="order-row"><div>${it.name} (${it.size}) × ${it.qty}</div><div>${formatRupiah(priceToNumber(PRODUCTS[it.index].price) * it.qty)}</div></div>`).join("");
  const html = `${itemsHtml}<div class="order-row"><div>Shipping</div><div>${formatRupiah(payload.shipping)}</div></div><div class="order-row"><strong>Total</strong><strong>${formatRupiah(payload.total)}</strong></div><div class="small">Payment method: <strong>${payload.method.toUpperCase()}</strong></div><div class="small">Customer: ${escapeHtml(payload.customer.name)} / ${escapeHtml(payload.customer.phone)}</div><div class="small">Address: ${escapeHtml(payload.customer.address)}, ${escapeHtml(payload.customer.city)} ${escapeHtml(payload.customer.postal)}</div>${payload.proof?`<div style="margin-top:8px;"><img src="${payload.proof}" style="width:120px;height:120px;object-fit:cover;border-radius:8px;border:1px solid rgba(0,0,0,.06)"></div>`:''}`; return { payload, html };
}
function saveOrderLocally(order){ const key = "crossCultureOrders"; try { const raw = localStorage.getItem(key); const arr = raw ? JSON.parse(raw) : []; const { proof, ...rest } = order; arr.push({ ...rest, proofAttached: Boolean(proof) }); localStorage.setItem(key, JSON.stringify(arr)); return true; } catch(err) { console.error("saveOrderLocally", err); return false; } }

function buildWhatsAppMessage(order) {
  const lines = [];
  lines.push(`New order from Cross Culture`);
  lines.push(`Order ID: ${order.id}`);
  lines.push(`Name: ${order.customer.name}`);
  lines.push(`Phone: ${order.customer.phone}`);
  order.customer.email && lines.push(`Email: ${order.customer.email}`);
  lines.push(`Address: ${order.customer.address}, ${order.customer.city} ${order.customer.postal}`);
  order.customer.notes && lines.push(`Notes: ${order.customer.notes}`);
  lines.push(``);
  lines.push(`Items:`);
  order.items.forEach(it => lines.push(`- ${it.name} (${it.size}) x ${it.qty}`));
  lines.push(``);
  lines.push(`Shipping: ${formatRupiah(order.shipping)}`);
  lines.push(`Total: ${formatRupiah(order.total)}`);
  lines.push(`Payment method: ${order.method.toUpperCase()}`);
  lines.push(``);
  lines.push(`I have completed the payment.`);
  return lines.join("\n");
}

/* Open/close cart (centered on desktop) */
function openCart(){ cartView="bag"; renderCart(); if (cartOverlay) { cartOverlay.classList.add("is-open"); disableBodyScroll(); } }
function closeCart(){ if (cartOverlay) { cartOverlay.classList.remove("is-open"); enableBodyScroll(); } }
bagBtn && bagBtn.addEventListener("click", openCart);
bagBtnMobile && bagBtnMobile.addEventListener("click", openCart);
cartClose && cartClose.addEventListener("click", closeCart);
cartOverlay && cartOverlay.addEventListener("click", (e)=>{ if (e.target === cartOverlay) closeCart(); });

/* Cart actions delegation */
cartBody && cartBody.addEventListener("error", (e) => {
  if (e.target && e.target.classList && e.target.classList.contains("qris-placeholder")) {
    e.target.style.display = "none";
    const panel = e.target.closest(".pm-details");
    if (panel && !panel.querySelector(".qris-unavailable")) {
      const note = document.createElement("p");
      note.className = "small qris-unavailable";
      note.textContent = "QRIS code isn't available yet. Pay with BCA or GoPay, or message us and we'll send it.";
      panel.appendChild(note);
    }
  }
}, true);

cartBody && cartBody.addEventListener("click", (e)=> {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  if (btn.dataset.action === "inc") changeQty(idx, 1);
  if (btn.dataset.action === "dec") changeQty(idx, -1);
  if (btn.dataset.action === "remove") removeFromCart(idx);
});

/* ======= Newsletter signup =======
   Signups are stored on this device only. The site has no server. To really
   receive them, point NEWSLETTER_ENDPOINT at a form service (Formspree, Google
   Apps Script) and add that origin to connect-src in the Content-Security-Policy. */
const NEWSLETTER_ENDPOINT = "";
const NEWSLETTER_STORAGE_KEY = "crossCultureSubscribers";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const newsletterForm = document.getElementById("newsletterForm");
const newsletterStatus = document.getElementById("newsletterStatus");

function setNewsletterStatus(message) {
  if (newsletterStatus) newsletterStatus.textContent = message;
}

function rememberSubscriber(email) {
  try {
    const raw = localStorage.getItem(NEWSLETTER_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!list.includes(email)) list.push(email);
    localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error("rememberSubscriber", err);
  }
}

newsletterForm && newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailField = document.getElementById("newsletterEmail");
  const email = emailField ? emailField.value.trim() : "";
  if (!EMAIL_PATTERN.test(email)) {
    setNewsletterStatus("Enter a valid email address.");
    return;
  }
  rememberSubscriber(email);
  setNewsletterStatus("You're on the list. We'll email you before the next drop.");
  if (emailField) emailField.value = "";
  if (NEWSLETTER_ENDPOINT) {
    fetch(NEWSLETTER_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    }).catch((err) => console.error("newsletter endpoint", err));
  }
});

/* Initialize */
enableBodyScroll();
renderCart();
updateBagBadge();
updateRailProgress();