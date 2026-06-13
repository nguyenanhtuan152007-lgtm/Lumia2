/**
 * Lumia – Fine Jewellery Website
 * sanpham.js — Trang Tất Cả Sản Phẩm: dữ liệu, lọc, tìm kiếm, sắp xếp, phân trang
 */

"use strict";

/* ══════════════════════════════════════════
   1. DỮ LIỆU SẢN PHẨM
══════════════════════════════════════════ */
const PRODUCTS = window.Lumia_PRODUCTS || [
  { id: 1,  name: "Nhẫn Solitaire Eternal",        cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 24800000, oldPrice: 29500000, rating: 5, reviews: 128, image: "images/2.jpg", badge: "new",  desc: "Nhẫn cầu hôn kim cương solitaire vàng 18K." },
  { id: 2,  name: "Lắc Tay Vàng 18K Celestia",     cat: "vong",       material: ["vang-18k"],             price: 14200000, oldPrice: 16700000, rating: 5, reviews: 95,  image: "images/1.jpg", badge: "sale", desc: "Lắc tay vàng 18K thiết kế tinh xảo, sang trọng." },
  { id: 3,  name: "Dây Chuyền Ngọc Trai Luna",     cat: "day-chuyen", material: ["ngoc-trai","bac-925"],  price: 9600000,  oldPrice: null,     rating: 4, reviews: 73,  image: "images/3.jpg", badge: "",     desc: "Dây chuyền bạc 925 đính ngọc trai tự nhiên." },
  { id: 4,  name: "Bông Tai Ruby Đỏ Passion",      cat: "bong-tai",   material: ["da-quy","vang-18k"],    price: 18300000, oldPrice: 21000000, rating: 5, reviews: 211, image: "images/bong-tai-ruby.jpeg", badge: "new", desc: "Bông tai vàng 18K đính đá ruby đỏ rực rỡ." },
  { id: 5,  name: "Nhẫn Đính Hôn Kim Cương Vow",   cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 32500000, oldPrice: null,     rating: 5, reviews: 64,  image: "images/5.jpg", badge: "new",  desc: "Nhẫn đính hôn vàng 18K, kim cương chứng nhận GIA." },
  { id: 6,  name: "Vòng Tay Bạc 925 Mộc Mạc",      cat: "vong",       material: ["bac-925"],              price: 3200000,  oldPrice: 3800000,  rating: 4, reviews: 142, image: "images/6.jpg", badge: "sale", desc: "Vòng tay bạc 925 phong cách tối giản, dễ phối." },
  { id: 7,  name: "Dây Chuyền Vàng Trơn Classic",  cat: "day-chuyen", material: ["vang-18k"],             price: 6800000,  oldPrice: null,     rating: 4, reviews: 58,  image: "images/4.jpg", badge: "",     desc: "Dây chuyền vàng 18K trơn cổ điển, đeo hàng ngày." },
  { id: 8,  name: "Bông Tai Kim Cương Mini Star",  cat: "bong-tai",   material: ["vang-18k","kim-cuong"], price: 7400000,  oldPrice: 8200000,  rating: 5, reviews: 187, image: "images/7.jpg", badge: "sale", desc: "Bông tai vàng 18K đính kim cương nhỏ tinh tế." },
  { id: 9,  name: "Nhẫn Bạc 925 Đính Đá Sapphire", cat: "nhan",       material: ["bac-925","da-quy"],     price: 2800000,  oldPrice: null,     rating: 4, reviews: 39,  image: "images/2.jpg", badge: "",     desc: "Nhẫn bạc 925 đính đá sapphire xanh quyến rũ." },
  { id: 10, name: "Lắc Chân Vàng 18K Sunray",      cat: "vong",       material: ["vang-18k"],             price: 5600000,  oldPrice: 6200000,  rating: 4, reviews: 27,  image: "images/1.jpg", badge: "sale", desc: "Lắc chân vàng 18K nhẹ nhàng, thanh lịch." },
  { id: 11, name: "Dây Chuyền Kim Cương Halo",     cat: "day-chuyen", material: ["vang-18k","kim-cuong"], price: 21500000, oldPrice: 24900000, rating: 5, reviews: 102, image: "images/3.jpg", badge: "new",  desc: "Dây chuyền vàng 18K mặt đá kim cương halo nổi bật." },
  { id: 12, name: "Bông Tai Ngọc Trai Cổ Điển",    cat: "bong-tai",   material: ["ngoc-trai","bac-925"],  price: 2100000,  oldPrice: null,     rating: 4, reviews: 84,  image: "images/7.jpg", badge: "",     desc: "Bông tai bạc 925 ngọc trai phong cách cổ điển." },
  { id: 13, name: "Nhẫn Cặp Đôi Vàng 18K Eternal", cat: "nhan",       material: ["vang-18k"],             price: 11900000, oldPrice: 13500000, rating: 5, reviews: 56,  image: "images/5.jpg", badge: "sale", desc: "Cặp nhẫn đôi vàng 18K khắc tên miễn phí." },
  { id: 14, name: "Vòng Cổ Đá Quý Mặt Trăng",      cat: "day-chuyen", material: ["da-quy","bac-925"],     price: 4300000,  oldPrice: null,     rating: 4, reviews: 31,  image: "images/4.jpg", badge: "",     desc: "Vòng cổ bạc 925 mặt đá quý hình trăng khuyết." },
  { id: 15, name: "Bông Tai Vàng Đính Kim Cương Drop", cat: "bong-tai", material: ["vang-18k","kim-cuong"], price: 27600000, oldPrice: null,   rating: 5, reviews: 19,  image: "images/bong-tai-ruby.jpeg", badge: "new", desc: "Bông tai dáng rủ vàng 18K đính kim cương cao cấp." },
  { id: 16, name: "Lắc Tay Bạc 925 Charm",          cat: "vong",      material: ["bac-925"],              price: 1800000,  oldPrice: 2200000,  rating: 4, reviews: 67,  image: "images/6.jpg", badge: "sale", desc: "Lắc tay bạc 925 đính charm dễ thương, trẻ trung." },
];

