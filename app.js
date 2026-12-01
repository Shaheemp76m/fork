(() => {
  'use strict';

  // --- Mobile Navigation ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    const closeMobileNav = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMobileNav();
        menuToggle.focus();
      }
    });
  }

  // --- Product Image Gallery ---
  const mainImg = document.getElementById('gallery-main-img');
  const mainCaption = document.getElementById('gallery-caption');
  const thumbButtons = document.querySelectorAll('.thumb-btn');

  if (mainImg && mainCaption && thumbButtons.length > 0) {
    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const { src, alt, caption } = btn.dataset;
        if (!src) return;

        mainImg.src = src;
        mainImg.alt = alt || 'FORK product angle';
        mainCaption.textContent = caption || '';

        thumbButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }

  // --- Quantity Selector & Cart State ---
  const qtyInput = document.getElementById('qty-input');
  const qtyDecrease = document.getElementById('qty-decrease');
  const qtyIncrease = document.getElementById('qty-increase');
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  const buyNowBtn = document.getElementById('buy-now-btn');
  const headerCartBtn = document.getElementById('header-cart-btn');
  const headerCartCount = document.getElementById('header-cart-count');
  const cartFeedback = document.getElementById('cart-feedback');
  const cartFeedbackText = document.getElementById('cart-feedback-text');

  let cartCount = 0;

  const clampQuantity = (value) => {
    const num = Number.parseInt(value, 10);
    if (Number.isNaN(num) || num < 1) return 1;
    if (num > 3) return 3;
    return num;
  };

  if (qtyInput && qtyDecrease && qtyIncrease) {
    qtyDecrease.addEventListener('click', () => {
      qtyInput.value = String(clampQuantity(Number(qtyInput.value) - 1));
    });

    qtyIncrease.addEventListener('click', () => {
      qtyInput.value = String(clampQuantity(Number(qtyInput.value) + 1));
    });

    qtyInput.addEventListener('change', () => {
      qtyInput.value = String(clampQuantity(qtyInput.value));
    });
  }

  const updateCartUI = (addedQty) => {
    if (headerCartCount) {
      headerCartCount.textContent = String(cartCount);
    }
    if (cartFeedback && cartFeedbackText) {
      cartFeedbackText.textContent = `ADDED ${addedQty} × FORK TO CART — TOTAL IN CART: ${cartCount} (PRICE PLACEHOLDER)`;
      cartFeedback.hidden = false;
    }
  };

  if (addToCartBtn && qtyInput) {
    addToCartBtn.addEventListener('click', () => {
      const qty = clampQuantity(qtyInput.value);
      qtyInput.value = String(qty);
      cartCount += qty;
      updateCartUI(qty);
    });
  }

  // --- Native Dialogs (Buy Now / Cart / Legal) ---
  const orderDialog = document.getElementById('order-dialog');
  const orderDialogBody = document.getElementById('order-dialog-body');

  const openOrderPreview = (qty) => {
    if (!orderDialog || !orderDialogBody) return;
    orderDialogBody.textContent = `Selected: ${qty} × FORK — Fifth-Dimensional Reality Explorer. Unit price: [PRICE PLACEHOLDER]. Shipping: [SHIPPING INFORMATION PLACEHOLDER].`;
    orderDialog.showModal();
  };

  if (buyNowBtn && qtyInput) {
    buyNowBtn.addEventListener('click', () => {
      const qty = clampQuantity(qtyInput.value);
      openOrderPreview(qty);
    });
  }

  if (headerCartBtn) {
    headerCartBtn.addEventListener('click', () => {
      if (!orderDialog || !orderDialogBody) return;
      if (cartCount === 0) {
        orderDialogBody.textContent =
          'Your cart is currently empty. Select a quantity in the Acquisition section to add FORK.';
      } else {
        orderDialogBody.textContent = `Current cart: ${cartCount} × FORK — Fifth-Dimensional Reality Explorer. Total: [PRICE PLACEHOLDER].`;
      }
      orderDialog.showModal();
    });
  }

  document.querySelectorAll('[data-dialog]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialogId = trigger.getAttribute('data-dialog');
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-close-dialog]').forEach((closeBtn) => {
      closeBtn.addEventListener('click', () => dialog.close());
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  // --- Footer Updates Form ---
  const updatesForm = document.getElementById('updates-form');
  const footerEmail = document.getElementById('footer-email');
  const footerFormMsg = document.getElementById('footer-form-msg');

  if (updatesForm && footerEmail && footerFormMsg) {
    updatesForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = footerEmail.value.trim();
      if (!email || !email.includes('@')) {
        footerFormMsg.textContent = 'ENTER A VALID EMAIL ADDRESS.';
        return;
      }
      footerFormMsg.textContent =
        'DISPATCH REGISTERED (STATIC PREVIEW — NO DATA TRANSMITTED).';
      footerEmail.value = '';
    });
  }
})();
