// Автоматическое переключение фото в галерее
document.addEventListener("DOMContentLoaded", () => {
  const mainImage = document.querySelector(".product__main-image img");
  const thumbnails = document.querySelectorAll(".product__thumb");

  if (mainImage && thumbnails.length > 0) {
    let currentIndex = 0;

    // Функция для переключения фото
    function switchImage() {
      // Удаляем активный класс со всех миниатюр
      thumbnails.forEach((thumb) =>
        thumb.classList.remove("product__thumb--active")
      );

      // Устанавливаем новое главное изображение
      const currentThumb = thumbnails[currentIndex];
      mainImage.src = currentThumb.src;
      mainImage.alt = currentThumb.alt;

      // Добавляем активный класс текущей миниатюре
      currentThumb.classList.add("product__thumb--active");

      // Переходим к следующей фото
      currentIndex = (currentIndex + 1) % thumbnails.length;
    }

    // Переключаем фото каждые 3 секунды
    setInterval(switchImage, 3000);

    // Также добавляем возможность клика на миниатюры
    thumbnails.forEach((thumb, index) => {
      thumb.addEventListener("click", () => {
        thumbnails.forEach((t) => t.classList.remove("product__thumb--active"));
        mainImage.src = thumb.src;
        mainImage.alt = thumb.alt;
        thumb.classList.add("product__thumb--active");
        currentIndex = (index + 1) % thumbnails.length;
      });
    });
  }

  // Обработка количества и цены
  const qtyValue = document.querySelector(".product__qty-value");
  const qtyBtns = document.querySelectorAll(".product__qty-btn");
  const currentPrice = document.querySelector(".product__current-price");
  const oldPrice = document.querySelector(".product__old-price");

  const basePrice = 125.0;
  const baseOldPrice = 250.0;

  if (qtyValue && qtyBtns.length > 0) {
    qtyBtns.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        let qty = parseInt(qtyValue.textContent);

        if (index === 0) {
          // Кнопка -
          qty = Math.max(1, qty - 1);
        } else {
          // Кнопка +
          qty = qty + 1;
        }

        qtyValue.textContent = qty;

        // Обновляем цены
        const newPrice = (basePrice * qty).toFixed(2);
        const newOldPrice = (baseOldPrice * qty).toFixed(2);

        currentPrice.innerHTML = `$${newPrice} <span class="product__discount">50%</span>`;
        oldPrice.textContent = `$${newOldPrice}`;
      });
    });
  }
});

const carLeft = document.querySelector(".car-left");
const carRight = document.querySelector(".car-right");

let lastScroll = window.scrollY;
let pos = 0;

window.addEventListener("scroll", () => {
  let now = window.scrollY;
  let diff = now - lastScroll;

  pos += diff * 0.9;
  pos = Math.max(0, Math.min(pos, 400));

  carLeft.style.transform = `translateX(${pos}px)`;
  carRight.style.transform = `translateX(-${pos}px)`; /* Универсальный скрипт для сайта
     - мобильное меню
     - плавный скролл
     - простая лайтбокс-галерея
     - валидация формы (демо)
  */

  lastScroll = now;
});

