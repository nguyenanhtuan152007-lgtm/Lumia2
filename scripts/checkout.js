/**
 * Lumia – Fine Jewellery Website
 * checkout.js — Handles order calculations, delivery & payment options, 
 * promo code validation, and order submissions on dathang.html.
 */

"use strict";

(function initCheckout() {
  const CART_KEY = "Lumia_cart";

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY));
      if (Array.isArray(saved)) return saved;
    } catch(e) {}
    return [];
  }

  function fmt(n) { return n.toLocaleString("vi-VN") + "₫"; }

  let cart = loadCart();
  let shippingFee = 0;
  let discountAmt = 0;
  let serviceAmt = 0;

  // Render cart items on left
  function renderCartItems() {
    const container = document.getElementById("coCartItems");
    if (!container) return;
    if (!cart.length) {
      // Hide checkout grid, show full empty-cart banner
      const grid = document.querySelector(".checkout-grid");
      const breadcrumb = document.querySelector(".checkout-breadcrumb");
      if (grid) grid.style.display = "none";
      if (breadcrumb) breadcrumb.style.display = "none";

      // Insert empty state banner after breadcrumb
      const page = document.querySelector(".checkout-page > div");
      if (page && !document.getElementById("emptyCartBanner")) {
        const banner = document.createElement("div");
        banner.id = "emptyCartBanner";
        banner.style.cssText = `
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          padding: 80px 24px; text-align:center; max-width:480px; margin:0 auto;
        `;
        banner.innerHTML = `
          <div style="
            width:96px;height:96px;border-radius:50%;
            background:linear-gradient(135deg,rgba(200,169,110,0.12),rgba(200,169,110,0.03));
            border:1.5px solid rgba(200,169,110,0.25);
            display:flex;align-items:center;justify-content:center;
            margin-bottom:28px;
          ">
            <i class="fa fa-shopping-bag" style="font-size:2.2rem;color:rgba(200,169,110,0.5);"></i>
          </div>
          <h2 style="
            font-family:var(--ff-serif,'Cormorant Garamond',serif);
            font-size:1.9rem;font-weight:300;letter-spacing:0.08em;
            color:var(--dark,#1a1409);margin:0 0 12px;
          ">Giỏ Hàng Đang Trống</h2>
          <p style="
            font-size:0.85rem;color:var(--text-light,#999);line-height:1.8;
            margin-bottom:36px;max-width:320px;
          ">Bạn chưa có sản phẩm nào trong giỏ hàng.<br/>Hãy khám phá bộ sưu tập trang sức cao cấp của Lumia.</p>
          <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;">
            <a href="sanpham.html" style="
              display:inline-flex;align-items:center;gap:9px;
              padding:14px 32px;
              background:linear-gradient(135deg,var(--gold-dark,#b8956a),var(--gold,#c8a96e));
              border:none;color:var(--dark,#1a1409);
              font-family:var(--ff-sans,'Montserrat',sans-serif);
              font-size:0.75rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;
              text-decoration:none;border-radius:2px;
              box-shadow:0 6px 20px rgba(200,169,110,0.3);
              transition:all 0.25s ease;
            ">
              <i class="fa fa-gem"></i> Khám Phá Sản Phẩm
            </a>
            <a href="bst.html" style="
              display:inline-flex;align-items:center;gap:9px;
              padding:14px 28px;
              background:transparent;
              border:1px solid var(--border,#e0d5c5);
              color:var(--text-light,#888);
              font-family:var(--ff-sans,'Montserrat',sans-serif);
              font-size:0.75rem;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;
              text-decoration:none;border-radius:2px;
              transition:all 0.25s ease;
            " onmouseover="this.style.borderColor='var(--gold,#c8a96e)';this.style.color='var(--gold-dark,#b8956a)'"
               onmouseout="this.style.borderColor='var(--border,#e0d5c5)';this.style.color='var(--text-light,#888)'">
              <i class="fa fa-th-large"></i> Bộ Sưu Tập
            </a>
          </div>
          <div style="
            margin-top:40px;padding-top:32px;border-top:1px solid var(--border,#e8dfd0);
            display:flex;gap:28px;flex-wrap:wrap;justify-content:center;
          ">
            <div style="display:flex;align-items:center;gap:8px;font-size:0.72rem;color:var(--text-light,#aaa);">
              <i class="fa fa-truck" style="color:var(--gold,#c8a96e);"></i> Giao hàng miễn phí
            </div>
            <div style="display:flex;align-items:center;gap:8px;font-size:0.72rem;color:var(--text-light,#aaa);">
              <i class="fa fa-undo" style="color:var(--gold,#c8a96e);"></i> Đổi trả 30 ngày
            </div>
            <div style="display:flex;align-items:center;gap:8px;font-size:0.72rem;color:var(--text-light,#aaa);">
              <i class="fa fa-shield-alt" style="color:var(--gold,#c8a96e);"></i> Bảo hành 12 tháng
            </div>
          </div>
        `;
        page.appendChild(banner);
      }
      return;
    }
    container.innerHTML = cart.map(item => `
      <div class="co-item">
        <div class="co-item-img">
          ${item.image
            ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<div class=\\'co-img-placeholder\\'><i class=\\'fa fa-gem\\'></i></div>'">`
            : `<div class="co-img-placeholder"><i class="fa fa-gem"></i></div>`}
        </div>
        <div class="co-item-info">
          <h4 class="co-item-name">${item.name}</h4>
          <div class="co-item-qty">Số lượng: ${item.qty}</div>
          <div class="co-item-price">${fmt(item.price * item.qty)}</div>
        </div>
      </div>
    `).join("");
  }

  // Render summary on right
  function renderSummary() {
    const container = document.getElementById("coSummaryItems");
    if (!container) return;
    container.innerHTML = cart.map(item => `
      <div class="co-sum-item">
        <div class="co-sum-img">
          ${item.image
            ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<div class=\\'placeholder-icon\\'><i class=\\'fa fa-gem\\'></i></div>'">`
            : `<div class="placeholder-icon"><i class="fa fa-gem"></i></div>`}
        </div>
        <div class="co-sum-name">
          ${item.name}
          <span class="co-sum-qty">x${item.qty}</span>
        </div>
        <div class="co-sum-price">${fmt(item.price * item.qty)}</div>
      </div>
    `).join("");
    updateTotals();
  }

  function getSubtotal() {
    return cart.reduce((s, i) => s + i.price * i.qty, 0);
  }

  function updateTotals() {
    const sub = getSubtotal();
    const total = sub + shippingFee - discountAmt + serviceAmt;

    document.getElementById("co-subtotal").textContent = fmt(sub);

    const shipEl = document.getElementById("co-shipping");
    if (shippingFee === 0) {
      shipEl.textContent = "Miễn phí";
      shipEl.className = "co-free";
    } else {
      shipEl.textContent = fmt(shippingFee);
      shipEl.className = "";
    }

    if (discountAmt > 0) {
      document.getElementById("co-discount-row").style.display = "flex";
      document.getElementById("co-discount-amt").textContent = "−" + fmt(discountAmt);
    } else {
      document.getElementById("co-discount-row").style.display = "none";
    }

    if (serviceAmt > 0) {
      document.getElementById("co-service-row").style.display = "flex";
      document.getElementById("co-service-amt").textContent = "+" + fmt(serviceAmt);
    } else {
      document.getElementById("co-service-row").style.display = "none";
    }

    document.getElementById("co-total").textContent = fmt(Math.max(0, total));
  }

  // Delivery selection
  document.querySelectorAll(".co-delivery-opt").forEach(opt => {
    opt.addEventListener("click", function() {
      document.querySelectorAll(".co-delivery-opt").forEach(o => o.classList.remove("selected"));
      this.classList.add("selected");
      this.querySelector("input").checked = true;
      const val = this.querySelector("input").value;
      shippingFee = val === "express" ? 50000 : 0;
      updateTotals();
    });
  });

  // Payment selection
  document.querySelectorAll(".co-pay-opt").forEach(opt => {
    opt.addEventListener("click", function() {
      document.querySelectorAll(".co-pay-opt").forEach(o => o.classList.remove("selected"));
      this.classList.add("selected");
      this.querySelector("input").checked = true;
    });
  });

  // Service checkboxes
  document.querySelectorAll(".co-service-chk").forEach(opt => {
    opt.addEventListener("click", function() {
      this.classList.toggle("checked");
      const price = parseInt(this.dataset.price) || 0;
      if (this.classList.contains("checked")) {
        serviceAmt += price;
      } else {
        serviceAmt -= price;
      }
      updateTotals();
    });
  });

  // Coupon (demo)
  window.applyCoupon = function() {
    const code = document.getElementById("co-coupon").value.trim().toUpperCase();
    if (code === "Lumia10") {
      discountAmt = Math.round(getSubtotal() * 0.1);
      updateTotals();
      if (typeof showToast === "function") showToast("✓ Áp dụng mã giảm 10% thành công!");
    } else if (code === "WELCOME") {
      discountAmt = 500000;
      updateTotals();
      if (typeof showToast === "function") showToast("✓ Áp dụng mã giảm 500.000₫ thành công!");
    } else {
      if (typeof showToast === "function") showToast("✗ Mã giảm giá không hợp lệ.");
    }
  };

  // Submit
  window.submitCheckout = function() {
    if (!cart.length) return;
    const name = document.getElementById("co-name").value.trim();
    const phone = document.getElementById("co-phone").value.trim();
    const email = document.getElementById("co-email").value.trim();
    const address = document.getElementById("co-address").value.trim();

    if (!name) { document.getElementById("co-name").focus(); if(typeof showToast==="function") showToast("✗ Vui lòng nhập họ tên!"); return; }
    if (!phone) { document.getElementById("co-phone").focus(); if(typeof showToast==="function") showToast("✗ Vui lòng nhập số điện thoại!"); return; }
    if (!email) { document.getElementById("co-email").focus(); if(typeof showToast==="function") showToast("✗ Vui lòng nhập email!"); return; }

    const orderId = "ORD-LM-" + Date.now().toString().slice(-6);
    document.getElementById("coSuccessName").textContent = name;
    document.getElementById("coSuccessPhone").textContent = phone;
    document.getElementById("coOrderId").textContent = orderId;
    document.getElementById("coSuccessModal").classList.add("active");
    document.body.style.overflow = "hidden";

    // Clear cart after order
    localStorage.removeItem(CART_KEY);
  };

  // Init
  renderCartItems();
  renderSummary();
})();
