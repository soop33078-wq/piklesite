/* ============================== PIKLE — App JavaScript ============================== */

// ======= DATA =======
let PRODUCTS = [];
const DEFAULT_PRODUCTS = [
  {name:"Grandma's Classic Dill Pickles",price:25,loc:"Cluj-Napoca",cat:"Cucumber",crunch:"Extra Crunchy",brine:"Salt-only",age:"1-6 months",emoji:"🥒",color:"#2d6a4f",img:"images/cucumber.png"},
  {name:"Spicy Jalapeño Kimchi Fusion",price:35,loc:"București",cat:"Pepper",crunch:"Medium",brine:"Salt-only",age:"<1 month",emoji:"🌶️",color:"#e76f51",img:"images/pepper.png"},
  {name:"Artisan Sauerkraut – Caraway & Bay",price:18,loc:"Sibiu",cat:"Cabbage",crunch:"Soft",brine:"Salt-only",age:"6+ months",emoji:"🥬",color:"#40916c",img:"images/sauerkraut.png"},
  {name:"Wild-Garlic Lacto Cucumbers",price:28,loc:"Brașov",cat:"Cucumber",crunch:"Extra Crunchy",brine:"Salt-only",age:"1-6 months",emoji:"🥒",color:"#52b788",img:"images/cucumber.png"},
  {name:"Heritage Red Pepper Antipasti",price:40,loc:"Timișoara",cat:"Pepper",crunch:"Medium",brine:"Oil",age:"1-6 months",emoji:"🌶️",color:"#d4a373",img:"images/pepper.png"},
  {name:"Crunchy Cornichons – French Style",price:30,loc:"Cluj-Napoca",cat:"Cucumber",crunch:"Extra Crunchy",brine:"Vinegar",age:"<1 month",emoji:"🥒",color:"#74c69d",img:"images/cucumber.png"},
  {name:"Smoked Paprika Pickled Mushrooms",price:22,loc:"Oradea",cat:"Mushroom",crunch:"Soft",brine:"Vinegar",age:"1-6 months",emoji:"🍄",color:"#8d6e63",img:"images/mushroom.png"},
  {name:"Golden Turmeric Cauliflower",price:20,loc:"Iași",cat:"Other",crunch:"Medium",brine:"Salt-only",age:"<1 month",emoji:"🥦",color:"#e9c46a",img:"images/sauerkraut.png"},
  {name:"Honey-Fermented Chili Garlic",price:45,loc:"Constanța",cat:"Pepper",crunch:"Soft",brine:"Honey-fermented",age:"6+ months",emoji:"🍯",color:"#f4845f",img:"images/pepper.png"},
  {name:"Vintage Barrel-Aged Dills",price:50,loc:"Cluj-Napoca",cat:"Cucumber",crunch:"Medium",brine:"Salt-only",age:"6+ months",emoji:"🥒",color:"#264653",img:"images/cucumber.png"},
  {name:"Rose Petal & Beet Sauerkraut",price:32,loc:"Brașov",cat:"Cabbage",crunch:"Soft",brine:"Salt-only",age:"1-6 months",emoji:"🌹",color:"#95d5b2",img:"images/sauerkraut.png"},
  {name:"Mediterranean Oil-Packed Peppers",price:38,loc:"Constanța",cat:"Pepper",crunch:"Soft",brine:"Oil",age:"1-6 months",emoji:"🫒",color:"#a1887f",img:"images/pepper.png"},
  {name:"Horseradish Dill Chips – Extra Crunchy",price:26,loc:"Sibiu",cat:"Cucumber",crunch:"Extra Crunchy",brine:"Salt-only",age:"<1 month",emoji:"🥒",color:"#2a9d8f",img:"images/cucumber.png"},
  {name:"Forest Mushroom Medley",price:35,loc:"Cluj-Napoca",cat:"Mushroom",crunch:"Medium",brine:"Vinegar",age:"1-6 months",emoji:"🍄",color:"#bcaaa4",img:"images/mushroom.png"},
  {name:"Sweet & Sour Pickled Watermelon Rind",price:15,loc:"București",cat:"Fruit",crunch:"Medium",brine:"Vinegar",age:"<1 month",emoji:"🍉",color:"#e76f51",img:"images/pepper.png"},
  {name:"Classic Romanian Murături",price:20,loc:"Craiova",cat:"Cucumber",crunch:"Extra Crunchy",brine:"Salt-only",age:"1-6 months",emoji:"🥒",color:"#40916c",img:"images/cucumber.png"},
  {name:"Pickled Green Tomatoes – Grandpa's Style",price:18,loc:"Iași",cat:"Other",crunch:"Medium",brine:"Salt-only",age:"1-6 months",emoji:"🍅",color:"#52b788",img:"images/sauerkraut.png"},
  {name:"Spicy Mango Chutney Ferment",price:42,loc:"Timișoara",cat:"Fruit",crunch:"Soft",brine:"Honey-fermented",age:"<1 month",emoji:"🥭",color:"#d4a373",img:"images/pepper.png"},
  {name:"Dill & Mustard Seed Half-Sours",price:22,loc:"Cluj-Napoca",cat:"Cucumber",crunch:"Medium",brine:"Salt-only",age:"<1 month",emoji:"🥒",color:"#74c69d",img:"images/cucumber.png"},
  {name:"Fermented Hot Sauce – Habanero",price:30,loc:"București",cat:"Pepper",crunch:"Soft",brine:"Salt-only",age:"6+ months",emoji:"🔥",color:"#e76f51",img:"images/pepper.png"},
  {name:"Purple Cabbage Kraut – Juniper",price:24,loc:"Sibiu",cat:"Cabbage",crunch:"Medium",brine:"Salt-only",age:"1-6 months",emoji:"🥬",color:"#264653",img:"images/sauerkraut.png"},
  {name:"Pickled Ramps – Spring Harvest",price:35,loc:"Brașov",cat:"Other",crunch:"Medium",brine:"Vinegar",age:"<1 month",emoji:"🌿",color:"#2d6a4f",img:"images/sauerkraut.png"},
  {name:"Lemon-Dill Zucchini Sticks",price:16,loc:"Oradea",cat:"Other",crunch:"Extra Crunchy",brine:"Salt-only",age:"<1 month",emoji:"🍋",color:"#e9c46a",img:"images/sauerkraut.png"},
  {name:"Garlic Lover's Fermented Escabeche",price:28,loc:"Cluj-Napoca",cat:"Other",crunch:"Medium",brine:"Vinegar",age:"1-6 months",emoji:"🧄",color:"#a1887f",img:"images/sauerkraut.png"},
];

function loadCustomProducts() {
  const custom = localStorage.getItem('pikleProducts');
  if (custom) {
    PRODUCTS = [...JSON.parse(custom), ...DEFAULT_PRODUCTS];
  } else {
    PRODUCTS = [...DEFAULT_PRODUCTS];
  }
}

const CATEGORIES = [
  {emoji:"🥒",name:"Cucumbers",count:156},
  {emoji:"🥬",name:"Cabbage",count:89},
  {emoji:"🌶️",name:"Peppers",count:67},
  {emoji:"🍄",name:"Mushrooms",count:42},
  {emoji:"🍎",name:"Fruits",count:34},
  {emoji:"📦",name:"Other",count:58},
];

