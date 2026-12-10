/* Modul Layout: tema terang/gelap & sidebar kanan */

    function toggleTheme() {
      const htmlEl = document.documentElement;
      const isCurrentlyDark = htmlEl.classList.contains('dark');
      const nextTheme = isCurrentlyDark ? 'light' : 'dark';
      state.theme = nextTheme;
      const label = document.getElementById('theme-label');
      const icon = document.getElementById('theme-icon');

      if (nextTheme === 'light') {
        htmlEl.classList.remove('dark');
        htmlEl.classList.add('light');
        setBasemap('street');
        if (label) label.textContent = 'Mode Gelap';
        if (icon) icon.setAttribute('data-lucide', 'moon');
      } else {
        htmlEl.classList.remove('light');
        htmlEl.classList.add('dark');
        setBasemap('dark');
        if (label) label.textContent = 'Mode Terang';
        if (icon) icon.setAttribute('data-lucide', 'sun');
      }
      if (window.lucide) lucide.createIcons();
    }

    function toggleRightSidebar(show) {
      const rightPanel = document.getElementById('right-panel');
      const restoreBtn = document.getElementById('btn-show-right-panel');
      if (!rightPanel || !restoreBtn) return;
      if (show) {
        rightPanel.style.display = 'flex';
        rightPanel.classList.remove('hidden', 'md:flex');
        rightPanel.classList.add('flex');
        restoreBtn.style.display = 'none';
        restoreBtn.classList.add('hidden');
      } else {
        rightPanel.style.display = 'none';
        rightPanel.classList.add('hidden');
        rightPanel.classList.remove('flex', 'md:flex');
        restoreBtn.style.display = 'flex';
        restoreBtn.classList.remove('hidden');
      }
      setTimeout(() => { if (map) map.invalidateSize(true); }, 150);
    }

