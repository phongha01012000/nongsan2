// =============================================================================
// REUSABLE 03 CONTENT & 01 NAVIGATION PATTERNS:
// 4-Layer Photographic Section Wrapper, Section Header & Breadcrumb
// =============================================================================

(function (NSTD) {
  // 4-Layer Section: Layer 1 Photo -> Layer 2 Scrim -> Layer 3/4 Glass & Foreground
  NSTD.ui.layeredSection = function ({
    id = '',
    bgImage = '',
    scrimClass = 'scrim-light-glass',
    sectionClass = 'nstd-section',
    priority = false,
    objectPosition = 'object-center',
    content = ''
  }) {
    const idAttr = id ? ` id="${NSTD.escapeHtml(id)}"` : '';
    const bgHtml = bgImage ? `
      <img
        src="${NSTD.escapeHtml(bgImage)}"
        alt=""
        aria-hidden="true"
        ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}
        onerror="NSTD.handleImgError(this)"
        class="section-bg-media ${objectPosition}"
      />
      <div class="section-scrim ${scrimClass}" aria-hidden="true"></div>
    ` : '';

    return `
      <section${idAttr} class="section-layered ${sectionClass}">
        ${bgHtml}
        <div class="nstd-container relative z-10">
          ${content}
        </div>
      </section>
    `;
  };

  // Standardized Section Header (eyebrow + heading + description + optional action)
  NSTD.ui.sectionHeader = function ({
    eyebrow = '',
    title = '',
    description = '',
    align = 'left', // 'left' | 'center'
    onDark = false,
    headingTag = 'h2',
    actionHtml = ''
  }) {
    const isCenter = align === 'center';
    const eyebrowCls = onDark
      ? 'glass-on-hero text-[#D8F3DC]'
      : 'glass-pill text-forest-primary';
    const titleCls = onDark ? 'text-white' : 'text-forest-deep';
    const descCls = onDark ? 'text-white/88' : 'text-body-ink';

    const textBlock = `
      <div class="${isCenter ? 'max-w-3xl mx-auto text-center' : 'max-w-2xl'}" data-reveal>
        ${eyebrow ? `
          <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${eyebrowCls}">
            <span class="w-1.5 h-1.5 rounded-full bg-leaf-fresh shrink-0"></span>
            <span>${eyebrow}</span>
          </span>
        ` : ''}
        <${headingTag} class="${headingTag === 'h1' ? 'type-display-lg' : 'type-headline-lg'} ${titleCls}">${title}</${headingTag}>
        ${description ? `<p class="mt-3 text-sm sm:text-base leading-relaxed ${descCls}" data-reveal data-stagger="1">${description}</p>` : ''}
      </div>
    `;

    if (!actionHtml || isCenter) {
      return `
        <div class="mb-8 lg:mb-11">
          ${textBlock}
          ${actionHtml ? `<div class="mt-5 flex justify-center" data-reveal data-stagger="2">${actionHtml}</div>` : ''}
        </div>
      `;
    }

    return `
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-11">
        ${textBlock}
        <div class="shrink-0" data-reveal data-stagger="2">${actionHtml}</div>
      </div>
    `;
  };

  // Standardized Breadcrumb Component
  NSTD.ui.breadcrumb = function (trail = [], onDark = false) {
    const textCls = onDark ? 'text-white/80' : 'text-body-ink';
    const activeCls = onDark ? 'text-white font-semibold' : 'text-forest-deep font-semibold';
    const itemsHtml = trail.map((item, idx) => {
      const isLast = idx === trail.length - 1;
      if (isLast || !item.href) {
        return `<li aria-current="page" class="${activeCls} truncate max-w-[200px] sm:max-w-xs">${NSTD.escapeHtml(item.label)}</li>`;
      }
      return `
        <li class="flex items-center gap-2">
          <a href="${NSTD.escapeHtml(item.href)}" class="hover:text-forest-primary transition-colors py-1">${NSTD.escapeHtml(item.label)}</a>
          <span aria-hidden="true" class="opacity-50">/</span>
        </li>
      `;
    }).join('');

    return `
      <nav aria-label="Breadcrumb" class="text-xs sm:text-sm ${textCls}">
        <ol class="flex flex-wrap items-center gap-2">${itemsHtml}</ol>
      </nav>
    `;
  };
})(window.NSTD);
