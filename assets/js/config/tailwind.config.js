// =============================================================================
// NÔNG SẢN TÚ ĐỨC — CENTRALIZED TAILWIND CSS CONFIGURATION
// =============================================================================

if (window.tailwind) {
  window.tailwind.config = {
    theme: {
      extend: {
        colors: {
          cream: '#F9FBF9',
          'cream-soft': '#F1F6F2',
          'forest-deep': '#1B4332',
          'forest-primary': '#2D6A4F',
          'leaf-fresh': '#52B788',
          'leaf-mist': '#D8F3DC',
          'cta-warm': '#F4A261',
          'cta-hover': '#E78B44',
          'body-ink': '#374151',
        },
        fontFamily: {
          sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
          serif: ['"Lora"', 'Georgia', 'serif'],
        },
        boxShadow: {
          xs: '0 1px 2px 0 rgba(27, 67, 50, 0.05)',
          soft: '0 8px 30px rgba(27, 67, 50, 0.06)',
          card: '0 4px 20px rgba(27, 67, 50, 0.05)',
          'card-hover': '0 14px 34px rgba(27, 67, 50, 0.11)',
        },
        backdropBlur: {
          xs: '2px',
        },
        opacity: {
          12: '0.12',
          92: '0.92',
        }
      }
    }
  };
}
