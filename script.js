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

  /* تنبيه النموذج — مفيش أي تواصل حقيقي */
  var toast = document.getElementById('demoToast');
  var toastTimer = null;

  function showDemoToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 6000);
  }

  /* رقم الورشة — سيبه فاضي في النموذج. أول ما تحط الرقم هنا، زرار الواتساب والفورم يشتغلوا. */
  var SHOP_WHATSAPP = '';

  var fab = document.getElementById('fab');
  if (fab) {
    fab.addEventListener('click', function () {
      if (!SHOP_WHATSAPP) {
        showDemoToast('زرار الواتساب ده للعرض بس — مفيش رسالة بتتبعت. بيتفعّل أول ما يتحط رقم الورشة.');
        return;
      }
      window.open('https://wa.me/' + SHOP_WHATSAPP + '?text=' +
        encodeURIComponent('السلام عليكم، عايز أعرف تفاصيل الشغل والسعر.'), '_blank', 'noopener');
    });
  }

  /* فورم الطلب — للعرض فقط، مش بيبعت أي حاجة */
  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameEl = document.getElementById('name');
      var phoneEl = document.getElementById('phone');

      if (!nameEl.value.trim() || phoneEl.value.replace(/\D/g, '').length < 8) {
        note.textContent = 'اكتب الاسم ورقم موبايل صحيح.';
        note.classList.add('is-error');
        (!nameEl.value.trim() ? nameEl : phoneEl).focus();
        return;
      }

      note.classList.remove('is-error');

      if (!SHOP_WHATSAPP) {
        note.textContent = 'ده نموذج للعرض — الفورم مش بيبعت أي حاجة لحد. بيتفعّل أول ما يتحط رقم الورشة.';
        showDemoToast('الفورم للعرض بس — مفيش رسالة بتتبعت لحد.');
        return;
      }

      var kindEl = document.getElementById('kind');
      var detailsEl = document.getElementById('details');
      var lines = [
        'السلام عليكم، عايز أعرف تفاصيل الشغل والسعر.',
        'الاسم: ' + nameEl.value.trim(),
        'الموبايل: ' + phoneEl.value.trim(),
        'نوع الشغل: ' + kindEl.value
      ];
      if (detailsEl.value.trim()) lines.push('التفاصيل: ' + detailsEl.value.trim());

      window.open('https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      note.textContent = 'فتحنا واتساب برسالة جاهزة.';
    });
  }

  /* تعويض ارتفاع الهيدر في روابط الأقسام */
  var siteHeader = document.querySelector('.site-header');
  function syncHeaderOffset() {
    if (siteHeader) {
      document.documentElement.style.scrollPaddingTop = (siteHeader.offsetHeight + 10) + 'px';
    }
  }
  syncHeaderOffset();
  window.addEventListener('resize', syncHeaderOffset);

})();
