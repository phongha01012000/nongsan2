// =============================================================================
// LAYOUT — SEARCH BOX WITH INSTANT AUTOCOMPLETE DROPDOWN (Desktop + Mobile)
// Supports diacritic-insensitive VI/EN matching, direct product navigation & Escape close
// =============================================================================

(function (NSTD) {
  function clearButton(id, value, cls) {
    return `
      <button id="${id}" type="button" onclick="NSTD.clearSearch()" aria-label="${NSTD.tx('clearFilter')}"
        class="${value ? '' : 'hidden'} ${cls}">
        ${NSTD.icon('close', 'w-3.5 h-3.5', 2.2)}
      </button>
    `;
  }

  NSTD.ui.desktopSearch = function (value = '') {
    const { tx, escapeHtml, icon } = NSTD;
    return `
      <form onsubmit="NSTD.submitSearch(event)" class="relative hidden xl:block w-36 2xl:w-56" id="desktop-search-wrap">
        <label for="desktop-search" class="sr-only">${tx('searchPlaceholder')}</label>
        <input
          id="desktop-search" type="text" role="searchbox" inputmode="search" autocomplete="off"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholder')}"
          aria-autocomplete="list" aria-controls="desktop-search-results" aria-expanded="false"
          class="w-full min-h-[44px] pl-8 pr-7 py-2 text-xs sm:text-sm glass-pill rounded-full text-forest-deep placeholder:text-gray-500 focus:outline-none"
          oninput="NSTD.onSearchInput(this.value)"
          onfocus="NSTD.renderSearchDropdown(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('desktop-search-clear', value, 'absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-forest-deep p-1')}
        <div id="desktop-search-results" role="listbox" class="hidden absolute right-0 mt-2 w-80 sm:w-96 glass-modal rounded-2xl p-2 z-50 max-h-[70vh] overflow-y-auto"></div>
      </form>
    `;
  };

  NSTD.ui.mobileSearch = function (value = '') {
    const { tx, escapeHtml, icon } = NSTD;
    return `
      <form onsubmit="NSTD.submitSearch(event)" class="relative" id="mobile-search-wrap">
        <label for="mobile-search" class="sr-only">${tx('searchPlaceholderMobile')}</label>
        <input
          id="mobile-search" type="text" role="searchbox" inputmode="search" autocomplete="off"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholderMobile')}"
          aria-autocomplete="list" aria-controls="mobile-search-results" aria-expanded="false"
          class="nstd-input pl-10 pr-9 rounded-full"
          oninput="NSTD.onSearchInput(this.value)"
          onfocus="NSTD.renderSearchDropdown(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('mobile-search-clear', value, 'absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-forest-deep p-1')}
        <div id="mobile-search-results" role="listbox" class="hidden mt-2 w-full glass-modal rounded-2xl p-2 z-50 max-h-64 overflow-y-auto"></div>
      </form>
    `;
  };

  function getSearchValue() {
    return document.getElementById('desktop-search')?.value
      || document.getElementById('mobile-search')?.value
      || '';
  }

  function matchCatalogItems(rawQuery) {
    const q = NSTD.normalizeVietnamese(String(rawQuery || '').trim());
    if (!q) return [];
    const catalog = window.NSTD_DATA.CATALOG || [];
    return catalog
      .filter(raw => {
        const hay = NSTD.normalizeVietnamese(
          `${raw.vi.name} ${raw.en.name} ${raw.vi.regionLabel} ${raw.en.regionLabel} ${raw.vi.badge} ${raw.vi.shortDesc} ${raw.en.shortDesc} ${raw.lotCode || ''}`
        );
        return hay.includes(q);
      })
      .map(NSTD.getLocalizedItem);
  }

  function renderSearchDropdown(rawQuery) {
    const query = String(rawQuery || '').trim();
    const containers = [
      { box: document.getElementById('desktop-search-results'), input: document.getElementById('desktop-search') },
      { box: document.getElementById('mobile-search-results'), input: document.getElementById('mobile-search') }
    ];

    if (!query) {
      closeSearchDropdown();
      return;
    }

    const matches = matchCatalogItems(query);
    const { tx, escapeHtml, formatVND } = NSTD;
    let html = '';

    if (!matches.length) {
      html = `<p class="px-3 py-4 text-center text-xs text-body-ink">${tx('searchNoResults')}</p>`;
    } else {
      const top = matches.slice(0, 5);
      html = `
        <div class="space-y-1">
          ${top.map(item => {
            const defVar = item.type === 'service' ? null : (NSTD.getDefaultVariant ? NSTD.getDefaultVariant(item) : { price: item.price });
            const priceText = item.type === 'service' ? item.priceLabel : formatVND(defVar.price);
            return `
              <a href="product-detail.html?id=${encodeURIComponent(item.id)}" onclick="NSTD.closeSearchDropdown()" role="option"
                class="flex items-center gap-3 p-2 rounded-xl hover:bg-forest-primary/10 transition-colors no-underline">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="NSTD.handleImgError(this)" class="w-11 h-11 rounded-lg object-cover bg-cream-soft shrink-0" />
                <div class="flex-1 min-w-0">
                  <p class="font-semibold text-xs sm:text-sm text-forest-deep truncate">${escapeHtml(item.name)}</p>
                  <p class="text-[11px] text-body-ink opacity-80 truncate">${escapeHtml(item.regionLabel)}${item.lotCode ? ` • ${escapeHtml(item.lotCode)}` : ''}</p>
                </div>
                <span class="price-mono text-xs font-bold text-forest-primary shrink-0">${escapeHtml(priceText)}</span>
              </a>
            `;
          }).join('')}
        </div>
        <div class="mt-1.5 pt-1.5 border-t border-forest-primary/12">
          <a href="products.html?q=${encodeURIComponent(query)}" onclick="NSTD.closeSearchDropdown()"
            class="touch-target w-full inline-flex items-center justify-center py-2 px-3 rounded-xl text-xs font-bold text-forest-primary hover:bg-forest-primary/10 transition-colors no-underline">
            ${tx('searchViewAll', matches.length)}
          </a>
        </div>
      `;
    }

    containers.forEach(({ box, input }) => {
      if (!box) return;
      box.innerHTML = html;
      box.classList.remove('hidden');
      input?.setAttribute('aria-expanded', 'true');
    });
  }

  function closeSearchDropdown() {
    [
      ['desktop-search-results', 'desktop-search'],
      ['mobile-search-results', 'mobile-search']
    ].forEach(([boxId, inputId]) => {
      document.getElementById(boxId)?.classList.add('hidden');
      document.getElementById(inputId)?.setAttribute('aria-expanded', 'false');
    });
  }

  function onSearchInput(val) {
    const desktopInput = document.getElementById('desktop-search');
    const mobileInput = document.getElementById('mobile-search');
    if (desktopInput && desktopInput.value !== val) desktopInput.value = val;
    if (mobileInput && mobileInput.value !== val) mobileInput.value = val;
    document.getElementById('desktop-search-clear')?.classList.toggle('hidden', !val);
    document.getElementById('mobile-search-clear')?.classList.toggle('hidden', !val);

    renderSearchDropdown(val);

    const { searchHandler } = NSTD.getState();
    if (typeof searchHandler === 'function') searchHandler(val);
  }

  function submitSearch(e) {
    e.preventDefault();
    const val = getSearchValue().trim();
    const state = NSTD.getState();
    closeSearchDropdown();
    if (typeof state.searchHandler === 'function') {
      state.searchHandler(val);
      NSTD.toggleMobileMenu?.(false);
    } else if (val) {
      window.location.href = `products.html?q=${encodeURIComponent(val)}`;
    } else {
      window.location.href = 'products.html';
    }
  }

  function clearSearch() {
    onSearchInput('');
    closeSearchDropdown();
  }

  Object.assign(NSTD, {
    getSearchValue,
    onSearchInput,
    submitSearch,
    clearSearch,
    renderSearchDropdown,
    closeSearchDropdown
  });
})(window.NSTD);
