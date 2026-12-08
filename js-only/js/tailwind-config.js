/* Konfigurasi Tailwind CDN */

    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            siaga: {
              yellow: '#dbcd0f',
              orange: '#e25b00',
              amber: '#d9840b',
              brown: '#77391a',
            }
          }
        }
      }
    }
