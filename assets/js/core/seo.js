// =============================================================================
// NÔNG SẢN TÚ ĐỨC — STRUCTURED DATA (JSON-LD) & DYNAMIC SEO METADATA ENGINE
// =============================================================================

(function (NSTD) {
  function setMetaDescription(desc) {
    if (!desc) return;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = desc;
  }

  function injectJsonLd(id, payload) {
    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(payload);
  }

  function updateBaseSchema() {
    const site = window.NSTD_DATA?.SITE || {};
    const origin = window.location.origin && window.location.origin !== 'null'
      ? window.location.origin
      : 'https://nongsantuduc.vn';

    injectJsonLd('schema-org-localbusiness', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': origin + '/#organization',
          name: 'Nông Sản Tú Đức',
          url: origin,
          email: site.email || 'lienhe@nongsantuduc.vn',
          telephone: '+84-' + String(site.hotlineRaw || '0987654321').replace(/^0/, ''),
          founder: [
            { '@type': 'Person', name: 'Vũ Nhật Tú', jobTitle: 'Đồng sáng lập & Chuyên gia Kỹ thuật Canh tác' },
            { '@type': 'Person', name: 'Nguyễn Minh Đức', jobTitle: 'Đồng sáng lập & Chuyên gia Giống cây trồng & Dược liệu' }
          ]
        },
        {
          '@type': 'LocalBusiness',
          '@id': origin + '/#localbusiness',
          name: 'Nông Sản Tú Đức — Nông Sản Sạch Tây Nguyên & Nam Bộ',
          priceRange: '₫₫',
          telephone: site.hotlineDisplay || '0987 654 321',
          openingHours: 'Mo-Su 07:00-21:00',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '128 Nguyễn Tất Thành',
            addressLocality: 'Buôn Ma Thuột',
            addressRegion: 'Đắk Lắk',
            addressCountry: 'VN'
          }
        },
        {
          '@type': 'WebSite',
          '@id': origin + '/#website',
          url: origin,
          name: 'Nông Sản Tú Đức',
          inLanguage: ['vi-VN', 'en-US']
        }
      ]
    });
  }

  function updateProductSchema(item) {
    if (!item) return;
    const origin = window.location.origin && window.location.origin !== 'null'
      ? window.location.origin
      : 'https://nongsantuduc.vn';

    const schema = {
      '@context': 'https://schema.org',
      '@type': item.type === 'service' ? 'Service' : 'Product',
      name: item.name,
      description: item.shortDesc,
      sku: item.lotCode || item.id,
      brand: { '@type': 'Brand', name: 'Nông Sản Tú Đức' }
    };

    if (item.type !== 'service') {
      const variants = Array.isArray(item.variants) && item.variants.length > 1 ? item.variants : null;
      if (variants) {
        const prices = variants.map(v => v.price).filter(Number.isFinite);
        schema.offers = {
          '@type': 'AggregateOffer',
          priceCurrency: 'VND',
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: variants.length,
          availability: item.inStock !== false ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: origin + '/product-detail.html?id=' + encodeURIComponent(item.id)
        };
      } else {
        schema.offers = {
          '@type': 'Offer',
          priceCurrency: 'VND',
          price: item.price,
          availability: item.inStock !== false ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          url: origin + '/product-detail.html?id=' + encodeURIComponent(item.id)
        };
      }
    }

    injectJsonLd('schema-product-detail', schema);
  }

  Object.assign(NSTD, {
    setMetaDescription,
    injectJsonLd,
    updateBaseSchema,
    updateProductSchema
  });
})(window.NSTD);
