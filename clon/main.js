const RESTAURANTS = [
    {
        id: "avila-burger-lab",
        name: "Ávila Burger Lab",
        category: "Hamburguesas",
        rating: 4.8,
        time: "20-30 min",
        deliveryFee: 0,
        promo: "Envío gratis",
        emoji: "🍔",
        bg: "#fee2e2",
        zone: "Chacao",
        menu: [
            { id: "ab-1", name: "Doble Smash Ávila", desc: "Doble carne madurada, queso cheddar, pepinillos y salsa de la casa.", price: 8.5 },
            { id: "ab-2", name: "Crispy Chicken Bacon", desc: "Pechuga crujiente, tocineta ahumada, coleslaw y pan brioche.", price: 7.9 },
            { id: "ab-3", name: "Papas Rústicas Trufadas", desc: "Porción mediana con parmesano rallado y perejil fresco.", price: 3.5 }
        ]
    },
    {
        id: "forno-candelaria",
        name: "Forno La Candelaria",
        category: "Pizza",
        rating: 4.7,
        time: "25-35 min",
        deliveryFee: 1.5,
        promo: "20% en familiares",
        emoji: "🍕",
        bg: "#ffedd5",
        zone: "La Candelaria",
        menu: [
            { id: "fc-1", name: "Pizza Margarita Napolitana", desc: "Salsa de tomate San Marzano, mozzarella fior di latte y albahaca.", price: 10.0 },
            { id: "fc-2", name: "Pizza Pepperoni & Miel Picante", desc: "Rodajas de pepperoni artesanal, mozzarella y toque de miel.", price: 12.5 },
            { id: "fc-3", name: "Focaccia de Romero", desc: "Masa madre horneada con aceite de oliva extra virgen y sal marina.", price: 4.0 }
        ]
    },
    {
        id: "sakura-roll-ccs",
        name: "Sakura Roll Caracas",
        category: "Sushi",
        rating: 4.9,
        time: "30-40 min",
        deliveryFee: 0,
        promo: "Envío gratis",
        emoji: "🍣",
        bg: "#dbeafe",
        zone: "Altamira",
        menu: [
            { id: "sr-1", name: "Dinamita Crunch Roll (10 pzas)", desc: "Cangrejo, aguacate, queso crema y topping de ensalada dinamita.", price: 9.8 },
            { id: "sr-2", name: "Salmón Acevichado (10 pzas)", desc: "Langostino empanizado cubierto de salmón fresco y salsa acevichada.", price: 11.5 },
            { id: "sr-3", name: "Gyozas de Cerdo (6 pzas)", desc: "Empanadillas japonesas selladas a la plancha con salsa ponzu.", price: 5.5 }
        ]
    },
    {
        id: "arepera-el-sabor",
        name: "Arepera El Sabor Criollo",
        category: "Criolla",
        rating: 4.6,
        time: "15-25 min",
        deliveryFee: 0,
        promo: "Combo desayuno",
        emoji: "🫓",
        bg: "#fef3c7",
        zone: "La Candelaria",
        menu: [
            { id: "as-1", name: "Arepa Reina Pepiada Especial", desc: "Pollo mechado con aguacate cremoso y toque de queso amarillo.", price: 4.5 },
            { id: "as-2", name: "Arepa Pabellón Full", desc: "Carne mechada, caraotas negras, tajadas dulces y queso blanco rallado.", price: 5.2 },
            { id: "as-3", name: "Papelón con Limón (500 ml)", desc: "Bebida tradicional bien fría recién exprimida.", price: 2.0 }
        ]
    },
    {
        id: "dulce-cacao-studio",
        name: "Dulce Cacao Studio",
        category: "Postres",
        rating: 4.9,
        time: "20-30 min",
        deliveryFee: 1.0,
        promo: "Top valorado",
        emoji: "🧁",
        bg: "#fce7f3",
        zone: "Las Mercedes",
        menu: [
            { id: "dc-1", name: "Torta Tres Leches Clásica", desc: "Bizcocho húmedo bañado en tres leches con merengue flameado.", price: 4.8 },
            { id: "dc-2", name: "Brownie Cacao 70% con Helado", desc: "Brownie tibio de chocolate venezolano y bola de mantecado.", price: 5.5 },
            { id: "dc-3", name: "Cold Brew Vainilla", desc: "Café de especialidad infusionado en frío durante 16 horas.", price: 3.2 }
        ]
    },
    {
        id: "taco-urbano-ve",
        name: "Taco Urbano",
        category: "Mexicana",
        rating: 4.4,
        time: "25-35 min",
        deliveryFee: 1.5,
        promo: "3x2 en tacos",
        emoji: "🌮",
        bg: "#dcfce7",
        zone: "Chacao",
        menu: [
            { id: "tu-1", name: "Trío de Tacos al Pastor", desc: "Tortilla de maíz, cerdo adobado, piña asada, cilantro y cebolla.", price: 7.5 },
            { id: "tu-2", name: "Burrito Norteño de Res", desc: "Frijoles refritos, arroz, carne asada, guacamole y pico de gallo.", price: 8.9 },
            { id: "tu-3", name: "Nachos Supremos", desc: "Totopos crujientes con queso fundido, jalapeños y crema agria.", price: 6.0 }
        ]
    }
];