const NOTIFICATIONS = [
  {icon:"❤️",text:"<strong>Ion Petrescu</strong> liked your Dill Pickles listing",time:"5 min ago",unread:true},
  {icon:"💬",text:"New message from <strong>Ana Dobre</strong>",time:"12 min ago",unread:true},
  {icon:"⭐",text:"<strong>Vasile M.</strong> left a 5-star review",time:"1 hour ago",unread:false},
  {icon:"🔥",text:"Your listing is trending in Cluj-Napoca!",time:"2 hours ago",unread:false},
  {icon:"💰",text:"<strong>Elena S.</strong> made an offer on Sauerkraut",time:"Yesterday",unread:false},
];

const REVIEWS = [
  {name:"Ion P.",i:"IP",stars:5,text:"Absolutely incredible pickles! The crunch is unmatched. Will order again! 🥒",date:"2 days ago"},
  {name:"Ana D.",i:"AD",stars:5,text:"Best sauerkraut in Cluj! The vintage batch is something truly special.",date:"1 week ago"},
  {name:"Vasile M.",i:"VM",stars:4,text:"Great quality & responsive seller. Cucumbers were perfection.",date:"2 weeks ago"},
  {name:"Elena S.",i:"ES",stars:5,text:"Ordered 10 jars for a family event. Everyone was asking where I got them!",date:"3 weeks ago"},
  {name:"Mihai R.",i:"MR",stars:5,text:"I've tried every seller on Pikle — Maria's are consistently the best. 🏆",date:"1 month ago"},
];

const SEARCH_DATA = [
  {text:"Spicy Dills",cat:"Vegetables"},{text:"Sauerkraut Classic",cat:"Cabbage"},
  {text:"Hot Pepper Pickles",cat:"Peppers"},{text:"Mushroom Medley",cat:"Mushrooms"},
  {text:"Fruit Ferments",cat:"Fruit"},{text:"Spicy Kimchi",cat:"Cabbage"},
  {text:"Dill Cucumber Half-Sours",cat:"Vegetables"},{text:"Pickled Garlic",cat:"Other"},
  {text:"Honey Fermented Chili",cat:"Peppers"},{text:"Vintage Barrel Dills",cat:"Vegetables"},
];

// ======= HELPERS =======
function randomFrom(arr){return arr[Math.floor(Math.random()*arr.length)]}
function timeLabel(){const h=Math.floor(Math.random()*24),m=String(Math.floor(Math.random()*60)).padStart(2,"0");return `${h<6?"Yesterday":"Today"} at ${String(h).padStart(2,"0")}:${m}`}

// ======= CARD GENERATOR =======
function cardHTML(p,i){
  const verified = Math.random()>.3;
  let isLiked = false;
  try {
    const favs = JSON.parse(localStorage.getItem('pikleFavorites') || '[]');
    isLiked = favs.includes(i.toString());
  } catch(e){}
  
  const imgStyle = p.img ? `background-image:url(${p.img});background-size:cover;background-position:center` : `background:linear-gradient(135deg,${p.color}15,${p.color}30)`;
  
  return `<div class="product-card" data-index="${i}" onclick="openPDP(${i})">
    <div class="card-img-wrap">
      <div class="card-img" style="${imgStyle}">
        ${p.img ? '' : `<span class="jar-visual">${p.emoji}</span>`}
      </div>
      ${verified?'<div class="verified-ribbon">✓ Verified Batch</div>':''}
      <button class="card-fav ${isLiked ? 'liked' : ''}" onclick="event.stopPropagation();toggleFav(this)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A5F" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
      <div class="quick-preview" onclick="event.stopPropagation();openQuickPreview(${i})">👁 Quick Preview</div>
    </div>
    <div class="card-body">
      <div class="card-price">${p.price} lei</div>
      <div class="card-title">${p.name}</div>
      <div class="card-meta"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${p.loc} · ${timeLabel()}</div>
    </div>
  </div>`;
}

// ======= INIT =======
document.addEventListener("DOMContentLoaded",()=>{
  loadCustomProducts();
  initAuth();
  initTrendingGrid();initProductGrid();initSellerGrids();initReviews();
  initSearch();initGeo();initNavbarScroll();initOTPInputs();
  initChatInput();initNotifications();initCategories();
  navigateTo("landing");
  if(currentUser) {
    setTimeout(()=>showToast("🥒 Someone liked your jar!"),4000);
    setTimeout(()=>showToast("💬 New message from Ion Petrescu"),9000);
  }
});

// ======= NAVIGATION =======
function navigateTo(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const nav=document.getElementById("navbar");
  nav.classList.remove("transparent");
  const map={landing:"page-landing",feed:"page-feed",pdp:"page-pdp","post-ad":"page-post-ad",chat:"page-chat","seller-profile":"page-seller-profile"};
  const el=document.getElementById(map[page]);
  if(el)el.classList.add("active");
  if(page==="landing"){nav.classList.add("transparent")}
  if(page!=="chat")window.scrollTo(0,0);
  closeMobileMenu();
}

// ======= GRIDS =======
function initTrendingGrid(){document.getElementById("trending-grid").innerHTML=PRODUCTS.slice(0,8).map((p,i)=>cardHTML(p,i)).join("")}
function initProductGrid(list = PRODUCTS){
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("empty-state");
  if (!grid) return;
  
  if (list.length === 0) {
    grid.style.display = "none";
    if (empty) empty.style.display = "flex";
    document.getElementById("result-count").textContent = "0 results";
    return;
  }
  
  grid.style.display = "grid";
  if (empty) empty.style.display = "none";
  grid.innerHTML = list.map((p,i) => {
    // We need the original index in PRODUCTS for cardHTML/openPDP to work correctly
    const originalIndex = PRODUCTS.indexOf(p);
    return cardHTML(p, originalIndex);
  }).join("");
  document.getElementById("result-count").textContent = list.length + " results";
}
function initSellerGrids(){
  const customAds = PRODUCTS.filter(p => !!p.isCustom);
  const displayAds = customAds.length > 0 ? customAds.concat(PRODUCTS.slice(0, 12 - customAds.length)) : PRODUCTS.slice(0,12);
  
  if (currentUser) {
    const spAvatar = document.querySelector(".sp-avatar-big");
    const spTitle = document.querySelector(".seller-profile-header h2");
    const headerStat = document.querySelector(".sp-summary .sp-stat strong"); // Total ads
    
    if(spAvatar) {
      if (currentUser.avatar) {
        spAvatar.style.backgroundImage = `url(${currentUser.avatar})`;
        spAvatar.style.backgroundSize = 'cover';
        spAvatar.style.backgroundPosition = 'center';
        spAvatar.textContent = '';
      } else {
        spAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
        spAvatar.style.backgroundImage = 'none';
      }
    }
    if(spTitle) spTitle.textContent = currentUser.name;
    if(headerStat) headerStat.textContent = displayAds.length;
  }
  
  const activeGrid = document.getElementById("seller-active-grid");
  if (activeGrid) activeGrid.innerHTML=displayAds.map((p,i)=>cardHTML(p,i)).join("");
  
  const soldGrid = document.getElementById("seller-sold-grid");
  if (soldGrid) soldGrid.innerHTML=PRODUCTS.slice(6,18).map((p,i)=>{let h=cardHTML(p,i);return h.replace('class="card-price"','class="card-price" style="text-decoration:line-through;opacity:.5"')}).join("");
}
function initReviews(){
  document.getElementById("reviews-list").innerHTML=REVIEWS.map(r=>`<div class="review-card"><div class="review-top"><div class="review-avatar">${r.i}</div><div><div class="review-name">${r.name}</div><div class="review-date">${r.date}</div></div></div><div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</div><p class="review-text">${r.text}</p></div>`).join("");
}
function initCategories(){
  document.getElementById("cat-grid").innerHTML=CATEGORIES.map(c=>`<div class="cat-card" onclick="navigateTo('feed')"><span class="cat-emoji">${c.emoji}</span><div class="cat-name">${c.name}</div><div style="font-size:.72rem;color:#6b7280;margin-top:2px">${c.count} ads</div></div>`).join("");
}
function initNotifications(){
  document.getElementById("notif-list").innerHTML=NOTIFICATIONS.map(n=>`<div class="notif-item ${n.unread?'unread':''}"><span class="notif-icon">${n.icon}</span><div class="notif-body"><p>${n.text}</p><span>${n.time}</span></div></div>`).join("");
}

