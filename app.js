const API_BASE = "http://127.0.0.1:5000/api";

// =========================================================
// 1. DEFAULT BREEDS & SEED DATA
// =========================================================
const BREEDS_DATA = [
  { name: "BULLDOG", slug: "bulldog.html", icon: "fa-dog", origin: "United Kingdom", temperament: "Calm & Friendly", lifespan: "8–10 Yrs", image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80", bio: "Affectionate, low-endurance companions ideal for apartment living." },
  { name: "POODLE", slug: "poodle.html", icon: "fa-paw", origin: "Germany / France", temperament: "Intelligent & Active", lifespan: "12–15 Yrs", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80", bio: "Hypoallergenic curly-coated companions that excel in obedience." },
  { name: "DOBERMAN", slug: "doberman.html", icon: "fa-shield-dog", origin: "Germany", temperament: "Loyal & Alert", lifespan: "10–12 Yrs", image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80", bio: "Sleek, athletic guardians known for deep loyalty." },
  { name: "DACHSHUND", slug: "dachshund.html", icon: "fa-bone", origin: "Germany", temperament: "Curious & Lively", lifespan: "12–16 Yrs", image: "https://images.unsplash.com/photo-1612195583950-b8fd34c87093?auto=format&fit=crop&w=900&q=80", bio: "Spirited compact companions requiring spine-safe care." },
  { name: "HUSKY", slug: "husky.html", icon: "fa-dog", origin: "Siberia", temperament: "Outgoing & Energetic", lifespan: "12–14 Yrs", image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=900&q=80", bio: "High-energy pack dogs with thick double coats." },
  { name: "PHARAOH HOUND", slug: "pharaoh-hound.html", icon: "fa-dog", origin: "Malta", temperament: "Noble & Fast", lifespan: "12–14 Yrs", image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=900&q=80", bio: "Graceful sighthounds with short glossy coats." },
  { name: "BULLMASTIFF", slug: "bullmastiff.html", icon: "fa-paw", origin: "United Kingdom", temperament: "Docile & Protective", lifespan: "8–10 Yrs", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80", bio: "Strong yet quiet family guardians." },
  { name: "FRENCH BULLDOG", slug: "french-bulldog.html", icon: "fa-dog", origin: "France", temperament: "Playful & Smart", lifespan: "10–12 Yrs", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80", bio: "Charming city companions suited for apartments." },
  { name: "CHOW CHOW", slug: "chow-chow.html", icon: "fa-heart", origin: "China", temperament: "Dignified & Clean", lifespan: "9–12 Yrs", image: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=900&q=80", bio: "Lion-maned companions with calm indoor manners." },
  { name: "GOLDEN RETRIEVER", slug: "golden-retriever.html", icon: "fa-award", origin: "Scotland", temperament: "Trustworthy & Kind", lifespan: "10–12 Yrs", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80", bio: "Patient, affectionate family favorites." }
];

const DEFAULT_CATALOG = [
  { id: 101, title: "French Bulldog Puppy (KCI Registered)", category: "adopt", subcat: "breeders", breed: "FRENCH BULLDOG", location: "Amritsar, Punjab", price: 35000, specs: ["10 Weeks Old", "Vaccinated", "Health Cert"], description: "Playful fawn French Bulldog puppy with complete vaccination card and KCI papers.", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80" },
  { id: 102, title: "Golden Retriever Puppy (Champion Line)", category: "adopt", subcat: "breeders", breed: "GOLDEN RETRIEVER", location: "Chandigarh / Amritsar", price: 24000, specs: ["8 Weeks Old", "Family Friendly", "Microchipped"], description: "Gentle, intelligent Golden Retriever raised in a home environment.", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80" },
  { id: 201, title: "Royal Full Spa & Coat Grooming", category: "services", subcat: "grooming", breed: "ALL", location: "Amritsar (Home / Salon)", price: 1299, specs: ["90 Mins", "Oatmeal Bath", "Nail Care"], description: "Organic oatmeal bath, breed-specific haircut, de-shedding, and ear cleaning.", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=80" },
  { id: 202, title: "24/7 Vet Clinic & Home Checkup", category: "services", subcat: "grooming", breed: "ALL", location: "Amritsar & Jalandhar", price: 799, specs: ["Senior Vet", "Vaccination", "Diet Plan"], description: "Doorstep veterinary consultation, booster shots, and nutrition plan.", image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=700&q=80" },
  { id: 301, title: "Smart GPS & Health Activity Collar", category: "gadgets", subcat: "gear", breed: "DOBERMAN", location: "Pan India Delivery", price: 3499, specs: ["Live 4G GPS", "IP67 Waterproof", "7-Day Battery"], description: "Real-time mobile map tracking and daily fitness monitoring.", image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=80" },
  { id: 401, title: "Grain-Free Salmon & Sweet Potato Kibble (5kg)", category: "food", subcat: "nutrition", breed: "ALL", location: "Pan India Delivery", price: 2150, specs: ["5 kg Pack", "32% Protein", "Omega-3"], description: "Hypoallergenic wild salmon recipe for glossy coats and digestion.", image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80" }
];

// =========================================================
// 2. STATE INITIALIZATION
// =========================================================
let CATALOG_DATA = JSON.parse(localStorage.getItem("petpro_catalog")) || DEFAULT_CATALOG;
let USERS_DATA = JSON.parse(localStorage.getItem("petpro_users")) || [
  { id: 1, name: "Super Admin", email: "admin@petpro.in", phone: "+919876543210", petType: "Dog", password: "admin123", role: "admin", is_blocked: 0 }
];
let ORDERS_DATA = JSON.parse(localStorage.getItem("petpro_orders")) || [];

const pageCategory = document.body.dataset.page || "all";
const pageBreed = document.body.dataset.breed || "";
let activeCategory = pageCategory;
let activeBreed = pageBreed;
let activeSubcat = "all";
let searchQuery = "";
let cart = JSON.parse(localStorage.getItem("petpro_cart")) || [];
let currentUser = JSON.parse(localStorage.getItem("petpro_current_user")) || null;

// =========================================================
// 3. BOOTSTRAP APPLICATION
// =========================================================
document.addEventListener("DOMContentLoaded", async () => {
  await syncCatalogFromBackend();

  if (pageCategory === "admin") {
    initAdminPage();
    return;
  }

  if (document.getElementById("breedsGrid")) renderBreeds();
  if (pageBreed && document.getElementById("breedHeroSection")) renderBreedHero();
  if (document.getElementById("catalogGrid")) renderCatalog();
  updateCartUI();
  updateAuthUI();
  setupEventListeners();
});

async function syncCatalogFromBackend() {
  try {
    const res = await fetch(`${API_BASE}/catalog`);
    if (res.ok) {
      const serverItems = await res.json();
      if (serverItems.length > 0) {
        CATALOG_DATA = serverItems;
        localStorage.setItem("petpro_catalog", JSON.stringify(CATALOG_DATA));
      }
    }
  } catch (_) {
    // Fallback to localStorage seamlessly when Python backend is offline
  }
}

// =========================================================
// 4. FRONTEND RENDERING (Breeds, Catalog, Slot Booking)
// =========================================================
function renderBreeds() {
  const breedsGrid = document.getElementById("breedsGrid");
  breedsGrid.innerHTML = BREEDS_DATA.map(
    (b) => `
      <a href="${b.slug}" class="breed-card" style="text-decoration:none; display:block;">
        <div class="breed-icon-circle"><i class="fa-solid ${b.icon}"></i></div>
        <h4>${b.name}</h4>
      </a>
    `
  ).join("");
}

function renderBreedHero() {
  const breedObj = BREEDS_DATA.find((b) => b.name === pageBreed);
  const heroContainer = document.getElementById("breedHeroSection");
  if (!breedObj || !heroContainer) return;

  heroContainer.innerHTML = `
    <div class="container breed-hero-grid">
      <div>
        <span class="banner-pill">BREED GUIDE & MARKETPLACE</span>
        <h1>${breedObj.name} <span>Hub</span></h1>
        <p>${breedObj.bio}</p>
        <div class="breed-traits">
          <div class="trait-box"><span>Origin</span><strong>${breedObj.origin}</strong></div>
          <div class="trait-box"><span>Temperament</span><strong>${breedObj.temperament}</strong></div>
          <div class="trait-box"><span>Lifespan</span><strong>${breedObj.lifespan}</strong></div>
        </div>
      </div>
      <div><img src="${breedObj.image}" alt="${breedObj.name}" class="breed-hero-img" /></div>
    </div>
  `;
}

function renderCatalog() {
  const catalogGrid = document.getElementById("catalogGrid");
  const activeFilterText = document.getElementById("activeFilterText");
  if (!catalogGrid) return;

  const filtered = CATALOG_DATA.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchBreed = !activeBreed || item.breed === activeBreed || item.breed === "ALL";
    const matchSubcat = activeSubcat === "all" || item.subcat === activeSubcat;
    const matchSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchBreed && matchSubcat && matchSearch;
  });

  if (activeFilterText) {
    activeFilterText.textContent = `Showing ${filtered.length} verified listings`;
  }

  catalogGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="item-card">
        <div class="item-img-wrap">
          <img src="${item.image}" alt="${item.title}" />
          <span class="item-tag">${item.subcat || item.category}</span>
        </div>
        <div class="item-body">
          <span class="item-meta"><i class="fa-solid fa-location-dot"></i> ${item.location}</span>
          <h3>${item.title}</h3>
          <div class="item-badge-row">
            ${(item.specs || []).map((s) => `<span class="spec-chip">${s}</span>`).join("")}
          </div>
          <p>${item.description}</p>
          <div class="item-footer">
            <span class="item-price">₹${Number(item.price).toLocaleString("en-IN")}</span>
            ${
              item.category === "services"
                ? `<button class="btn-coral" onclick="openSlotModal(${item.id})">BOOK SLOT</button>`
                : `<button class="btn-coral" onclick="addToCart(${item.id})">${item.category === "adopt" ? "RESERVE PET" : "ADD TO BAG"}</button>`
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function filterSubcategory(subcat, btnEl) {
  activeSubcat = subcat;
  document.querySelectorAll(".subcat-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderCatalog();
}

function resetAllFilters() {
  activeCategory = pageCategory;
  activeBreed = pageBreed;
  activeSubcat = "all";
  searchQuery = "";
  renderCatalog();
}

// =========================================================
// 5. SERVICE SLOT BOOKING + AUTOMATED MOBILE NOTIFICATION
// =========================================================
function openSlotModal(serviceId) {
  const service = CATALOG_DATA.find((i) => i.id === serviceId);
  if (!service) return;

  const slotModal = document.getElementById("slotModal");
  if (!slotModal) {
    // If on a page without slotModal, add directly to cart
    addToCart(serviceId);
    return;
  }

  document.getElementById("slotServiceId").value = service.id;
  document.getElementById("slotServiceTitle").textContent = `Book: ${service.title}`;
  if (currentUser && currentUser.phone) {
    document.getElementById("slotPhone").value = currentUser.phone;
  }
  slotModal.classList.add("open");
}

async function submitOrderOrBooking(payload) {
  let smsConfirmation = `SMS Alert Sent to ${payload.userPhone}: Slot/Order Confirmed!`;

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      smsConfirmation = data.smsMessage;
    }
  } catch (_) {
    // Offline local storage recording
  }

  const newRecord = {
    id: Date.now(),
    order_code: `PP-${Math.floor(100000 + Math.random() * 900000)}`,
    user_name: payload.userName,
    user_email: payload.userEmail,
    user_phone: payload.userPhone,
    items: payload.items,
    total_amount: payload.totalAmount,
    booking_slot: payload.bookingSlot || "",
    sms_status: `Delivered to ${payload.userPhone}`,
    created_at: new Date().toLocaleString()
  };

  ORDERS_DATA.unshift(newRecord);
  localStorage.setItem("petpro_orders", JSON.stringify(ORDERS_DATA));
  showToast(smsConfirmation);
}

// =========================================================
// 6. CART & USER AUTHENTICATION
// =========================================================
function addToCart(itemId) {
  const product = CATALOG_DATA.find((i) => i.id === itemId);
  if (!product) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });

  localStorage.setItem("petpro_cart", JSON.stringify(cart));
  updateCartUI();
  showToast(`Added "${product.title}" to your bag!`);
}

function removeFromCart(itemId) {
  cart = cart.filter((item) => item.id !== itemId);
  localStorage.setItem("petpro_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotalAmount");
  if (!cartCount) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  if (totalEl) totalEl.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

  if (container) {
    container.innerHTML =
      cart.length === 0
        ? `<p style="text-align:center; color:#7c808d; margin-top:40px;">Your Pet Pro bag is empty.</p>`
        : cart
            .map(
              (item) => `
          <div class="cart-item-row">
            <div>
              <strong style="font-size:13.5px; display:block;">${item.title}</strong>
              <span style="font-size:12px; color:#7c808d;">₹${Number(item.price).toLocaleString("en-IN")} × ${item.qty}</span>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#f27144; cursor:pointer;">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        `
            )
            .join("");
  }
}

function updateAuthUI() {
  const authArea = document.getElementById("authArea");
  if (!authArea) return;

  if (currentUser) {
    const adminBadge =
      currentUser.role === "admin"
        ? `<a href="admin.html" style="color:#f27144; text-decoration:none; margin-right:6px;"><i class="fa-solid fa-shield-halved"></i> Admin</a>`
        : "";
    authArea.innerHTML = `
      <div class="user-pill">
        ${adminBadge}
        <i class="fa-solid fa-circle-user" style="color:#f27144; font-size:16px;"></i>
        <span>Hi, ${currentUser.name.split(" ")[0]}</span>
        <button onclick="logoutUser()">Logout</button>
      </div>
    `;
  } else {
    authArea.innerHTML = `
      <a href="admin.html" class="btn-subtle" style="text-decoration:none; margin-right:6px;" title="Superuser Panel"><i class="fa-solid fa-shield-halved"></i></a>
      <button class="btn-coral" id="openAuthBtn">SIGN IN / REGISTER</button>
    `;
    document.getElementById("openAuthBtn").addEventListener("click", () => {
      const modal = document.getElementById("authModal");
      if (modal) modal.classList.add("open");
    });
  }
}

function logoutUser() {
  localStorage.removeItem("petpro_current_user");
  currentUser = null;
  updateAuthUI();
  showToast("Signed out successfully.");
}

// =========================================================
// 7. SUPERUSER ADMIN PANEL CONTROLLER (admin.html)
// =========================================================
function initAdminPage() {
  const gate = document.getElementById("adminLoginGate");
  const main = document.getElementById("adminDashboardMain");
  const logoutBtn = document.getElementById("adminLogoutBtn");

  if (currentUser && currentUser.role === "admin") {
    gate.style.display = "none";
    main.style.display = "block";
    logoutBtn.style.display = "inline-block";
    loadAdminData();
  }

  document.getElementById("adminGateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmailInput").value.trim().toLowerCase();
    const password = document.getElementById("adminPassInput").value;

    let adminUser = USERS_DATA.find((u) => u.email === email && u.password === password && u.role === "admin");

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user.role === "admin") adminUser = data.user;
      }
    } catch (_) {}

    if (!adminUser) {
      document.getElementById("adminGateMsg").textContent = "Invalid Superuser credentials.";
      return;
    }

    currentUser = adminUser;
    localStorage.setItem("petpro_current_user", JSON.stringify(adminUser));
    gate.style.display = "none";
    main.style.display = "block";
    logoutBtn.style.display = "inline-block";
    loadAdminData();
    showToast("Superuser Access Granted!");
  });

  logoutBtn.addEventListener("click", () => {
    logoutUser();
    window.location.reload();
  });

  // Admin Create / Update Catalog Item
  document.getElementById("adminItemForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("editItemId").value;
    const itemPayload = {
      title: document.getElementById("itemTitle").value.trim(),
      category: document.getElementById("itemCategory").value,
      subcat: document.getElementById("itemSubcat").value,
      breed: document.getElementById("itemBreed").value,
      location: document.getElementById("itemLocation").value.trim(),
      price: Number(document.getElementById("itemPrice").value),
      specs: document.getElementById("itemSpecs").value.split(",").map((s) => s.trim()).filter(Boolean),
      image: document.getElementById("itemImage").value.trim(),
      description: document.getElementById("itemDesc").value.trim()
    };

    if (editId) {
      // UPDATE EXISTING ITEM
      try {
        await fetch(`${API_BASE}/admin/catalog/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(itemPayload)
        });
      } catch (_) {}

      const idx = CATALOG_DATA.findIndex((i) => String(i.id) === String(editId));
      if (idx !== -1) CATALOG_DATA[idx] = { ...CATALOG_DATA[idx], ...itemPayload };
      showToast("Listing updated across website!");
    } else {
      // CREATE NEW ITEM
      let newId = Date.now();
      try {
        const res = await fetch(`${API_BASE}/admin/catalog`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(itemPayload)
        });
        if (res.ok) {
          const data = await res.json();
          newId = data.id;
        }
      } catch (_) {}

      CATALOG_DATA.unshift({ id: newId, ...itemPayload });
      showToast("New listing published live!");
    }

    localStorage.setItem("petpro_catalog", JSON.stringify(CATALOG_DATA));
    resetAdminItemForm();
    loadAdminData();
  });

  // Admin Create User Account
  document.getElementById("adminCreateUserForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const userPayload = {
      name: document.getElementById("newUserName").value.trim(),
      email: document.getElementById("newUserEmail").value.trim().toLowerCase(),
      phone: document.getElementById("newUserPhone").value.trim(),
      password: document.getElementById("newUserPass").value,
      role: document.getElementById("newUserRole").value,
      is_blocked: 0
    };

    try {
      await fetch(`${API_BASE}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userPayload)
      });
    } catch (_) {}

    USERS_DATA.unshift({ id: Date.now(), ...userPayload });
    localStorage.setItem("petpro_users", JSON.stringify(USERS_DATA));
    e.target.reset();
    loadAdminData();
    showToast(`Created ${userPayload.role} account for ${userPayload.name}`);
  });
}

async function loadAdminData() {
  try {
    const [catRes, userRes, ordRes] = await Promise.all([
      fetch(`${API_BASE}/catalog`),
      fetch(`${API_BASE}/admin/users`),
      fetch(`${API_BASE}/admin/orders`)
    ]);
    if (catRes.ok) {
      const serverCat = await catRes.json();
      if (serverCat.length) CATALOG_DATA = serverCat;
    }
    if (userRes.ok) USERS_DATA = await userRes.json();
    if (ordRes.ok) ORDERS_DATA = await ordRes.json();
  } catch (_) {}

  // Update KPI Stats
  document.getElementById("statTotalItems").textContent = CATALOG_DATA.length;
  document.getElementById("statTotalUsers").textContent = USERS_DATA.length;
  document.getElementById("statTotalOrders").textContent = ORDERS_DATA.length;
  const rev = ORDERS_DATA.reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
  document.getElementById("statTotalRevenue").textContent = `₹${rev.toLocaleString("en-IN")}`;

  // Render Catalog Table
  document.getElementById("adminCatalogTableBody").innerHTML = CATALOG_DATA.map(
    (item) => `
      <tr>
        <td><strong>${item.title}</strong><br><small style="color:#7c808d;">Breed: ${item.breed}</small></td>
        <td>${item.category.toUpperCase()}</td>
        <td>₹${Number(item.price).toLocaleString("en-IN")}</td>
        <td>
          <button class="action-icon-btn" onclick="editAdminItem(${item.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="action-icon-btn" onclick="deleteAdminItem(${item.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `
  ).join("");

  // Render Orders & Slot Bookings Table
  document.getElementById("adminOrdersTableBody").innerHTML =
    ORDERS_DATA.length === 0
      ? `<tr><td colspan="6" style="text-align:center; padding:24px; color:#7c808d;">No orders or slot bookings recorded yet.</td></tr>`
      : ORDERS_DATA.map(
          (o) => `
      <tr>
        <td><strong>${o.order_code}</strong><br><small>${o.created_at}</small></td>
        <td><strong>${o.user_name}</strong><br><small><i class="fa-solid fa-phone"></i> ${o.user_phone}</small></td>
        <td>
          ${(o.items || []).map((i) => `${i.title} (×${i.qty || 1})`).join(", ")}
          ${o.booking_slot ? `<br><strong style="color:#f27144;">Slot: ${o.booking_slot}</strong>` : ""}
        </td>
        <td><strong>₹${Number(o.total_amount).toLocaleString("en-IN")}</strong></td>
        <td><span class="badge-sms"><i class="fa-solid fa-mobile-screen"></i> ${o.sms_status}</span></td>
        <td><button class="action-icon-btn" onclick="deleteAdminOrder(${o.id})" title="Remove Record"><i class="fa-solid fa-trash"></i></button></td>
      </tr>
    `
        ).join("");

  // Render Users Table
  document.getElementById("adminUsersTableBody").innerHTML = USERS_DATA.map(
    (u) => `
      <tr>
        <td><strong>${u.name}</strong><br><small>${u.email}</small></td>
        <td>${u.phone || "N/A"}</td>
        <td><strong>${u.role.toUpperCase()}</strong></td>
        <td>${u.is_blocked ? `<span class="badge-blocked">Blocked</span>` : `<span class="badge-sms">Active</span>`}</td>
        <td>
          <button class="action-icon-btn" onclick="toggleBlockUser(${u.id})" title="Block/Unblock Login"><i class="fa-solid fa-ban"></i></button>
          <button class="action-icon-btn" onclick="deleteAdminUser(${u.id})" title="Remove User"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `
  ).join("");
}

function switchAdminTab(tabId, btn) {
  document.querySelectorAll(".admin-tab-panel").forEach((p) => (p.style.display = "none"));
  document.querySelectorAll(".subcat-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById(tabId).style.display = "block";
  btn.classList.add("active");
}

function editAdminItem(id) {
  const item = CATALOG_DATA.find((i) => i.id === id);
  if (!item) return;
  document.getElementById("editItemId").value = item.id;
  document.getElementById("itemTitle").value = item.title;
  document.getElementById("itemCategory").value = item.category;
  document.getElementById("itemSubcat").value = item.subcat || "all";
  document.getElementById("itemBreed").value = item.breed || "ALL";
  document.getElementById("itemPrice").value = item.price;
  document.getElementById("itemLocation").value = item.location;
  document.getElementById("itemSpecs").value = (item.specs || []).join(", ");
  document.getElementById("itemImage").value = item.image;
  document.getElementById("itemDesc").value = item.description;

  document.getElementById("itemFormHeading").textContent = "Update Listing";
  document.getElementById("saveItemBtn").textContent = "SAVE CHANGES";
  document.getElementById("cancelEditBtn").style.display = "inline-block";
}

function resetAdminItemForm() {
  document.getElementById("adminItemForm").reset();
  document.getElementById("editItemId").value = "";
  document.getElementById("itemFormHeading").textContent = "Add New Product / Pet / Service";
  document.getElementById("saveItemBtn").textContent = "CREATE LISTING";
  document.getElementById("cancelEditBtn").style.display = "none";
}

async function deleteAdminItem(id) {
  try {
    await fetch(`${API_BASE}/admin/catalog/${id}`, { method: "DELETE" });
  } catch (_) {}
  CATALOG_DATA = CATALOG_DATA.filter((i) => i.id !== id);
  localStorage.setItem("petpro_catalog", JSON.stringify(CATALOG_DATA));
  loadAdminData();
  showToast("Listing deleted.");
}

async function deleteAdminOrder(id) {
  try {
    await fetch(`${API_BASE}/admin/orders/${id}`, { method: "DELETE" });
  } catch (_) {}
  ORDERS_DATA = ORDERS_DATA.filter((o) => o.id !== id);
  localStorage.setItem("petpro_orders", JSON.stringify(ORDERS_DATA));
  loadAdminData();
  showToast("Booking/Order record removed.");
}

async function toggleBlockUser(id) {
  try {
    await fetch(`${API_BASE}/admin/users/${id}/toggle-block`, { method: "POST" });
  } catch (_) {}
  const user = USERS_DATA.find((u) => u.id === id);
  if (user) user.is_blocked = user.is_blocked ? 0 : 1;
  localStorage.setItem("petpro_users", JSON.stringify(USERS_DATA));
  loadAdminData();
  showToast("User login status updated.");
}

async function deleteAdminUser(id) {
  try {
    await fetch(`${API_BASE}/admin/users/${id}`, { method: "DELETE" });
  } catch (_) {}
  USERS_DATA = USERS_DATA.filter((u) => u.id !== id);
  localStorage.setItem("petpro_users", JSON.stringify(USERS_DATA));
  loadAdminData();
  showToast("User removed.");
}

// =========================================================
// 8. SHARED EVENT LISTENERS (Frontend Pages)
// =========================================================
function setupEventListeners() {
  const pageSearch = document.getElementById("pageSearchInput");
  if (pageSearch) {
    pageSearch.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderCatalog();
    });
  }

  const heroSearchForm = document.getElementById("heroSearchForm");
  if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = document.getElementById("searchInput").value.trim();
      renderCatalog();
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
    });
  }

  const dropdownWrapper = document.getElementById("searchCategoryDropdown");
  const trigger = document.getElementById("selectedCategoryLabel");
  if (dropdownWrapper && trigger) {
    trigger.addEventListener("click", () => dropdownWrapper.classList.toggle("open"));
    document.querySelectorAll(".glass-option").forEach((option) => {
      option.addEventListener("click", () => {
        document.querySelectorAll(".glass-option").forEach((o) => o.classList.remove("active"));
        option.classList.add("active");
        trigger.querySelector("span").textContent = option.textContent;
        activeCategory = option.dataset.value;
        dropdownWrapper.classList.remove("open");
      });
    });
  }

  const resetBtn = document.getElementById("resetFilterBtn");
  if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);

  // Slot Booking Form Submit -> Sends Mobile Notification
  const slotModal = document.getElementById("slotModal");
  const slotForm = document.getElementById("slotBookingForm");
  if (slotModal && slotForm) {
    document.getElementById("closeSlotBtn").addEventListener("click", () => slotModal.classList.remove("open"));
    slotForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const serviceId = Number(document.getElementById("slotServiceId").value);
      const service = CATALOG_DATA.find((i) => i.id === serviceId);
      const slotDate = document.getElementById("slotDate").value;
      const slotTime = document.getElementById("slotTime").value;
      const phone = document.getElementById("slotPhone").value.trim();

      await submitOrderOrBooking({
        userName: currentUser ? currentUser.name : "Guest Pet Parent",
        userEmail: currentUser ? currentUser.email : "guest@petpro.in",
        userPhone: phone,
        items: [{ title: service.title, qty: 1, price: service.price }],
        totalAmount: service.price,
        bookingSlot: `${slotDate} at ${slotTime}`
      });

      slotModal.classList.remove("open");
      slotForm.reset();
    });
  }

  // Auth Modal
  const authModal = document.getElementById("authModal");
  if (authModal) {
    document.getElementById("closeAuthBtn").addEventListener("click", () => authModal.classList.remove("open"));
    const tabSignIn = document.getElementById("tabSignIn");
    const tabSignUp = document.getElementById("tabSignUp");
    const signInForm = document.getElementById("signInForm");
    const signUpForm = document.getElementById("signUpForm");

    tabSignIn.addEventListener("click", () => {
      tabSignIn.classList.add("active");
      tabSignUp.classList.remove("active");
      signInForm.classList.add("active");
      signUpForm.classList.remove("active");
    });

    tabSignUp.addEventListener("click", () => {
      tabSignUp.classList.add("active");
      tabSignIn.classList.remove("active");
      signUpForm.classList.add("active");
      signInForm.classList.remove("active");
    });

    signUpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const phoneEl = document.getElementById("regPhone");
      const phone = phoneEl ? phoneEl.value.trim() : "+919876543210";
      const petType = document.getElementById("regPetType").value;
      const password = document.getElementById("regPassword").value;

      const newUser = { id: Date.now(), name, email, phone, petType, password, role: "user", is_blocked: 0 };

      try {
        const res = await fetch(`${API_BASE}/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser)
        });
        if (!res.ok) {
          const err = await res.json();
          document.getElementById("regMsg").textContent = err.message;
          return;
        }
      } catch (_) {}

      USERS_DATA.push(newUser);
      localStorage.setItem("petpro_users", JSON.stringify(USERS_DATA));
      localStorage.setItem("petpro_current_user", JSON.stringify(newUser));
      currentUser = newUser;
      authModal.classList.remove("open");
      updateAuthUI();
      showToast(`Welcome to Pet Pro, ${name}!`);
      signUpForm.reset();
    });

    signInForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;

      let matched = USERS_DATA.find((u) => u.email === email && u.password === password);
      try {
        const res = await fetch(`${API_BASE}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) {
          document.getElementById("loginMsg").textContent = data.message;
          return;
        }
        matched = data.user;
      } catch (_) {}

      if (!matched) {
        document.getElementById("loginMsg").textContent = "Invalid email or password.";
        return;
      }
      if (matched.is_blocked) {
        document.getElementById("loginMsg").textContent = "Account suspended by Superuser.";
        return;
      }

      localStorage.setItem("petpro_current_user", JSON.stringify(matched));
      currentUser = matched;
      authModal.classList.remove("open");
      updateAuthUI();
      showToast(`Welcome back, ${matched.name}!`);
      signInForm.reset();
    });
  }

  // Cart Checkout -> Stores Purchase in Backend & Sends Mobile Confirmation
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartToggleBtn = document.getElementById("cartToggleBtn");
  if (cartToggleBtn && cartDrawer) {
    cartToggleBtn.addEventListener("click", () => {
      cartDrawer.classList.add("open");
      cartBackdrop.classList.add("open");
    });
    const closeCart = () => {
      cartDrawer.classList.remove("open");
      cartBackdrop.classList.remove("open");
    };
    document.getElementById("closeCartBtn").addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);

    document.getElementById("checkoutBtn").addEventListener("click", async () => {
      if (cart.length === 0) return showToast("Your bag is empty!");
      if (!currentUser) {
        closeCart();
        if (authModal) authModal.classList.add("open");
        showToast("Please sign in to complete your order.");
        return;
      }

      const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      await submitOrderOrBooking({
        userName: currentUser.name,
        userEmail: currentUser.email,
        userPhone: currentUser.phone || "+919876543210",
        items: cart,
        totalAmount,
        bookingSlot: ""
      });

      cart = [];
      localStorage.setItem("petpro_cart", JSON.stringify(cart));
      updateCartUI();
      closeCart();
    });
  }
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3600);
}