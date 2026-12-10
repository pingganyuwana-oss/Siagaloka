/* Modul Stok & Gudang */

    function renderWarehouseCards() {
      const grid = document.getElementById('warehouse-cards-grid');
      if (!grid) return;
      grid.innerHTML = state.warehouses.map(wh => {
        const items = state.stock.filter(s => s.warehouseId === wh.id);
        const total = items.reduce((a, b) => a + b.qty, 0);
        const pct = Math.min(100, Math.round((total / wh.capacity) * 100));
        return `
          <div class="eoc-glass rounded-2xl p-4 space-y-2">
            <div class="font-mono text-[11px] text-cyan-400 font-bold">${wh.id}</div>
            <div class="font-bold text-white text-xs">${wh.name}</div>
            <div class="flex justify-between text-xs"><span class="text-slate-400">Total Stok:</span><span class="font-mono font-bold text-white">${total.toLocaleString('id-ID')}</span></div>
            <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join('');
    }
    function populateStockSelects() {
      const wf = document.getElementById('stock-filter-warehouse'), nw = document.getElementById('new-item-wh'), ri = document.getElementById('req-incident'), rn = document.getElementById('req-item-name');
      const opts = state.warehouses.map(w => `<option value="${w.id}">${w.name}</option>`).join('');
      if (wf) wf.innerHTML = `<option value="ALL">Semua Gudang</option>` + opts;
      if (nw) nw.innerHTML = opts;
      if (ri) ri.innerHTML = state.incidents.map(i => `<option value="${i.id}">${i.title}</option>`).join('');
      if (rn) rn.innerHTML = [...new Set(state.stock.map(s => s.name))].map(n => `<option value="${n}">${n}</option>`).join('');
    }
    function renderStockTable() {
      const tbody = document.getElementById('stock-table-body');
      if (!tbody) return;
      const wf = document.getElementById('stock-filter-warehouse')?.value || 'ALL';
      const cf = document.getElementById('stock-filter-category')?.value || 'ALL';
      tbody.innerHTML = state.stock.filter(i => (wf === 'ALL' || i.warehouseId === wf) && (cf === 'ALL' || i.category === cf)).map(item => `
        <tr>
          <td class="py-2.5 px-3 font-mono text-cyan-400 font-bold">${item.id}</td>
          <td class="py-2.5 px-3 font-semibold text-white">${item.name}</td>
          <td class="py-2.5 px-3 text-slate-300">${item.category}</td>
          <td class="py-2.5 px-3 text-slate-400">${item.warehouseId}</td>
          <td class="py-2.5 px-3 font-mono font-bold text-white">${item.qty} ${item.unit}</td>
          <td class="py-2.5 px-3">${item.qty <= item.minQty ? '<span class="text-red-400 font-bold">Menipis</span>' : '<span class="text-emerald-400 font-bold">Aman</span>'}</td>
          <td class="py-2.5 px-3 text-right space-x-1">
            <button onclick="adjustStockQty('${item.id}', 50)" class="px-2 py-1 rounded bg-emerald-600/30 text-emerald-200 font-mono">+50</button>
            <button onclick="adjustStockQty('${item.id}', -50)" class="px-2 py-1 rounded bg-red-600/30 text-red-200 font-mono">-50</button>
          </td>
        </tr>
      `).join('');
    }
    function adjustStockQty(id, d) {
      const item = state.stock.find(s => s.id === id);
      if (item) { item.qty = Math.max(0, item.qty + d); saveState(); refreshAllUI(); }
    }
    function handleAddStockItem(e) {
      e.preventDefault();
      state.stock.unshift({
        id: document.getElementById('new-item-code').value.trim().toUpperCase(),
        name: document.getElementById('new-item-name').value.trim(),
        category: document.getElementById('new-item-cat').value,
        warehouseId: document.getElementById('new-item-wh').value,
        qty: parseInt(document.getElementById('new-item-qty').value, 10),
        minQty: parseInt(document.getElementById('new-item-min').value, 10),
        unit: document.getElementById('new-item-unit').value.trim()
      });
      saveState(); refreshAllUI(); closeModal('modal-add-stock'); e.target.reset();
    }
    function processAidRequest(e) {
      e.preventDefault();
      const itemName = document.getElementById('req-item-name').value;
      const qty = parseInt(document.getElementById('req-qty').value, 10);
      const found = state.stock.find(s => s.name === itemName && s.qty >= qty);
      const fb = document.getElementById('aid-request-feedback');
      fb.classList.remove('hidden');
      if (found) {
        found.qty -= qty; saveState(); refreshAllUI();
        fb.className = 'p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs';
        fb.textContent = `Stok dialokasikan dari ${found.warehouseId}. Sisa: ${found.qty} ${found.unit}.`;
      } else {
        fb.className = 'p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-200 text-xs';
        fb.textContent = 'Stok tidak mencukupi dalam satu gudang, masuk antrean pengadaan.';
      }
    }
