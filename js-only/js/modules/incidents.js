/* Modul Kejadian: filter, daftar, detail, verifikasi, laporan */

    // ==================== PANELS & STATS ====================
    function getFilteredIncidents() {
      return state.incidents.filter(inc => {
        const catMatch = state.activeCategories.includes(inc.category);
        let statusMatch = true;
        if (state.incidentStatusFilter === 'CRITICAL') statusMatch = inc.severity === 'KRITIS';
        else if (state.incidentStatusFilter === 'UNVERIFIED') statusMatch = inc.status === 'UNVERIFIED';
        return catMatch && statusMatch;
      });
    }

    function updateHeaderCounters() {
      const activeEl = document.getElementById('stat-active-count');
      const critEl = document.getElementById('stat-critical-count');
      const respEl = document.getElementById('stat-responders-count');
      if (activeEl) activeEl.textContent = state.incidents.length;
      if (critEl) critEl.textContent = state.incidents.filter(i => i.severity === 'KRITIS').length;
      if (respEl) respEl.textContent = 14 + (state.incidents.length - 11);
    }

    function renderCategoryFilters() {
      const container = document.getElementById('category-filter-list');
      if (!container) return;

      container.innerHTML = Object.entries(CATEGORIES).map(([key, cat]) => {
        const count = state.incidents.filter(i => i.category === key).length;
        const checked = state.activeCategories.includes(key) ? 'checked' : '';
        return `
          <label class="flex items-center justify-between py-1 px-1.5 rounded-lg hover:bg-[#77391a]/30 cursor-pointer">
            <span class="flex items-center gap-2 text-slate-200">
              <input type="checkbox" ${checked} onchange="toggleCategoryFilter('${key}')" class="accent-[#0284c7] rounded">
              <i data-lucide="${cat.icon}" class="w-3.5 h-3.5" style="color:${cat.color};"></i>
              <span>${cat.label}</span>
            </span>
            <span class="font-mono text-[11px] text-slate-400 font-bold">${count}</span>
          </label>
        `;
      }).join('');
    }

    function toggleCategoryFilter(catKey) {
      if (state.activeCategories.includes(catKey)) {
        state.activeCategories = state.activeCategories.filter(c => c !== catKey);
      } else {
        state.activeCategories.push(catKey);
      }
      renderMapMarkers();
      renderActiveIncidentsBoard();
    }

    function toggleAllCategories() {
      if (state.activeCategories.length === Object.keys(CATEGORIES).length) {
        state.activeCategories = [];
      } else {
        state.activeCategories = Object.keys(CATEGORIES);
      }
      renderCategoryFilters();
      renderMapMarkers();
      renderActiveIncidentsBoard();
    }

    function setIncidentStatusFilter(status) {
      state.incidentStatusFilter = status;
      document.querySelectorAll('.inc-filter-btn').forEach(btn => {
        if (btn.dataset.incfilter === status) {
          btn.classList.add('bg-[#e25b00]', 'text-white', 'font-bold');
          btn.classList.remove('bg-[#23150b]', 'text-amber-100/80');
        } else {
          btn.classList.remove('bg-[#e25b00]', 'text-white', 'font-bold');
          btn.classList.add('bg-[#23150b]', 'text-amber-100/80');
        }
      });
      renderMapMarkers();
      renderActiveIncidentsBoard();
    }

    function renderActiveIncidentsBoard() {
      const listEl = document.getElementById('active-incidents-list');
      const badgeEl = document.getElementById('active-incident-badge');
      if (!listEl) return;

      const filtered = getFilteredIncidents();
      if (badgeEl) badgeEl.textContent = `${filtered.length} ditampilkan`;

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="text-center text-slate-400 text-xs py-8">Tidak ada kejadian pada filter terpilih.</div>`;
        return;
      }

      listEl.innerHTML = filtered.map(inc => {
        const cat = CATEGORIES[inc.category] || { color: '#e25b00', icon: 'flame', label: inc.category };
        const sevColor = inc.severity === 'KRITIS' ? 'text-[#e25b00]' : 'text-[#dbcd0f]';
        const verifHtml = inc.status === 'VERIFIED'
          ? `<span class="text-emerald-400 font-semibold flex items-center gap-1"><i data-lucide="check-circle-2" class="w-3 h-3"></i> Terverifikasi ${inc.confidence || 90}%</span>`
          : `<span class="text-amber-400 font-semibold">Perlu Verifikasi</span>`;

        return `
          <div onclick="focusIncidentOnMap('${inc.id}')" class="p-3 rounded-xl bg-[#23150b]/90 hover:bg-[#2e1c0f] border border-[#77391a] hover:border-[#dbcd0f]/60 cursor-pointer transition space-y-2">
            <div class="flex items-start gap-2.5">
              <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 shadow" style="background:${cat.color};">
                <i data-lucide="${cat.icon}" class="w-4 h-4 text-white"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-1 text-[10px]">
                  <span class="font-extrabold uppercase ${sevColor} flex items-center gap-1">
                    <span class="w-2 h-2 rounded-sm inline-block" style="background:${cat.color};"></span> ${inc.severity}
                  </span>
                  <span class="text-slate-400">${inc.timestamp}</span>
                </div>
                <div class="font-extrabold text-white text-xs leading-snug mt-0.5">${inc.title}</div>
                <div class="text-[11px] text-slate-300 truncate mt-0.5">${inc.city}</div>
              </div>
            </div>

            <div class="flex items-center justify-between text-[11px] pt-1">
              <span class="text-slate-400">${inc.sourceLabel || inc.reporter}</span>
              ${verifHtml}
            </div>

            <div class="flex justify-end pt-1 border-t border-[#77391a]/60">
              <button onclick="event.stopPropagation(); openIncidentDetail('${inc.id}')" class="text-[11px] text-cyan-400 hover:underline font-bold">Detail &amp; Rute &rarr;</button>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) lucide.createIcons();
    }

    function focusIncidentOnMap(incId) {
      const inc = state.incidents.find(i => i.id === incId);
      if (!inc || !map) return;
      map.flyTo([inc.lat, inc.lng], 11, { duration: 1.0 });
    }

    let leftCollapsed = false;
    function collapseLeftPanel() {
      leftCollapsed = !leftCollapsed;
      document.getElementById('left-panel-body').classList.toggle('hidden', leftCollapsed);
    }

    // ==================== DETAIL, VERIFY, REPORT ====================
    function openIncidentDetail(incId) {
      const inc = state.incidents.find(i => i.id === incId);
      if (!inc) return;
      const cat = CATEGORIES[inc.category] || { color: '#e25b00', label: inc.category };
      const isAdmin = isCurrentUserAdmin();
      const verifyBtnHtml = inc.status === 'UNVERIFIED'
        ? (isAdmin
            ? `<button onclick="verifyIncident('${inc.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">✓ Verifikasi Kejadian (Admin)</button>`
            : `<span class="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold">⏳ Menunggu Verifikasi Petugas</span>`)
        : `<span class="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold">✓ Terverifikasi ${inc.confidence || 90}%</span>`;

      const adminRouteBtnHtml = isAdmin
        ? `<button onclick="dispatchRouteToIncident('${inc.id}')" class="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold">Kirim Rute Logistik</button>`
        : '';

      document.getElementById('incident-detail-content').innerHTML = `
        <div class="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2 py-0.5 rounded text-[11px] font-extrabold text-white" style="background:${cat.color};">${cat.label}</span>
              <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-[11px] font-bold">${inc.severity}</span>
            </div>
            <h3 class="text-base font-extrabold text-white">${inc.title}</h3>
          </div>
          <button onclick="closeModal('modal-incident-detail')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div class="text-slate-400 text-[11px]">Lokasi Kejadian</div>
            <div class="font-bold text-white mt-0.5">${inc.location}</div>
          </div>
          <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div class="text-slate-400 text-[11px]">Estimasi Terdampak</div>
            <div class="font-bold text-amber-400 mt-0.5">${inc.victims.toLocaleString('id-ID')} Jiwa</div>
          </div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-2">
          <p class="text-slate-300 leading-relaxed">${inc.desc}</p>
          <div><span class="text-slate-400">Kebutuhan Mendesak: </span><span class="text-amber-300 font-semibold">${inc.needs}</span></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
          ${verifyBtnHtml}
          <div class="flex gap-2">
            ${adminRouteBtnHtml}
            <button onclick="goToDonateForIncident('${inc.id}')" class="px-3.5 py-2 rounded-xl bg-[#e25b00] hover:bg-[#c24d00] text-white text-xs font-bold">Salurkan Donasi</button>
          </div>
        </div>
      `;
      openModal('modal-incident-detail');
      if (window.lucide) lucide.createIcons();
    }

    function verifyIncident(incId) {
      const inc = state.incidents.find(i => i.id === incId);
      if (!inc) return;
      inc.status = 'VERIFIED';
      inc.confidence = 92;
      activityStack.push({ type: 'VERIFY_INCIDENT', desc: `Verifikasi kejadian "${inc.title}"`, undoable: true, incId: inc.id });
      saveState(); refreshAllUI(); closeModal('modal-incident-detail');
      showToast(`Kejadian "${inc.title}" berhasil diverifikasi!`, 'success');
    }

    function submitIncidentReport(e) {
      e.preventDefault();
      const reporter = document.getElementById('rep-reporter').value.trim();
      const category = document.getElementById('rep-category').value;
      const title = document.getElementById('rep-title').value.trim();
      const location = document.getElementById('rep-location').value.trim();
      const city = document.getElementById('rep-city').value.trim();
      const severity = document.getElementById('rep-severity').value;
      const latInput = parseFloat(document.getElementById('rep-lat').value);
      const lngInput = parseFloat(document.getElementById('rep-lng').value);
      const desc = document.getElementById('rep-desc').value.trim();

      const newInc = {
        id: 'INC-' + Math.floor(1000 + Math.random() * 8999),
        title, category, severity, status: 'UNVERIFIED', confidence: 75,
        sourceLabel: `${reporter} (Laporan Warga)`,
        location, city: `${location}, ${city}`,
        lat: !isNaN(latInput) ? latInput : (-6.9 + (Math.random() - 0.5) * 4),
        lng: !isNaN(lngInput) ? lngInput : (110.4 + (Math.random() - 0.5) * 8),
        victims: 45,
        needs: 'Evakuasi, Paket Sembako, Air Bersih',
        desc, reporter, timestamp: 'Baru saja'
      };
      state.incidents.unshift(newInc);
      serviceQueue.enqueue(`Verifikasi laporan: ${newInc.title}`);
      activityStack.push({ type: 'NEW_INCIDENT', desc: `Laporan baru: "${newInc.title}"`, undoable: true, incId: newInc.id });
      saveState(); refreshAllUI(); closeModal('modal-report'); e.target.reset();
      switchTab('map'); focusIncidentOnMap(newInc.id);
      showToast('Laporan darurat berhasil ditambahkan ke peta!', 'success');
    }
