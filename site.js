/* A1 Decorator & Suppliers - shared behaviour */
(function () {
  'use strict';

  /* ---------- Lightbox (gallery pages) ---------- */
  var modal = document.getElementById('lightbox');
  if (modal) {
    var img = document.getElementById('lightboxImg');
    var cap = document.getElementById('lightboxCaption');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-zoom]'));
    var current = -1;
    var lastFocus = null;

    function show(i) {
      if (!triggers.length) return;
      current = (i + triggers.length) % triggers.length;
      var t = triggers[current];
      img.src = t.getAttribute('data-zoom');
      img.alt = t.getAttribute('data-caption') || '';
      cap.textContent = t.getAttribute('data-caption') || '';
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('lb-open');
      modal.querySelector('[data-lb="close"]').focus();
    }
    function close() {
      modal.classList.remove('flex');
      modal.classList.add('hidden');
      document.body.classList.remove('lb-open');
      img.removeAttribute('src');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    triggers.forEach(function (t, i) {
      t.addEventListener('click', function () { open(i); });
    });
    modal.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]');
      if (b) {
        var a = b.getAttribute('data-lb');
        if (a === 'close') close();
        else if (a === 'prev') show(current - 1);
        else if (a === 'next') show(current + 1);
      } else if (e.target === modal) {
        close();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(current - 1);
      else if (e.key === 'ArrowRight') show(current + 1);
      else if (e.key === 'Tab') {
        var f = modal.querySelectorAll('button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    /* swipe on touch screens */
    var x0 = null;
    modal.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    modal.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Enquiry form -> WhatsApp ---------- */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var PHONE = '919491420236';
    var err = document.getElementById('formError');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      if (!name) {
        err.classList.remove('hidden');
        form.elements.name.focus();
        return;
      }
      err.classList.add('hidden');
      var svc = Array.prototype.map.call(form.querySelectorAll('input[name="svc"]:checked'), function (c) { return c.value; });
      var lines = ['Hello A1 Decorator & Suppliers,', 'I would like to enquire about your services.', '', 'Name: ' + name];
      if (form.elements.event.value) lines.push('Event: ' + form.elements.event.value);
      if (form.elements.date.value) {
        var d = new Date(form.elements.date.value + 'T00:00:00');
        lines.push('Date: ' + (isNaN(d) ? form.elements.date.value : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })));
      }
      if (form.elements.venue.value.trim()) lines.push('Venue: ' + form.elements.venue.value.trim());
      if (svc.length) lines.push('Need: ' + svc.join(', '));
      if (form.elements.msg.value.trim()) lines.push('Details: ' + form.elements.msg.value.trim());
      var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
    var dateInput = document.getElementById('f-date');
    if (dateInput) {
      var t = new Date();
      dateInput.min = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    }
  }
})();
