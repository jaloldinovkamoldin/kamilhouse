
document.addEventListener("DOMContentLoaded", () => {
  const properties = [
    {
      id: 1, title: "Zamonaviy 3 xonali kvartira", city: "Toshkent",
      address: "Yunusobod tumani", type: "Kvartira", price: 85000,
      rooms: 3, area: 105, floor: "5/9", badge: "TOP TAKLIF",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
      description: "Yorug‘, keng va zamonaviy ta’mirlangan kvartira. Oilaviy yashash uchun qulay reja, shinam xonalar va zamonaviy oshxona."
    },
    {
      id: 2, title: "Keng hovli, oilaviy uy", city: "Andijon",
      address: "Andijon shahri", type: "Hovli", price: 72000,
      rooms: 5, area: 240, floor: "1 qavat", badge: "YANGI",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
      description: "Keng hovli, bir nechta yotoqxona va mehmonxona. Oila bilan yashash uchun mo‘ljallangan shinam uy."
    },
    {
      id: 3, title: "Premium zamonaviy kvartira", city: "Toshkent",
      address: "Mirzo Ulug‘bek tumani", type: "Kvartira", price: 115000,
      rooms: 4, area: 130, floor: "8/12", badge: "PREMIUM",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
      description: "Premium interyer, keng derazalar va zamonaviy dizayn. Qulay yashash uchun barcha asosiy sharoitlar mavjud."
    },
    {
      id: 4, title: "Shinam yangi xonadon", city: "Farg‘ona",
      address: "Farg‘ona shahri", type: "Yangi uy", price: 58000,
      rooms: 2, area: 78, floor: "3/7", badge: "YANGI",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
      description: "Yangi qurilgan turar joy majmuasidagi shinam kvartira. Yosh oila uchun yaxshi tanlov."
    },
    {
      id: 5, title: "Hashamatli katta villa", city: "Samarqand",
      address: "Samarqand shahri", type: "Villa", price: 195000,
      rooms: 6, area: 320, floor: "2 qavat", badge: "PREMIUM",
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85",
      description: "Keng maydonli villa, zamonaviy arxitektura va qulay xonalar. Katta oila uchun mo‘ljallangan."
    },
    {
      id: 6, title: "2 xonali qulay kvartira", city: "Namangan",
      address: "Namangan shahri", type: "Kvartira", price: 47000,
      rooms: 2, area: 65, floor: "4/5", badge: "HAMYONBOP",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
      description: "Qulay joylashuvdagi ikki xonali kvartira. Kundalik hayot uchun kerakli sharoitlarga ega."
    },
    {
      id: 7, title: "Bog‘li zamonaviy hovli", city: "Andijon",
      address: "Andijon tumani", type: "Hovli", price: 92000,
      rooms: 5, area: 280, floor: "2 qavat", badge: "TOP TAKLIF",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
      description: "Yashil hudud, bog‘ va katta hovliga ega oilaviy uy. Dam olish uchun ham qulay."
    },
    {
      id: 8, title: "Yangi qurilgan kvartira", city: "Buxoro",
      address: "Buxoro shahri", type: "Yangi uy", price: 68000,
      rooms: 3, area: 92, floor: "6/9", badge: "YANGI",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
      description: "Yangi turar joy majmuasidagi uch xonali kvartira. Zamonaviy rejalashtirish va qulay muhit."
    },
    {
      id: 9, title: "Shinam oilaviy uy", city: "Farg‘ona",
      address: "Marg‘ilon shahri", type: "Hovli", price: 63000,
      rooms: 4, area: 190, floor: "1 qavat", badge: "HAMYONBOP",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85",
      description: "Oilaviy yashashga mos to‘rt xonali uy. Hovlisi va qulay xonalar mavjud."
    },
    {
      id: 10, title: "Keng va yorug‘ kvartira", city: "Toshkent",
      address: "Chilonzor tumani", type: "Kvartira", price: 79000,
      rooms: 3, area: 98, floor: "7/9", badge: "TOP TAKLIF",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
      description: "Yorug‘ xonalar, keng mehmonxona va qulay joylashuvga ega kvartira."
    },
    {
      id: 11, title: "Zamonaviy kichik villa", city: "Samarqand",
      address: "Samarqand tumani", type: "Villa", price: 145000,
      rooms: 5, area: 260, floor: "2 qavat", badge: "PREMIUM",
      image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=900&q=85",
      description: "Zamonaviy ko‘rinishdagi villa. Katta mehmonxona va keng yotoqxonalar bilan."
    },
    {
      id: 12, title: "Yangi 1 xonali kvartira", city: "Namangan",
      address: "Namangan shahri", type: "Yangi uy", price: 39000,
      rooms: 1, area: 48, floor: "2/6", badge: "HAMYONBOP",
      image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=85",
      description: "Ixcham va zamonaviy bir xonali kvartira. Yolg‘iz yashovchi yoki yosh juftlik uchun qulay."
    }
  ];

  const grid = document.getElementById("propertyGrid");
  const locationFilter = document.getElementById("locationFilter");
  const typeFilter = document.getElementById("typeFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortSelect = document.getElementById("sortSelect");
  const searchButton = document.getElementById("searchButton");
  const resultCount = document.getElementById("resultCount");
  const emptyMessage = document.getElementById("emptyMessage");
  const favoriteCount = document.getElementById("favoriteCount");
  const showFavoritesButton = document.getElementById("showFavorites");
  const showAllButton = document.getElementById("showAll");
  const detailModal = document.getElementById("detailModal");
  const requestModal = document.getElementById("requestModal");
  const sellModal = document.getElementById("sellModal");
  const toast = document.getElementById("toast");

  let favorites = JSON.parse(localStorage.getItem("orzu-favorites") || "[]");
  let favoritesOnly = false;
  let activeProperties = [...properties];

  function formatPrice(price) {
    return "$" + price.toLocaleString("en-US");
  }

  function saveFavorites() {
    localStorage.setItem("orzu-favorites", JSON.stringify(favorites));
    favoriteCount.textContent = favorites.length;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function renderProperties(items) {
    activeProperties = items;

    grid.innerHTML = items.map((home) => `
      <article class="property-card">
        <div class="property-image-wrap">
          <img src="${home.image}" alt="${home.title}" loading="lazy">
          <span class="property-badge">${home.badge}</span>
          <button class="favorite-btn ${favorites.includes(home.id) ? "active" : ""}"
            data-favorite="${home.id}" aria-label="Sevimlilarga qo‘shish">
            ${favorites.includes(home.id) ? "♥" : "♡"}
          </button>
        </div>
        <div class="property-info">
          <div class="property-price">${formatPrice(home.price)}</div>
          <h3 class="property-title">${home.title}</h3>
          <p class="property-location">⌖ ${home.city}, ${home.address}</p>
          <div class="property-specs">
            <span>▣ ${home.rooms} xona</span>
            <span>▱ ${home.area} m²</span>
            <span>⌂ ${home.floor}</span>
          </div>
          <div class="property-actions">
            <button class="detail-btn" data-detail="${home.id}">Batafsil ko‘rish →</button>
            <span class="property-date">E'lon #${home.id}</span>
          </div>
        </div>
      </article>
    `).join("");

    resultCount.textContent = `${items.length} ta uy topildi`;
    emptyMessage.hidden = items.length !== 0;

    // Rasm yuklanmasa, chiroyli zaxira fon
    grid.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        img.style.display = "none";
        img.parentElement.style.background =
          "linear-gradient(135deg,#dcefe2,#a8cbb4)";
        const fallback = document.createElement("div");
        fallback.textContent = "ORZU HOUSE";
        fallback.style.cssText =
          "height:100%;min-height:220px;display:grid;place-items:center;" +
          "color:#176b4b;font-weight:800;font-size:20px;";
        img.parentElement.insertBefore(fallback, img);
      }, { once: true });
    });
  }

  function applyFilters() {
    const city = locationFilter.value;
    const type = typeFilter.value;
    const maxPrice = Number(priceFilter.value) || Infinity;

    let result = properties.filter((home) => {
      return (!city || home.city === city) &&
        (!type || home.type === type) &&
        home.price <= maxPrice;
    });

    if (favoritesOnly) {
      result = result.filter((home) => favorites.includes(home.id));
    }

    if (sortSelect.value === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortSelect.value === "new") {
      result.sort((a, b) => b.id - a.id);
    }

    renderProperties(result);
  }

  searchButton.addEventListener("click", () => {
    favoritesOnly = false;
    showFavoritesButton.classList.remove("selected");
    applyFilters();
    document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
  });

  [locationFilter, typeFilter, priceFilter, sortSelect].forEach((control) => {
    control.addEventListener("change", applyFilters);
  });

  showAllButton.addEventListener("click", () => {
    favoritesOnly = false;
    locationFilter.value = "";
    typeFilter.value = "";
    priceFilter.value = "";
    sortSelect.value = "default";
    showFavoritesButton.classList.remove("selected");
    applyFilters();
  });

  showFavoritesButton.addEventListener("click", () => {
    favoritesOnly = !favoritesOnly;
    showFavoritesButton.classList.toggle("selected", favoritesOnly);
    applyFilters();
    document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
  });

  // Sevimlilar tugmasi va batafsil oynasi
  grid.addEventListener("click", (event) => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const detailButton = event.target.closest("[data-detail]");

    if (favoriteButton) {
      const id = Number(favoriteButton.dataset.favorite);

      if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
        showToast("Sevimlilardan olib tashlandi");
      } else {
        favorites.push(id);
        showToast("Sevimlilarga qo‘shildi ♥");
      }

      saveFavorites();
      applyFilters();
    }

    if (detailButton) {
      const home = properties.find(
        (item) => item.id === Number(detailButton.dataset.detail)
      );
      if (home) openDetails(home);
    }
  });

  // Uy haqida batafsil
  function openDetails(home) {
    document.getElementById("detailContent").innerHTML = `
      <img class="detail-image" src="${home.image}" alt="${home.title}">
      <span class="eyebrow">${home.type.toUpperCase()} • ${home.city.toUpperCase()}</span>
      <h2>${home.title}</h2>
      <div class="detail-price">${formatPrice(home.price)}</div>
      <p class="property-location">⌖ ${home.city}, ${home.address}</p>
      <div class="detail-meta">
        <span>▣ ${home.rooms} xona</span>
        <span>▱ ${home.area} m²</span>
        <span>⌂ ${home.floor}</span>
        <span>${home.type}</span>
      </div>
      <p class="detail-description">${home.description}</p>
      <button class="btn" id="detailRequestButton">Uy ko‘rish uchun ariza →</button>
    `;

    const detailImage = document.querySelector(".detail-image");
    detailImage.addEventListener("error", () => {
      detailImage.style.display = "none";
    }, { once: true });

    openModal(detailModal);

    document.getElementById("detailRequestButton").addEventListener("click", () => {
      closeModal(detailModal);
      document.getElementById("requestProperty").value =
        `${home.title} — ${home.city} — ${formatPrice(home.price)}`;
      openModal(requestModal);
    });
  }

  // Modal oynalarni boshqarish
  function openModal(modal) {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal.open")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => {
      const modal = document.getElementById(button.dataset.close);
      if (modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach(closeModal);
    }
  });

  // Uy sotish tugmalari
  document.getElementById("openSell").addEventListener("click", () => {
    openModal(sellModal);
  });

  document.getElementById("heroSell").addEventListener("click", () => {
    openModal(sellModal);
  });

  // Uy ko‘rish arizasi
  document.getElementById("requestForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    const requests = JSON.parse(localStorage.getItem("orzu-requests") || "[]");

    requests.push({
      ...data,
      createdAt: new Date().toISOString()
    });

    localStorage.setItem("orzu-requests", JSON.stringify(requests));
    form.reset();
    closeModal(requestModal);
    showToast("Arizangiz saqlandi. Rahmat!");
  });

  // Uy sotish murojaati
  document.getElementById("sellForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    const requests = JSON.parse(localStorage.getItem("orzu-sell-requests") || "[]");

    requests.push({
      ...data,
      createdAt: new Date().toISOString()
    });

    localStorage.setItem("orzu-sell-requests", JSON.stringify(requests));
    form.reset();
    closeModal(sellModal);
    showToast("Murojaatingiz saqlandi. Rahmat!");
  });

  // Xarita yonidagi shahar tugmalari
  document.querySelectorAll(".city-button").forEach((button) => {
    button.addEventListener("click", () => {
      locationFilter.value = button.dataset.city;
      typeFilter.value = "";
      priceFilter.value = "";
      favoritesOnly = false;
      showFavoritesButton.classList.remove("selected");
      applyFilters();
      document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Tun va kun rejimi
  const themeToggle = document.getElementById("themeToggle");
  if (localStorage.getItem("orzu-theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    themeToggle.textContent = dark ? "☀" : "☾";
    localStorage.setItem("orzu-theme", dark ? "dark" : "light");
  });

  // Mobil menyu
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });

  saveFavorites();
  renderProperties(properties);
});
