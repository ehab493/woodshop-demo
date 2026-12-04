/* أصيل للنجارة — سكربت الموقع */

(function () {
  'use strict';

  /* السنة في الفوتر */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* قائمة الموبايل */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ظهور العناصر مع السكرول */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* معرض الصور */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');
  var lastFocus = null;

  function openLightbox(src, caption, alt) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || '';
    lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function () {
      var img = card.querySelector('img');
      if (!img) return;
      openLightbox(img.currentSrc || img.src, card.dataset.caption, img.alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* فورم الطلب → واتساب */
  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');
  var SHOP_WHATSAPP = '201000000000'; /* رقم الورشة — غيّره هنا وفي روابط wa.me */

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('name');
      var phoneEl = document.getElementById('phone');
      var kindEl = document.getElementById('kind');
      var detailsEl = document.getElementById('details');
      var name = nameEl.value.trim();
      var phone = phoneEl.value.trim();
      var kind = kindEl.value;
      var details = detailsEl.value.trim();

      if (!name || phone.replace(/\D/g, '').length < 8) {
        note.textContent = 'اكتب الاسم ورقم موبايل صحيح.';
        note.classList.add('is-error');
        (!name ? nameEl : phoneEl).focus();
        return;
      }

      note.classList.remove('is-error');
      var lines = [
        'السلام عليكم، عايز أعرف تفاصيل الشغل والسعر.',
        'الاسم: ' + name,
        'الموبايل: ' + phone,
        'نوع الشغل: ' + kind
      ];
      if (details) lines.push('التفاصيل: ' + details);

      var url = 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      note.textContent = 'فتحنا واتساب برسالة جاهزة. لو مفتحش، كلّمنا على 0100 000 0000.';
    });
  }
})();
