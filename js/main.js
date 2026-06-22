/* =============================================
   VANTA — main.js
   Cursor | Nav | Cart | Reveals | Mobile Menu
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Cursor personalizado ─────────────────────
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    (function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top  = followerY + 'px';
      requestAnimationFrame(animateFollower);
    })();

    // Efecto hover en elementos interactivos
    const hoverTargets = document.querySelectorAll('a, button, .product-card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      follower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
      follower.style.opacity = '1';
    });
  }

  // ─── Nav scroll ──────────────────────────────
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Ocultar nav al bajar, mostrar al subir
    if (currentScroll > lastScroll && currentScroll > 200) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });

  nav.style.transition = 'background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s, transform 0.3s ease';

  // ─── Mobile Menu ─────────────────────────────
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  let menuOpen = false;

  menuToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    // Animar las barras del botón
    const spans = menuToggle.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translateY(4px)';
      spans[1].style.transform = 'rotate(-45deg) translateY(-4px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    });
  });

  // ─── CARRITO ──────────────────────────────────
  let cart = JSON.parse(localStorage.getItem('vanta_cart') || '[]');

  const cartBtn     = document.getElementById('cartBtn');
  const cartClose   = document.getElementById('cartClose');
  const cartDrawer  = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartItems   = document.getElementById('cartItems');
  const cartEmpty   = document.getElementById('cartEmpty');
  const cartFooter  = document.getElementById('cartFooter');
  const cartCount   = document.getElementById('cartCount');
  const cartTotal   = document.getElementById('cartTotal');

  function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  function formatPrice(n) {
    return '$' + n.toLocaleString('es-AR');
  }

  function saveCart() {
    localStorage.setItem('vanta_cart', JSON.stringify(cart));
  }

  function updateCartUI() {
    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const count = cart.reduce((acc, item) => acc + item.qty, 0);

    cartCount.textContent = count;
    cartCount.classList.toggle('visible', count > 0);
    cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
      cartEmpty.style.display = 'flex';
      cartFooter.style.display = 'none';
      // Limpiar items del carrito excepto el empty
      const existingItems = cartItems.querySelectorAll('.cart-item');
      existingItems.forEach(el => el.remove());
      return;
    }

    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    // Re-render cart items
    const existingItems = cartItems.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());

    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-img"></div>
        <div class="cart-item-details">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">${formatPrice(item.price)}</span>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-action="dec">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
            <button class="cart-item-remove" data-id="${item.id}">ELIMINAR</button>
          </div>
        </div>
      `;
      cartItems.appendChild(div);
    });

    // Botones qty
    cartItems.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id     = btn.dataset.id;
        const action = btn.dataset.action;
        const idx    = cart.findIndex(i => i.id === id);
        if (idx === -1) return;

        if (action === 'inc') {
          cart[idx].qty++;
        } else {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }

        saveCart();
        updateCartUI();
      });
    });

    // Eliminar
    cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id  = btn.dataset.id;
        const idx = cart.findIndex(i => i.id === id);
        if (idx !== -1) {
          cart.splice(idx, 1);
          saveCart();
          updateCartUI();
        }
      });
    });
  }

  function addToCart(id, name, price) {
    const existing = cart.find(i => i.id === id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ id, name, price: Number(price), qty: 1 });
    }
    saveCart();
    updateCartUI();
  }

  // Quick-add buttons
  document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const { id, name, price } = btn.dataset;
      addToCart(id, name, price);
      showToast(`${name} agregado al carrito`);
    });
  });

  // Init cart
  updateCartUI();

  // Checkout (placeholder)
  document.querySelector('.checkout-btn')?.addEventListener('click', () => {
    showToast('Función de pago próximamente —');
  });

  // ─── Toast ────────────────────────────────────
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // ─── Reveal on scroll ─────────────────────────
  const revealEls = document.querySelectorAll('.product-card, .section-header');
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Delay escalonado para las cards
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.classList.contains('product-card') ? 80 * (Array.from(entry.target.parentNode.children).indexOf(entry.target)) : 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ─── Nav active link ──────────────────────────
  const sections = document.querySelectorAll('.category-section');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--white)'
            : 'var(--gray-muted)';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