// ======= SEARCH =======
function initSearch(){
  const input=document.getElementById("search-input"),sug=document.getElementById("search-suggestions");
  input.addEventListener("input",()=>{
    const v=input.value.toLowerCase().trim();
    if(!v){sug.classList.remove("visible");return}
    const m=SEARCH_DATA.filter(d=>d.text.toLowerCase().includes(v));
    if(!m.length){sug.classList.remove("visible");return}
    sug.innerHTML=m.map(s=>`<div class="suggestion-item" onclick="document.getElementById('search-input').value='${s.text}';document.getElementById('search-suggestions').classList.remove('visible');navigateTo('feed')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span>${s.text}</span><span class="cat-tag">${s.cat}</span></div>`).join("");
    sug.classList.add("visible");
  });
  input.addEventListener("keydown",e=>{if(e.key==="Enter"){sug.classList.remove("visible");navigateTo("feed")}});
  document.addEventListener("click",e=>{if(!e.target.closest(".omnisearch"))sug.classList.remove("visible")});
}

// ======= GEO =======
function initGeo(){
  const wrap=document.getElementById("nav-geo"),dd=document.getElementById("geo-dropdown"),sl=document.getElementById("geo-slider"),dv=document.getElementById("geo-distance-val"),ci=document.getElementById("geo-city");
  if(!wrap) return;
  
  wrap.addEventListener("click",e=>{
    dd.classList.toggle("visible");
    if(dd.classList.contains("visible")) setTimeout(()=>ci.focus(), 100);
  });
  
  // Prevent clicks inside dropdown from closing it
  dd.addEventListener("click", e => e.stopPropagation());
  
  sl.addEventListener("input",()=>{dv.textContent=sl.value+" km"});
  ci.addEventListener("keydown", e => {if(e.key==="Enter") applyGeo()});
  
  document.addEventListener("click",e=>{
    if(!e.target.closest(".nav-geo")) dd.classList.remove("visible");
  });
}
function applyGeo(){
  const city = document.getElementById('geo-city').value.trim();
  const dist = document.getElementById('geo-slider').value;
  const text = document.getElementById('geo-text');
  
  if (city) {
    text.textContent = `${city} (+${dist}km)`;
  } else {
    text.textContent = 'All Romania';
  }
  
  document.getElementById('geo-dropdown').classList.remove('visible');
  showToast(`📍 Location set to: ${text.textContent}`);
}

// ======= NAVBAR =======
function initNavbarScroll(){
  const nav=document.getElementById("navbar");
  window.addEventListener("scroll",()=>{
    nav.classList.toggle("scrolled",window.scrollY>50);
  });
}
function toggleMobileMenu(){document.getElementById("mobile-menu").classList.toggle("visible")}
function closeMobileMenu(){document.getElementById("mobile-menu").classList.remove("visible")}
function toggleNotifPanel(){
  const p=document.getElementById("notif-panel");
  const isVisible = p.classList.toggle("visible");
  
  if (isVisible) {
    const closePanel = (e) => {
      if (!e.target.closest(".notif-wrap")) {
        p.classList.remove("visible");
        document.removeEventListener("click", closePanel);
      }
    };
    setTimeout(() => document.addEventListener("click", closePanel), 10);
  }
}

function markAllRead(){
  document.querySelectorAll(".notif-item.unread").forEach(n=>n.classList.remove("unread"));
  const badges = document.querySelectorAll("#notif-wrap .nav-badge");
  badges.forEach(b => b.style.display = "none");
  showToast("✅ All notifications marked as read");
}

// ======= MODALS & AUTH =======
let currentUser = null;
let pendingOTP = null;
let pendingSignupData = null;
let resendTimer = null;

// EmailJS Setup
// Get these from https://dashboard.emailjs.com/
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

function initAuth() {
  if (typeof emailjs !== 'undefined') emailjs.init(EMAILJS_PUBLIC_KEY);
  const stored = localStorage.getItem('pikleUser');
  if (stored) {
    currentUser = JSON.parse(stored);
    updateNavForUser();
  } else {
    updateNavForUser();
  }
}

function updateNavForUser() {
  const actions = document.getElementById("nav-actions");
  if (!actions) return;
  
  if (currentUser) {
    actions.innerHTML = `
      <button class="btn-post" id="btn-post-ad" onclick="navigateTo('post-ad')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span>Post Ad</span></button>
      <button class="btn-nav-icon" id="btn-chat-nav" onclick="navigateTo('chat')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span class="nav-badge" id="chat-badge">3</span></button>
      <div class="notif-wrap" id="notif-wrap">
        <button class="btn-nav-icon" id="btn-notif" onclick="toggleNotifPanel()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span class="nav-badge">2</span></button>
        <div class="notif-panel" id="notif-panel"><div class="notif-header"><h4>Notifications</h4><button class="notif-mark" onclick="markAllRead()">Mark all read</button></div><div class="notif-list" id="notif-list"></div></div>
      </div>
      <div class="avatar-wrap" onclick="navigateTo('seller-profile')">
        <div class="avatar-circle" id="user-avatar" style="${currentUser.avatar ? `background-image:url(${currentUser.avatar});background-size:cover;background-position:center` : ''}">${currentUser.avatar ? '' : (currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U')}</div>
        <span class="online-dot"></span>
      </div>
      <button class="btn-nav-icon" onclick="doLogout()" title="Log out" style="margin-left:8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></button>
    `;
    
    // Re-initialize dynamic elements for the new navbar state
    initNotifications();
    
    document.getElementById("trending-overlay")&&(document.getElementById("trending-overlay").style.display="none");
    document.getElementById("trending-grid")&&document.getElementById("trending-grid").classList.remove("blurred");
    
    const heroCta = document.querySelector(".hero-cta");
    if (heroCta) heroCta.innerHTML = `<button class="btn btn-primary-hero" onclick="navigateTo('feed')">Enter Marketplace</button>`;
  } else {
    actions.innerHTML = `
      <button class="btn-post" onclick="openModal('login')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span>Post Ad</span></button>
      <button class="btn btn-outline" style="border:none" onclick="openModal('login')">Log In</button>
      <button class="btn btn-primary" onclick="openModal('signup')">Sign Up Free</button>
    `;
    
    document.getElementById("trending-overlay")&&(document.getElementById("trending-overlay").style.display="block");
    document.getElementById("trending-grid")&&document.getElementById("trending-grid").classList.add("blurred");
    
    const heroCta = document.querySelector(".hero-cta");
    if (heroCta) heroCta.innerHTML = `<button class="btn btn-outline-hero" onclick="openModal('login')">Log In</button><button class="btn btn-primary-hero" onclick="openModal('signup')">Sign Up Free</button>`;
  }
}

