// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CENTRALIZED TAILWIND CSS CONFIGURATION (design/design.md)
// =============================================================================

if (window.tailwind) {
  window.tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          cream: '#F9FBF9',
          'cream-soft': '#F1F6F2',
          'surface-card': '#FFFFFF',
          'forest-deep': '#1B4332',
          'forest-primary': '#2D6A4F',
          'leaf-fresh': '#52B788',
          'on-leaf': '#0B291C',
          'leaf-mist': '#D8F3DC',
          'cta-warm': '#F4A261',
          'cta-hover': '#EA9046',
          'on-cta': '#1B4332',
          'body-ink': '#374151',
          'dark-canvas': '#111814',
          'dark-surface': '#1C2822',
          'error-red': '#BA1A1A',
          'warning-text': '#B45309'
        },
        fontFamily: {
          sans: ['"Commissioner"', 'system-ui', '-apple-system', 'sans-serif'],
          serif: ['"Crimson Pro"', 'Georgia', 'serif'],
          display: ['"Crimson Pro"', 'Georgia', 'serif'],
          mono: ['"Spline Sans Mono"', 'ui-monospace', 'monospace']
        },
        boxShadow: {
          xs: '0 2px 8px rgba(27, 67, 50, 0.06)',
          soft: '0 8px 24px rgba(27, 67, 50, 0.10)',
          card: '0 8px 24px rgba(27, 67, 50, 0.08)',
          'card-hover': '0 16px 40px rgba(27, 67, 50, 0.14)'
        },
        borderRadius: {
          sm: '6px',
          DEFAULT: '10px',
          md: '12px',
          lg: '16px',
          xl: '16px',
          '2xl': '16px',
          '3xl': '24px'
        },
        backdropBlur: {
          xs: '4px',
          glass: '20px'
        },
        opacity: {
          12: '0.12',
          86: '0.86',
          88: '0.88',
          92: '0.92'
        }
      }
    }
  };
}
