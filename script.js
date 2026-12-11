(function () {
  "use strict";

  const D = window.DOKI;
  const S = D.store;

  // Aturan tampilan daftar: awal 4 baris, tiap klik "Tampilkan lebih lengkap" menambah 9 baris
  const ROWS_FIRST = 4;
  const ROWS_STEP = 9;

  // ===========================
  // HELPER
  // ===========================
  const $ = (id) => document.getElementById(id);
  const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");
  const rupiahK = (n) => "Rp " + (n / 1000).toLocaleString("id-ID") + "rb";
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = (text) => `https://wa.me/${S.wa}?text=${encodeURIComponent(text)}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.mapQuery)}`;
  const roomById = (id) => D.rooms.find((r) => r.id === id);
  const initials = (name) =>
    String(name || "?").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const zoneColor = (room) => {
    if (room.id === "vvip") return "var(--yellow)";
    if (room.zona.startsWith("VIP")) return "var(--pink)";
    if (room.konsol.includes("Switch")) return "#22c55e";
    if (room.zona.includes("Online")) return "var(--primary)";
    return "var(--accent)";
  };
  // Jumlah kolom grid kartu game, sesuai breakpoint di CSS
  const gridCols = () => (window.innerWidth > 1000 ? 3 : window.innerWidth > 600 ? 2 : 1);

  function applyTheme() {
    const r = document.documentElement.style;
    const t = D.theme || {};
    if (t.primary) r.setProperty("--primary", t.primary);
    if (t.accent) r.setProperty("--accent", t.accent);
    if (t.pink) r.setProperty("--pink", t.pink);
    if (t.yellow) r.setProperty("--yellow", t.yellow);
  }

  function renderSEO() {
    document.title = D.seo.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", D.seo.description);
    const ld = {
      "@context": "https://schema.org",
      "@type": "EntertainmentBusiness",
      name: S.name,
      description: D.seo.description,
      telephone: "+" + S.wa,
      email: S.email,
      address: { "@type": "PostalAddress", streetAddress: S.address, addressLocality: "Semarang", addressCountry: "ID" },
      openingHours: "Mo-Su 10:00-24:00",
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "225" },
      sameAs: [S.instagram, S.tiktok, S.youtube]
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  }

  function renderBrand() {
    $("brandLogo").innerHTML = `<img src="${esc(S.logo)}" alt="Logo ${esc(S.name)}"><span>${esc(S.name)}</span>`;
    $("navBooking").href = S.bookingUrl;
  }

  // ===========================
  // HERO
  // ===========================
  function renderHero() {
    $("heroEyebrow").textContent = D.hero.eyebrow;
    $("heroTitle").textContent = D.hero.title;
    $("heroLead").textContent = D.hero.lead;
    const p = $("heroPrimary");
    p.textContent = D.hero.primaryCta;
    p.href = S.bookingUrl;
    $("heroSecondary").textContent = D.hero.secondaryCta;
    $("stats").innerHTML = D.stats
      .map((s) => `<li><strong>${esc(s.text)}</strong><span>${esc(s.label)}</span></li>`)
      .join("");
  }

  // ===========================
  // PROMO
  // ===========================
  function renderPromo() {
    $("promoGrid").innerHTML = D.promos
      .map(
        (p) => `
      <article class="promo-card reveal${p.image ? "" : " no-media"}">
        ${p.image ? `<div class="promo-media"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></div>` : ""}
        <div class="promo-body">
          <span class="tag">${esc(p.tag)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  // ===========================
  // RUANGAN
  // ===========================
  function renderRooms() {
    $("roomGrid").innerHTML = D.rooms
      .map((r) => {
        const msg = `Halo Doki Play, saya mau tanya ketersediaan ${r.nama}.`;
        return `
      <article class="room-card reveal" style="--c:${zoneColor(r)}">
        <div class="room-top">
          <h3>${esc(r.nama)}</h3>
          <span class="konsol">${esc(r.konsol)}</span>
        </div>
        <p class="zona">${esc(r.zona)}</p>
        <ul class="fasil">${r.fasilitas.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="prices">
          <div class="price-chip"><span>1 jam</span><strong>${rupiahK(r.harga[1])}</strong></div>
          <div class="price-chip"><span>3 jam</span><strong>${rupiahK(r.harga[3])}</strong></div>
          <div class="price-chip"><span>5 jam</span><strong>${rupiahK(r.harga[5])}</strong></div>
        </div>
        <div class="room-actions">
          <button class="btn btn-ghost" data-room-games="${esc(r.id)}">Lihat game</button>
          <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(msg)}">Tanya WA</a>
        </div>
        <button class="btn btn-ghost btn-block" data-room-detail="${esc(r.id)}">Detail ruangan</button>
      </article>`;
      })
      .join("");
  }

  // ===========================
  // INDEKS GAME: nama -> kategori & ruangan
  // ===========================
  let GAMES = [];

  function listsForRoom(room) {
    const L = D.gameLists;
    if (room.lists === "SWITCH") {
      return { "Party Games": L.SWITCH["Party Games"], "2 Players": L.SWITCH["2 Players"], "Single Player": L.SWITCH["Single Player"] };
    }
    if (room.lists === "VVIP") {
      return {
        "Single Player": [...L.E["Single Player"], ...L.SWITCH["Single Player"]],
        "Multiplayer": L.E["Multiplayer"],
        "Party Games": L.SWITCH["Party Games"],
        "2 Players": L.SWITCH["2 Players"]
      };
    }
    return L[room.lists];
  }

  function buildIndex() {
    const map = new Map();
    D.rooms.forEach((room) => {
      Object.entries(listsForRoom(room)).forEach(([cat, names]) => {
        names.forEach((name) => {
          if (!map.has(name)) map.set(name, { name, cats: new Set(), rooms: new Map() });
          const e = map.get(name);
          e.cats.add(cat);
          if (!e.rooms.has(room.id)) e.rooms.set(room.id, new Set());
          e.rooms.get(room.id).add(cat);
        });
      });
    });
    GAMES = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "id"));
  }

  function renderRoomFilter() {
    $("roomFilter").insertAdjacentHTML(
      "beforeend",
      D.rooms.map((r) => `<option value="${esc(r.id)}">${esc(r.nama)} · ${esc(r.konsol)}</option>`).join("")
    );
  }

  // Cover game: gambar bila ada di D.covers, kalau tidak kartu warna dari CSS
  const CAT_COLOR = { "Single Player": "#38bdf8", "Multiplayer": "#7c3aed", "Party Games": "#22c55e", "2 Players": "#facc15" };
  function gameCover(g) {
    const src = (D.covers || {})[g.name];
    if (src) return `<div class="game-cover"><img src="${esc(src)}" alt="Cover ${esc(g.name)}" loading="lazy"></div>`;
    const firstCat = [...g.cats][0];
    const ini = g.name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
    return `<div class="game-cover game-tile" style="--gc:${CAT_COLOR[firstCat] || "#7c3aed"}"><span>${esc(ini || "G")}</span></div>`;
  }

  // Hasil pencarian: 4 baris awal (4 x jumlah kolom), +9 baris tiap klik
  let gridShown = 0;
  let gridList = [];

  function renderGames(resetShown = true) {
    const q = $("gameSearch").value.trim().toLowerCase();
    const room = $("roomFilter").value;
    const cat = $("catFilter").value;

    gridList = GAMES.filter(
      (g) =>
        (q === "" || g.name.toLowerCase().includes(q)) &&
        (room === "" || g.rooms.has(room)) &&
        (cat === "" || g.cats.has(cat))
    );

    if (resetShown) gridShown = ROWS_FIRST * gridCols();
    paintGrid();
    renderRoomGames(room);
  }

  function gameCard(g) {
    const roomChips = [...g.rooms.keys()]
      .map((rid) => roomById(rid))
      .map((r) => `<button class="room-chip" data-room-detail="${esc(r.id)}">${esc(r.nama)}<small>${rupiahK(r.harga[1])}/jam</small></button>`)
      .join("");
    return `
      <article class="game-card">
        ${gameCover(g)}
        <h3 class="game-title">${esc(g.name)}</h3>
        <span class="game-cat">${esc([...g.cats].join(" · "))}</span>
        <div class="room-chips">${roomChips}</div>
      </article>`;
  }

  function paintGrid() {
    const visible = gridList.slice(0, gridShown);
    $("gameGrid").innerHTML = visible.map(gameCard).join("");
    $("gameCount").textContent = `Menampilkan ${visible.length} dari ${gridList.length} game (${GAMES.length} game total)`;
    $("gameEmpty").hidden = gridList.length > 0;

    const remaining = gridList.length - visible.length;
    const wrap = $("gameMoreWrap");
    if (remaining > 0) {
      wrap.hidden = false;
      wrap.innerHTML = `<button class="btn btn-ghost more-btn" id="gameMore">Tampilkan lebih lengkap</button>`;
    } else {
      wrap.hidden = true;
      wrap.innerHTML = "";
    }
  }

  // Daftar game per ruangan: per kategori, 4 baris awal, +9 baris tiap klik
  const colShown = new Map();

  function gameColHtml(roomId, cat, names) {
    const key = roomId + "|" + cat;
    const shown = colShown.get(key) ?? ROWS_FIRST;
    const visible = names.slice(0, shown);
    const remaining = names.length - visible.length;
    return `
      <div class="game-col" data-key="${esc(key)}">
        <h4>${esc(cat)} <span>${names.length} game</span></h4>
        <ul>${visible.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        ${remaining > 0 ? `<button class="more-btn" data-more-col="${esc(key)}">Tampilkan lebih lengkap</button>` : ""}
      </div>`;
  }

  function renderRoomGames(roomId) {
    const box = $("roomGames");
    if (!roomId) {
      box.innerHTML = "";
      return;
    }
    const room = roomById(roomId);
    const cols = Object.entries(listsForRoom(room))
      .map(([cat, names]) => gameColHtml(room.id, cat, names))
      .join("");
    box.innerHTML = `
      <div class="room-games-head">
        <div>
          <h3>${esc(room.nama)} · ${esc(room.konsol)}</h3>
          <p class="muted">${esc(room.zona)} · mulai ${rupiah(room.harga[1])} per jam</p>
        </div>
        <div class="room-games-actions">
          <a class="btn btn-brand btn-sm" target="_blank" rel="noopener" href="${S.bookingUrl}">Booking online</a>
          <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(`Halo Doki Play, saya mau booking ${room.nama}.`)}">Booking via WA</a>
        </div>
      </div>
      <div class="game-cols">${cols}</div>`;
  }

  // Klik "Tampilkan lebih lengkap" pada satu kolom: tambah 9 baris
  function moreColumn(key) {
    const [roomId, cat] = key.split("|");
    const room = roomById(roomId);
    const names = listsForRoom(room)[cat];
    colShown.set(key, (colShown.get(key) ?? ROWS_FIRST) + ROWS_STEP);
    const col = document.querySelector(`.game-col[data-key="${CSS.escape(key)}"]`);
    if (col) col.outerHTML = gameColHtml(roomId, cat, names);
  }

  // ===========================
  // DETAIL RUANGAN (modal)
  // ===========================
  function openRoom(id) {
    const r = roomById(id);
    if (!r) return;
    const catSummary = Object.entries(listsForRoom(r))
      .map(([cat, names]) => `<li><span>${esc(cat)}</span><span>${names.length} game</span></li>`)
      .join("");
    $("roomCard").innerHTML = `
      <button class="modal-close" id="roomClose" aria-label="Tutup">&times;</button>
      <p class="eyebrow">${esc(r.zona)}</p>
      <h3>${esc(r.nama)}</h3>
      <span class="konsol">${esc(r.konsol)}</span>

      <div class="modal-section">
        <h4>Fasilitas</h4>
        <ul class="fasil">${r.fasilitas.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
      <div class="modal-section">
        <h4>Harga</h4>
        <div class="prices">
          <div class="price-chip"><span>1 jam</span><strong>${rupiah(r.harga[1])}</strong></div>
          <div class="price-chip"><span>3 jam</span><strong>${rupiah(r.harga[3])}</strong></div>
          <div class="price-chip"><span>5 jam</span><strong>${rupiah(r.harga[5])}</strong></div>
        </div>
      </div>
      <div class="modal-section">
        <h4>Katalog game</h4>
        <ul class="service-list">${catSummary}</ul>
      </div>
      <div class="modal-actions">
        <a class="btn btn-brand" target="_blank" rel="noopener" href="${S.bookingUrl}">Booking online</a>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(`Halo Doki Play, saya mau booking ${r.nama}.`)}">Booking via WA</a>
      </div>
      <button class="btn btn-ghost btn-block" id="roomGamesBtn" style="margin-top:10px">Lihat daftar game ${esc(r.nama)}</button>`;

    $("roomModal").classList.add("open");
    document.body.style.overflow = "hidden";
    $("roomClose").addEventListener("click", closeRoom);
    $("roomGamesBtn").addEventListener("click", () => {
      closeRoom();
      showRoomGames(id);
    });
  }

  function closeRoom() {
    $("roomModal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function showRoomGames(roomId) {
    $("roomFilter").value = roomId;
    $("gameSearch").value = "";
    $("catFilter").value = "";
    renderGames(true);
    $("game").scrollIntoView({ behavior: "smooth" });
  }

  // ===========================
  // MENU (visual CSS, ukuran kompak)
  // ===========================
  function renderMenu() {
    const dishType = (nama, kategori) => {
      if (kategori === "minuman") return "cup";
      if (/indomie|spaghetti/i.test(nama)) return "bowl";
      if (/kentang|nugget|sosis|tahu|mix/i.test(nama)) return "fries";
      return "plate";
    };
    const dish = (i, kategori) => `
      <article class="dish-card">
        <div class="dish dish-${dishType(i.nama, kategori)} dish-${kategori}" aria-hidden="true">
          <span class="dish-shine"></span>
        </div>
        <div class="dish-info">
          <h4>${esc(i.nama)}</h4>
          <p class="dish-price">${rupiah(i.harga)}</p>
        </div>
      </article>`;
    const section = (title, kategori, items) => `
      <div class="menu-section reveal">
        <div class="menu-head"><h3>${title}</h3><span>${items.length} pilihan</span></div>
        <div class="dish-grid">${items.map((i) => dish(i, kategori)).join("")}</div>
      </div>`;
    $("menuGrid").innerHTML =
      section("Makanan", "makanan", D.menu.makanan) +
      section("Minuman", "minuman", D.menu.minuman);
    $("menuNote").textContent = D.menu.catatan;

    $("serviceList").innerHTML = D.layanan
      .map((l) => `<li><span>${esc(l.nama)}</span><span>${esc(l.harga)}</span></li>`)
      .join("");
    $("serviceNote").textContent = D.layananCatatan;
  }

  function renderAturan() {
    $("aturanList").innerHTML = D.aturan.map((a) => `<li>${esc(a)}</li>`).join("");
  }

  // ===========================
  // ULASAN, FAQ, LOKASI
  // ===========================
  function renderReviews() {
    const r = D.rating || {};
    $("ratingScore").innerHTML = `<strong>${esc(r.value)}</strong><span>dari 5</span>`;
    $("ratingText").textContent = `${r.count} ulasan di Google`;
    $("reviewList").innerHTML = D.reviews
      .map(
        (rv) => `
      <div class="review-item">
        <div class="review-by">
          <span class="avatar">${esc(initials(rv.name))}</span>
          <span><strong>${esc(rv.name)}</strong><br><small>${esc(rv.meta || "")}</small></span>
        </div>
        <p>${esc(rv.text)}</p>
      </div>`
      )
      .join("");
    $("reviewLink").href = r.url || mapsLink;
  }

  function renderFAQ() {
    $("faqList").innerHTML = D.faq
      .map(
        (f, i) => `
      <details class="faq-item reveal"${i === 0 ? " open" : ""}>
        <summary>${esc(f.q)}<span class="faq-icon" aria-hidden="true"></span></summary>
        <div class="faq-body"><p>${esc(f.a)}</p></div>
      </details>`
      )
      .join("");
    $("faqLinkWrap").innerHTML = `<a class="btn btn-ghost" target="_blank" rel="noopener" href="${esc(S.faqUrl)}">Baca FAQ lengkap</a>`;
  }

  function renderLocation() {
    $("locAddress").innerHTML = `${esc(S.address)}<br><span class="muted" style="font-size:0.92rem">${esc(S.addressNote)}</span>`;
    $("locHours").textContent = `Jam buka: ${S.hours}`;
    $("contactList").innerHTML = `
      <li><span>WhatsApp</span><a href="https://wa.me/${S.wa}" target="_blank" rel="noopener">${esc(S.waDisplay)}</a></li>
      <li><span>Email</span><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>
      <li><span>Instagram</span><a href="${esc(S.instagram)}" target="_blank" rel="noopener">${esc(S.instagramHandle)}</a></li>`;
    $("mapsBtn").href = mapsLink;
    $("waBtn").href = waLink("Halo Doki Play, saya mau tanya.");
    $("socials").innerHTML = `
      <a href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>
      <a href="${esc(S.tiktok)}" target="_blank" rel="noopener">TikTok</a>
      <a href="${esc(S.youtube)}" target="_blank" rel="noopener">YouTube</a>
      <a href="${esc(S.linktree)}" target="_blank" rel="noopener">Linktree</a>`;
    $("mapFrame").innerHTML = `<iframe title="Peta lokasi Doki Play" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps?q=${encodeURIComponent(S.mapQuery)}&output=embed"></iframe>`;
  }

  function renderFooter() {
    $("footerBrand").textContent = S.name;
    $("footerNote").textContent = S.footerNote;
    $("footerCopy").textContent = `© ${new Date().getFullYear()} ${S.name}. Semua hak dilindungi.`;
    $("waFloat").href = waLink("Halo Doki Play, saya mau tanya.");
    $("mobileBar").innerHTML = `
      <a class="btn btn-brand" target="_blank" rel="noopener" href="${S.bookingUrl}">Booking online</a>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink("Halo Doki Play, saya mau tanya.")}">WhatsApp</a>`;
  }

  // ===========================
  // INTERAKSI
  // ===========================
  function setupInteractions() {
    const navbar = $("navbar");
    window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 8), { passive: true });

    const toggle = $("menuToggle");
    const nav = $("mainNav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    $("gameSearch").addEventListener("input", () => renderGames(true));
    $("roomFilter").addEventListener("change", () => renderGames(true));
    $("catFilter").addEventListener("change", () => renderGames(true));

    document.addEventListener("click", (e) => {
      if (e.target.closest("#gameMore")) {
        gridShown += ROWS_STEP * gridCols();
        return paintGrid();
      }

      const moreCol = e.target.closest("[data-more-col]");
      if (moreCol) return moreColumn(moreCol.dataset.moreCol);

      const gamesBtn = e.target.closest("[data-room-games]");
      if (gamesBtn) return showRoomGames(gamesBtn.dataset.roomGames);

      const detailBtn = e.target.closest("[data-room-detail]");
      if (detailBtn) return openRoom(detailBtn.dataset.roomDetail);

      const img = e.target.closest(".promo-media img, .photo img");
      if (img) return openLightbox(img.getAttribute("src"), img.alt);

      if (e.target.id === "roomModal") closeRoom();
    });

    $("lbClose").addEventListener("click", closeLightbox);
    $("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeLightbox(); closeRoom(); }
    });

    // Saat ukuran layar berubah, sesuaikan jumlah baris awal hasil pencarian
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (gridShown < ROWS_FIRST * gridCols()) gridShown = ROWS_FIRST * gridCols();
        paintGrid();
      }, 150);
    });
  }

  function openLightbox(src, alt) {
    $("lbImg").src = src;
    $("lbImg").alt = alt || "";
    $("lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    $("lightbox").classList.remove("open");
    if (!$("roomModal").classList.contains("open")) document.body.style.overflow = "";
  }

  // ===========================
  // ANIMASI SCROLL
  // ===========================
  function setupReveal() {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
  }

  // ===========================
  // INIT
  // ===========================
  function init() {
    if (!window.DOKI) {
      console.error("data.js belum dimuat.");
      return;
    }
    applyTheme();
    renderSEO();
    renderBrand();
    renderHero();
    renderPromo();
    renderRooms();
    buildIndex();
    renderRoomFilter();
    renderGames(true);
    renderMenu();
    renderAturan();
    renderReviews();
    renderFAQ();
    renderLocation();
    renderFooter();
    setupInteractions();
    setupReveal();
  }

  init();
})();
