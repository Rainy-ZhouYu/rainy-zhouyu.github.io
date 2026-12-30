(() => {
  const gallery = document.querySelector('.gallery');
  const slides = [...gallery.querySelectorAll('.photo-slide')];
  if (!slides.length) return;

  const modal = gallery.querySelector('.photo-modal');
  const controls = gallery.querySelector('.photo-controls');
  const large = modal.querySelector('img');
  let current = 0;
  if (controls) {
    controls.hidden = false;
    modal.querySelector('.photo-toolbar').prepend(controls.cloneNode(true));
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    gallery.querySelectorAll('.photo-count').forEach(label => {
      label.textContent = (current + 1) + ' / ' + slides.length;
    });
    if (modal.open) {
      const slide = slides[current];
      const img = slide.querySelector('img');
      large.src = img.src;
      large.alt = img.alt;
      modal.querySelector('figcaption').replaceWith(slide.querySelector('figcaption').cloneNode(true));
    }
  }

  if (modal.showModal) {
    slides.forEach((slide, i) => {
      const link = slide.querySelector('.photo-open');
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        modal.showModal();
        show(i);
      });
    });
    modal.querySelector('.close-photo').addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
      if (event.target === modal) modal.close();
    });
    modal.addEventListener('close', () => slides[current].querySelector('a').focus({ preventScroll: true }));
  }

  if (controls) {
    gallery.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => show(current + Number(button.dataset.step)));
    });
    gallery.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.metaKey) return;
      event.preventDefault();
      const onSlide = event.target.closest('.photo-slide');
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
      if (onSlide) slides[current].querySelector('a').focus({ preventScroll: true });
    });
    let start;
    gallery.addEventListener('touchstart', event => {
      start = event.touches.length === 1 && event.target.closest('figure') ? event.touches[0] : null;
    }, { passive: true });
    gallery.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  show(0);
})();