const CART_KEY = "deligo_cart_v1";
const ZONE_KEY = "deligo_zone_v1";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = getCart().reduce((acc, item) => acc + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
        el.textContent = String(count);
    });
}

function initZoneSelector() {
    const select = document.getElementById("zone-select");
    if (!select) return;
    const savedZone = localStorage.getItem(ZONE_KEY);
    if (savedZone) select.value = savedZone;
    select.addEventListener("change", () => {
        localStorage.setItem(ZONE_KEY, select.value);
    });
}

function renderRestaurantCard(store) {
    const feeText =
        store.deliveryFee === 0
            ? '<span class="delivery-free">Envío gratis</span>'
            : `<span>Envío $${store.deliveryFee.toFixed(2)}</span>`;

    return `
    <article class="restaurant-card">
      <a href="menu.html?id=${encodeURIComponent(store.id)}" aria-label="Ver menú de ${store.name}">
        <div class="card-banner" style="background:${store.bg}">
          <span class="badge-promo">${store.promo}</span>
          <span aria-hidden="true">${store.emoji}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${store.name}</h3>
            <span class="rating-pill">★ ${store.rating.toFixed(1)}</span>
          </div>
          <p class="card-meta">${store.category} · ${store.zone}</p>
          <div class="card-footer">
            <span>⏱ ${store.time}</span>
            ${feeText}
          </div>
        </div>
      </a>
    </article>
  `;
}

function initHomePage() {
    const featuredContainer = document.getElementById("featured-restaurants");
    if (!featuredContainer) return;

    featuredContainer.innerHTML = RESTAURANTS.slice(0, 4).map(renderRestaurantCard).join("");

    const searchForm = document.getElementById("hero-search-form");
    const searchInput = document.getElementById("hero-search-input");
    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const q = searchInput.value.trim();
            window.location.href = `restaurantes.html${q ? `?q=${encodeURIComponent(q)}` : ""}`;
        });
    }
}

