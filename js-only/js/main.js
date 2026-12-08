/* Titik masuk aplikasi: refreshAllUI & bootstrap */

    function refreshAllUI() {
      updateAuthUI();
      updateHeaderCounters();
      renderCategoryFilters();
      renderMapMarkers();
      renderOperationalMarkers();
      renderActiveIncidentsBoard();
      renderWarehouseCards();
      renderStockTable();
      renderShipmentsTable();
      renderDonationSection();
      renderPublicInfoView();
      renderAllDataStructuresUI();
      if (window.lucide) lucide.createIcons();
    }

    window.addEventListener('DOMContentLoaded', () => {
      loadState();
      initDataStructures();
      initMap();
      startClock();
      refreshAllUI();
      if (state.currentUser) enterApplicationFromGate();
      else returnToLoginGate();
    });