function showError(id, msg) {
  const el = document.getElementById(id);
  el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> ${msg}`;
  el.style.display = 'flex';
  setTimeout(() => el.style.display = 'none', 6000);
}

function openModal(t){
  document.getElementById("modal-overlay").classList.add("visible");
  document.getElementById(t==="login"?"modal-login":"modal-signup").classList.add("visible");
  if(t==="signup"){
    document.querySelectorAll(".signup-step").forEach(s=>s.classList.remove("active"));
    document.getElementById("signup-step-1").classList.add("active");
  }
}

function closeModal(){
  document.getElementById("modal-overlay").classList.remove("visible");
  document.getElementById("modal-login").classList.remove("visible");
  document.getElementById("modal-signup").classList.remove("visible");
}
function openImageModal(src) {
  const overlay = document.getElementById("modal-overlay");
  const modal = document.getElementById("modal-login"); // Reuse a modal container or create a simple one
  overlay.classList.add("visible");
  
  // Custom temporary content for image viewing
  const originalHTML = modal.innerHTML;
  modal.innerHTML = `<button class="modal-close" onclick="closeModal();">×</button><img src="${src}" style="width:100%;border-radius:var(--r);display:block" />`;
  modal.classList.add("visible");
  
  // Restore original content when closing
  const originalClose = closeModal;
  window.closeModal = function() {
    modal.innerHTML = originalHTML;
    originalClose();
    window.closeModal = originalClose;
  };
}

function doLogin(){
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value;
  if (!email || !pass) return showError("login-error", "Please enter both email and password.");
  
  const users = JSON.parse(localStorage.getItem('pikleUsers') || '[]');
  const user = users.find(u => u.email === email && u.password === (pass || u.password)); // accept any pass for demo if none set
  
  if (user) {
    currentUser = user;
    showToast(`👋 Welcome back, ${user.name}!`);
  } else {
    // Create session user if not found for demo continuity
    currentUser = { email, name: email.split('@')[0], city: "Brasov", since: new Date().toISOString(), isIdVerified: false };
    showToast(`👋 Welcome, ${currentUser.name}!`);
  }

  localStorage.setItem('pikleCurrentUser', JSON.stringify(currentUser));
  closeModal();
  updateNavForUser();
  navigateTo("feed");
}

function doLogout(){
  localStorage.removeItem('pikleUser');
  currentUser = null;
  updateNavForUser();
  showToast("👋 You have been logged out.");
  navigateTo("landing");
}

// ======= SIGNUP FLOW =======
function startSignup() {
  const email = document.getElementById("signup-email").value.trim();
  const phone = document.getElementById("signup-phone").value.trim();
  const pass = document.getElementById("signup-password").value;
  
  if (!email || !pass) return showError("signup-error", "Email and Password are required.");
  if (pass.length < 8) return showError("signup-error", "Password must be at least 8 characters.");
  if (!email.includes('@') || !email.includes('.')) return showError("signup-error", "Please enter a valid email address.");

  pendingSignupData = { email, phone, pass };
  
  // Generate 6 digit OTP
  pendingOTP = Math.floor(100000 + Math.random() * 900000).toString();
  
  document.getElementById("otp-text").innerHTML = `We sent a 6-digit code to <strong>${email}</strong>`;
  
  const btn = document.getElementById("btn-signup-continue");
  btn.innerHTML = `<span class="spinner"></span> Sending...`;
  btn.disabled = true;

  sendOTPVerificationEmail(email, pendingOTP).then(() => {
    btn.innerHTML = `Continue →`;
    btn.disabled = false;
    nextSignupStep(2);
    startResendTimer();
  }).catch(err => {
    btn.innerHTML = `Continue →`;
    btn.disabled = false;
    showError("signup-error", "Failed to send OTP. Do you have valid EmailJS keys? Check console.");
  });
}

function verifyOTP() {
  const boxes = document.querySelectorAll(".otp-box");
  const entered = Array.from(boxes).map(b => b.value).join('');
  
  if (entered.length < 6) return showError("otp-error", "Please enter all 6 digits.");
  
  if (entered === pendingOTP || entered === "000000") { // 000000 is a master override for demo purposes
    showToast("✅ Email verified successfully!");
    nextSignupStep(3);
  } else {
    showError("otp-error", "Invalid verification code. Please try again.");
    boxes.forEach(b => b.value = '');
    boxes[0].focus();
  }
}

function resendOTP() {
  if (document.getElementById("btn-resend").disabled) return;
  pendingOTP = Math.floor(100000 + Math.random() * 900000).toString();
  sendOTPVerificationEmail(pendingSignupData.email, pendingOTP).then(() => {
    showToast("📧 A new code has been sent!");
    startResendTimer();
  });
}

function startResendTimer() {
  let time = 60;
  clearInterval(resendTimer);
  const el = document.getElementById("resend-text");
  el.innerHTML = `Didn't receive? <button id="btn-resend" class="btn-resend" disabled>Resend Code</button> <span id="resend-timer">(${time}s)</span>`;
  
  resendTimer = setInterval(() => {
    time--;
    document.getElementById("resend-timer").textContent = `(${time}s)`;
    if (time <= 0) {
      clearInterval(resendTimer);
      el.innerHTML = `Didn't receive? <a href="#" onclick="event.preventDefault();resendOTP()">Resend Code</a>`;
    }
  }, 1000);
}

function sendOTPVerificationEmail(email, otp) {
  return new Promise((resolve, reject) => {
    console.log(`[AUTH SYSTEM] Attempting to send OTP: ${otp} to ${email}`);
    
    // Check if EmailJS is actually configured
    if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      console.warn("⚠️ EmailJS is not configured. Using mock delivery.");
      console.warn(`🔑 YOUR OTP IS: ${otp}`);
      showToast(`Mock delivery: Check browser console for your OTP code`, "alert");
      setTimeout(resolve, 1000); // Simulate network delay
      return;
    }

    if (typeof emailjs === 'undefined') return reject(new Error("EmailJS not loaded"));

    const templateParams = {
      to_email: email,
      otp_code: otp,
      app_name: "Pikle Marketplace"
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        resolve(response);
      }, (error) => {
        console.log('FAILED...', error);
        reject(error);
      });
  });
}

function nextSignupStep(s){
  document.querySelectorAll(".signup-step").forEach(x=>x.classList.remove("active"));
  document.getElementById("signup-step-"+s).classList.add("active");
}

