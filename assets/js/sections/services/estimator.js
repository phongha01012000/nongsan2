// =============================================================================
// SERVICES SECTION — INTERACTIVE FARM CONSULTING & SEEDLING ESTIMATOR
// Calculates recommended spacing, saplings (+5% reserve), and reference fee
// Prefills the existing Consultation Booking Modal in 1 click
// =============================================================================

(function (NSTD) {
  const SRV = NSTD.sections.services;

  const CROPS = [
    {
      id: 'durian',
      spacing: '8m × 8m',
      treesPerHa: 155,
      lead: 'Vũ Nhật Tú',
      vi: { name: 'Sầu riêng Ri6 / Monthong' },
      en: { name: 'Ri6 / Monthong Durian' }
    },
    {
      id: 'coffee',
      spacing: '3m × 3m',
      treesPerHa: 1100,
      lead: 'Vũ Nhật Tú',
      vi: { name: 'Cà phê Robusta / Arabica' },
      en: { name: 'Robusta / Arabica Coffee' }
    },
    {
      id: 'citrus',
      spacing: '4m × 4m',
      treesPerHa: 625,
      lead: 'Vũ Nhật Tú',
      vi: { name: 'Cam Sành / Cam Vinh' },
      en: { name: 'King & Vinh Oranges' }
    },
    {
      id: 'jackfruit',
      spacing: '4.5m × 4.5m',
      treesPerHa: 490,
      lead: 'Nguyễn Minh Đức',
      vi: { name: 'Mít Thái siêu sớm' },
      en: { name: 'Early Thai Jackfruit' }
    },
    {
      id: 'macadamia',
      spacing: '7m × 7m',
      treesPerHa: 200,
      lead: 'Vũ Nhật Tú',
      vi: { name: 'Mắc ca Tây Nguyên' },
      en: { name: 'Highland Macadamia' }
    },
    {
      id: 'banana',
      spacing: '2.5m × 2.5m',
      treesPerHa: 1600,
      lead: 'Nguyễn Minh Đức',
      vi: { name: 'Chuối già / Chuối cau' },
      en: { name: 'Cavendish / Lady-Finger Banana' }
    }
  ];

  const UNIT_TO_HA = {
    ha: 1,
    'sao-nam': 0.1,    // 1.000 m²
    'sao-trung': 0.05  // 500 m²
  };

  const estState = {
    cropId: 'durian',
    area: 1.5,
    unit: 'ha',
    goal: 'both' // 'consulting' | 'seedlings' | 'both'
  };

  function getCalculation() {
    const lang = NSTD.getState().lang;
    const crop = CROPS.find(c => c.id === estState.cropId) || CROPS[0];
    const safeArea = Math.max(0.1, Math.min(500, Number(estState.area) || 0.1));
    const ha = safeArea * (UNIT_TO_HA[estState.unit] || 1);
    const baseTrees = Math.max(1, Math.round(ha * crop.treesPerHa));
    const withReserve = Math.ceil(baseTrees * 1.05);
    const feePerHa = 2500000;
    const consultingFee = estState.goal === 'seedlings'
      ? 0
      : Math.max(feePerHa, Math.round(ha * feePerHa / 50000) * 50000);

    return {
      crop,
      cropName: (crop[lang] || crop.vi).name,
      safeArea,
      ha,
      sqMeters: Math.round(ha * 10000),
      baseTrees,
      withReserve,
      consultingFee
    };
  }

  function formatInt(n) {
    const isEn = NSTD.getState().lang === 'en';
    return new Intl.NumberFormat(isEn ? 'en-US' : 'vi-VN').format(n);
  }

  function renderResultsBox() {
    const { tx, escapeHtml, formatVND, icon } = NSTD;
    const calc = getCalculation();
    const haText = calc.ha.toFixed(calc.ha < 1 ? 2 : 1);
    const feeDisplay = calc.consultingFee === 0
      ? tx('estFreeSeedConsult')
      : `${formatVND(calc.consultingFee)}`;

    return `
      <div class="glass-card-subtle rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between gap-2 pb-3 border-b border-forest-primary/15">
          <div>
            <span class="block text-[11px] font-bold uppercase tracking-wider text-forest-primary">${tx('estResultEyebrow')}</span>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-forest-deep">${escapeHtml(calc.cropName)}</h3>
          </div>
          <span class="px-3 py-1 rounded-full badge-leaf-green price-mono text-xs font-bold">${haText} ha</span>
        </div>

        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div class="glass-pill rounded-xl p-3.5">
            <dt class="text-xs text-body-ink opacity-80">${tx('estSpacingLabel')}</dt>
            <dd class="price-mono font-bold text-lg text-forest-deep mt-0.5">${escapeHtml(calc.crop.spacing)}</dd>
            <span class="text-[11px] text-body-ink opacity-75">${formatInt(calc.sqMeters)} m²</span>
          </div>
          <div class="glass-pill rounded-xl p-3.5">
            <dt class="text-xs text-body-ink opacity-80">${tx('estSaplingsLabel')}</dt>
            <dd class="price-mono font-bold text-lg text-forest-primary mt-0.5">${formatInt(calc.withReserve)} ${tx('estTreesUnit')}</dd>
            <span class="text-[11px] text-body-ink opacity-75">${tx('estReserveNote', formatInt(calc.baseTrees))}</span>
          </div>
          <div class="glass-pill rounded-xl p-3.5">
            <dt class="text-xs text-body-ink opacity-80">${tx('estConsultFeeLabel')}</dt>
            <dd class="price-mono font-bold text-lg text-forest-primary mt-0.5">${escapeHtml(feeDisplay)}</dd>
            <span class="text-[11px] text-body-ink opacity-75">${tx('estFeeNote')}</span>
          </div>
          <div class="glass-pill rounded-xl p-3.5">
            <dt class="text-xs text-body-ink opacity-80">${tx('estLeadLabel')}</dt>
            <dd class="font-bold text-base text-forest-deep mt-0.5">${escapeHtml(calc.crop.lead)}</dd>
            <span class="text-[11px] text-body-ink opacity-75">${tx('estLeadSub')}</span>
          </div>
        </dl>

        <button type="button" onclick="ServicesPage.bookWithEstimate(this)"
          class="touch-target w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl btn-cta-amber text-sm sm:text-base shadow-xs">
          ${icon('calendar', 'w-5 h-5', 2.2)}
          <span>${tx('estBookBtn')}</span>
        </button>
      </div>
    `;
  }

  function updateResultOnly() {
    const el = document.getElementById('est-results-mount');
    if (el) el.innerHTML = renderResultsBox();
  }

  function setEstimatorCrop(cropId) {
    estState.cropId = cropId;
    document.querySelectorAll('.est-crop-btn').forEach(btn => {
      const active = btn.dataset.crop === cropId;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.className = cropBtnClass(active);
    });
    updateResultOnly();
  }

  function setEstimatorArea(val) {
    const parsed = parseFloat(val);
    if (Number.isFinite(parsed) && parsed > 0) {
      estState.area = parsed;
      updateResultOnly();
    }
  }

  function setEstimatorUnit(unit) {
    estState.unit = unit;
    updateResultOnly();
  }

  function setEstimatorGoal(goal) {
    estState.goal = goal;
    document.querySelectorAll('.est-goal-btn').forEach(btn => {
      const active = btn.dataset.goal === goal;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.className = goalBtnClass(active);
    });
    updateResultOnly();
  }

  function bookWithEstimate(triggerEl) {
    const calc = getCalculation();
    const { t } = NSTD;
    const serviceId = estState.goal === 'seedlings' ? 'dv-chon-giong' : 'dv-tu-van-canh-tac';
    NSTD.openConsultModal(serviceId, triggerEl);

    const areaInput = document.getElementById('consult-area');
    const noteInput = document.getElementById('consult-note');
    const unitLabel = estState.unit === 'ha'
      ? 'ha'
      : estState.unit === 'sao-nam'
        ? t('estUnitSaoNamShort')
        : t('estUnitSaoTrungShort');

    if (areaInput) {
      areaInput.value = `${calc.safeArea} ${unitLabel} — ${calc.cropName}`;
      NSTD.clearFieldError('consult-area');
    }
    if (noteInput) {
      noteInput.value = t('estPrefillNote', formatInt(calc.withReserve), calc.crop.spacing, calc.crop.lead);
    }
  }

  function cropBtnClass(active) {
    return active
      ? 'est-crop-btn touch-target min-h-[44px] px-3.5 py-2 rounded-xl bg-[#2D6A4F] text-white font-bold text-xs sm:text-sm text-left transition-all shadow-xs'
      : 'est-crop-btn touch-target min-h-[44px] px-3.5 py-2 rounded-xl glass-card-subtle text-forest-deep hover:border-forest-primary/50 font-semibold text-xs sm:text-sm text-left transition-all';
  }

  function goalBtnClass(active) {
    return active
      ? 'est-goal-btn touch-target min-h-[44px] px-3.5 py-2 rounded-xl border-2 border-[#2D6A4F] dark:border-[#95D4B3] bg-[#D8F3DC]/80 dark:bg-[#1B4332]/90 text-forest-deep font-bold text-xs sm:text-sm transition-all'
      : 'est-goal-btn touch-target min-h-[44px] px-3.5 py-2 rounded-xl glass-pill text-body-ink hover:text-forest-deep font-semibold text-xs sm:text-sm transition-all';
  }

  SRV.estimator = function () {
    const { tx, escapeHtml, ui } = NSTD;
    const lang = NSTD.getState().lang;

    const goals = [
      { key: 'both', label: tx('estGoalBoth') },
      { key: 'consulting', label: tx('estGoalConsult') },
      { key: 'seedlings', label: tx('estGoalSeed') }
    ];

    return `
      <section id="farm-estimator" class="nstd-section pt-2">
        <div class="nstd-container">
          <div class="glass-card rounded-3xl p-6 sm:p-9 space-y-6" data-reveal>
            ${ui.sectionHeader({
              eyebrow: tx('estEyebrow'),
              title: tx('estTitle'),
              description: tx('estDesc'),
              align: 'left'
            })}

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div class="lg:col-span-6 space-y-5">
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-body-ink opacity-75 mb-2.5">${tx('estCropLabel')}</p>
                  <div class="grid grid-cols-2 gap-2.5">
                    ${CROPS.map(c => {
                      const active = c.id === estState.cropId;
                      return `
                        <button type="button" data-crop="${c.id}" aria-pressed="${active ? 'true' : 'false'}"
                          onclick="ServicesPage.setEstimatorCrop('${c.id}')"
                          class="${cropBtnClass(active)}">
                          ${escapeHtml((c[lang] || c.vi).name)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="est-area-input" class="block text-xs font-bold uppercase tracking-wider text-body-ink opacity-75 mb-2">${tx('estAreaLabel')}</label>
                    <input
                      id="est-area-input" type="number" min="0.1" max="500" step="0.1"
                      value="${estState.area}"
                      oninput="ServicesPage.setEstimatorArea(this.value)"
                      class="nstd-input price-mono"
                    />
                  </div>
                  <div>
                    <label for="est-unit-select" class="block text-xs font-bold uppercase tracking-wider text-body-ink opacity-75 mb-2">${tx('estUnitLabel')}</label>
                    <select id="est-unit-select" onchange="ServicesPage.setEstimatorUnit(this.value)" class="nstd-input">
                      <option value="ha" ${estState.unit === 'ha' ? 'selected' : ''}>${tx('estUnitHa')}</option>
                      <option value="sao-nam" ${estState.unit === 'sao-nam' ? 'selected' : ''}>${tx('estUnitSaoNam')}</option>
                      <option value="sao-trung" ${estState.unit === 'sao-trung' ? 'selected' : ''}>${tx('estUnitSaoTrung')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-body-ink opacity-75 mb-2.5">${tx('estGoalLabel')}</p>
                  <div class="flex flex-wrap gap-2">
                    ${goals.map(g => {
                      const active = g.key === estState.goal;
                      return `
                        <button type="button" data-goal="${g.key}" aria-pressed="${active ? 'true' : 'false'}"
                          onclick="ServicesPage.setEstimatorGoal('${g.key}')"
                          class="${goalBtnClass(active)}">
                          ${g.label}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>

              <div class="lg:col-span-6" id="est-results-mount">
                ${renderResultsBox()}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  Object.assign(SRV, {
    setEstimatorCrop,
    setEstimatorArea,
    setEstimatorUnit,
    setEstimatorGoal,
    bookWithEstimate
  });
})(window.NSTD);
