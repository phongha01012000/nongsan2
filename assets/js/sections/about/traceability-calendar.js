// =============================================================================
// ABOUT SECTION — INTERACTIVE LOT-CODE TRACEABILITY LOOKUP & HARVEST CALENDAR
// Uses verified catalog lot codes & harvestMonths (design/design.md aligned)
// =============================================================================

(function (NSTD) {
  const ABT = NSTD.sections.about;
  const initialLotParam = (() => {
    try {
      const lot = new URLSearchParams(window.location.search).get('lot');
      return lot ? lot.trim() : '';
    } catch (e) {
      return '';
    }
  })();

  const traceState = {
    query: initialLotParam || 'TN-BMT-01',
    selectedMonth: new Date().getMonth() + 1, // 1..12 or 0 for all
    regionFilter: 'all'
  };

  function getProduceItems() {
    return (window.NSTD_DATA.CATALOG || [])
      .filter(item => item.type === 'product')
      .map(NSTD.getLocalizedItem);
  }

  function findLotItem(rawQuery) {
    const q = NSTD.normalizeVietnamese(String(rawQuery || '').trim());
    if (!q) return null;
    const rawProducts = (window.NSTD_DATA.CATALOG || []).filter(item => item.type === 'product');
    const matched = rawProducts.find(raw => NSTD.normalizeVietnamese(raw.lotCode || '') === q)
      || rawProducts.find(raw => {
        const hay = NSTD.normalizeVietnamese(
          `${raw.lotCode || ''} ${raw.vi?.name || ''} ${raw.en?.name || ''} ${raw.vi?.originDetail || ''} ${raw.en?.originDetail || ''} ${raw.vi?.regionLabel || ''} ${raw.en?.regionLabel || ''}`
        );
        return hay.includes(q);
      })
      || null;
    return matched ? NSTD.getLocalizedItem(matched) : null;
  }

  function renderTraceResultCard(item) {
    const { tx, escapeHtml, formatVND, icon } = NSTD;
    if (!item) {
      return `
        <div class="glass-card-subtle rounded-2xl p-6 text-center space-y-2">
          <p class="font-bold text-forest-deep text-base">${tx('traceNotFoundTitle')}</p>
          <p class="text-sm text-body-ink">${tx('traceNotFoundDesc')}</p>
        </div>
      `;
    }

    const defVar = NSTD.getDefaultVariant ? NSTD.getDefaultVariant(item) : { price: item.price, label: item.unit };
    const detailHref = `product-detail.html?id=${encodeURIComponent(item.id)}`;

    return `
      <div class="glass-card-subtle rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <a href="${detailHref}" class="md:col-span-4 block aspect-[4/3] rounded-2xl overflow-hidden bg-cream-soft">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
        </a>
        <div class="md:col-span-8 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="price-mono px-3 py-1 rounded-full bg-[#2D6A4F] text-white text-xs font-bold">${escapeHtml(item.lotCode)}</span>
            <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full badge-leaf-green text-xs font-semibold">
              ${icon('pin', 'w-3.5 h-3.5')}
              <span>${escapeHtml(item.regionLabel)} • ${tx('verifiedOriginTag')}</span>
            </span>
          </div>

          <h3 class="font-display font-bold text-2xl text-forest-deep leading-snug">
            <a href="${detailHref}" class="hover:text-forest-primary no-underline">${escapeHtml(item.name)}</a>
          </h3>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm pt-1">
            <div class="glass-pill rounded-xl p-3">
              <dt class="text-body-ink opacity-75 text-[11px] uppercase tracking-wider font-semibold">${tx('pdSpecOrigin')}</dt>
              <dd class="font-semibold text-forest-deep mt-0.5">${escapeHtml(item.originDetail)}</dd>
            </div>
            <div class="glass-pill rounded-xl p-3">
              <dt class="text-body-ink opacity-75 text-[11px] uppercase tracking-wider font-semibold">${tx('pdSpecSeason')}</dt>
              <dd class="font-semibold text-forest-deep mt-0.5">${escapeHtml(item.harvestSeason)}</dd>
            </div>
          </dl>

          <div class="flex flex-wrap gap-1.5">
            ${(item.certifications || []).map(c => `
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-pill text-xs font-semibold text-forest-deep">
                ${icon('check-circle', 'w-3.5 h-3.5 text-leaf-fresh shrink-0')}
                <span>${escapeHtml(c)}</span>
              </span>
            `).join('')}
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-forest-primary/12">
            <div>
              <span class="price-mono font-bold text-lg text-forest-primary">${formatVND(defVar.price)}</span>
              <span class="text-xs text-body-ink"> / ${escapeHtml(defVar.label)}</span>
            </div>
            <a href="${detailHref}" class="touch-target inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl btn-cta-amber text-xs sm:text-sm no-underline">
              <span>${tx('traceViewProduct')}</span>
              ${icon('arrow-right', 'w-4 h-4', 2.2)}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function renderCalendarList() {
    const { t, tx, escapeHtml, icon } = NSTD;
    const lang = NSTD.getState().lang;
    const monthLabels = lang === 'en'
      ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      : ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];

    const items = getProduceItems().filter(item => {
      if (traceState.regionFilter !== 'all' && item.region !== traceState.regionFilter) return false;
      if (traceState.selectedMonth === 0) return true;
      return Array.isArray(item.harvestMonths) && item.harvestMonths.includes(traceState.selectedMonth);
    });

    if (!items.length) {
      return `
        <div class="glass-card-subtle rounded-2xl p-6 text-center text-sm text-body-ink">
          ${tx('calEmptyMonth')}
        </div>
      `;
    }

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${items.map(item => {
          const months = Array.isArray(item.harvestMonths) ? item.harvestMonths : [];
          const isYearRound = months.length >= 12;
          const isInSelected = traceState.selectedMonth === 0 || months.includes(traceState.selectedMonth);
          const statusBadge = isYearRound
            ? `<span class="px-2.5 py-0.5 rounded-full glass-pill text-[11px] font-semibold text-forest-primary">${tx('calYearRound')}</span>`
            : isInSelected
              ? `<span class="px-2.5 py-0.5 rounded-full badge-leaf-green text-[11px] font-bold">${tx('calPeakSeason')}</span>`
              : `<span class="px-2.5 py-0.5 rounded-full glass-pill text-[11px] text-body-ink opacity-75">${tx('calOffSeason')}</span>`;

          return `
            <article class="glass-card-subtle rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div class="flex items-start gap-3.5">
                <a href="product-detail.html?id=${encodeURIComponent(item.id)}" class="w-16 h-16 rounded-xl overflow-hidden bg-cream-soft shrink-0">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="NSTD.handleImgError(this)" class="w-full h-full object-cover" />
                </a>
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5 mb-1">
                    ${statusBadge}
                    <span class="price-mono text-[11px] text-body-ink opacity-80">${escapeHtml(item.lotCode)}</span>
                  </div>
                  <h4 class="font-bold text-sm sm:text-base text-forest-deep leading-snug truncate">
                    <a href="product-detail.html?id=${encodeURIComponent(item.id)}" class="hover:text-forest-primary no-underline">${escapeHtml(item.name)}</a>
                  </h4>
                  <p class="text-xs text-body-ink mt-0.5 line-clamp-1">${escapeHtml(item.harvestSeason)}</p>
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="grid grid-cols-12 gap-1" aria-label="${escapeHtml(t('calTimelineAria'))}">
                  ${monthLabels.map((lbl, i) => {
                    const m = i + 1;
                    const active = months.includes(m);
                    const isPicked = traceState.selectedMonth === m;
                    return `
                      <div class="text-center">
                        <div class="h-2 rounded-full ${active ? (isYearRound ? 'bg-[#52B788]/75' : 'bg-[#2D6A4F] dark:bg-[#95D4B3]') : 'bg-forest-primary/12'} ${isPicked ? 'ring-2 ring-[#F4A261] ring-offset-1' : ''}"></div>
                        <span class="block text-[9px] price-mono mt-1 ${isPicked ? 'font-bold text-forest-primary' : 'text-body-ink opacity-70'}">${lbl}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateTraceLookup(val) {
    traceState.query = val;
    const input = document.getElementById('trace-lot-input');
    if (input && input.value !== val) input.value = val;
    const box = document.getElementById('trace-result-box');
    if (box) box.innerHTML = renderTraceResultCard(findLotItem(val));
  }

  function selectCalendarMonth(month) {
    traceState.selectedMonth = Number(month);
    const mount = document.getElementById('harvest-calendar-mount');
    if (mount) mount.innerHTML = renderCalendarInner();
  }

  function selectCalendarRegion(region) {
    traceState.regionFilter = region;
    const mount = document.getElementById('harvest-calendar-mount');
    if (mount) mount.innerHTML = renderCalendarInner();
  }

  function renderCalendarInner() {
    const { tx } = NSTD;
    const lang = NSTD.getState().lang;
    const currentMonth = new Date().getMonth() + 1;
    const monthLabels = lang === 'en'
      ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      : ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];

    const regionBtns = [
      { key: 'all', label: tx('regionAll') },
      { key: 'tay-nguyen', label: tx('regionTN') },
      { key: 'nam-bo', label: tx('regionNB') }
    ];

    return `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="AboutPage.selectCalendarMonth(0)"
            class="touch-target min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${traceState.selectedMonth === 0 ? 'bg-[#2D6A4F] text-white font-bold shadow-xs' : 'glass-pill text-forest-deep hover:text-forest-primary'}">
            ${tx('calAllMonths')}
          </button>
          <button type="button" onclick="AboutPage.selectCalendarMonth(${currentMonth})"
            class="touch-target min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${traceState.selectedMonth === currentMonth ? 'bg-[#F4A261] text-[#1B4332] font-bold shadow-xs' : 'glass-pill text-forest-deep hover:text-forest-primary'}">
            ${tx('calThisMonth')} (${monthLabels[currentMonth - 1]})
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          ${regionBtns.map(r => `
            <button type="button" onclick="AboutPage.selectCalendarRegion('${r.key}')"
              class="min-h-[38px] px-3 py-1 rounded-full text-xs font-semibold transition-all ${traceState.regionFilter === r.key ? 'glass-nav-active text-forest-deep font-bold' : 'glass-pill text-body-ink hover:text-forest-primary'}">
              ${r.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 mb-6" role="tablist" aria-label="${tx('calMonthTabsAria')}">
        ${monthLabels.map((lbl, idx) => {
          const m = idx + 1;
          const active = traceState.selectedMonth === m;
          const isNow = m === currentMonth;
          return `
            <button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}"
              onclick="AboutPage.selectCalendarMonth(${m})"
              class="touch-target min-h-[44px] rounded-xl text-xs price-mono transition-all flex flex-col items-center justify-center ${active ? 'bg-[#2D6A4F] text-white font-bold shadow-xs' : 'glass-pill text-forest-deep hover:border-forest-primary/40'}">
              <span>${lbl}</span>
              ${isNow ? `<span class="w-1.5 h-1.5 rounded-full ${active ? 'bg-[#F4A261]' : 'bg-[#52B788]'} mt-0.5"></span>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${renderCalendarList()}
    `;
  }

  ABT.traceabilityAndCalendar = function () {
    const { tx, escapeHtml, icon, ui } = NSTD;
    const sampleLots = ['TN-BMT-01', 'TN-DM-02', 'TN-DL-07', 'NB-CT-04', 'NB-DT-08'];

    return `
      <section id="traceability-lookup" class="nstd-section pt-0">
        <div class="nstd-container space-y-10">
          <!-- Interactive Lot-Code Traceability Lookup -->
          <div class="glass-card rounded-3xl p-6 sm:p-9 space-y-6" data-reveal>
            <div class="max-w-2xl space-y-2">
              <span class="inline-block text-xs font-bold uppercase tracking-widest text-forest-primary">${tx('traceLookupEyebrow')}</span>
              <h2 class="type-headline-md text-forest-deep">${tx('traceLookupTitle')}</h2>
              <p class="text-sm sm:text-base text-body-ink leading-relaxed">${tx('traceLookupDesc')}</p>
            </div>

            <div class="space-y-3">
              <div class="relative max-w-xl">
                <label for="trace-lot-input" class="sr-only">${tx('traceInputPh')}</label>
                <input
                  id="trace-lot-input"
                  type="search"
                  value="${escapeHtml(traceState.query)}"
                  placeholder="${tx('traceInputPh')}"
                  oninput="AboutPage.updateTraceLookup(this.value)"
                  class="nstd-input pl-11 price-mono"
                />
                ${icon('search', 'w-5 h-5 text-forest-primary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none')}
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-semibold text-body-ink opacity-80">${tx('traceQuickPick')}</span>
                ${sampleLots.map(code => `
                  <button type="button" onclick="AboutPage.updateTraceLookup('${code}')"
                    class="min-h-[36px] px-3 py-1 rounded-full glass-pill price-mono text-xs font-semibold text-forest-deep hover:text-forest-primary transition-colors">
                    ${code}
                  </button>
                `).join('')}
              </div>
            </div>

            <div id="trace-result-box">
              ${renderTraceResultCard(findLotItem(traceState.query))}
            </div>
          </div>

          <!-- 12-Month Seasonal Harvest Calendar -->
          <div id="harvest-calendar" class="glass-card rounded-3xl p-6 sm:p-9 space-y-6" data-reveal>
            ${ui.sectionHeader({
              eyebrow: tx('calEyebrow'),
              title: tx('calTitle'),
              description: tx('calDesc'),
              align: 'left'
            })}
            <div id="harvest-calendar-mount">
              ${renderCalendarInner()}
            </div>
          </div>
        </div>
      </section>
    `;
  };

  Object.assign(ABT, {
    updateTraceLookup,
    selectCalendarMonth,
    selectCalendarRegion
  });
})(window.NSTD);
