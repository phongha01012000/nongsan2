// =============================================================================
// LAYOUT — SEARCH BOX (desktop + mobile inputs, cross-page routing to san-pham.html)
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
      <form onsubmit="NSTD.submitSearch(event)" class="relative hidden xl:block w-44 2xl:w-56">
        <label for="desktop-search" class="sr-only">${tx('searchPlaceholder')}</label>
        <input
          id="desktop-search" type="search"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholder')}"
          class="w-full min-h-[44px] pl-9 pr-8 py-2 text-xs sm:text-sm glass-pill rounded-full text-forest-deep placeholder:text-gray-500 focus:outline-none"
          oninput="NSTD.onSearchInput(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('desktop-search-clear', value, 'absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-forest-deep p-1')}
      </form>
    `;
  };

  NSTD.ui.mobileSearch = function (value = '') {
    const { tx, escapeHtml, icon } = NSTD;
    return `
      <form onsubmit="NSTD.submitSearch(event)" class="relative">
        <label for="mobile-search" class="sr-only">${tx('searchPlaceholderMobile')}</label>
        <input
          id="mobile-search" type="search"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholderMobile')}"
          class="nstd-input pl-10 pr-9 rounded-full"
          oninput="NSTD.onSearchInput(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('mobile-search-clear', value, 'absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-forest-deep p-1')}
      </form>
    `;
  };

  function getSearchValue() {
    return document.getElementById('desktop-search')?.value
      || document.getElementById('mobile-search')?.value
      || '';
  }

  function onSearchInput(val) {
    const desktopInput = document.getElementById('desktop-search');
    const mobileInput = document.getElementById('mobile-search');
    if (desktopInput && desktopInput.value !== val) desktopInput.value = val;
    if (mobileInput && mobileInput.value !== val) mobileInput.value = val;
    document.getElementById('desktop-search-clear')?.classList.toggle('hidden', !val);
    document.getElementById('mobile-search-clear')?.classList.toggle('hidden', !val);

    const { searchHandler } = NSTD.getState();
    if (typeof searchHandler === 'function') searchHandler(val);
  }

  function submitSearch(e) {
    e.preventDefault();
    const val = getSearchValue().trim();
    const state = NSTD.getState();
    if (typeof state.searchHandler === 'function') {
      state.searchHandler(val);
      NSTD.toggleMobileMenu?.(false);
    } else if (val) {
      window.location.href = `san-pham.html?q=${encodeURIComponent(val)}`;
    } else {
      window.location.href = 'san-pham.html';
    }
  }

  function clearSearch() {
    onSearchInput('');
  }

  Object.assign(NSTD, { getSearchValue, onSearchInput, submitSearch, clearSearch });
})(window.NSTD);
