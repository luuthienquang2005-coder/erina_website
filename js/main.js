/**
 * Erina COSMETICS — Flagship Frontend Interactions
 * Pure vanilla ES6, zero dependencies, GPU-friendly & accessible.
 */

(function () {
  'use strict';

  const products = Array.isArray(window.ERINA_PRODUCTS) ? window.ERINA_PRODUCTS : [];

  /* ---------- DOM References ---------- */
  const header = document.getElementById('site-header');
  const productGrid = document.getElementById('product-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const searchInput = document.getElementById('catalog-search-input');
  const backToTopBtn = document.getElementById('back-to-top');

  // Mobile Drawer
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-close');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  // Product Modal
  const modal = document.getElementById('product-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalOrigin = document.getElementById('modal-origin');
  const modalCode = document.getElementById('modal-code');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalTagline = document.getElementById('modal-tagline');
  const modalPrice = document.getElementById('modal-price');
  const modalVolume = document.getElementById('modal-volume');
  const modalIngredients = document.getElementById('modal-ingredients');
  const modalBenefits = document.getElementById('modal-benefits');
  const modalUsage = document.getElementById('modal-usage');
  const modalConsultBtn = document.getElementById('modal-consult-btn');

  // Contact Form & Toast
  const contactForm = document.getElementById('contact-form');
  const messageField = document.getElementById('cf-message');
  const inquiryTypeField = document.getElementById('cf-topic');
  const toast = document.getElementById('site-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastMessage = document.getElementById('toast-message');

  let activeCategory = 'all';
  let searchQuery = '';
  let currentProduct = null;
  let toastTimer = null;

  /* ---------- Utilities ---------- */
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function showToast(title, msg) {
    if (!toast) return;
    toastTitle.textContent = title;
    toastMessage.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 4500);
  }

  /* ---------- Render Product Cards ---------- */
  function renderProducts() {
    if (!productGrid) return;

    const q = normalizeText(searchQuery.trim());
    const filtered = products.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      const haystack = normalizeText(
        [item.name, item.shortName, item.code, item.categoryLabel, item.tagline, item.ingredients.join(' ')].join(' ')
      );
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div class="catalog-empty">
          <p style="font-size:15.5px;font-weight:600;color:var(--text-heading);margin-bottom:6px;">
            Không tìm thấy sản phẩm phù hợp với từ khóa "${searchQuery.replace(/</g, '&lt;')}"
          </p>
          <p style="font-size:13.8px;margin-bottom:16px;">
            Vui lòng thử lại với mã sản phẩm khác như E4, E9, E14, E16, VIP hoặc Cherry.
          </p>
          <button type="button" class="btn btn--outline btn--sm" id="reset-catalog-btn">
            Xem tất cả sản phẩm
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-catalog-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchQuery = '';
          activeCategory = 'all';
          if (searchInput) searchInput.value = '';
          filterTabs.forEach((tab) => tab.classList.toggle('is-active', tab.dataset.category === 'all'));
          renderProducts();
        });
      }
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'product-card';

      const isCover = item.imageStyle === 'cover-photo' || item.imageStyle === 'cover-clean';
      const isVip = item.category === 'vip';

      card.innerHTML = `
        <div class="product-card__stage ${isCover ? 'product-card__stage--cover' : ''}" data-open-product="${item.id}" role="button" tabindex="0" aria-label="Xem chi tiết ${item.name}">
          <span class="product-card__code ${isVip ? 'product-card__code--vip' : ''}">${item.code}</span>
          <span class="product-card__cat">${item.categoryLabel}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
        </div>
        <div class="product-card__body">
          <span class="product-card__meta">${item.volume}</span>
          <h3 class="product-card__title" data-open-product="${item.id}">${item.name}</h3>
          <p class="product-card__summary">${item.summary}</p>
          <div class="product-card__chips">
            ${item.ingredients
              .slice(0, 3)
              .map((ing) => `<span class="chip">${ing}</span>`)
              .join('')}
          </div>
          <div class="product-card__foot">
            <div>
              <span class="product-card__price-label">Giá tham khảo</span>
              <span class="product-card__price">${item.price}</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm" data-open-product="${item.id}">
              Xem chi tiết
            </button>
          </div>
        </div>
      `;

      fragment.appendChild(card);
    });

    // When showing full catalog (10 items), append a balanced 2-column consultation card to complete row 4 cleanly on desktop
    if (activeCategory === 'all' && !q && filtered.length === 10) {
      const promo = document.createElement('aside');
      promo.className = 'catalog-promo';
      promo.innerHTML = `
        <div>
          <div class="catalog-promo__eyebrow">TƯ VẤN CHUYÊN SÂU · ERINA COSMETICS</div>
          <h3 class="catalog-promo__title">Cần Gợi Ý Liệu Trình Riêng Hoặc Đăng Ký Đại Lý Phân Phối?</h3>
          <p class="catalog-promo__desc">
            Đội ngũ tư vấn của Công ty TNHH Xuất Nhập Khẩu MK Beauty sẵn sàng đồng hành hỗ trợ lựa chọn bộ sản phẩm phù hợp từng loại da, cũng như cung cấp chính sách chiết khấu hấp dẫn cho nhà phân phối toàn quốc.
          </p>
        </div>
        <div class="catalog-promo__actions">
          <a href="#lien-he" class="btn btn--ghost-light">Đăng ký tư vấn ngay</a>
          <a href="#lieu-trinh" class="btn btn--ghost-light" style="border-color:transparent;background:rgba(255,255,255,0.12);">Xem liệu trình 4 bước →</a>
        </div>
      `;
      fragment.appendChild(promo);
    }

    productGrid.innerHTML = '';
    productGrid.appendChild(fragment);
  }

  /* ---------- Category Filters & Live Search ---------- */
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Footer category shortcuts
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const cat = link.dataset.filterJump;
      if (!cat) return;
      activeCategory = cat;
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterTabs.forEach((t) => {
        const active = t.dataset.category === cat;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderProducts();
    });
  });

  /* ---------- Product Detail Modal ---------- */
  function openProductModal(productId) {
    const item = products.find((p) => p.id === productId);
    if (!item || !modal) return;
    currentProduct = item;

    modalImg.src = item.image;
    modalImg.alt = item.name;
    modalOrigin.textContent = item.origin;
    modalCode.textContent = item.code;
    modalCode.className = 'product-card__code ' + (item.category === 'vip' ? 'product-card__code--vip' : '');
    modalCode.style.position = 'static';
    modalCat.textContent = item.categoryLabel;
    modalCat.style.position = 'static';
    modalTitle.textContent = item.name;
    modalTagline.textContent = item.tagline;
    modalPrice.textContent = item.price;
    modalVolume.textContent = `Quy cách: ${item.volume}`;

    modalIngredients.innerHTML = item.ingredients.map((ing) => `<span class="chip">${ing}</span>`).join('');
    modalBenefits.innerHTML = item.benefits.map((b) => `<li>${b}</li>`).join('');
    modalUsage.textContent = item.usage;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-product]');
    if (trigger) {
      e.preventDefault();
      openProductModal(trigger.dataset.openProduct);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) closeProductModal();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) closeMobileDrawer();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.product-card__stage[data-open-product]')) {
      e.preventDefault();
      openProductModal(e.target.dataset.openProduct);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);

  if (modalConsultBtn) {
    modalConsultBtn.addEventListener('click', () => {
      const prod = currentProduct;
      closeProductModal();
      if (prod && messageField) {
        if (inquiryTypeField) inquiryTypeField.value = 'tu-van-san-pham';
        messageField.value = `Tôi muốn được tư vấn thêm thông tin về sản phẩm ${prod.name} (${prod.code} - ${prod.volume}).`;
      }
      const contactSec = document.getElementById('lien-he');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ---------- Mobile Drawer ---------- */
  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileDrawer);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.mobile-drawer__links a').forEach((a) => {
    a.addEventListener('click', closeMobileDrawer);
  });

  /* ---------- Sticky Header, Scroll-Spy & Back-to-Top ---------- */
  const navLinks = document.querySelectorAll('.main-nav__link');
  const observedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', y > 520);

    let currentId = '';
    const offset = y + 140;
    observedSections.forEach((sec) => {
      if (sec.offsetTop <= offset) {
        currentId = '#' + sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth Reveal Observer ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-inview'));
  }

  /* ---------- Contact Form (Frontend Showcase Validation) ---------- */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const phone = document.getElementById('cf-phone').value.trim();

      if (!name || !phone) {
        showToast('Vui lòng bổ sung thông tin', 'Họ tên và số điện thoại là thông tin bắt buộc để bộ phận CSKH liên hệ lại.');
        return;
      }

      showToast(
        'Đã ghi nhận yêu cầu liên hệ',
        `Cảm ơn ${name}! Yêu cầu của bạn đã được tiếp nhận trên giao diện giới thiệu. Để được hỗ trợ trực tiếp ngay, vui lòng gọi (028) 6656 3226.`
      );
      contactForm.reset();
    });
  }

  /* ---------- Initial Render ---------- */
  renderProducts();
})();