const CAT_LABELS = {
  "nhan": "Nhẫn Kim Cương",
  "vong": "Vòng & Lắc Tay",
  "day-chuyen": "Dây Chuyền",
  "bong-tai": "Bông Tai"
};

const PER_PAGE = 8;

document.addEventListener("DOMContentLoaded", () => {
  const grid          = document.getElementById("productsGrid");
  const noResults     = document.getElementById("noResults");
  const resultCount   = document.getElementById("resultCount");
  const searchInput   = document.getElementById("productSearch");
  const sortSelect    = document.getElementById("sortSelect");
  const catTabs       = document.querySelectorAll(".cat-tab");
  const catChecks     = document.querySelectorAll("input[name='category']");
  const matChecks     = document.querySelectorAll("input[name='material']");
  const priceRadios   = document.querySelectorAll("input[name='price']");
  const ratingRadios  = document.querySelectorAll("input[name='rating']");
  const resetBtn      = document.getElementById("resetFilters");
  const pagination    = document.getElementById("pagination");
  const filterToggle  = document.getElementById("filterToggleBtn");
  const sidebar       = document.getElementById("shopSidebar");
  const sidebarClose  = document.getElementById("closeSidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const toast         = document.getElementById("toast");

  if (!grid) return;

  let currentPage = 1;

  /* ── ĐỊNH DẠNG TIỀN TỆ ── */
  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  /* ── HIỂN THỊ SAO ĐÁNH GIÁ ── */
  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rating ? "★" : "☆";
    }
    return stars;
  }

  /* ── TẠO HTML CHO 1 SẢN PHẨM ── */
  function createProductCard(p) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.dataset.id = p.id;

    let badgeHTML = "";
    if (p.badge === "new") badgeHTML = `<span class="badge-new">Mới</span>`;
    if (p.badge === "sale" && p.oldPrice) {
      const percent = Math.round((1 - p.price / p.oldPrice) * 100);
      badgeHTML = `<span class="badge-sale">-${percent}%</span>`;
    }

    const priceHTML = p.oldPrice
      ? `<span class="price-new">${formatVND(p.price)}</span><span class="price-old">${formatVND(p.oldPrice)}</span>`
      : `<span class="price-new">${formatVND(p.price)}</span>`;

    const isFav = window.LumiaWishlist && window.LumiaWishlist.has(p.name);
    const heartColor = isFav ? 'style="color: rgb(192, 57, 43);"' : '';
    const heartTitle = isFav ? 'Bỏ yêu thích' : 'Yêu thích';
    const heartClass = isFav ? 'class="active"' : '';

    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${badgeHTML}
        <div class="product-actions">
          <button ${heartClass} title="${heartTitle}"><i ${heartColor} class="fa fa-heart"></i></button>
          <button title="Thêm vào giỏ"><i class="fa fa-shopping-bag"></i></button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-cat">${CAT_LABELS[p.cat]}</span>
        <h4>${p.name}</h4>
        <div class="stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
        <div class="product-price">${priceHTML}</div>
      </div>
    `;

    // Sự kiện thêm vào giỏ hàng
    const addBtn = card.querySelector('.product-actions button[title="Thêm vào giỏ"]');
    addBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(p);
    });

    return card;
  }

  /* ── GIỎ HÀNG (dùng chung API window.LumiaCart từ script.js) ── */
  function addToCart(p) {
    const item = { id: "product-" + p.id, name: p.name, price: p.price, image: p.image };

    if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
      window.LumiaCart.add(item);
      // Mở giỏ hàng để khách thấy sản phẩm vừa thêm
      if (typeof window.LumiaCart.open === "function") {
        window.LumiaCart.open();
      }
    }

    showToast(`✓ Đã thêm "${p.name}" vào giỏ hàng`);
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  /* ══════════════════════════════════════════
     2. LỌC + TÌM KIẾM + SẮP XẾP
  ══════════════════════════════════════════ */
  function getFilteredProducts() {
    const keyword = searchInput.value.trim().toLowerCase();

    // Danh mục đang chọn
    let activeCats = Array.from(catChecks)
      .filter(c => c.checked && c.value !== "all")
      .map(c => c.value);

    // Chất liệu đang chọn
    let activeMaterials = Array.from(matChecks)
      .filter(c => c.checked)
      .map(c => c.value);

    // Khoảng giá
    const priceVal = document.querySelector("input[name='price']:checked").value;
    let minPrice = 0, maxPrice = Infinity;
    if (priceVal !== "all") {
      const parts = priceVal.split("-");
      minPrice = parseInt(parts[0]);
      maxPrice = parseInt(parts[1]);
    }

    // Đánh giá
    const ratingVal = document.querySelector("input[name='rating']:checked").value;
    const minRating = ratingVal === "all" ? 0 : parseInt(ratingVal);

    // Tab danh mục đang active (ưu tiên nếu khác "all")
    const activeTab = document.querySelector(".cat-tab.active")?.dataset.cat || "all";

    return PRODUCTS.filter(p => {
      // Tìm kiếm theo tên
      if (keyword && !p.name.toLowerCase().includes(keyword)) return false;

      // Tab danh mục
      if (activeTab !== "all" && p.cat !== activeTab) return false;

      // Checkbox danh mục (chỉ áp dụng nếu tab = all và có chọn cụ thể)
      if (activeTab === "all" && activeCats.length > 0 && !activeCats.includes(p.cat)) return false;

      // Chất liệu
      if (activeMaterials.length > 0 && !activeMaterials.some(m => p.material.includes(m))) return false;

      // Giá
      if (p.price < minPrice || p.price > maxPrice) return false;

      // Đánh giá
      if (p.rating < minRating) return false;

      return true;
    });
  }

  function sortProducts(list) {
    const sortVal = sortSelect.value;
    const sorted = [...list];
    switch (sortVal) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "vi"));
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break; // giữ nguyên thứ tự mặc định
    }
    return sorted;
  }

  /* ══════════════════════════════════════════
     3. RENDER LƯỚI SẢN PHẨM + PHÂN TRANG
  ══════════════════════════════════════════ */
  function render() {
    let list = sortProducts(getFilteredProducts());

    // Cập nhật số lượng kết quả
    resultCount.textContent = `${list.length} sản phẩm`;

    // Phân trang
    const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * PER_PAGE;
    const pageItems = list.slice(start, start + PER_PAGE);

    grid.innerHTML = "";

    if (list.length === 0) {
      noResults.style.display = "block";
      grid.style.display = "none";
    } else {
      noResults.style.display = "none";
      grid.style.display = "grid";
      pageItems.forEach(p => grid.appendChild(createProductCard(p)));
    }

    renderPagination(totalPages);

    // Hiệu ứng xuất hiện nhẹ nhàng cho thẻ sản phẩm
    requestAnimationFrame(() => {
      grid.querySelectorAll(".product-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(16px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, i * 60);
      });
    });
  }

  function renderPagination(totalPages) {
    pagination.innerHTML = "";
    if (totalPages <= 1) return;

    const createBtn = (label, page, opts = {}) => {
      const btn = document.createElement("button");
      btn.className = "page-btn" + (opts.active ? " active" : "") + (opts.disabled ? " disabled" : "");
      btn.innerHTML = label;
      if (!opts.disabled) {
        btn.addEventListener("click", () => {
          currentPage = page;
          render();
          document.querySelector(".shop-content").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      return btn;
    };

    pagination.appendChild(createBtn('<i class="fa fa-angle-left"></i>', currentPage - 1, { disabled: currentPage === 1 }));

    for (let i = 1; i <= totalPages; i++) {
      pagination.appendChild(createBtn(String(i), i, { active: i === currentPage }));
    }

    pagination.appendChild(createBtn('<i class="fa fa-angle-right"></i>', currentPage + 1, { disabled: currentPage === totalPages }));
  }

  /* ══════════════════════════════════════════
     4. SỰ KIỆN
  ══════════════════════════════════════════ */
  // Tìm kiếm (gõ tới đâu lọc tới đó)
  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      currentPage = 1;
      render();
    }, 250);
  });

  // Sắp xếp
  sortSelect.addEventListener("change", () => {
    currentPage = 1;
    render();
  });

  // Tab danh mục nhanh
  catTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      catTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Đồng bộ checkbox sidebar
      const cat = tab.dataset.cat;
      catChecks.forEach(chk => {
        chk.checked = (cat === "all") ? (chk.value === "all") : (chk.value === cat);
      });

      currentPage = 1;
      render();
    });
  });

  // Checkbox Danh mục trong sidebar
  catChecks.forEach(chk => {
    chk.addEventListener("change", () => {
      if (chk.value === "all" && chk.checked) {
        catChecks.forEach(c => { if (c.value !== "all") c.checked = false; });
      } else if (chk.checked) {
        // Nếu chọn 1 danh mục cụ thể, bỏ chọn "Tất cả"
        document.querySelector("input[name='category'][value='all']").checked = false;
      }

      // Nếu không có gì được chọn, tự động chọn lại "Tất cả"
      const anyChecked = Array.from(catChecks).some(c => c.checked);
      if (!anyChecked) {
        document.querySelector("input[name='category'][value='all']").checked = true;
      }

      // Đồng bộ tab danh mục về "Tất cả" khi lọc qua sidebar
      catTabs.forEach(t => t.classList.remove("active"));
      document.querySelector(".cat-tab[data-cat='all']").classList.add("active");

      currentPage = 1;
      render();
    });
  });

  // Checkbox Chất liệu
  matChecks.forEach(chk => chk.addEventListener("change", () => {
    currentPage = 1;
    render();
  }));

  // Radio Giá & Đánh giá
  priceRadios.forEach(r => r.addEventListener("change", () => {
    currentPage = 1;
    render();
  }));
  ratingRadios.forEach(r => r.addEventListener("change", () => {
    currentPage = 1;
    render();
  }));

  // Xóa bộ lọc
  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    sortSelect.value = "default";

    catChecks.forEach(c => c.checked = (c.value === "all"));
    matChecks.forEach(c => c.checked = false);
    document.querySelector("input[name='price'][value='all']").checked = true;
    document.querySelector("input[name='rating'][value='all']").checked = true;

    catTabs.forEach(t => t.classList.remove("active"));
    document.querySelector(".cat-tab[data-cat='all']").classList.add("active");

    currentPage = 1;
    render();
  });

  // Mở/đóng sidebar bộ lọc trên mobile
  if (filterToggle) {
    filterToggle.addEventListener("click", () => {
      sidebar.classList.add("open");
      sidebarOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }
  function closeSidebarFilter() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
  if (sidebarClose) sidebarClose.addEventListener("click", closeSidebarFilter);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebarFilter);

  /* ── Đọc danh mục từ hash URL (vd: sanpham.html#nhan) ── */
  function applyHashCategory() {
    const hash = window.location.hash.replace("#", "");
    if (CAT_LABELS[hash]) {
      const tab = document.querySelector(`.cat-tab[data-cat="${hash}"]`);
      if (tab) tab.click();
    }
  }
  applyHashCategory();

  /* ── Đọc từ khóa tìm kiếm từ query param URL (vd: sanpham.html?search=nhan) ── */
  function applyUrlSearch() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    if (searchParam && searchInput) {
      searchInput.value = searchParam;
      currentPage = 1;
    }
  }
  applyUrlSearch();

  // Khởi tạo lần đầu
  render();
});
