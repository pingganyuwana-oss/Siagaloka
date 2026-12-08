/* Modul Laporan & Statistik (Chart.js, CSV) */

    let chartCat = null, chartWh = null;
    function renderReportsAndCharts() {
      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt('kpi-total-incidents', state.incidents.length);
      setTxt('kpi-verified-incidents', `${state.incidents.filter(i => i.status === 'VERIFIED').length} terverifikasi resmi`);
      setTxt('kpi-total-victims', state.incidents.reduce((a, b) => a + b.victims, 0).toLocaleString('id-ID') + ' Jiwa');
      setTxt('kpi-total-stock', state.stock.reduce((a, b) => a + b.qty, 0).toLocaleString('id-ID'));
      setTxt('kpi-low-stock', `${state.stock.filter(s => s.qty <= s.minQty).length} item stok menipis`);
      const verifiedPledges = state.donations.filter(d => (
        d.recordType === 'goods-pledge'
        && d.status === 'TERVERIFIKASI'
        && d.verificationMode !== 'SIMULASI'
      )).length;
      setTxt('kpi-total-donation', verifiedPledges);

      const auditEl = document.getElementById('audit-log-list');
      if (auditEl) auditEl.innerHTML = state.auditLogs.map(l => `<div class="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-[11px]">${l}</div>`).join('');

      const c1 = document.getElementById('chart-category'), c2 = document.getElementById('chart-warehouse');
      if (!c1 || !c2 || typeof Chart === 'undefined') return;
      if (chartCat) chartCat.destroy();
      chartCat = new Chart(c1, {
        type: 'bar',
        data: {
          labels: Object.keys(CATEGORIES),
          datasets: [{ data: Object.keys(CATEGORIES).map(k => state.incidents.filter(i => i.category === k).length), backgroundColor: Object.values(CATEGORIES).map(c => c.color), borderRadius: 6 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
      if (chartWh) chartWh.destroy();
      chartWh = new Chart(c2, {
        type: 'doughnut',
        data: {
          labels: state.warehouses.map(w => w.id),
          datasets: [{ data: state.warehouses.map(w => state.stock.filter(s => s.warehouseId === w.id).reduce((a, b) => a + b.qty, 0)), backgroundColor: ['#dbcd0f', '#e25b00', '#d9840b', '#77391a', '#0284c7'] }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
    function exportReportCSV() {
      const csv = 'data:text/csv;charset=utf-8,ID,Judul,Kategori,Status\n' + state.incidents.map(i => `${i.id},"${i.title}",${i.category},${i.status}`).join('\n');
      const a = document.createElement('a'); a.href = encodeURI(csv); a.download = 'Laporan_SIAGALOKA.csv'; a.click();
    }
