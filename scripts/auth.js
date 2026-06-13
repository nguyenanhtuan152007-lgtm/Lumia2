/**
 * Lumia – Fine Jewellery Website
 * auth.js — Handles all user registration, login, profile management,
 * order history tracking, and dynamic UI updates.
 */

"use strict";

(function initAuthSystem() {
  // --- HELPERS ---
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showToastMsg(msg) {
    if (typeof showToast === "function") {
      showToast(msg);
    } else {
      // Fallback simple alert if showToast is not defined
      alert(msg);
    }
  }

  // --- HEADER AUTH STATE RENDERING ---
  function renderHeaderAuth() {
    // Find the header icons container
    const headerIcons = document.querySelector('.header-main .header-icons') || document.querySelector('.header-icons');
    if (!headerIcons) return;

    // Remove existing widgets to re-render cleanly
    const existingMenu = document.getElementById('userProfileMenu');
    const existingRegBtn = document.getElementById('openRegisterModal');
    if (existingMenu) existingMenu.remove();
    if (existingRegBtn) existingRegBtn.remove();

    const currentUser = JSON.parse(localStorage.getItem('lumia_current_user'));

    if (currentUser) {
      // Logged in: Render user avatar & dropdown
      const menuDiv = document.createElement('div');
      menuDiv.className = 'user-profile-menu';
      menuDiv.id = 'userProfileMenu';
      menuDiv.innerHTML = `
        <div class="user-profile-trigger" id="userProfileTrigger" title="Tài Khoản Hội Viên">
          <i class="fa fa-user-circle"></i>
          <span class="user-name">${currentUser.firstname}</span>
          <i class="fa fa-chevron-down fa-xs dropdown-arrow"></i>
        </div>
        <div class="user-dropdown" id="userDropdown">
          <div class="user-dropdown-header">
            <div class="user-dropdown-avatar"><i class="fa fa-user"></i></div>
            <div class="user-dropdown-info">
              <h4 id="dropdownUserFullName">${currentUser.lastname} ${currentUser.firstname}</h4>
              <p id="dropdownUserEmail">${currentUser.email}</p>
            </div>
          </div>
          <ul class="user-dropdown-list">
            <li><a href="#" id="viewAccountBtn"><i class="fa fa-id-card"></i> Thông tin tài khoản</a></li>
            <li><a href="#" id="viewOrdersBtn"><i class="fa fa-history"></i> Lịch sử mua hàng</a></li>
            <li class="divider"></li>
            <li><a href="#" id="logoutBtn" class="logout-link"><i class="fa fa-sign-out-alt"></i> Đăng xuất</a></li>
          </ul>
        </div>
      `;
      headerIcons.appendChild(menuDiv);

      // Dropdown toggle trigger
      const trigger = menuDiv.querySelector('#userProfileTrigger');
      const dropdown = menuDiv.querySelector('#userDropdown');

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        menuDiv.classList.toggle('open');
        dropdown.classList.toggle('open');
      });

      // Close dropdown click outside
      document.addEventListener('click', (e) => {
        if (!menuDiv.contains(e.target)) {
          menuDiv.classList.remove('open');
          dropdown.classList.remove('open');
        }
      });

      // Bind dropdown menu actions
      menuDiv.querySelector('#viewAccountBtn').addEventListener('click', (e) => {
        e.preventDefault();
        openDashboardModal('account');
        menuDiv.classList.remove('open');
        dropdown.classList.remove('open');
      });

      menuDiv.querySelector('#viewOrdersBtn').addEventListener('click', (e) => {
        e.preventDefault();
        openDashboardModal('orders');
        menuDiv.classList.remove('open');
        dropdown.classList.remove('open');
      });

      menuDiv.querySelector('#logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
      });
    } else {
      // Guest: Render register button
      const regBtn = document.createElement('button');
      regBtn.className = 'btn-register-header';
      regBtn.id = 'openRegisterModal';
      regBtn.title = 'Đăng Ký Tài Khoản';
      regBtn.innerHTML = `<i class="fa fa-user-plus"></i><span>Đăng Ký</span>`;
      headerIcons.appendChild(regBtn);

      // Open register/login modal
      regBtn.addEventListener('click', () => {
        const modal = document.getElementById('registerModal');
        if (modal) {
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
          switchTab('register');
        }
      });
    }
  }

  // --- REGISTRATION & LOGIN MODAL HANDLERS ---
  // Setup close events for existing register modal
  function setupRegisterModalEvents() {
    const modal = document.getElementById("registerModal");
    const closeBtn = document.getElementById("regClose");
    if (!modal) return;

    if (closeBtn) closeBtn.addEventListener("click", closeRegModal);
    modal.addEventListener("click", e => { if (e.target === modal) closeRegModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeRegModal(); });

    function closeRegModal() {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  window.switchTab = function(tab) {
    const pRegister = document.getElementById("panelRegister");
    const pLogin = document.getElementById("panelLogin");
    const tRegister = document.getElementById("tabRegister");
    const tLogin = document.getElementById("tabLogin");

    if (pRegister) pRegister.classList.toggle("active", tab === "register");
    if (pLogin) pLogin.classList.toggle("active", tab === "login");
    if (tRegister) tRegister.classList.toggle("active", tab === "register");
    if (tLogin) tLogin.classList.toggle("active", tab === "login");
  };

  window.submitRegister = function() {
    const last = document.getElementById("reg-lastname").value.trim();
    const first = document.getElementById("reg-firstname").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim();
    const pass = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;
    const agreed = document.getElementById("reg-agree").checked;
    const dob = document.getElementById("reg-dob") ? document.getElementById("reg-dob").value : "";

    if (!last || !first) { showToastMsg("✗ Vui lòng nhập họ tên đầy đủ!"); return; }
    if (!email) { showToastMsg("✗ Vui lòng nhập email!"); return; }
    if (!validateEmail(email)) { showToastMsg("✗ Email không đúng định dạng!"); return; }
    if (pass.length < 8) { showToastMsg("✗ Mật khẩu phải có ít nhất 8 ký tự!"); return; }
    if (pass !== confirm) { showToastMsg("✗ Mật khẩu xác nhận không khớp!"); return; }
    if (!agreed) { showToastMsg("✗ Vui lòng đồng ý với điều khoản dịch vụ!"); return; }

    const users = JSON.parse(localStorage.getItem("lumia_users")) || [];
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      showToastMsg("✗ Email này đã được đăng ký!");
      return;
    }

    const newUser = {
      lastname: last,
      firstname: first,
      email: email,
      phone: phone,
      password: pass,
      dob: dob,
      orders: []
    };

    users.push(newUser);
    localStorage.setItem("lumia_users", JSON.stringify(users));
    localStorage.setItem("lumia_current_user", JSON.stringify(newUser));

    const regForm = document.getElementById("regForm");
    const regSuccess = document.getElementById("regSuccess");
    if (regForm && regSuccess) {
      regForm.style.display = "none";
      regSuccess.classList.add("active");
    }

    showToastMsg("✓ Đăng ký tài khoản thành công!");

    setTimeout(() => {
      const modal = document.getElementById("registerModal");
      if (modal) modal.classList.remove("active");
      document.body.style.overflow = "";

      if (regForm && regSuccess) {
        regForm.style.display = "block";
        regSuccess.classList.remove("active");
        document.getElementById("reg-lastname").value = "";
        document.getElementById("reg-firstname").value = "";
        document.getElementById("reg-email").value = "";
        document.getElementById("reg-phone").value = "";
        document.getElementById("reg-password").value = "";
        document.getElementById("reg-confirm").value = "";
        document.getElementById("reg-agree").checked = false;
        if (document.getElementById("reg-dob")) document.getElementById("reg-dob").value = "";
      }

      renderHeaderAuth();
    }, 1500);
  };

  window.submitLogin = function() {
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-password").value;
    if (!email || !pass) { showToastMsg("✗ Vui lòng nhập đầy đủ thông tin!"); return; }

    const users = JSON.parse(localStorage.getItem("lumia_users")) || [];
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);

    if (!matchedUser) {
      showToastMsg("✗ Sai email hoặc mật khẩu!");
      return;
    }

    localStorage.setItem("lumia_current_user", JSON.stringify(matchedUser));
    showToastMsg("✓ Đăng nhập thành công!");

    setTimeout(() => {
      const modal = document.getElementById("registerModal");
      if (modal) modal.classList.remove("active");
      document.body.style.overflow = "";

      document.getElementById("login-email").value = "";
      document.getElementById("login-password").value = "";

      renderHeaderAuth();
      
      // If on checkout page, auto-fill details after login
      if (window.location.pathname.includes('dathang.html')) {
        fillCheckoutDetails();
      }
    }, 1200);
  };

  window.logout = function() {
    localStorage.removeItem("lumia_current_user");
    showToastMsg("✓ Đã đăng xuất!");
    renderHeaderAuth();
    closeDashboardModal();

    if (window.location.pathname.includes('dathang.html')) {
      setTimeout(() => window.location.reload(), 800);
    }
  };

  // --- USER DASHBOARD MODAL DYNAMIC INJECTION ---
  function injectDashboardModal() {
    if (document.getElementById('userDashboardModal')) return;

    const modalDiv = document.createElement('div');
    modalDiv.className = 'db-modal-overlay';
    modalDiv.id = 'userDashboardModal';
    modalDiv.innerHTML = `
      <div class="db-modal">
        <div class="db-modal-header">
          <button class="db-close" id="dbCloseBtn"><i class="fa fa-times"></i></button>
          <h2>Bảng Điều Khiển Hội Viên</h2>
          <p>Đặc quyền dành riêng cho thành viên Lumia Fine Jewellery</p>
        </div>
        <div class="db-modal-tabs">
          <button class="db-tab active" id="dbTabAccount">Thông Tin Tài Khoản</button>
          <button class="db-tab" id="dbTabOrders">Lịch Sử Mua Hàng</button>
        </div>
        <div class="db-modal-body">
          <!-- Account Panel -->
          <div class="db-panel active" id="dbPanelAccount">
            <form id="dbAccountForm" onsubmit="event.preventDefault(); saveProfile();">
              <div class="db-form-row">
                <div class="db-form-group">
                  <label>Họ <span class="req">*</span></label>
                  <div class="db-input-icon">
                    <i class="fa fa-user"></i>
                    <input class="db-input" id="db-lastname" type="text" required />
                  </div>
                </div>
                <div class="db-form-group">
                  <label>Tên <span class="req">*</span></label>
                  <div class="db-input-icon">
                    <i class="fa fa-user"></i>
                    <input class="db-input" id="db-firstname" type="text" required />
                  </div>
                </div>
              </div>
              <div class="db-form-group">
                <label>Email (Tài khoản đăng nhập)</label>
                <div class="db-input-icon">
                  <i class="fa fa-envelope"></i>
                  <input class="db-input" id="db-email" type="email" disabled />
                </div>
              </div>
              <div class="db-form-group">
                <label>Số Điện Thoại</label>
                <div class="db-input-icon">
                  <i class="fa fa-phone"></i>
                  <input class="db-input" id="db-phone" type="tel" />
                </div>
              </div>
              <div class="db-form-group">
                <label>Ngày Sinh</label>
                <div class="db-input-icon">
                  <i class="fa fa-birthday-cake"></i>
                  <input class="db-input" id="db-dob" type="date" />
                </div>
              </div>
              <button class="db-submit" type="submit">
                <i class="fa fa-save"></i> &nbsp;Cập Nhật Thông Tin
              </button>
            </form>
          </div>
          
          <!-- Orders Panel -->
          <div class="db-panel" id="dbPanelOrders">
            <div id="dbOrdersList" class="orders-list">
              <!-- Dynamic order listings -->
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalDiv);

    // Bind close events
    modalDiv.querySelector('#dbCloseBtn').addEventListener('click', closeDashboardModal);
    modalDiv.addEventListener('click', (e) => {
      if (e.target === modalDiv) closeDashboardModal();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeDashboardModal(); });

    // Bind tab controls
    const tabAccount = modalDiv.querySelector('#dbTabAccount');
    const tabOrders = modalDiv.querySelector('#dbTabOrders');
    const panelAccount = modalDiv.querySelector('#dbPanelAccount');
    const panelOrders = modalDiv.querySelector('#dbPanelOrders');

    tabAccount.addEventListener('click', () => {
      tabAccount.classList.add('active');
      tabOrders.classList.remove('active');
      panelAccount.classList.add('active');
      panelOrders.classList.remove('active');
    });

    tabOrders.addEventListener('click', () => {
      tabOrders.classList.add('active');
      tabAccount.classList.remove('active');
      panelOrders.classList.add('active');
      panelAccount.classList.remove('active');
      renderOrderHistory();
    });
  }

  window.openDashboardModal = function(tab = 'account') {
    injectDashboardModal();

    const modal = document.getElementById('userDashboardModal');
    if (!modal) return;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const currentUser = JSON.parse(localStorage.getItem("lumia_current_user"));
    if (currentUser) {
      document.getElementById("db-lastname").value = currentUser.lastname || '';
      document.getElementById("db-firstname").value = currentUser.firstname || '';
      document.getElementById("db-email").value = currentUser.email || '';
      document.getElementById("db-phone").value = currentUser.phone || '';
      document.getElementById("db-dob").value = currentUser.dob || '';
    }

    const tabAccount = document.getElementById('dbTabAccount');
    const tabOrders = document.getElementById('dbTabOrders');
    const panelAccount = document.getElementById('dbPanelAccount');
    const panelOrders = document.getElementById('dbPanelOrders');

    if (tab === 'account') {
      tabAccount.classList.add('active');
      tabOrders.classList.remove('active');
      panelAccount.classList.add('active');
      panelOrders.classList.remove('active');
    } else {
      tabOrders.classList.add('active');
      tabAccount.classList.remove('active');
      panelOrders.classList.add('active');
      panelAccount.classList.remove('active');
      renderOrderHistory();
    }
  };

  window.closeDashboardModal = function() {
    const modal = document.getElementById('userDashboardModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.saveProfile = function() {
    const last = document.getElementById("db-lastname").value.trim();
    const first = document.getElementById("db-firstname").value.trim();
    const phone = document.getElementById("db-phone").value.trim();
    const dob = document.getElementById("db-dob").value;

    if (!last || !first) { showToastMsg("✗ Vui lòng điền họ tên đầy đủ!"); return; }

    const currentUser = JSON.parse(localStorage.getItem("lumia_current_user"));
    if (!currentUser) return;

    currentUser.lastname = last;
    currentUser.firstname = first;
    currentUser.phone = phone;
    currentUser.dob = dob;

    // Save in users database
    const users = JSON.parse(localStorage.getItem("lumia_users")) || [];
    const idx = users.findIndex(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
    if (idx !== -1) {
      users[idx].lastname = last;
      users[idx].firstname = first;
      users[idx].phone = phone;
      users[idx].dob = dob;
      localStorage.setItem("lumia_users", JSON.stringify(users));
    }

    localStorage.setItem("lumia_current_user", JSON.stringify(currentUser));
    showToastMsg("✓ Cập nhật thông tin thành công!");
    
    renderHeaderAuth();
  };

  // --- ORDER HISTORY RENDERER ---
  window.renderOrderHistory = function() {
    const container = document.getElementById('dbOrdersList');
    if (!container) return;

    const currentUser = JSON.parse(localStorage.getItem("lumia_current_user"));
    if (!currentUser) {
      container.innerHTML = `<p style="text-align:center;font-size:0.8rem;color:#888;padding:20px 0;">Vui lòng đăng nhập để xem đơn hàng.</p>`;
      return;
    }

    const users = JSON.parse(localStorage.getItem("lumia_users")) || [];
    const dbUser = users.find(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
    const orders = dbUser ? (dbUser.orders || []) : [];

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="orders-empty">
          <div class="orders-empty-icon"><i class="fa fa-shopping-bag"></i></div>
          <h4>Lịch Sử Mua Hàng Trống</h4>
          <p>Bạn chưa thực hiện đơn hàng nào tại Lumia Fine Jewellery.</p>
          <a href="sanpham.html" class="orders-empty-btn" onclick="closeDashboardModal()">Khám Phá Ngay</a>
        </div>
      `;
      return;
    }

    function fmtVND(num) {
      return num.toLocaleString("vi-VN") + "₫";
    }

    container.innerHTML = orders.map(order => {
      const statusClasses = {
        'Đang xử lý': 'processing',
        'Đang giao': 'shipping',
        'Đã giao': 'completed',
        'Đã hủy': 'cancelled'
      };
      const statusClass = statusClasses[order.status] || 'processing';

      const itemsHtml = order.items.map(item => `
        <div class="order-detail-item">
          <div class="order-detail-img">
            ${item.image 
              ? `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<i class=\\'fa fa-gem\\'></i>'">`
              : `<i class="fa fa-gem"></i>`}
          </div>
          <div class="order-detail-info">
            <h5 class="order-detail-name">${item.name}</h5>
            <div class="order-detail-qty-price">Số lượng: ${item.qty} &nbsp;|&nbsp; ${fmtVND(item.price)}</div>
          </div>
        </div>
      `).join('');

      return `
        <div class="order-card" id="orderCard-${order.orderId}">
          <div class="order-card-header" onclick="toggleOrderCard('${order.orderId}')">
            <div class="order-meta">
              <span class="order-id">${order.orderId}</span>
              <span class="order-date">${order.date}</span>
            </div>
            <div class="order-status-wrap">
              <span class="order-total">${fmtVND(order.total)}</span>
              <span class="order-status ${statusClass}">${order.status}</span>
              <i class="fa fa-chevron-down order-toggle-icon"></i>
            </div>
          </div>
          <div class="order-card-details">
            <div class="order-details-grid">
              <div class="order-details-items">
                ${itemsHtml}
              </div>
              <div class="order-details-shipping">
                <h5>Thông Tin Nhận Hàng</h5>
                <div class="order-shipping-info">
                  <div><strong>Người nhận:</strong> ${order.recipientName}</div>
                  <div><strong>Điện thoại:</strong> ${order.recipientPhone}</div>
                  <div><strong>Địa chỉ:</strong> ${order.recipientAddress}</div>
                  <div class="order-summary-row" style="margin-top: 15px;">
                    <span>Tạm tính:</span>
                    <span>${fmtVND(order.subtotal)}</span>
                  </div>
                  <div class="order-summary-row">
                    <span>Phí vận chuyển:</span>
                    <span>${order.shippingFee === 0 ? 'Miễn phí' : fmtVND(order.shippingFee)}</span>
                  </div>
                  <div class="order-summary-row total">
                    <span>Tổng cộng:</span>
                    <span>${fmtVND(order.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  window.toggleOrderCard = function(orderId) {
    const card = document.getElementById(`orderCard-${orderId}`);
    if (card) {
      card.classList.toggle('open');
    }
  };

  // --- CHECKOUT INTERCEPTION ---
  function fillCheckoutDetails() {
    const currentUser = JSON.parse(localStorage.getItem("lumia_current_user"));
    if (!currentUser) return;

    const nameInput = document.getElementById("co-name");
    const phoneInput = document.getElementById("co-phone");
    const emailInput = document.getElementById("co-email");

    if (nameInput && !nameInput.value) nameInput.value = `${currentUser.lastname} ${currentUser.firstname}`;
    if (phoneInput && !phoneInput.value) phoneInput.value = currentUser.phone || '';
    if (emailInput && !emailInput.value) emailInput.value = currentUser.email || '';
  }

  function setupCheckoutInterceptor() {
    if (!window.location.pathname.includes('dathang.html')) return;

    fillCheckoutDetails();

    const originalSubmit = window.submitCheckout;
    if (typeof originalSubmit === 'function') {
      window.submitCheckout = function() {
        const name = document.getElementById("co-name")?.value.trim();
        const phone = document.getElementById("co-phone")?.value.trim();
        const email = document.getElementById("co-email")?.value.trim();
        const address = document.getElementById("co-address")?.value.trim();

        const cartKey = "Lumia_cart";
        const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

        if (!cart.length) return;
        if (!name || !phone || !email) {
          originalSubmit();
          return;
        }

        const loggedUser = JSON.parse(localStorage.getItem("lumia_current_user"));
        if (loggedUser) {
          const orderId = "ORD-LM-" + Date.now().toString().slice(-6);
          const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

          const deliveryOpt = document.querySelector('input[name="delivery"]:checked')?.value || 'standard';
          const shippingFee = deliveryOpt === 'express' ? 50000 : 0;

          const totalText = document.getElementById("co-total")?.textContent || "0";
          const total = parseInt(totalText.replace(/[^\d]/g, "")) || (subtotal + shippingFee);

          const order = {
            orderId: orderId,
            date: new Date().toLocaleDateString("vi-VN") + " " + new Date().toLocaleTimeString("vi-VN"),
            items: cart,
            subtotal: subtotal,
            shippingFee: shippingFee,
            total: total,
            status: "Đang xử lý",
            recipientName: name,
            recipientPhone: phone,
            recipientAddress: address || "Không có"
          };

          const users = JSON.parse(localStorage.getItem("lumia_users")) || [];
          const userIdx = users.findIndex(u => u.email.toLowerCase() === loggedUser.email.toLowerCase());
          if (userIdx !== -1) {
            if (!users[userIdx].orders) users[userIdx].orders = [];
            users[userIdx].orders.unshift(order);
            localStorage.setItem("lumia_users", JSON.stringify(users));

            loggedUser.orders = users[userIdx].orders;
            localStorage.setItem("lumia_current_user", JSON.stringify(loggedUser));
          }
        }

        originalSubmit();
      };
    }
  }

  // --- INITIALIZE SYSTEM ---
  function init() {
    renderHeaderAuth();
    setupRegisterModalEvents();

    // Setup checkout hook if on order page
    setTimeout(setupCheckoutInterceptor, 200);
  }

  // Run immediately when script is parsed (if DOM elements exist) or on DOMContentLoaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
