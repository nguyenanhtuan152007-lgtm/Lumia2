/**
 * Lumia – Fine Jewellery Website
 * script.js — All interactive behaviours
 */

"use strict";

/* ══════════════════════════════════════════
   0. DANH SÁCH SẢN PHẨM TOÀN CỤC (GLOBAL PRODUCTS DATA)
   ══════════════════════════════════════════ */
window.Lumia_PRODUCTS = [
  { id: 1,  name: "Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue",        cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 24800000, oldPrice: 29500000, rating: 5, reviews: 128, image: "images/Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue.jpg", badge: "new",  desc: "Nhẫn Đôi Vàng Tây 18K Luxury Sapphire Blue" },
  { id: 2,  name: "Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh",     cat: "vong",       material: ["vang-18k"],             price: 14200000, oldPrice: 16700000, rating: 5, reviews: 95,  image: "images/Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh.jpg", badge: "sale", desc: "Lắc Tay Bạc Ý 925 Đính Đá Saphia Xanh Lấp Lánh" },
  { id: 3,  name: "Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá",     cat: "day-chuyen", material: ["ngoc-trai","bac-925"],  price: 9600000,  oldPrice: null,     rating: 4, reviews: 73,  image: "images/Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá.jpg", badge: "",     desc: "Vòng Cổ Vàng Tây 10K Trái Tim Đôi Đính Đá" },
  { id: 4,  name: "Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh",      cat: "bong-tai",   material: ["da-quy","vang-18k"],    price: 18300000, oldPrice: 21000000, rating: 5, reviews: 211, image: "images/Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh.jpg", badge: "new", desc: "Bông Tai Bạc Ý 925 Hình Hoa Tuyết Lấp Lánh"},
  { id: 5,  name: "Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink",   cat: "nhan",       material: ["vang-18k","kim-cuong"], price: 32500000, oldPrice: null,     rating: 5, reviews: 64,  image: "images/Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink.jpg", badge: "new",  desc: "Nhẫn Đôi Bạc Cao Cấp Vô Cực Tình Yêu Pink.jpg" },
  { id: 6,  name: "Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm",      cat: "vong",       material: ["bac-925"],              price: 3200000,  oldPrice: 3800000,  rating: 4, reviews: 142, image: "images/Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm.jpg", badge: "sale", desc: "Vòng Tay Bạc S925 Phong Cách Pandora Charm Bướm" },
  { id: 7,  name: "Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim",  cat: "day-chuyen", material: ["vang-18k"],             price: 6800000,  oldPrice: null,     rating: 4, reviews: 58,  image: "images/Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim.jpg", badge: "",     desc: "Dây Chuyền Bạc S925 Trăng Khuyết Ôm Trái Tim" },
  { id: 8,  name: "Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ",  cat: "bong-tai",   material: ["vang-18k","kim-cuong"], price: 7400000,  oldPrice: 8200000,  rating: 5, reviews: 187, image: "images/Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ.jpg", badge: "sale", desc: "Bông Tai Bạc S925 Đính Đá Bạch Kim Giọt Lệ" },
  { id: 9,  name: "Nhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào", cat: "nhan",       material: ["bac-925","da-quy"],     price: 2800000,  oldPrice: null,     rating: 4, reviews: 39,  image: "images/Nhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào.jpg", badge: "",     desc: "NNhẫn Bạc Ý Khảm Kim Cương Moissanite Hoa Đào" },
  { id: 10, name: "Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm",      cat: "vong",       material: ["vang-18k"],             price: 5600000,  oldPrice: 6200000,  rating: 4, reviews: 27,  image: "images/Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm.jpg", badge: "sale", desc: "Lắc Tay Vàng Tây 10K Phối Đá Cẩm Thạch Mix Charm" },
  { id: 11, name: "Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá",     cat: "day-chuyen", material: ["vang-18k","kim-cuong"], price: 21500000, oldPrice: 24900000, rating: 5, reviews: 102, image: "images/Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá.jpg", badge: "new",  desc: "Dây Chuyền Bạc Ý 925 Kép Thiên Nga Đính Đá.jpg" },
  { id: 12, name: "Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước",    cat: "bong-tai",   material: ["ngoc-trai","bac-925"],  price: 2100000,  oldPrice: null,     rating: 4, reviews: 84,  image: "images/Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước.jpg", badge: "",     desc: "Bông Tai Vàng Tây 10K Dáng Dài Giọt Nước.jpg" },
  { id: 13, name: "Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia", cat: "nhan",       material: ["vang-18k"],             price: 11900000, oldPrice: 13500000, rating: 5, reviews: 56,  image: "images/Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia.jpg", badge: "sale", desc: "Nhẫn Vàng Trắng 10K Vương Miện Hoàng Gia" },
  { id: 14, name: "Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx",      cat: "day-chuyen", material: ["da-quy","bac-925"],     price: 4300000,  oldPrice: null,     rating: 4, reviews: 31,  image: "images/Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx.jpg", badge: "",     desc: "Vòng Cổ Bạc Ý Cỏ 4 Lá May Mắn Đá Đen Onyx" },
  { id: 15, name: "Bông Tai Bạc S925 Hình Thiên Nga Đính Đá", cat: "bong-tai", material: ["vang-18k","kim-cuong"], price: 27600000, oldPrice: null,   rating: 5, reviews: 19,  image: "images/Bông Tai Bạc S925 Hình Thiên Nga Đính Đá.jpg", badge: "new", desc: "Bông Tai Bạc S925 Hình Thiên Nga Đính Đá" },
  { id: 16, name: "Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh",          cat: "vong",      material: ["bac-925"],              price: 1800000,  oldPrice: 2200000,  rating: 4, reviews: 67,  image: "images/Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh.jpg", badge: "sale", desc: "Lắc Tay Bạc S925 Hoa Đào Đá Hồng Thạch Anh" }
];