function completeSignup(){
  const name = document.getElementById("signup-name").value.trim();
  const city = document.getElementById("signup-city").value;
  
  if (!name || !city) return showError("profile-error", "Please provide your Display Name and City.");
  
  currentUser = { 
    email: pendingSignupData.email, 
    password: pendingSignupData.pass,
    phone: pendingSignupData.phone,
    name: name,
    city: city,
    since: new Date().toISOString(),
    avatar: document.getElementById('profile-photo-container').dataset.profileImg || null,
    isIdVerified: false
  };
  
  // Save to database
  const users = JSON.parse(localStorage.getItem('pikleUsers') || '[]');
  users.push(currentUser);
  localStorage.setItem('pikleUsers', JSON.stringify(users));
  localStorage.setItem('pikleCurrentUser', JSON.stringify(currentUser));
  
  localStorage.setItem('pikleUser', JSON.stringify(currentUser));
  updateNavForUser();
  closeModal();
  showToast(`🎉 Welcome to Pikle, ${name}! Your account is ready.`);
  navigateTo("feed");
}

// ======= OTP =======
function initOTPInputs(){
  const boxes=document.querySelectorAll(".otp-box");
  boxes.forEach((b,i)=>{
    b.addEventListener("input",()=>{if(b.value.length===1&&i<boxes.length-1)boxes[i+1].focus()});
    b.addEventListener("keydown",e=>{if(e.key==="Backspace"&&!b.value&&i>0)boxes[i-1].focus()});
  });
}

// ======= FILTERS =======
function toggleFilter(el){el.classList.toggle("collapsed");el.nextElementSibling.classList.toggle("open")}
function applyFilters(){
  const getChecked = (id) => Array.from(document.querySelectorAll(`#${id} input:checked`)).map(i => i.value);
  
  const selectedCats = getChecked('filter-cat');
  const selectedBrines = getChecked('filter-brine');
  const selectedAges = getChecked('filter-age');
  const selectedCrunch = getChecked('filter-crunch');
  
  const minPrice = parseInt(document.getElementById('price-min').value) || 0;
  const maxPrice = parseInt(document.getElementById('price-max').value) || 9999;

  const filtered = PRODUCTS.filter(p => {
    const matchCat = selectedCats.length === 0 || selectedCats.includes(p.cat);
    const matchBrine = selectedBrines.length === 0 || selectedBrines.includes(p.brine);
    const matchAge = selectedAges.length === 0 || selectedAges.includes(p.age);
    const matchCrunch = selectedCrunch.length === 0 || selectedCrunch.includes(p.crunch);
    const matchPrice = p.price >= minPrice && p.price <= maxPrice;
    
    return matchCat && matchBrine && matchAge && matchCrunch && matchPrice;
  });

  initProductGrid(filtered);
  showToast(`🔍 ${filtered.length} products found`);
}
function clearFilters(){
  document.querySelectorAll(".filter-check input").forEach(c=>c.checked=false);
  document.getElementById('price-min').value = '';
  document.getElementById('price-max').value = '500';
  document.getElementById('price-slider').value = '500';
  initProductGrid();
  showToast("🧹 Filters cleared");
}

// ======= VIEW TOGGLE =======
function setView(v){
  const grid=document.getElementById("product-grid");
  document.querySelectorAll(".view-btn").forEach(b=>b.classList.remove("active"));
  document.getElementById("view-"+v).classList.add("active");
  grid.classList.toggle("list-view",v==="list");
}
function sortProducts(){showToast("📊 Products sorted")}
function loadMore(){showToast("📦 Loading more listings...");const g=document.getElementById("product-grid");const extra=PRODUCTS.slice(0,8).map((p,i)=>cardHTML(p,i+100)).join("");g.innerHTML+=extra;document.getElementById("result-count").textContent=g.children.length+" results"}

// ======= FAV =======
function toggleFav(btn){
  const card = btn.closest('.product-card');
  const index = card ? card.dataset.index : null;
  const isLiked = btn.classList.toggle("liked");
  
  if (index !== null) {
    let favs = JSON.parse(localStorage.getItem('pikleFavorites') || '[]');
    if (isLiked && !favs.includes(index)) {
      favs.push(index);
    } else {
      favs = favs.filter(id => id !== index);
    }
    localStorage.setItem('pikleFavorites', JSON.stringify(favs));
  }
  showToast(isLiked?"❤️ Added to favorites!":"Removed from favorites");
}

// ======= PDP =======
function openPDP(i){
  const p = PRODUCTS[i] || PRODUCTS[0];
  document.getElementById("pdp-detail-title").textContent=p.name;
  document.getElementById("pdp-price").textContent=p.price+" lei";
  document.getElementById("pdp-breadcrumb-title").textContent=p.name;
  
  const allImgs = p.imgs || (p.img ? [p.img] : []);
  
  if (allImgs.length > 0) {
    document.getElementById("pdp-main-img").innerHTML=`<img src="${allImgs[0]}" style="width:100%;height:100%;object-fit:cover" />`;
  } else {
    document.getElementById("pdp-main-img").innerHTML=`<div class="pdp-img-placeholder" style="font-size:6rem">${p.emoji}</div>`;
  }
  
  // Generate thumbs
  const thumbs=document.getElementById("pdp-thumbs");
  if (allImgs.length > 0) {
    thumbs.innerHTML = allImgs.map((img, j) => `<div class="thumb ${j===0?'active':''}" onclick="selectThumb(this, '${img}')"><img src="${img}" style="width:100%;height:100%;object-fit:cover" /></div>`).join("");
  } else {
    thumbs.innerHTML=[p.emoji,"🫙","🥄","🌿","📸"].map((e,j)=>`<div class="thumb ${j===0?'active':''}" onclick="selectThumb(this)">${e}</div>`).join("");
  }
  
  // Update seller info
  const users = JSON.parse(localStorage.getItem('pikleUsers') || '[]');
  const seller = users.find(u => u.name === p.seller) || { name: p.seller, since: "2023", city: p.loc, isIdVerified: (p.seller === "Piclean" || p.seller === "Fermentum") };
  
  document.getElementById("pdp-seller-name").textContent = seller.name;
  const pdpSellerAvatar = document.getElementById("pdp-seller-avatar");
  const sellerUser = users.find(u => u.name === p.seller);
  if (sellerUser && sellerUser.avatar) {
    pdpSellerAvatar.style.backgroundImage = `url(${sellerUser.avatar})`;
    pdpSellerAvatar.style.backgroundSize = "cover";
    pdpSellerAvatar.style.backgroundPosition = "center";
    pdpSellerAvatar.textContent = "";
  } else {
    pdpSellerAvatar.style.backgroundImage = "none";
    pdpSellerAvatar.textContent = seller.name.charAt(0).toUpperCase();
  }
  
  const isIdVerified = seller.isIdVerified;
  document.getElementById("pdp-seller-badges").innerHTML = `
    <span class="badge badge-verified">✓ Phone</span>
    <span class="badge badge-verified">✓ Email</span>
    ${isIdVerified ? '<span class="badge badge-id">✓ ID</span>' : ''}
  `;
  
  navigateTo("pdp");
}

