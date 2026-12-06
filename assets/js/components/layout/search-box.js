// =============================================================================
// LAYOUT — SEARCH BOX (desktop + mobile inputs, shared behaviour)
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
    const { t, tx, escapeHtml, icon } = NSTD;
    return `
      <form onsubmit="NSTD.submitSearch(event)" class="relative hidden xl:block w-40 2xl:w-52">
        <label for="desktop-search" class="sr-only">${tx('searchPlaceholder')}</label>
        <input
          id="desktop-search" type="text"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholder')}"
          class="w-full pl-8 pr-7 py-2 text-xs sm:text-sm bg-white border border-forest-primary/20 rounded-full text-forest-deep placeholder:text-gray-400 focus:outline-none focus:border-forest-primary focus:ring-2 focus:ring-leaf-fresh/25 transition-all"
          oninput="NSTD.onSearchInput(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('desktop-search-clear', value, 'absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-forest-deep p-0.5')}
      </form>
    `;
  };

  NSTD.ui.mobileSearch = function (value = '') {
    const { tx, escapeHtml, icon } = NSTD;
    return `
      <form onsubmit="NSTD.submitSearch(event)" class="relative">
        <label for="mobile-search" class="sr-only">${tx('searchPlaceholderMobile')}</label>
        <input
          id="mobile-search" type="text"
          value="${escapeHtml(value)}"
          placeholder="${tx('searchPlaceholderMobile')}"
          class="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-forest-primary/20 rounded-xl text-forest-deep placeholder:text-gray-400 focus:outline-none focus:border-forest-primary"
          oninput="NSTD.onSearchInput(this.value)"
        />
        ${icon('search', 'w-4 h-4 text-forest-primary/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none')}
        ${clearButton('mobile-search-clear', value, 'absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-forest-deep p-1')}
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
    if (state.activePage !== 'home' && val) {
      window.location.href = `index.html?q=${encodeURIComponent(val)}`;
    } else if (typeof state.searchHandler === 'function') {
      state.searchHandler(val);
    }
  }

  function clearSearch() {
    onSearchInput('');
  }

  Object.assign(NSTD, { getSearchValue, onSearchInput, submitSearch, clearSearch });
})(window.NSTD);