/* ══════════════════════════════════════════
   0.5. DYNAMIC BEST SELLERS RENDER ON bst.html
   ══════════════════════════════════════════ */
(function initBestSellers() {
  const renderBestSellers = () => {
    const grid = document.getElementById("bestSellersGrid");
    if (!grid) return;

    const products = window.Lumia_PRODUCTS || [];
    const bestSellers = products.slice(0, 4);

    const CAT_LABELS = {
      "nhan": "Nhẫn Kim Cương",
      "vong": "Vòng & Lắc Tay",
      "day-chuyen": "Dây Chuyền",
      "bong-tai": "Bông Tai"
    };

    function formatVND(num) {
      return num.toLocaleString("vi-VN") + "₫";
    }

    function renderStars(rating) {
      let stars = "";
      for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? "★" : "☆";
      }
      return stars;
    }

    grid.innerHTML = "";

    bestSellers.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.dataset.id = p.id;

      let badgeHTML = "";
      if (p.badge === "new") {
        const badgeText = p.id === 4 ? "Hot" : "Mới";
        badgeHTML = `<span class="badge-new">${badgeText}</span>`;
      } else if (p.badge === "sale" && p.oldPrice) {
        const percent = Math.round((1 - p.price / p.oldPrice) * 100);
        badgeHTML = `<span class="badge-sale">-${percent}%</span>`;
      }

      const priceHTML = p.oldPrice
        ? `<span class="price-new">${formatVND(p.price)}</span><span class="price-old">${formatVND(p.oldPrice)}</span>`
        : `<span class="price-new">${formatVND(p.price)}</span>`;

      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy"/>
          ${badgeHTML}
          <div class="product-actions">
            <button title="Yêu thích"><i class="fa fa-heart"></i></button>
            <button title="Thêm vào giỏ"><i class="fa fa-shopping-bag"></i></button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${CAT_LABELS[p.cat] || p.cat}</span>
          <h4>${p.name}</h4>
          <div class="stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
          <div class="product-price">${priceHTML}</div>
        </div>
      `;
      grid.appendChild(card);
    });
  };

  // Run synchronously if DOM is already parsed, or defer to DOMContentLoaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderBestSellers);
  } else {
    renderBestSellers();
  }
})();

/* ══════════════════════════════════════════
   1. HAMBURGER MENU (Mobile nav toggle)
══════════════════════════════════════════ */
(function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mainNav   = document.getElementById("mainNav");

  if (!hamburger || !mainNav) return;

  hamburger.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);

    // Animate hamburger → X
    const spans = hamburger.querySelectorAll("span");
    if (isOpen) {
      spans[0].style.transform = "translateY(7px) rotate(45deg)";
      spans[1].style.opacity   = "0";
      spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity   = "";
      spans[2].style.transform = "";
    }
  });

  // Close nav when a link is clicked
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      const spans = hamburger.querySelectorAll("span");
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    });
  });

  // Close on outside click
  document.addEventListener("click", e => {
    if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
      mainNav.classList.remove("open");
      const spans = hamburger.querySelectorAll("span");
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    }
  });
})();


/* ══════════════════════════════════════════
   2. (removed sticky header — using relative positioning)
══════════════════════════════════════════ */


/* ══════════════════════════════════════════
   3. SCROLL TO TOP BUTTON
══════════════════════════════════════════ */
(function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();


/* ══════════════════════════════════════════
   4. TESTIMONIAL SLIDER
══════════════════════════════════════════ */
(function initSlider() {
  const slides = document.querySelectorAll(".testimonial");
  const dots   = document.querySelectorAll(".dot");
  if (!slides.length) return;

  let current   = 0;
  let autoTimer = null;

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  function stopAuto() { clearInterval(autoTimer); }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      stopAuto();
      goTo(parseInt(dot.dataset.index));
      startAuto();
    });
  });

  startAuto();
})();


/* ══════════════════════════════════════════
   5. ORDER FORM — Validation & Submit (ĐÃ SỬA LỖI KHÔNG HIỆN)
══════════════════════════════════════════ */
(function initForm() {
  const form        = document.getElementById("orderForm");
  const modal       = document.getElementById("modalOverlay");
  const modalClose  = document.getElementById("modalClose");
  const modalCloseB = document.getElementById("modalCloseBtn");
  const modalName   = document.getElementById("modalName");
  const modalPhone  = document.getElementById("modalPhone");

  if (!form) return;

  // Xóa bớt các hàm tạo thẻ lỗi phức tạp gây xung đột dữ liệu
  form.addEventListener("submit", e => {
    e.preventDefault(); // Chặn hành vi tải lại trang của form mặc định

    let valid = true;

    // 1. Kiểm tra các trường bắt buộc (Họ tên, SĐT, Email, Loại sản phẩm)
    const requiredFields = form.querySelectorAll("[required]");
    requiredFields.forEach(field => {
      if (field.type === "checkbox" && !field.checked) {
        field.setCustomValidity("Bạn cần tích chọn đồng ý với điều khoản dịch vụ.");
        field.reportValidity();
        valid = false;
      } else if (!field.value.trim()) {
        field.setCustomValidity("Vui lòng điền đầy đủ thông tin vào ô này.");
        field.reportValidity();
        valid = false;
      } else {
        field.setCustomValidity(""); // Định trạng thái hợp lệ
      }
    });

    // Nếu dữ liệu nhập vào chưa đúng hoặc bị thiếu ô bắt buộc, dừng xử lý tại đây
    if (!valid) return;

    // 2. XỬ LÝ KHI ĐĂNG KÝ / ĐẶT HÀNG THÀNH CÔNG
    const nameInput  = document.getElementById("fullname");
    const phoneInput = document.getElementById("phone");
    
    // Gán dữ liệu tên và SĐT vào ô thông báo Modal của bạn
    if (modalName && nameInput)  modalName.textContent  = nameInput.value.trim() || "bạn";
    if (modalPhone && phoneInput) modalPhone.textContent = phoneInput.value.trim() || "";

    // Kích hoạt hiển thị Modal Overlay đen lộng lẫy lên màn hình
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden"; // Khóa cuộn trang nền phía sau
    }

    // Đồng thời gọi hàm hiển thị Toast thông báo nhanh (Nếu có sẵn trong mục 10)
    if (typeof showToast === "function") {
      showToast("✓ Đăng ký đặt hàng thành công!");
    }

    // Làm sạch toàn bộ các ô nhập dữ liệu của form sau khi gửi thành công
    form.reset();
  });

  // Sự kiện đóng hộp thông báo Modal khi ấn nút hoặc ấn ra ngoài nền
  function closeModal() {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = ""; // Mở lại cuộn trang
    }
  }

  if (modalClose)  modalClose.addEventListener("click", closeModal);
  if (modalCloseB) modalCloseB.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  // Nhấn nút ESC trên bàn phím cũng đóng được thông báo
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
})();
/* ══════════════════════════════════════════
   6. INTERSECTION OBSERVER — Reveal on scroll
══════════════════════════════════════════ */
(function initReveal() {
  const targets = document.querySelectorAll(
    ".cat-card, .product-card, .service-item, .stat, .about-text p, .footer-col"
  );

  if (!targets.length || !("IntersectionObserver" in window)) return;

  // Set initial hidden state
  targets.forEach(el => {
    el.style.opacity   = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger sibling cards
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity   = "1";
          entry.target.style.transform = "translateY(0)";
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════════
   7. WISHLIST SYSTEM — Drawer & State Management
══════════════════════════════════════════ */
(function initWishlistSystem() {
  const wishlistToggleBtn = document.getElementById("wishlistToggleBtn");
  const wishlistSidebar   = document.getElementById("wishlistSidebar");
  const wishlistOverlay   = document.getElementById("wishlistOverlay");
  const wishlistClose     = document.getElementById("wishlistClose");
  const wishlistContinue  = document.getElementById("wishlistContinue");
  const wishlistBadge     = document.getElementById("wishlistBadge");
  const container         = document.getElementById("wishlistItemsContainer");
  const addAllToCartBtn   = document.getElementById("wishlistAddAllToCart");

  const WISHLIST_KEY = "Lumia_wishlist";

  // Load wishlist from localStorage
  function loadWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return [];
  }

  // Save wishlist to localStorage
  function saveWishlist() {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    updateWishlistUI();
  }

  let wishlist = loadWishlist();

  // Helper to format currency
  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  // Open wishlist drawer
  function openWishlist(e) {
    if (e) e.preventDefault();
    if (wishlistSidebar && wishlistOverlay) {
      wishlistSidebar.classList.add("open");
      wishlistOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // Lock scroll
      renderWishlist();
    }
  }

  // Close wishlist drawer
  function closeWishlist() {
    if (wishlistSidebar && wishlistOverlay) {
      wishlistSidebar.classList.remove("open");
      wishlistOverlay.classList.remove("active");
      document.body.style.overflow = ""; // Unlock scroll
    }
  }

  if (wishlistToggleBtn) wishlistToggleBtn.addEventListener("click", openWishlist);
  if (wishlistClose) wishlistClose.addEventListener("click", closeWishlist);
  if (wishlistOverlay) wishlistOverlay.addEventListener("click", closeWishlist);
  if (wishlistContinue) wishlistContinue.addEventListener("click", closeWishlist);

  // Check if product is favorited
  function isFavorite(name) {
    return wishlist.some(item => item.name.trim() === name.trim());
  }

  // Toggle wishlist item
  function toggleWishlistProduct(product) {
    const idx = wishlist.findIndex(item => item.name.trim() === product.name.trim());
    if (idx !== -1) {
      wishlist.splice(idx, 1);
      showToast("✗ Đã xóa khỏi danh sách yêu thích!");
    } else {
      wishlist.push({
        id: product.id || "fav-" + Date.now(),
        name: product.name.trim(),
        price: product.price,
        image: product.image
      });
      showToast("✓ Đã thêm vào danh sách yêu thích!");
    }
    saveWishlist();
  }

  // Update wishlist badge and card heart colors on the entire page
  function updateWishlistUI() {
    // 1. Badge count
    if (wishlistBadge) {
      const count = wishlist.length;
      wishlistBadge.textContent = count;
      wishlistBadge.style.display = count > 0 ? "flex" : "none";
      if (count > 0) {
        wishlistBadge.animate([
          { transform: "scale(1)" },
          { transform: "scale(1.4)" },
          { transform: "scale(1)" }
        ], { duration: 300, easing: "ease-out" });
      }
    }

    // 2. Scan all product cards on the page and update heart styles
    document.querySelectorAll(".product-card").forEach(card => {
      const nameEl = card.querySelector(".product-info h4");
      if (!nameEl) return;
      const name = nameEl.textContent.trim();
      const favBtn = card.querySelector(".product-actions button[title='Yêu thích']") || 
                     card.querySelector(".product-actions button[title='Bỏ yêu thích']");
      if (!favBtn) return;
      const icon = favBtn.querySelector("i");
      if (!icon) return;

      if (isFavorite(name)) {
        icon.style.color = "#c0392b";
        favBtn.title = "Bỏ yêu thích";
        favBtn.classList.add("active");
      } else {
        icon.style.color = "";
        favBtn.title = "Yêu thích";
        favBtn.classList.remove("active");
      }
    });
  }

  // Render HTML inside wishlist drawer
  function renderWishlist() {
    if (!container) return;

    if (wishlist.length === 0) {
      container.innerHTML = `
        <div class="wishlist-empty">
          <i class="fa fa-heart"></i>
          <p>Danh sách yêu thích đang trống.</p>
        </div>
      `;
      if (addAllToCartBtn) addAllToCartBtn.style.display = "none";
      return;
    }

    if (addAllToCartBtn) addAllToCartBtn.style.display = "block";
    container.innerHTML = "";

    wishlist.forEach((item, index) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "wishlist-item";
      itemDiv.innerHTML = `
        <div class="wishlist-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="wishlist-item-details">
          <h4 class="wishlist-item-title">${item.name}</h4>
          <span class="wishlist-item-price">${formatVND(item.price)}</span>
        </div>
        <div class="wishlist-item-actions">
          <button class="wishlist-item-add-to-cart" data-index="${index}" title="Thêm vào giỏ hàng">
            <i class="fa fa-shopping-bag"></i>
          </button>
          <button class="wishlist-item-remove" data-index="${index}" title="Xóa">
            <i class="fa fa-trash-alt"></i>
          </button>
        </div>
      `;
      container.appendChild(itemDiv);
    });

    // Add to cart click event inside wishlist
    container.querySelectorAll(".wishlist-item-add-to-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        const item = wishlist[idx];
        if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
          window.LumiaCart.add({
            id: item.id || "product-" + Date.now(),
            name: item.name,
            price: item.price,
            image: item.image
          });
          window.LumiaCart.open();
          closeWishlist();
        } else {
          showToast(`✓ Đã thêm "${item.name}" vào giỏ hàng!`);
        }
      });
    });

    // Remove click event inside wishlist
    container.querySelectorAll(".wishlist-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        wishlist.splice(idx, 1);
        saveWishlist();
        renderWishlist();
      });
    });
  }

  // Add all to cart click event
  if (addAllToCartBtn) {
    addAllToCartBtn.addEventListener("click", () => {
      if (wishlist.length === 0) return;
      if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
        wishlist.forEach(item => {
          window.LumiaCart.add({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image
          });
        });
        window.LumiaCart.open();
        closeWishlist();
      }
    });
  }

  // Event delegation on body for click on heart icons on card
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".product-actions button[title='Yêu thích']") || 
                e.target.closest(".product-actions button[title='Bỏ yêu thích']");
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const card = btn.closest(".product-card");
    if (!card) return;

    const img = card.querySelector(".product-img-wrap img")?.getAttribute("src") || "";
    const name = card.querySelector(".product-info h4")?.textContent || "";
    const priceText = card.querySelector(".price-new")?.textContent || "0";
    
    // Parse price
    const price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    toggleWishlistProduct({
      name: name,
      price: price,
      image: img
    });

    // Dynamic bounce animation on heart
    btn.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.35)" },
      { transform: "scale(1)" }
    ], { duration: 350, easing: "ease-out" });
  });

  // Global Wishlist API so it can be queried by other scripts (like sanpham.js)
  window.LumiaWishlist = {
    has: function(name) {
      return isFavorite(name);
    },
    toggle: function(product) {
      toggleWishlistProduct(product);
    },
    open: openWishlist,
    close: closeWishlist,
    render: renderWishlist,
    getItems: function() {
      return wishlist;
    },
    updateUI: updateWishlistUI
  };

  // Sync state and render badge on load
  document.addEventListener("DOMContentLoaded", () => {
    updateWishlistUI();
  });

  // Run update UI right away too in case DOM already loaded
  updateWishlistUI();
})();


/* ══════════════════════════════════════════
   8. HEADER — Active nav link highlight
══════════════════════════════════════════ */
(function initActiveNav() {
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = "";
          if (link.getAttribute("href") === "#" + entry.target.id) {
            link.style.color = "var(--gold-dark)";
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
})();


/* ══════════════════════════════════════════
   9. CART DRAWER — Interactive Sidebar Cart
══════════════════════════════════════════ */
(function initCartDrawer() {
  const cartToggleBtn = document.querySelector('a[title="Giỏ hàng"]');
  const cartSidebar    = document.getElementById("cartSidebar");
  const cartOverlay    = document.getElementById("cartOverlay");
  const cartClose      = document.getElementById("cartClose");
  const cartContinue   = document.getElementById("cartContinue");
  const cartBadge      = document.getElementById("cartBadge");
  const container      = document.getElementById("cartItemsContainer");
  const subtotalEl     = document.getElementById("cartSubtotal");

  if (!cartSidebar || !cartOverlay) return;

  // Giỏ hàng được lưu trong localStorage để dùng chung trên mọi trang
  const CART_KEY = "Lumia_cart";

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }

    // Mặc định giỏ hàng trống khi lần đầu truy cập
    return [];
  }

  function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  let cart = loadCart();

  // Mở giỏ hàng
  function openCart(e) {
    if (e) e.preventDefault();
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Khóa cuộn trang nền
    renderCart();
  }

  // Đóng giỏ hàng
  function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Mở lại cuộn trang
  }

  if (cartToggleBtn) cartToggleBtn.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);
  if (cartOverlay) cartOverlay.addEventListener("click", closeCart);
  if (cartContinue) cartContinue.addEventListener("click", closeCart);

  // Định dạng số tiền tệ sang VND
  function formatVND(num) {
    return num.toLocaleString("vi-VN") + "₫";
  }

  // Render HTML giỏ hàng
  function renderCart() {
    if (!container) return;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i class="fa fa-shopping-bag"></i>
          <p>Giỏ hàng của bạn đang trống.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = "0₫";
      if (cartBadge) cartBadge.textContent = "0";
      return;
    }

    container.innerHTML = "";
    let total = 0;
    let totalQty = 0;

    cart.forEach((item, index) => {
      total += item.price * item.qty;
      totalQty += item.qty;

      const itemDiv = document.createElement("div");
      itemDiv.className = "cart-item";
      itemDiv.innerHTML = `
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">${item.name}</h4>
          <span class="cart-item-price">${formatVND(item.price)}</span>
          <div class="cart-qty-selector">
            <button class="cart-qty-btn minus" data-index="${index}">−</button>
            <span class="cart-qty-val">${item.qty}</span>
            <button class="cart-qty-btn plus" data-index="${index}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-index="${index}" title="Xóa">
          <i class="fa fa-trash-alt"></i>
        </button>
      `;
      container.appendChild(itemDiv);
    });

    if (subtotalEl) subtotalEl.textContent = formatVND(total);
    if (cartBadge) {
      cartBadge.textContent = totalQty;
      // Hiệu ứng nảy badge khi thay đổi
      cartBadge.animate([
        { transform: "scale(1)" },
        { transform: "scale(1.4)" },
        { transform: "scale(1)" }
      ], { duration: 300, easing: "ease-out" });
    }

    // Gán sự kiện cho các nút trong giỏ hàng
    container.querySelectorAll(".cart-qty-btn.plus").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        cart[idx].qty++;
        saveCart();
        renderCart();
      });
    });

    container.querySelectorAll(".cart-qty-btn.minus").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        if (cart[idx].qty > 1) {
          cart[idx].qty--;
        } else {
          cart.splice(idx, 1); // Xóa nếu số lượng về 0
        }
        saveCart();
        renderCart();
      });
    });

    container.querySelectorAll(".cart-item-remove").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index);
        cart.splice(idx, 1);
        saveCart();
        renderCart();
      });
    });
  }

  // Lắng nghe sự kiện Thêm vào giỏ hàng ở các sản phẩm ngoài trang (dùng event delegation)
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".product-actions button[title='Thêm vào giỏ']");
    if (!btn) return;

    e.preventDefault();
    
    const card = btn.closest(".product-card");
    if (!card) return;

    const img = card.querySelector(".product-img-wrap img")?.getAttribute("src") || "";
    const name = card.querySelector(".product-info h4")?.textContent || "";
    const priceText = card.querySelector(".price-new")?.textContent || "0";
    
    // Parse số từ chuỗi giá ví dụ "24.800.000₫" -> 24800000
    const price = parseInt(priceText.replace(/[^0-9]/g, "")) || 0;

    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.qty++;
    } else {
      cart.push({
        id: "item-" + Date.now(),
        name: name,
        price: price,
        image: img,
        qty: 1
      });
    }

    // Render lại và tự động trượt mở giỏ hàng ra báo hiệu thành công
    saveCart();
    renderCart();
    openCart();

    // Toast thông báo nổi lên góc dưới
    showToast("✓ Đã thêm " + name + " vào giỏ hàng!");
  });

  // Hàm thêm sản phẩm vào giỏ hàng (dùng chung cho các trang khác, vd: sanpham.html)
  function addItemToCart(item) {
    const existingItem = cart.find(i => i.id === item.id || i.name === item.name);
    if (existingItem) {
      existingItem.qty++;
    } else {
      cart.push({
        id: item.id || ("item-" + Date.now()),
        name: item.name,
        price: item.price,
        image: item.image,
        qty: 1
      });
    }
    saveCart();
    renderCart();
  }

  // API toàn cục để các trang khác (vd: sanpham.html) thêm vào giỏ hàng
  window.LumiaCart = {
    add: function (item) {
      addItemToCart(item);
    },
    open: openCart,
    render: renderCart,
    getItems: function () {
      return cart;
    }
  };

  // Khởi chạy render lần đầu
  renderCart();
})();


/* ══════════════════════════════════════════
   10. TOAST NOTIFICATION
══════════════════════════════════════════ */
function showToast(msg) {
  // Remove existing toast
  const old = document.querySelector(".Lumia-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.className = "Lumia-toast";
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: var(--dark); color: var(--gold); padding: 12px 28px;
    border-radius: 30px; font-family: var(--ff-sans); font-size: 0.82rem;
    letter-spacing: 0.08em; border: 1px solid var(--border);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3); z-index: 9999;
    opacity: 0; transition: all 0.35s ease; pointer-events: none;
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity   = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity   = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}


/* ══════════════════════════════════════════
   11. SMOOTH SCROLL for all anchor links
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const headerH = document.querySelector(".site-header")?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});


/* ══════════════════════════════════════════
   12. ANIMATE TICKER — Pause on hover
══════════════════════════════════════════ */
(function initTicker() {
  const track = document.querySelector(".ticker-track");
  if (!track) return;
  track.addEventListener("mouseenter", () => track.style.animationPlayState = "paused");
  track.addEventListener("mouseleave", () => track.style.animationPlayState = "running");
})();


/* ══════════════════════════════════════════
   13. INSTAGRAM GRID — Lightbox on click
══════════════════════════════════════════ */
(function initInstaLightbox() {
  const imgs = document.querySelectorAll(".insta-grid img");
  if (!imgs.length) return;

  imgs.forEach(img => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      const lb = document.createElement("div");
      lb.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9999;
        display:flex;align-items:center;justify-content:center;cursor:zoom-out;
        animation: fadeIn 0.3s ease;
      `;
      const image = document.createElement("img");
      image.src = img.src;
      image.style.cssText = "max-width:90vw;max-height:85vh;object-fit:contain;border-radius:2px;box-shadow:0 20px 80px rgba(0,0,0,0.5);";
      lb.appendChild(image);
      document.body.appendChild(lb);
      document.body.style.overflow = "hidden";
      lb.addEventListener("click", () => {
        lb.remove();
        document.body.style.overflow = "";
      });
    });
  });
})();