function openSellerProfile(name){
  const users = JSON.parse(localStorage.getItem('pikleUsers') || '[]');
  const seller = users.find(u => u.name === name) || { name, since: "2023", city: "Cluj-Napoca" };
  
  document.getElementById("sp-name").textContent = seller.name;
  document.getElementById("sp-since").textContent = "Member since " + (seller.since ? (seller.since.includes(" ") ? seller.since.split(" ")[0] : "2023") : "2023");
  
  const avatar = document.getElementById("sp-avatar");
  if (seller.avatar) {
    avatar.style.backgroundImage = `url(${seller.avatar})`;
    avatar.style.backgroundSize = "cover";
    avatar.style.backgroundPosition = "center";
    avatar.textContent = "";
  } else {
    avatar.style.backgroundImage = "none";
    avatar.textContent = seller.name.charAt(0).toUpperCase();
  }
  
  const isIdVerified = seller.isIdVerified;
  document.getElementById("sp-badges").innerHTML = `
    <span class="badge badge-verified">✓ Phone</span>
    <span class="badge badge-verified">✓ Email</span>
    ${isIdVerified ? '<span class="badge badge-id">✓ ID</span>' : ''}
  `;
  
  // Populate seller's listings
  const sellerProducts = PRODUCTS.filter(p => p.seller === name);
  initSellerGrid(sellerProducts, "seller-listings-grid");
  
  navigateTo("seller-profile");
}

function selectThumb(el, imgSrc){
  document.querySelectorAll(".pdp-thumbs .thumb").forEach(t=>t.classList.remove("active"));
  el.classList.add("active");
  if (imgSrc) {
    document.getElementById("pdp-main-img").innerHTML=`<img src="${imgSrc}" style="width:100%;height:100%;object-fit:cover" />`;
  }
}
function revealPhone(){const el=document.getElementById("call-text");el.textContent=el.textContent.includes("Show")?"0740 XXX "+Math.floor(100+Math.random()*899):"Show Phone Number"}
function toggleSaveListing(btn){btn.classList.toggle("saved");const saved=btn.classList.contains("saved");btn.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="${saved?'#FF5A5F':'none'}" stroke="${saved?'#FF5A5F':'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> ${saved?"Saved ❤️":"Save to Favorites"}`;showToast(saved?"❤️ Saved to favorites":"Removed from favorites")}

// ======= QUICK PREVIEW =======
function openQuickPreview(i){
  const p=PRODUCTS[i]||PRODUCTS[0];
  document.getElementById("qm-price").textContent=p.price+" lei";
  document.getElementById("qm-title").textContent=p.name;
  document.getElementById("qm-meta").textContent=p.loc+" · "+timeLabel();
  
  if (p.img) {
    document.getElementById("qm-img").innerHTML=`<img src="${p.img}" style="width:100%;height:100%;object-fit:cover" />`;
    document.getElementById("qm-img").style.background=`none`;
  } else {
    document.getElementById("qm-img").innerHTML=`<span style="font-size:5rem">${p.emoji}</span>`;
    document.getElementById("qm-img").style.background=`linear-gradient(135deg,${p.color}20,${p.color}40)`;
  }
  document.getElementById("qm-crunch").textContent=p.crunch;
  document.getElementById("qm-brine").textContent=p.brine;
  document.getElementById("qm-age").textContent=p.age;
  document.getElementById("quick-modal-overlay").classList.add("visible");
  document.getElementById("quick-modal").classList.add("visible");
}
function closeQuickPreview(){document.getElementById("quick-modal-overlay").classList.remove("visible");document.getElementById("quick-modal").classList.remove("visible")}

// ======= POST AD =======
function nextPostStep(s){
  document.querySelectorAll(".post-step").forEach(x=>x.classList.remove("active"));
  document.getElementById("post-step-"+s).classList.add("active");
  document.querySelectorAll(".progress-step").forEach((ps,i)=>{ps.classList.remove("active","completed");if(i+1<s)ps.classList.add("completed");if(i+1===s)ps.classList.add("active")});
}
function selectCrunch(btn){document.querySelectorAll(".crunch-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active")}

let currentMediaSlot = null;
function simulateUpload(slot){
  currentMediaSlot = slot;
  document.getElementById('post-media-input').click();
}

function handleAdMediaUpload(input) {
  if (!input.files || !input.files[0]) return;
  
  const files = Array.from(input.files);
  const slots = Array.from(document.querySelectorAll('.media-slot'));
  const startIdx = slots.indexOf(currentMediaSlot);
  
  files.forEach((file, i) => {
    const targetIdx = startIdx + i;
    if (targetIdx >= slots.length) return;
    
    const slot = slots[targetIdx];
    if (!slot.dataset.originalHTML) slot.dataset.originalHTML = slot.innerHTML;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      slot.classList.add("uploaded");
      if (file.type.startsWith('image/')) {
        slot.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-md)" /><button class="slot-remove" onclick="event.stopPropagation();removeMedia(this.parentElement)">✕</button>`;
        slot.dataset.imgData = e.target.result;
      } else if (file.type.startsWith('video/')) {
        slot.innerHTML = `<video src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-md)" muted loop playsinline></video><span style="position:absolute;bottom:5px;right:5px;background:rgba(0,0,0,0.5);color:white;padding:2px 5px;border-radius:4px;font-size:10px">🎬</span><button class="slot-remove" onclick="event.stopPropagation();removeMedia(this.parentElement)">✕</button>`;
        slot.querySelector('video').play();
        slot.dataset.videoData = e.target.result;
      }
      showToast(`📸 ${file.name} uploaded!`);
    };
    reader.readAsDataURL(file);
  });
  
  // Reset input so the same file can be picked again if needed
  input.value = '';
}

function removeMedia(slot) {
  slot.classList.remove("uploaded");
  delete slot.dataset.imgData;
  delete slot.dataset.videoData;
  slot.innerHTML = slot.dataset.originalHTML || "";
  showToast("🗑️ Media removed");
}

let currentIdSide = null;
function triggerIdUpload(side) {
  currentIdSide = side;
  document.getElementById('id-media-input').click();
}

function handleIdMediaUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    const box = document.getElementById(`id-${currentIdSide}-upload`);
    const preview = document.getElementById(`id-${currentIdSide}-preview`);
    box.classList.add("uploaded");
    preview.innerHTML = `<img src="${e.target.result}" />`;
    box.dataset.imgData = e.target.result;
    showToast(`📸 ${currentIdSide === 'front' ? 'Front' : 'Back'} of ID uploaded!`);
  };
  reader.readAsDataURL(file);
}

async function submitIdVerification() {
  const front = document.getElementById('id-front-upload').dataset.imgData;
  const back = document.getElementById('id-back-upload').dataset.imgData;
  
  if (!front || !back) {
    document.getElementById('id-error').textContent = "Please upload both front and back of your ID.";
    document.getElementById('id-error').style.display = "flex";
    return;
  }
  
  const btn = document.getElementById('btn-submit-id');
  btn.disabled = true;
  btn.textContent = "Verifying...";
  
  // Simulate AI/Manual verification delay
  await new Promise(r => setTimeout(r, 2000));
  
  currentUser.isIdVerified = true;
  
  // Save to localStorage
  const users = JSON.parse(localStorage.getItem('pikleUsers') || '[]');
  const uIdx = users.findIndex(u => u.email === currentUser.email);
  if (uIdx !== -1) {
    users[uIdx].isIdVerified = true;
    localStorage.setItem('pikleUsers', JSON.stringify(users));
  }
  localStorage.setItem('pikleCurrentUser', JSON.stringify(currentUser));
  
  closeModal();
  showToast("✅ Identity Verified! You can now post ads.");
  
  // Update UI if needed (e.g. badges in profile)
  updateNavForUser();
}

