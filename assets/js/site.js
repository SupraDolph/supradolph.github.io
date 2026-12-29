(() => {
  const french = document.documentElement.lang === 'fr';
  const mobile = window.matchMedia('(max-width: 830px)');
  const sidebar = document.getElementById('sidebar');
  const sidebarTrigger = document.getElementById('sidebar-trigger');
  const searchTrigger = document.getElementById('search-trigger');
  const searchCancel = document.getElementById('search-cancel');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const resultPanel = document.getElementById('search-result-wrapper');
  const main = document.getElementById('main');
  const topbar = document.getElementById('topbar-wrapper');
  const backToTop = document.getElementById('back-to-top');
  let index;

  function setSidebar(open, focus = false) {
    document.body.toggleAttribute('sidebar-display', open);
    sidebarTrigger.setAttribute('aria-expanded', String(open));
    if (open) sidebar.querySelector('a').focus();
    else if (focus) sidebarTrigger.focus();
  }

  sidebarTrigger.addEventListener('click', () => {
    setSidebar(!document.body.hasAttribute('sidebar-display'), true);
  });
  document.getElementById('mask').addEventListener('click', () => setSidebar(false, true));

  function setResultsVisible(visible) {
    resultPanel.classList.toggle('unloaded', !visible);
    main.classList.toggle('hidden', visible);
  }

  function closeSearch() {
    const wasOpen = document.body.classList.contains('search-open');
    document.body.classList.remove('search-open');
    searchTrigger.setAttribute('aria-expanded', 'false');
    input.value = '';
    results.replaceChildren();
    setResultsVisible(false);
    if (wasOpen && mobile.matches) searchTrigger.focus();
  }

  searchTrigger.addEventListener('click', () => {
    document.body.classList.add('search-open');
    searchTrigger.setAttribute('aria-expanded', 'true');
    input.focus();
  });

  searchCancel.addEventListener('click', closeSearch);
  mobile.addEventListener('change', () => {
    if (!mobile.matches) {
      setSidebar(false);
      document.body.classList.remove('search-open');
      searchTrigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (document.body.hasAttribute('sidebar-display')) setSidebar(false, true);
    else if (input.value || document.body.classList.contains('search-open')) closeSearch();
  });

  const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  function loadIndex() {
    index ??= fetch(results.dataset.index, { mode: 'same-origin' })
      .then((response) => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      })
      .catch((error) => {
        index = undefined;
        throw error;
      });
    return index;
  }

  function resultCard(post, firstTerm) {
    const linkURL = new URL(post.url, location.origin);
    if (linkURL.origin !== location.origin) return null;

    const card = document.createElement('div');
    card.className = 'pl-1 pr-1 pl-sm-2 pr-sm-2 pl-xl-0 pr-xl-0';
    const link = document.createElement('a');
    link.href = linkURL.href;
    link.textContent = post.title;
    const excerpt = document.createElement('p');
    const match = normalize(post.text).indexOf(firstTerm);
    const start = Math.max(0, match - 70);
    const end = start + 220;
    excerpt.textContent = (start ? '…' : '') + post.text.slice(start, end) + (end < post.text.length ? '…' : '');
    card.append(link, excerpt);
    return card;
  }

  function renderSearch(posts) {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    if (!terms.length) return;

    const language = french ? 'fr_FR' : 'en_US';
    const cards = posts
      .filter((post) => post.lang === language)
      .filter((post) => {
        const haystack = normalize(post.title + ' ' + post.text);
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 10)
      .map((post) => resultCard(post, terms[0]))
      .filter(Boolean);

    results.replaceChildren(...cards);
    if (!cards.length) results.textContent = french ? 'Aucun résultat.' : 'No results found.';
  }

  input.addEventListener('input', async () => {
    const active = Boolean(input.value.trim());
    setResultsVisible(active);
    if (!active) {
      results.replaceChildren();
      return;
    }
    try {
      renderSearch(await loadIndex());
    } catch {
      if (input.value.trim()) results.textContent = french ? 'La recherche est indisponible.' : 'Search is unavailable.';
    }
  });

  const toc = document.getElementById('toc');
  const headings = [...document.querySelectorAll('#post-wrapper .post-content :is(h1, h2, h3)[id]:not([data-toc-skip])')];
  let tocLinks = [];
  if (toc && headings.length) {
    const list = document.createElement('ul');
    tocLinks = headings.map((heading) => {
      const item = document.createElement('li');
      item.dataset.level = heading.tagName.slice(1);
      const link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.textContent = heading.textContent;
      item.append(link);
      list.append(item);
      return link;
    });
    toc.append(list);
  } else if (toc) {
    toc.parentElement.hidden = true;
  }

  document.querySelectorAll('.post-content a:has(img)').forEach((link) => link.classList.add('img-hyperlink'));

  let previousY = window.scrollY;
  let previousHeading = -1;
  let framePending = false;
  function updateScroll() {
    const currentY = window.scrollY;
    backToTop.classList.toggle('loaded', currentY > 50);

    if (Math.abs(currentY - previousY) > 5 || currentY === 0) {
      const hideTopbar = !mobile.matches && currentY > previousY && currentY > topbar.offsetHeight &&
        !topbar.contains(document.activeElement);
      topbar.classList.toggle('topbar-up', hideTopbar);
      topbar.classList.toggle('topbar-down', !hideTopbar);
      document.getElementById('panel-wrapper')?.classList.toggle('topbar-down', !hideTopbar);
      toc?.parentElement.classList.toggle('topbar-down', !hideTopbar);
      previousY = currentY;
    }

    if (tocLinks.length) {
      const activeHeading = headings.findLastIndex((heading) => heading.getBoundingClientRect().top <= 90);
      if (activeHeading !== previousHeading) {
        tocLinks[previousHeading]?.removeAttribute('aria-current');
        tocLinks[activeHeading]?.setAttribute('aria-current', 'location');
        previousHeading = activeHeading;
      }
    }
    framePending = false;
  }

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(updateScroll);
  }, { passive: true });
  updateScroll();

  document.querySelectorAll('a[data-toggle="collapse"]').forEach((control) => {
    const panel = document.getElementById(control.hash.slice(1));
    if (!panel) return;
    control.addEventListener('click', (event) => {
      event.preventDefault();
      const open = panel.classList.toggle('show');
      control.setAttribute('aria-expanded', String(open));
      control.classList.toggle('hide-border-bottom', open);
      const folder = control.querySelector('.far');
      folder?.classList.toggle('fa-folder-open', open);
      folder?.classList.toggle('fa-folder', !open);
      control.querySelector('.fa-angle-down')?.classList.toggle('rotate', !open);
    });
  });

  const copy = document.getElementById('copy-link');
  copy?.addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = french ? 'Lien copié.' : 'Link copied.';
    } catch {
      status.textContent = french ? 'Impossible de copier le lien.' : 'Could not copy the link.';
    }
  });
})();