document.addEventListener("DOMContentLoaded", () => {
  // NAV TOGGLE
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
      if (!expanded) nav.querySelector("a")?.focus();
    });
  }

  // SMOOTH SCROLL for internal links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // close mobile nav when link clicked
        if (nav && nav.classList.contains("open")) {
          nav.classList.remove("open");
          navToggle?.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  // SIMPLE LIGHTBOX for gallery images
  const gallery = document.querySelector(".gallery-grid");
  if (gallery) {
    // build lightbox element once
    const lightbox = document.createElement("div");
    lightbox.className = "simple-lightbox";
    lightbox.style.cssText = `
        position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
        background:rgba(0,0,0,0.75);padding:20px;z-index:1200;visibility:hidden;opacity:0;
        transition:opacity .18s ease, visibility .18s;
      `;
    const img = document.createElement("img");
    img.style.maxWidth = "90%";
    img.style.maxHeight = "90%";
    img.alt = "";
    lightbox.appendChild(img);
    document.body.appendChild(lightbox);

    function showLightbox(src, alt = "") {
      img.src = src;
      img.alt = alt;
      lightbox.style.visibility = "visible";
      lightbox.style.opacity = "1";
      lightbox.focus();
      document.body.style.overflow = "hidden";
    }
    function hideLightbox() {
      lightbox.style.opacity = "0";
      lightbox.style.visibility = "hidden";
      document.body.style.overflow = "";
      img.src = "";
    }

    gallery.querySelectorAll("img").forEach((gimg) => {
      gimg.style.cursor = "zoom-in";
      gimg.addEventListener("click", () =>
        showLightbox(gimg.src, gimg.alt || "")
      );
      gimg.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showLightbox(gimg.src, gimg.alt || "");
        }
      });
      gimg.setAttribute("tabindex", "0");
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target === img) hideLightbox();
    });
    // close on ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.style.visibility === "visible")
        hideLightbox();
    });
  }

  // CONTACT FORM — simple client-side validation demo
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fm = e.currentTarget;
      const name = fm.querySelector("[name=name]");
      const email = fm.querySelector("[name=email]");
      const message = fm.querySelector("[name=message]");

      // basic checks
      if (!name.value.trim()) {
        alert("Пожалуйста, укажите имя.");
        name.focus();
        return;
      }
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value)) {
        alert("Введите корректный email.");
        email.focus();
        return;
      }
      if (!message.value.trim()) {
        alert("Напишите сообщение.");
        message.focus();
        return;
      }

      // demo: show success and reset
      alert("Спасибо! Ваше сообщение отправлено (демо).");
      fm.reset();
    });
  }

  // small accessibility: focus visible outline for keyboard users
  function handleFirstTab(e) {
    if (e.key === "Tab") {
      document.documentElement.classList.add("user-tabbing");
      window.removeEventListener("keydown", handleFirstTab);
    }
  }
  window.addEventListener("keydown", handleFirstTab);
}); /* Modern site script — меню, плавный скролл, лайтбокс, тема, анимации, валидация */
(() => {
  "use strict";

  const qs = (s) => document.querySelector(s);
  const qsa = (s) => Array.from(document.querySelectorAll(s));

  // ---------------------------
  // Accessibility & helpers
  // ---------------------------
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn);
  const toggleAttr = (el, attr) =>
    el.setAttribute(attr, el.getAttribute(attr) !== "true");

  // ---------------------------
  // Mobile nav
  // ---------------------------
  function initNav() {
    const btn = qs(".nav-toggle");
    const nav = qs(".site-nav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
      if (!expanded) nav.querySelector("a")?.focus();
    });

    // close on outside click
    document.addEventListener("click", (e) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(e.target) &&
        e.target !== btn
      ) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------------------------
  // Smooth scroll for internal links
  // ---------------------------
  function initSmoothScroll() {
    qsa('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          // close mobile nav if open
          const nav = qs(".site-nav");
          const btn = qs(".nav-toggle");
          if (nav && nav.classList.contains("open")) {
            nav.classList.remove("open");
            btn?.setAttribute("aria-expanded", "false");
          }
        }
      });
    });
  }

  // ---------------------------
  // Theme toggle (light/dark) with localStorage
  // ---------------------------
  function initTheme() {
    const toggle = qs(".theme-toggle");
    if (!toggle) return;
    const themeKey = "site-theme";
    const root = document.documentElement;
    const apply = (t) => {
      root.setAttribute("data-theme", t);
      localStorage.setItem(themeKey, t);
      toggle.setAttribute("aria-pressed", String(t === "dark"));
    };
    const saved =
      localStorage.getItem(themeKey) ||
      (window.matchMedia &&
      window.matchMedia("(prefers-color-scheme:dark)").matches
        ? "dark"
        : "light");
    apply(saved);

    toggle.addEventListener("click", () =>
      apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark")
    );
  }

  // ---------------------------
  // Simple lightbox for gallery
  // ---------------------------
  function initLightbox() {
    const gallery = qs(".gallery-grid");
    if (!gallery) return;

    // create elements
    const overlay = document.createElement("div");
    overlay.className = "lb-overlay";
    overlay.style.cssText =
      "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.8);z-index:1200;visibility:hidden;opacity:0;transition:opacity .15s ease, visibility .15s;";
    const img = document.createElement("img");
    img.style.maxWidth = "92%";
    img.style.maxHeight = "92%";
    img.alt = "";
    overlay.appendChild(img);
    document.body.appendChild(overlay);

    function show(src, alt = "") {
      img.src = src;
      img.alt = alt;
      overlay.style.visibility = "visible";
      overlay.style.opacity = "1";
      document.body.style.overflow = "hidden";
    }
    function hide() {
      overlay.style.opacity = "0";
      overlay.style.visibility = "hidden";
      document.body.style.overflow = "";
      img.src = "";
    }

    gallery.querySelectorAll("img").forEach((i) => {
      i.style.cursor = "zoom-in";
      i.setAttribute("tabindex", "0");
      on(i, "click", () => show(i.src, i.alt || ""));
      on(i, "keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          show(i.src, i.alt || "");
        }
      });
    });

    on(overlay, "click", (e) => {
      if (e.target === overlay || e.target === img) hide();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
    });
  }

  // ---------------------------
  // Scroll reveal (simple)
  // ---------------------------
  function initReveal() {
    const items = qsa(".reveal");
    if (!items.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add("revealed");
            obs.unobserve(ent.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((i) => obs.observe(i));
  }

  // ---------------------------
  // Animated counters (numbers)
  // add class 'counter' and data-target attribute
  // ---------------------------
  function initCounters() {
    qsa(".counter").forEach((el) => {
      const target = Number(el.dataset.target || el.textContent || 0);
      if (!target) return;
      let started = false;
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !started) {
            started = true;
            const duration = 1200;
            const start = performance.now();
            const from = 0;
            requestAnimationFrame(function step(ts) {
              const t = Math.min(1, (ts - start) / duration);
              el.textContent = Math.round(
                from + (target - from) * easeOutCubic(t)
              );
              if (t < 1) requestAnimationFrame(step);
            });
          }
        },
        { threshold: 0.5 }
      );
      io.observe(el);
    });

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }
  }

  // ---------------------------
  // Contact form validation (demo)
  // ---------------------------
  function initForm() {
    const form = qs(".contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("[name=name]");
      const email = form.querySelector("[name=email]");
      const msg = form.querySelector("[name=message]");
      if (!name.value.trim()) return name.focus();
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value))
        return email.focus();
      if (!msg.value.trim()) return msg.focus();
      // Demo: fake submit
      showToast("Спасибо! Сообщение отправлено (демо).");
      form.reset();
    });
  }

  // ---------------------------
  // Small toast util
  // ---------------------------
  function showToast(text, ms = 2200) {
    let t = qs(".site-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "site-toast";
      Object.assign(t.style, {
        position: "fixed",
        right: "1rem",
        bottom: "1rem",
        background: "#111",
        color: "#fff",
        padding: "10px 14px",
        borderRadius: "8px",
        zIndex: 1400,
        opacity: 0,
        transition: "opacity .18s",
      });
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.style.opacity = "1";
    clearTimeout(t._to);
    t._to = setTimeout(() => (t.style.opacity = "0"), ms);
  }

  // ---------------------------
  // Init all
  // ---------------------------
  function initAll() {
    initNav();
    initSmoothScroll();
    initLightbox();
    initReveal();
    initCounters();
    initForm();
    initTheme();
    // add keyboard focus indicator only for keyboard users
    window.addEventListener("keydown", function onFirstTab(e) {
      if (e.key === "Tab") {
        document.documentElement.classList.add("user-tabbing");
        window.removeEventListener("keydown", onFirstTab);
      }
    });
  }

  // DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else initAll();
})();