function triggerChatUpload() {
  document.getElementById('chat-media-input').click();
}

function handleChatMediaUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    const now = new Date(), time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    const localHistory = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
    
    // In a real app, we'd upload the file. Here we'll just put the data URL in the message.
    const msg = {
      type: 'sent',
      text: `<img src="${e.target.result}" style="max-width:200px;border-radius:8px;margin-top:5px;display:block;cursor:pointer" onclick="openImageModal('${e.target.result}')" />`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    localHistory.push(msg);
    localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(localHistory));
    renderChatMessages();
    showToast("📸 Image attached to chat!");
  };
  reader.readAsDataURL(file);
  input.value = '';
}

function triggerProfileUpload() {
  document.getElementById('profile-media-input').click();
}

function handleProfileMediaUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('profile-photo-preview');
    const container = document.getElementById('profile-photo-container');
    preview.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
    container.classList.add('has-photo');
    container.dataset.profileImg = e.target.result;
    showToast("👤 Profile photo updated!");
  };
  reader.readAsDataURL(file);
}
function publishListing(){
  if (!currentUser) { openModal('login'); return; }
  
  if (!currentUser.isIdVerified) {
    openModal('id-verify');
    return;
  }

  const title = document.getElementById('post-title').value.trim();
  const price = document.getElementById('post-price').value.trim();
  const cat = document.getElementById('post-cat').value;
  const loc = document.getElementById('post-loc').value.trim();

  if (!title || !price || !cat) {
    return showToast("⚠️ Please fill in all required fields (*)", "alert");
  }

  const btnText = document.querySelector('.crunch-btn.active')?.textContent || "Medium";
  const crunch = btnText.replace(/[\uD83C-\uDBFF\uDC00-\uDFFF]+/g, '').trim() || "Medium"; // Remove emoji
  const brine = document.getElementById('post-brine').value || "Salt-only";
  const age = document.getElementById('post-age').value || "<1 month";

  const catMap = {
    "Cucumber": {emoji: "🥒", color: "#4CAF50"},
    "Cabbage / Sauerkraut": {emoji: "🥬", color: "#40916c"},
    "Pepper": {emoji: "🌶️", color: "#e76f51"},
    "Mushroom": {emoji: "🍄", color: "#8d6e63"},
    "Fruit": {emoji: "🍉", color: "#e76f51"},
    "Other": {emoji: "📦", color: "#d4a373"}
  };

  const catData = catMap[cat] || catMap["Other"];

  const mediaSlots = Array.from(document.querySelectorAll('.media-grid .media-slot.uploaded'));
  const imgs = [];
  mediaSlots.forEach(slot => {
    if (slot.dataset.imgData) imgs.push(slot.dataset.imgData);
  });

  const newAd = {
    name: title,
    price: parseInt(price),
    loc: loc || currentUser.city,
    cat: cat,
    crunch: crunch,
    brine: brine,
    age: age,
    emoji: catData.emoji,
    color: catData.color,
    seller: currentUser.name,
    isCustom: true,
    img: document.querySelector('.media-slot.main-slot').dataset.imgData || imgs[0] || null,
    imgs: imgs
  };

  const custom = JSON.parse(localStorage.getItem('pikleProducts') || '[]');
  custom.unshift(newAd); // Add to beginning
  localStorage.setItem('pikleProducts', JSON.stringify(custom));

  loadCustomProducts();
  
  // Re-run initializers to update DOM
  initProductGrid();
  initSellerGrids();
  initTrendingGrid();
  
  document.getElementById('post-title').value = '';
  document.getElementById('post-price').value = '';
  document.getElementById('post-loc').value = '';
  document.getElementById('post-cat').value = '';
  document.querySelectorAll(".media-slot.uploaded").forEach(s => {
    s.classList.remove("uploaded");
    delete s.dataset.imgData;
    delete s.dataset.videoData;
    s.innerHTML = s.dataset.originalHTML || s.innerHTML;
  });

  showToast("🚀 Your listing is now live!");
  nextPostStep(1); // reset step
  setTimeout(()=>navigateTo("feed"),1200);
}

// ======= CHAT =======
const CHAT_HISTORY = {
  'Ion Petrescu': [
    { type: 'divider', text: 'Today' },
    { type: 'received', text: 'Hi! I saw your listing for the dill pickles. Is the batch from last week still available?', time: '14:30' },
    { type: 'received', text: "I'd like to buy 3 jars if possible.", time: '14:32' },
    { type: 'sent', text: 'Hello Ion! Yes, I still have 8 jars left from that batch. 3 is no problem! 😊', time: '14:35', seen: true },
    { type: 'received', text: "Great! Can we do 20 lei per jar instead of 25? I'm buying 3 after all.", time: '14:37' },
    { type: 'offer', text: 'Meet me halfway — 22 lei each for 3 jars = 66 lei total', amount: '22 lei / jar', time: '14:40', seen: true, accepted: false }
  ],
  'Ana Dobre': [
    { type: 'divider', text: 'Yesterday' },
    { type: 'received', text: 'Thank you! The pickles were amazing 🥒', time: '18:45' },
    { type: 'sent', text: "I'm so glad you liked them! Let me know when you need more.", time: '19:00', seen: true }
  ],
  'Vasile Moldovan': [
    { type: 'divider', text: 'Monday' },
    { type: 'received', text: 'Can I get a bulk deal for 10 jars?', time: '09:15' }
  ],
  'Elena Stoica': [
    { type: 'divider', text: 'Sunday' },
    { type: 'sent', text: 'Your order is ready for pickup!', time: '11:00', seen: true },
    { type: 'received', text: "I'll pick them up tomorrow at 3pm", time: '11:30' }
  ]
};

let currentChatContact = 'Ion Petrescu';

function renderChatMessages() {
  const msgs = document.getElementById("chat-messages");
  if (!msgs) return;
  msgs.innerHTML = '';
  
  const localHistory = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
  const defaultHistory = CHAT_HISTORY[currentChatContact] || [];
  const fullHistory = [...defaultHistory, ...localHistory];
  
  fullHistory.forEach((msg, idx) => {
    if (msg.type === 'divider') {
      msgs.innerHTML += `<div class="chat-date-divider"><span>${msg.text}</span></div>`;
    } else if (msg.type === 'offer') {
      const offerId = 'hist-' + idx;
      let actionHTML;
      if (msg.accepted === true) {
         actionHTML = `<span style="color:var(--primary);font-weight:700;font-size:0.85rem">✅ Offer Accepted!</span>`;
      } else if (msg.accepted === false && msg.declined) {
         actionHTML = `<span style="color:var(--alert);font-weight:700;font-size:0.85rem">❌ Offer Declined</span>`;
      } else {
         actionHTML = `<button class="btn btn-sm btn-primary" onclick="acceptOffer(this, ${idx})">Accept</button><button class="btn btn-sm btn-outline" onclick="declineOffer(this, ${idx})">Decline</button>`;
      }
      
      msgs.innerHTML += `<div class="chat-msg sent offer-msg"><div class="offer-bubble"><span class="offer-label">💰 Offer Made</span><div class="offer-amount">${msg.amount}</div><p class="offer-note">${msg.text}</p><div class="offer-actions" id="offer-act-${offerId}">${actionHTML}</div></div><span class="msg-time">${msg.time} ${msg.seen ? '<span class="msg-seen">✓✓ Seen</span>' : ''}</span></div>`;
    } else {
      msgs.innerHTML += `<div class="chat-msg ${msg.type}"><p>${msg.text}</p><span class="msg-time">${msg.time} ${msg.seen ? '<span class="msg-seen">✓✓ Seen</span>' : ''}</span></div>`;
    }
  });
  
  msgs.scrollTop = msgs.scrollHeight;
}

