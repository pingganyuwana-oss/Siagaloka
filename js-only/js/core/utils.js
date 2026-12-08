/* Utilitas: toast, waktu, rupiah, haversine, jam live */

    function showToast(msg, type = 'info') {
      const c = document.getElementById('toast-container'); if (!c) return;
      const t = document.createElement('div');
      t.className = `eoc-glass ${type === 'success' ? 'border-emerald-500/70 text-emerald-200' : 'border-[#dbcd0f]/70 text-amber-100'} px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl`;
      t.textContent = msg; c.appendChild(t);
      setTimeout(() => t.remove(), 3000);
    }
    function getFormattedNow() {
      return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/:/g, '.') + ' WIB';
    }
    function formatRupiah(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
    function haversineKm(lat1, lon1, lat2, lon2) {
      const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
    function startClock() {
      const el = document.getElementById('live-clock');
      const tick = () => { if (el) el.textContent = getFormattedNow(); };
      tick(); setInterval(tick, 1000);
    }