/* ══════════════════════════════════════════
   13.5. HEADER SEARCH DROPDOWN (PREMIUM CORNER WIDGET)
   ══════════════════════════════════════════ */
(function initHeaderSearch() {
  const searchDropdownHTML = `
    <div class="search-dropdown" id="headerSearchDropdown">
      <div class="search-container">
        <div class="search-input-wrapper">
          <i class="fa fa-search search-input-icon"></i>
          <input type="text" id="headerSearchInput" placeholder="" autocomplete="off">
          <button id="headerSearchClear" style="display:none;" title="Xóa từ khóa"><i class="fa fa-times-circle"></i></button>
        </div>
        <div class="search-results-wrapper">
          <div class="search-suggestions" id="searchSuggestions">
            <div class="suggestion-title">Tìm kiếm phổ biến</div>
            <div class="suggestion-tags">
              <span class="tag" data-query="Nhẫn">Nhẫn kim cương</span>
              <span class="tag" data-query="Lắc tay">Lắc tay</span>
              <span class="tag" data-query="Dây chuyền">Dây chuyền</span>
              <span class="tag" data-query="Ruby">Ruby</span>
              <span class="tag" data-query="Vàng 18K">Vàng 18K</span>
            </div>
          </div>
          <div class="search-results-grid" id="headerSearchResults" style="display:none;"></div>
          <div class="search-no-results" id="headerSearchNoResults" style="display:none;">
            <i class="fa fa-gem"></i>
            <p>Không tìm thấy sản phẩm nào khớp với từ khóa "<span id="noResultsKeyword"></span>"</p>
          </div>
          <a href="#" class="search-view-all" id="searchViewAll" style="display:none;">Xem tất cả sản phẩm</a>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", searchDropdownHTML);

  const searchDropdown = document.getElementById("headerSearchDropdown");
  const openBtn = document.getElementById("headerSearchIcon");
  const searchInput = document.getElementById("headerSearchInput");
  const clearBtn = document.getElementById("headerSearchClear");
  const resultsGrid = document.getElementById("headerSearchResults");
  const suggestions = document.getElementById("searchSuggestions");
  const noResults = document.getElementById("headerSearchNoResults");
  const noResultsKeyword = document.getElementById("noResultsKeyword");
  const viewAllBtn = document.getElementById("searchViewAll");

  if (!searchDropdown || !openBtn) return;

  // Cập nhật vị trí dropdown khớp với nút tìm kiếm
  function updateDropdownPosition() {
    if (!searchDropdown.classList.contains("active")) return;
    const rect = openBtn.getBoundingClientRect();
    searchDropdown.style.top = `${rect.bottom + window.scrollY + 12}px`;
    
    const width = searchDropdown.getBoundingClientRect().width || 380;
    let left = rect.left + window.scrollX - width + 40; // lệch về bên trái nút
    if (left < 16) left = 16;
    if (left + width > window.innerWidth) {
      left = window.innerWidth - width - 16;
    }
    searchDropdown.style.left = `${left}px`;

    // Tính toán góc mũi tên chỉ vào nút tìm kiếm
    const arrowCenter = rect.left + window.scrollX + (rect.width / 2);
    const arrowOffset = arrowCenter - left;
    searchDropdown.style.setProperty('--arrow-left', `${arrowOffset}px`);
  }

  // Tải lại vị trí khi resize hoặc cuộn trang
  window.addEventListener("resize", updateDropdownPosition);
  window.addEventListener("scroll", updateDropdownPosition, { passive: true });

  // Toggle mở/đóng dropdown tìm kiếm
  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isActive = searchDropdown.classList.toggle("active");
    if (isActive) {
      updateDropdownPosition();
      setTimeout(() => searchInput.focus(), 100);
    } else {
      closeSearch();
    }
  });

  // Ngăn chặn đóng khi bấm trong dropdown
  searchDropdown.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Đóng dropdown tìm kiếm
  function closeSearch() {
    searchDropdown.classList.remove("active");
    searchInput.value = "";
    resultsGrid.innerHTML = "";
    resultsGrid.style.display = "none";
    noResults.style.display = "none";
    viewAllBtn.style.display = "none";
    clearBtn.style.display = "none";
    suggestions.style.display = "block";
  }

  // Đóng khi click ngoài dropdown
  document.addEventListener("click", () => {
    closeSearch();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchDropdown.classList.contains("active")) {
      closeSearch();
    }
  });

  // Xóa từ khóa
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.focus();
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResults.style.display = "none";
      viewAllBtn.style.display = "none";
      clearBtn.style.display = "none";
      suggestions.style.display = "block";
    });
  }

  // Danh mục nhãn cho cat
  const CAT_LABELS = {
    "nhan": "Nhẫn Kim Cương",
    "vong": "Vòng & Lắc Tay",
    "day-chuyen": "Dây Chuyền",
    "bong-tai": "Bông Tai"
  };

  // Thực hiện tìm kiếm
  function performSearch(query) {
    query = query.trim().toLowerCase();
    if (!query) {
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResults.style.display = "none";
      viewAllBtn.style.display = "none";
      clearBtn.style.display = "none";
      suggestions.style.display = "block";
      return;
    }

    clearBtn.style.display = "block";
    suggestions.style.display = "none";

    const products = window.Lumia_PRODUCTS || [];
    const matched = products.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(query);
      const descMatch = p.desc && p.desc.toLowerCase().includes(query);
      const catLabel = CAT_LABELS[p.cat] || "";
      const catMatch = catLabel.toLowerCase().includes(query);
      return nameMatch || descMatch || catMatch;
    });

    if (matched.length === 0) {
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "none";
      noResultsKeyword.textContent = query;
      noResults.style.display = "block";
      viewAllBtn.style.display = "none";
    } else {
      noResults.style.display = "none";
      resultsGrid.innerHTML = "";
      resultsGrid.style.display = "flex";

      // Chỉ hiển thị tối đa 5 sản phẩm ở kết quả tìm nhanh để đảm bảo thẩm mỹ
      const displayItems = matched.slice(0, 5);
      displayItems.forEach(p => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "search-result-item";

        const formattedPrice = p.price.toLocaleString("vi-VN") + "₫";
        const catLabel = CAT_LABELS[p.cat] || p.cat;

        itemDiv.innerHTML = `
          <img class="search-result-img" src="${p.image}" alt="${p.name}">
          <div class="search-result-info">
            <span class="search-result-cat">${catLabel}</span>
            <h4 class="search-result-name">${p.name}</h4>
            <div class="search-result-price">${formattedPrice}</div>
          </div>
          <div class="search-result-actions">
            <button class="btn-search-add" data-id="${p.id}" title="Thêm vào giỏ">
              <i class="fa fa-shopping-bag"></i> <span>Thêm</span>
            </button>
          </div>
        `;

        // Bấm vào tên/ảnh sẽ chuyển hướng sang trang sản phẩm với từ khóa đó để xem
        const infoArea = itemDiv.querySelector(".search-result-info");
        const imgEl = itemDiv.querySelector(".search-result-img");
        [infoArea, imgEl].forEach(el => {
          el.style.cursor = "pointer";
          el.addEventListener("click", () => {
            window.location.href = `sanpham.html?search=${encodeURIComponent(p.name)}`;
          });
        });

        // Bấm thêm vào giỏ hàng
        const addBtn = itemDiv.querySelector(".btn-search-add");
        addBtn.addEventListener("click", (event) => {
          event.stopPropagation();
          const cartItem = { id: "product-" + p.id, name: p.name, price: p.price, image: p.image };
          if (window.LumiaCart && typeof window.LumiaCart.add === "function") {
            window.LumiaCart.add(cartItem);
            window.LumiaCart.open();
          } else {
            alert(`Đã thêm "${p.name}" vào giỏ hàng!`);
          }
        });

        resultsGrid.appendChild(itemDiv);
      });

      // Nút xem tất cả
      viewAllBtn.href = `sanpham.html?search=${encodeURIComponent(query)}`;
      viewAllBtn.textContent = `Xem tất cả ${matched.length} sản phẩm`;
      viewAllBtn.style.display = "block";
    }
  }

  // Lắng nghe sự kiện gõ
  let searchDebounce;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      performSearch(searchInput.value);
    }, 200);
  });

  // Hỗ trợ bấm Enter để tìm kiếm (chuyển hướng qua trang sanpham.html)
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (query) {
        window.location.href = `sanpham.html?search=${encodeURIComponent(query)}`;
      }
    }
  });

  // Hỗ trợ nhấn vào gợi ý
  document.querySelectorAll(".search-suggestions .tag").forEach(tag => {
    tag.addEventListener("click", (e) => {
      e.stopPropagation(); // ngăn sự kiện click document làm ẩn dropdown
      const q = tag.dataset.query;
      searchInput.value = q;
      performSearch(q);
    });
  });
})();


/* ══════════════════════════════════════════
   14. PAGE LOAD — Greeting console message
══════════════════════════════════════════ */
console.log(
  "%cLumia Fine Jewellery\n%cWebsite được thiết kế bởi sinh viên — Môn Thiết Kế Web",
  "color:#c8a96e;font-size:20px;font-weight:bold;font-family:serif;",
  "color:#888;font-size:12px;"
);


/* ══════════════════════════════════════════
   15. GLOBAL COLLECTION POPUP MODAL SYSTEM
══════════════════════════════════════════ */
(function initGlobalBstPopup() {
  "use strict";

  // Dynamically inject the popup overlay HTML if it doesn't already exist.
  const injectBstPopupHTML = () => {
    if (document.getElementById("bstOverlay")) return;

    const popupHTML = `
      <div class="bst-overlay" id="bstOverlay">
        <div class="bst-modal" id="bstModal">
          <div class="bst-modal-header">
            <div class="bst-modal-header-left">
              <div class="bst-modal-gem-icon"><i class="fa fa-gem"></i></div>
              <div>
                <h2 class="bst-modal-title" id="bstModalTitle">Bộ Sưu Tập</h2>
                <p class="bst-modal-subtitle" id="bstModalSubtitle">Lumia Fine Jewellery</p>
              </div>
            </div>
            <button class="bst-close" id="bstClose" title="Đóng"><i class="fa fa-times"></i></button>
          </div>
          <div class="bst-modal-divider">
            <div class="bst-modal-divider-line"></div>
            <span class="bst-modal-divider-gem">◆</span>
            <div class="bst-modal-divider-line"></div>
          </div>
          <div class="bst-modal-body">
            <p class="bst-count" id="bstCount">Đang tải...</p>
            <div class="bst-products-grid" id="bstProductsGrid"></div>
          </div>
          <div class="bst-modal-footer">
            <span class="bst-footer-note"><i class="fa fa-shield-alt" style="color:var(--gold,#c8a96e);margin-right:5px;"></i>Bảo hành chính hãng · Giao hàng toàn quốc</span>
            <a href="sanpham.html" class="bst-btn-view-all" id="bstViewAllBtn">
              <i class="fa fa-th-large"></i> Xem Tất Cả Sản Phẩm
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", popupHTML);
  };

  const CAT_LABELS = {
    "nhan":       "Nhẫn Kim Cương",
    "vong":       "Vòng & Lắc Tay",
    "day-chuyen": "Dây Chuyền",
    "bong-tai":   "Bông Tai"
  };

  function formatVND(n) {
    return n.toLocaleString('vi-VN') + '₫';
  }

  function renderStars(r) {
    let s = '';
    for (let i = 1; i <= 5; i++) s += i <= r ? '★' : '☆';
    return s;
  }

  function openPopup(cat) {
    injectBstPopupHTML();

    const overlay = document.getElementById('bstOverlay');
    const titleEl = document.getElementById('bstModalTitle');
    const subtitleEl = document.getElementById('bstModalSubtitle');
    const countEl = document.getElementById('bstCount');
    const grid = document.getElementById('bstProductsGrid');
    const viewAllBtn = document.getElementById('bstViewAllBtn');
    const closeBtn = document.getElementById('bstClose');

    const products = (window.Lumia_PRODUCTS || []).filter(p => p.cat === cat);
    const label = CAT_LABELS[cat] || cat;

    titleEl.textContent = label;
    subtitleEl.textContent = 'Bộ Sưu Tập · Lumia Fine Jewellery';
    countEl.innerHTML = `Tìm thấy <span>${products.length}</span> sản phẩm trong bộ sưu tập này`;
    viewAllBtn.href = `sanpham.html?cat=${cat}`;

    grid.innerHTML = '';
    products.forEach(p => {
      let badgeHTML = '';
      if (p.badge === 'new') {
        const txt = p.id === 4 ? 'Hot' : 'Mới';
        badgeHTML = `<span class="bst-badge bst-badge-new">${txt}</span>`;
      } else if (p.badge === 'sale' && p.oldPrice) {
        const pct = Math.round((1 - p.price / p.oldPrice) * 100);
        badgeHTML = `<span class="bst-badge bst-badge-sale">-${pct}%</span>`;
      }

      const priceHTML = p.oldPrice
        ? `<span class="bst-price-new">${formatVND(p.price)}</span><span class="bst-price-old">${formatVND(p.oldPrice)}</span>`
        : `<span class="bst-price-new">${formatVND(p.price)}</span>`;

      const card = document.createElement('div');
      card.className = 'bst-product-card';
      card.innerHTML = `
        <div class="bst-product-img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy"/>
          ${badgeHTML}
          <div class="bst-product-actions">
            <button title="Yêu thích" data-action="wish" data-id="${p.id}"><i class="fa fa-heart"></i></button>
            <button title="Thêm vào giỏ" data-action="cart" data-id="${p.id}"><i class="fa fa-shopping-bag"></i></button>
          </div>
        </div>
        <div class="bst-product-info">
          <span class="bst-product-cat">${CAT_LABELS[p.cat] || p.cat}</span>
          <h4>${p.name}</h4>
          <div class="bst-product-stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
          <div class="bst-product-price">${priceHTML}</div>
        </div>
      `;

      // Giỏ hàng
      card.querySelector('[data-action="cart"]').addEventListener('click', e => {
        e.stopPropagation();
        if (window.LumiaCart && typeof window.LumiaCart.add === 'function') {
          window.LumiaCart.add({ id: 'product-' + p.id, name: p.name, price: p.price, image: p.image });
          window.LumiaCart.open();
        } else if (typeof showToast === 'function') {
          showToast('✓ Đã thêm "' + p.name + '" vào giỏ hàng!');
        }
      });

      // Yêu thích
      card.querySelector('[data-action="wish"]').addEventListener('click', e => {
        e.stopPropagation();
        if (window.LumiaWishlist && typeof window.LumiaWishlist.toggle === 'function') {
          window.LumiaWishlist.toggle({ id: 'product-' + p.id, name: p.name, price: p.price, image: p.image });
        } else if (typeof showToast === 'function') {
          showToast('♡ Đã thêm vào danh sách yêu thích!');
        }
      });

      // Click card → sang trang sản phẩm
      card.addEventListener('click', () => {
        window.location.href = `sanpham.html?search=${encodeURIComponent(p.name)}`;
      });

      grid.appendChild(card);
    });

    const closePopup = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    closeBtn.onclick = closePopup;
    overlay.onclick = e => { if (e.target === overlay) closePopup(); };

    const escHandler = e => {
      if (e.key === 'Escape') {
        closePopup();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Bind click event listeners using event delegation
  const initClickDelegation = () => {
    // 1. Dropdown links
    document.body.addEventListener("click", e => {
      const link = e.target.closest(".nav-cat-link");
      if (link) {
        e.preventDefault();
        const cat = link.dataset.cat;
        openPopup(cat);
      }
    });

    // 2. Category cards
    document.body.addEventListener("click", e => {
      const card = e.target.closest(".cat-card[data-cat]");
      if (card) {
        e.preventDefault();
        const cat = card.dataset.cat;
        openPopup(cat);
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initClickDelegation);
  } else {
    initClickDelegation();
  }
})();