function initRestaurantsPage() {
    const grid = document.getElementById("all-restaurants-grid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("cat") || "Todas";
    let onlyFreeDelivery = false;
    let searchQuery = params.get("q") || "";

    const searchInput = document.getElementById("filter-search-input");
    const countLabel = document.getElementById("results-count");
    const chips = document.querySelectorAll("[data-category]");
    const freeBtn = document.getElementById("filter-free-btn");

    if (searchInput) searchInput.value = searchQuery;

    function applyFilters() {
        const filtered = RESTAURANTS.filter((store) => {
            const matchCat = activeCategory === "Todas" || store.category === activeCategory;
            const matchFree = !onlyFreeDelivery || store.deliveryFee === 0;
            const q = searchQuery.toLowerCase();
            const matchText =
                !q ||
                store.name.toLowerCase().includes(q) ||
                store.category.toLowerCase().includes(q) ||
                store.zone.toLowerCase().includes(q);
            return matchCat && matchFree && matchText;
        });

        if (countLabel) {
            countLabel.textContent = `${filtered.length} restaurante${filtered.length === 1 ? "" : "s"} disponible${filtered.length === 1 ? "" : "s"}`;
        }

        grid.innerHTML = filtered.length
            ? filtered.map(renderRestaurantCard).join("")
            : `<p class="card-meta">No encontramos locales con esos filtros. Prueba con otra categoría o búsqueda.</p>`;
    }

    chips.forEach((chip) => {
        if (chip.dataset.category === activeCategory) chip.classList.add("active");
        chip.addEventListener("click", () => {
            chips.forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            activeCategory = chip.dataset.category;
            applyFilters();
        });
    });

    if (freeBtn) {
        freeBtn.addEventListener("click", () => {
            onlyFreeDelivery = !onlyFreeDelivery;
            freeBtn.classList.toggle("active", onlyFreeDelivery);
            applyFilters();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value.trim();
            applyFilters();
        });
    }

    applyFilters();
}

function initMenuPage() {
    const storeHeader = document.getElementById("store-header");
    const menuList = document.getElementById("menu-items-list");
    if (!storeHeader || !menuList) return;

    const params = new URLSearchParams(window.location.search);
    const storeId = params.get("id");
    const store = RESTAURANTS.find((r) => r.id === storeId);
    if (!store) {
        storeHeader.style.display = "none";
        return;
    }

    document.title = `${store.name} — DeliGo`;

    storeHeader.innerHTML = `
    <div class="store-avatar" style="background:${store.bg}" aria-hidden="true">${store.emoji}</div>
    <div>
      <h1>${store.name}</h1>
      <p class="card-meta">${store.category} · ${store.zone} · ★ ${store.rating.toFixed(1)} · ⏱ ${store.time}</p>
      <p class="card-meta">${store.deliveryFee === 0 ? "Envío gratis en esta zona" : `Costo de envío: $${store.deliveryFee.toFixed(2)}`}</p>
    </div>
  `;

    menuList.innerHTML = store.menu
        .map(
            (dish) => `
      <article class="dish-card">
        <div class="dish-info">
          <h3>${dish.name}</h3>
          <p>${dish.desc}</p>
          <span class="dish-price">$${dish.price.toFixed(2)}</span>
        </div>
        <button type="button" class="btn-primary" data-add-dish="${dish.id}">+ Agregar</button>
      </article>
    `
        )
        .join("");

    function renderCart() {
        const itemsBox = document.getElementById("cart-items-box");
        const subtotalEl = document.getElementById("cart-subtotal");
        const deliveryEl = document.getElementById("cart-delivery");
        const totalEl = document.getElementById("cart-total");
        const cart = getCart();

        if (!cart.length) {
            itemsBox.innerHTML = `<p class="card-meta">Tu carrito está vacío. Agrega platos del menú.</p>`;
            subtotalEl.textContent = "$0.00";
            deliveryEl.textContent = "$0.00";
            totalEl.textContent = "$0.00";
            return;
        }

        itemsBox.innerHTML = cart
            .map(
                (item) => `
        <div class="cart-item-row">
          <div>
            <strong>${item.name}</strong>
            <div class="card-meta">$${(item.price * item.qty).toFixed(2)}</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Quitar uno">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Agregar uno">+</button>
          </div>
        </div>
      `
            )
            .join("");

        const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const shipping = store.deliveryFee;
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        deliveryEl.textContent = shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`;
        totalEl.textContent = `$${(subtotal + shipping).toFixed(2)}`;
    }

    menuList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-add-dish]");
        if (!btn) return;
        const dish = store.menu.find((d) => d.id === btn.dataset.addDish);
        if (!dish) return;
        const cart = getCart();
        const existing = cart.find((i) => i.id === dish.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
        }
        saveCart(cart);
        renderCart();
    });

    const cartPanel = document.getElementById("cart-items-box");
    if (cartPanel) {
        cartPanel.addEventListener("click", (e) => {
            const inc = e.target.closest("[data-inc]");
            const dec = e.target.closest("[data-dec]");
            const cart = getCart();

            if (inc) {
                const item = cart.find((i) => i.id === inc.dataset.inc);
                if (item) item.qty += 1;
            } else if (dec) {
                const idx = cart.findIndex((i) => i.id === dec.dataset.dec);
                if (idx !== -1) {
                    cart[idx].qty -= 1;
                    if (cart[idx].qty <= 0) cart.splice(idx, 1);
                }
            }
            saveCart(cart);
            renderCart();
        });
    }

    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            saveCart([]);
            renderCart();
        });
    }

    renderCart();
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    initZoneSelector();
    initHomePage();
    initRestaurantsPage();
    initMenuPage();
});