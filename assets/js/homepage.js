(() => {
  const root = document.documentElement;
  const nav = document.querySelector('.navigation');
  const menu = nav.querySelector('.menu-button');
  const theme = nav.querySelector('.theme-button');
  const links = [...nav.querySelectorAll('.nav-links a')];
  const sections = links.map(a => document.querySelector(a.hash));

  function themeLabel() {
    const light = root.dataset.theme === 'light';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7fafc' : '#090e15';
  }
  themeLabel();
  theme.hidden = false;
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    themeLabel();
    try { localStorage.setItem('yz-theme', root.dataset.theme); } catch (_) {}
    document.dispatchEvent(new Event('themechange'));
  });

  function showMenu(open) {
    nav.classList.toggle('open', open);
    if (open) links[0].focus({ preventScroll: true });
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menu.hidden = false;
  nav.classList.add('enhanced');
  menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) showMenu(false);
  });

  let active = 0;
  function highlightSection() {
    let index = 0;
    const threshold = nav.offsetHeight + 65;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= threshold) index = i;
    });
    if (innerHeight + scrollY >= root.scrollHeight - 3) index = links.length - 1;
    if (active !== index) {
      links[active].removeAttribute('aria-current');
      links[index].setAttribute('aria-current', 'location');
      active = index;
    }
  }
  addEventListener('scroll', highlightSection, { passive: true });
  addEventListener('resize', highlightSection);
  highlightSection();

  // Keep the full-size image link usable when native dialogs aren't supported.
  const viewer = document.querySelector('.viewer');
  if (viewer.showModal) {
    const scroller = viewer.querySelector('.figure-scroll');
    const image = scroller.querySelector('img');
    const zoom = viewer.querySelector('.viewer-tools button');
    function setZoom(expanded) {
      scroller.classList.toggle('zoomed', expanded);
      zoom.setAttribute('aria-pressed', String(expanded));
      zoom.textContent = expanded ? 'Fit to screen' : 'Zoom in';
      scroller.scrollTo(0, 0);
    }
    function showImage(figure, source, label) {
      const target = viewer.querySelector('.viewer-tools a');
      const preview = figure.querySelector('img');
      viewer.classList.toggle('viewing-chart', figure.classList.contains('download-chart'));
      viewer.classList.toggle('viewing-photo', figure.classList.contains('news-image'));
      viewer.querySelector('h3').textContent = figure.querySelector('figcaption')?.textContent || preview.alt;
      target.hidden = !source;
      if (source) target.href = source.href;
      else target.removeAttribute('href');
      target.textContent = label;
      image.src = preview.currentSrc || preview.src;
      image.alt = preview.alt;
      setZoom(false);
      viewer.showModal();
    }
    document.querySelectorAll('.paper-figure a, .chart-preview').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (link.classList.contains('chart-preview')) {
          showImage(link.closest('.dataset-paper').querySelector('.download-chart'), link, 'Original PNG ↗');
        } else {
          showImage(link.closest('figure'), link.closest('article').querySelector('.paper-title a'), 'Read paper ↗');
        }
      });
    });
    document.querySelectorAll('.news-image button').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        showImage(button.closest('figure'), button.closest('.news-story').querySelector('a'), 'Event details ↗');
      });
    });
    zoom.addEventListener('click', () => setZoom(!scroller.classList.contains('zoomed')));
    viewer.querySelector('.icon-button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  }

  const filters = document.querySelector('.filters');
  const input = filters.querySelector('input');
  const year = filters.querySelector('select');
  const groups = [...document.querySelectorAll('.publication-group')];
  const papers = [...document.querySelectorAll('.publication-list li')];
  const empty = document.querySelector('.empty');
  const normalize = str => str.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const index = papers.map(item => normalize(item.textContent + ' ' + item.dataset.venue));
  function search() {
    const terms = normalize(input.value).split(' ');
    let count = 0;
    papers.forEach((item, i) => {
      item.hidden = (year.value && year.value !== item.dataset.year) ||
        !terms.every(term => index[i].includes(term));
      if (!item.hidden) count++;
    });
    groups.forEach(group => group.hidden = !group.querySelector('li:not([hidden])'));
    filters.querySelector('output').textContent = count + (count === 1 ? ' paper' : ' papers');
    empty.hidden = count !== 0;
    document.querySelector('#publications .corresponding').hidden = !papers.some(
      item => !item.hidden && item.textContent.includes('*')
    );
  }
  input.addEventListener('input', search);
  year.addEventListener('change', search);
  empty.querySelector('button').addEventListener('click', () => {
    input.value = year.value = '';
    search();
    input.focus();
  });
  search();
  filters.hidden = false;
})();
