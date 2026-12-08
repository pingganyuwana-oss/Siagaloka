/* Konstanta: kategori bencana & ID sesi terminal */

    const CATEGORIES = {
      'Kebakaran / Karhutla': { label: 'Kebakaran / Karhutla', color: '#e25b00', icon: 'flame' },
      'Banjir': { label: 'Banjir', color: '#0284c7', icon: 'waves' },
      'Gempa': { label: 'Gempa', color: '#eab308', icon: 'activity' },
      'Longsor': { label: 'Longsor', color: '#b45309', icon: 'mountain' },
      'Kecelakaan': { label: 'Kecelakaan', color: '#f59e0b', icon: 'car-front' },
      'Gunung api': { label: 'Gunung api', color: '#dc2626', icon: 'triangle-alert' },
      'Kriminal': { label: 'Kriminal', color: '#ca8a04', icon: 'shield-alert' }
    };

    const SESSION_TERMINAL_ID = 'SES-' + Math.floor(1000 + Math.random() * 9000);
