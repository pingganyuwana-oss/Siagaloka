/* Navigasi tab & modal */

    function switchTab(tabName) {
      const adminOnlyTabs = ['route', 'stock', 'reports', 'datastructures'];
      if (adminOnlyTabs.includes(tabName) && !isCurrentUserAdmin()) {
        showToast('Modul ini khusus untuk Administrator Pusdalops.', 'info');
        tabName = 'map';
      }
      ['map', 'route', 'stock', 'reports', 'donation', 'publicinfo', 'datastructures'].forEach(v => {
        const el = document.getElementById('view-' + v);
        if (el) el.classList.toggle('hidden', v !== tabName);
      });
      document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.nav === tabName) {
          btn.classList.add('bg-[#e25b00]', 'text-white');
          btn.classList.remove('text-amber-100/80');
        } else {
          btn.classList.remove('bg-[#e25b00]', 'text-white');
          btn.classList.add('text-amber-100/80');
        }
      });
      if (tabName === 'map' && map) setTimeout(() => map.invalidateSize(true), 120);
      else if (tabName === 'route') { populateRouteSelects(); renderShipmentsTable(); }
      else if (tabName === 'stock') { populateStockSelects(); renderWarehouseCards(); renderStockTable(); }
      else if (tabName === 'reports') renderReportsAndCharts();
      else if (tabName === 'donation') renderDonationSection();
      else if (tabName === 'publicinfo') renderPublicInfoView();
      else if (tabName === 'datastructures') {
        returnToFeatureMenu();
        renderAllDataStructuresUI();
      }
      if (window.lucide) lucide.createIcons();
    }

    function openModal(id) {
      if (id === 'modal-aid-request') populateStockSelects();
      const el = document.getElementById(id); if (el) el.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }
    function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.add('hidden'); }