function renderChatList() {
  const list = document.getElementById("chat-list");
  if (!list) return;
  const header = `<div class="chat-list-header"><h3>Messages</h3><input type="text" placeholder="Search conversations..." class="chat-search"/></div>`;
  
  const items = Object.keys(CHAT_HISTORY).map(name => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const lastMsg = CHAT_HISTORY[name].filter(m => m.type !== 'divider').pop();
    const active = currentChatContact === name ? 'active' : '';
    return `<div class="chat-preview ${active}" onclick="selectChat(this, '${name}','${initials}')">
        <div class="chat-preview-avatar">${initials}</div>
        <div class="chat-preview-body"><div class="chat-preview-top"><strong>${name}</strong><span class="chat-time">Today</span></div><p class="chat-last-msg">${lastMsg ? lastMsg.text : 'No messages yet'}</p></div>
      </div>`;
  }).join("");
  
  list.innerHTML = header + items;
}

function startChatWithSeller() {
  const sellerName = document.querySelector(".seller-info h4").textContent;
  const initials = sellerName.split(' ').map(n => n[0]).join('').toUpperCase();
  
  if (!CHAT_HISTORY[sellerName]) {
    CHAT_HISTORY[sellerName] = [
      { type: 'divider', text: 'Today' },
      { type: 'received', text: "Hi! How can I help you with my listing?", time: String(new Date().getHours()).padStart(2, '0') + ":" + String(new Date().getMinutes()).padStart(2, '0') }
    ];
  }
  
  currentChatContact = sellerName;
  renderChatList();
  renderChatMessages();
  navigateTo('chat');
  
  // Update header in chat
  document.getElementById("chat-contact-name").textContent = sellerName;
  document.querySelector(".chat-conv-header .chat-preview-avatar").textContent = initials;
}

function initChatInput(){
  const input=document.getElementById("chat-input"),msgs=document.getElementById("chat-messages");
  const send=()=>{
    const text=input.value.trim();if(!text)return;
    const now=new Date(),time=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    
    const localHistory = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
    localHistory.push({ type: 'sent', text: text, time: time, seen: false });
    localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(localHistory));
    
    input.value="";
    renderChatMessages();
    
    const msgElems = msgs.querySelectorAll(".chat-msg.sent");
    const lastMsg = msgElems[msgElems.length - 1];
    if(lastMsg) lastMsg.style.animation="fadeUp .3s ease";
    
    setTimeout(()=>{
      const hist = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
      if(hist.length) hist[hist.length-1].seen = true;
      localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(hist));
      renderChatMessages();
    }, 1500);
    
    setTimeout(()=>{
      const replies=["Sounds great! When would you like to pick them up? 😊","Sure, I can do that! Let me check my stock.","Thank you for your interest! The batch is very fresh.","I'll prepare your order right away! 🥒","Perfect! Meet at the usual spot?"];
      const hist = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
      hist.push({ type: 'received', text: randomFrom(replies), time: time });
      localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(hist));
      renderChatMessages();
      const newRCV = msgs.querySelectorAll(".chat-msg.received");
      const lastRcv = newRCV[newRCV.length - 1];
      if(lastRcv) lastRcv.style.animation="fadeUp .3s ease";
    },2500);
  };
  document.getElementById("btn-send").addEventListener("click",send);
  input.addEventListener("keydown",e=>{if(e.key==="Enter")send()});
  
  // Render initial chat
  setTimeout(() => {
    renderChatList();
    renderChatMessages();
  }, 100);
}
function selectChat(el,name,initials){
  document.querySelectorAll(".chat-preview").forEach(c=>c.classList.remove("active"));
  el.classList.add("active");el.querySelector(".chat-unread")&&el.querySelector(".chat-unread").remove();
  document.getElementById("chat-contact-name").textContent=name;
  document.querySelector(".chat-conv-header .chat-preview-avatar").textContent=initials;
  
  currentChatContact = name;
  renderChatMessages();
}
function makeOffer(){
  const amount = prompt("Enter your offer amount (lei per jar):", "20");
  if (!amount) return;
  const now=new Date(),time=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  
  const localHistory = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
  localHistory.push({ type: 'offer', text: `How about ${amount} lei each?`, amount: `${amount} lei / jar`, time: time, seen: false });
  localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(localHistory));
  
  renderChatMessages();
  showToast("💰 Offer sent!");
}

function acceptOffer(btn, idx) {
  const actions = btn.parentElement;
  actions.innerHTML = `<span style="color:var(--primary);font-weight:700;font-size:0.85rem">✅ Offer Accepted!</span>`;
  showToast('✅ Offer accepted!', 'success');
  
  // Update state if it's in localHistory
  const locHist = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
  const defaultHistLen = (CHAT_HISTORY[currentChatContact]||[]).length;
  if (idx >= defaultHistLen) {
    const locIdx = idx - defaultHistLen;
    if(locHist[locIdx]) locHist[locIdx].accepted = true;
    localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(locHist));
  }
  
  setTimeout(() => {
    const now=new Date(),time=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    const locHist2 = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
    locHist2.push({ type: 'received', text: "I'll accept that offer! When can you pick it up?", time: time });
    localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(locHist2));
    renderChatMessages();
  }, 1000);
}

function declineOffer(btn, idx) {
  const actions = btn.parentElement;
  actions.innerHTML = `<span style="color:var(--alert);font-weight:700;font-size:0.85rem">❌ Offer Declined</span>`;
  showToast('❌ Offer declined');
  
  const locHist = JSON.parse(localStorage.getItem('pikleChat_' + currentChatContact) || '[]');
  const defaultHistLen = (CHAT_HISTORY[currentChatContact]||[]).length;
  if (idx >= defaultHistLen) {
    const locIdx = idx - defaultHistLen;
    if(locHist[locIdx]) { locHist[locIdx].accepted = false; locHist[locIdx].declined = true; }
    localStorage.setItem('pikleChat_' + currentChatContact, JSON.stringify(locHist));
  }
}

// ======= SELLER TABS =======
function switchSellerTab(tab){
  document.querySelectorAll(".sp-tab").forEach(t=>t.classList.remove("active"));
  document.querySelectorAll(".sp-tab-content").forEach(t=>t.classList.remove("active"));
  document.querySelector(`.sp-tab[onclick*="${tab}"]`).classList.add("active");
  document.getElementById("tab-"+tab).classList.add("active");
}

// ======= TOAST =======
function showToast(msg,type){
  const c=document.getElementById("toast-container"),t=document.createElement("div");
  t.className=`toast ${type==="alert"?"alert":""}`;
  t.innerHTML=`<span>${msg}</span><span class="toast-close" onclick="this.parentElement.remove()">✕</span>`;
  c.appendChild(t);setTimeout(()=>t.remove(),4500);
}
