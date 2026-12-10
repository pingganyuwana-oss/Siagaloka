/* Store: state aplikasi + simpan/muat sessionStorage */

    let state = JSON.parse(JSON.stringify(INITIAL_STATE));

    function loadState() {
      try {
        const saved = sessionStorage.getItem('siagaloka_eoc_v2');
        if (saved) {
          const restored = JSON.parse(saved);
          state = { ...state, ...restored, donations: [] };
          state.auditLogs = (state.auditLogs || []).filter(log => !/DON-\d+|Rp\s*[\d.]+/i.test(log));
        }
      } catch (error) {
        console.error('[State] Gagal memuat sesi tersimpan.', error);
      }
    }

    function saveState() {
      try {
        const persistedState = { ...state, donations: [] };
        sessionStorage.setItem('siagaloka_eoc_v2', JSON.stringify(persistedState));
        if (window.firestoreSync) window.firestoreSync.push();
        if (syncChannel) syncChannel.postMessage({ type: 'STATE_SYNC', sender: SESSION_TERMINAL_ID, time: getFormattedNow() });
      } catch (error) {
        console.error('[State] Gagal menyimpan sesi.', error);
      }
    }
