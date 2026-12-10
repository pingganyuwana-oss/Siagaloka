/* Modul Rute & Pengiriman logistik (OSRM) */

    // ==================== ROUTES, STOCK, REPORTS, DONATION ====================
    let activeRouteRequest = null;
    let routeRequestSequence = 0;
    let currentRoutePlan = null;

    function populateRouteSelects() {
      const originSelect = document.getElementById('route-origin');
      const destinationSelect = document.getElementById('route-destination');
      if (originSelect) {
        originSelect.innerHTML = state.warehouses
          .map(warehouse => `<option value="${warehouse.id}">${warehouse.name}</option>`)
          .join('');
      }
      if (destinationSelect) {
        destinationSelect.innerHTML = state.incidents
          .map(incident => `<option value="${incident.id}">${incident.title} (${incident.city})</option>`)
          .join('');
      }
    }

    function dispatchRouteToIncident(incidentId) {
      closeModal('modal-incident-detail');
      switchTab('route');
      const destinationSelect = document.getElementById('route-destination');
      if (destinationSelect) destinationSelect.value = incidentId;
      calculateAndShowRoute();
    }

    function formatRouteDuration(durationMinutes) {
      const totalMinutes = Math.max(0, Math.round(durationMinutes));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return hours ? `${hours} jam ${minutes} menit` : `${minutes} menit`;
    }

    function showRouteCalculationError(message) {
      const resultBox = document.getElementById('route-calc-result');
      if (resultBox) {
        resultBox.classList.remove('hidden');
        resultBox.textContent = message;
        resultBox.classList.add('text-rose-300');
      }
      showToast(message, 'info');
    }

    async function calculateAndShowRoute() {
      const originSelect = document.getElementById('route-origin');
      const destinationSelect = document.getElementById('route-destination');
      const vehicleSelect = document.getElementById('route-vehicle');
      const cargoInput = document.getElementById('route-cargo');
      const resultBox = document.getElementById('route-calc-result');
      const calculateButton = document.getElementById('btn-calculate-route');
      if (!originSelect || !destinationSelect || !vehicleSelect || !cargoInput || !resultBox) return;

      const warehouse = state.warehouses.find(item => item.id === originSelect.value);
      const incident = state.incidents.find(item => item.id === destinationSelect.value);
      if (!warehouse || !incident) {
        showRouteCalculationError('Pilih gudang asal dan kejadian tujuan yang tersedia.');
        return;
      }
      if (![warehouse.lat, warehouse.lng, incident.lat, incident.lng].every(value => Number.isFinite(Number(value)))) {
        showRouteCalculationError('Koordinat gudang atau lokasi kejadian tidak valid.');
        return;
      }
      const cargo = cargoInput.value.trim();
      if (!cargo) {
        showRouteCalculationError('Isi muatan bantuan sebelum menghitung rute.');
        cargoInput.focus();
        return;
      }

      if (activeRouteRequest) activeRouteRequest.abort();
      const requestId = ++routeRequestSequence;
      const controller = new AbortController();
      activeRouteRequest = controller;
      const previousButtonText = calculateButton ? calculateButton.textContent : '';
      if (calculateButton) {
        calculateButton.disabled = true;
        calculateButton.textContent = 'Menghitung rute...';
      }
      resultBox.classList.remove('hidden', 'text-rose-300');
      resultBox.innerHTML = '<div class="text-cyan-400">Mencari rute jalan utama dan alternatif...</div>';

      const timeoutId = setTimeout(() => controller.abort(), 15000);
      try {
        const coordinates = `${Number(warehouse.lng)},${Number(warehouse.lat)};${Number(incident.lng)},${Number(incident.lat)}`;
        const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&alternatives=3&steps=false`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Layanan rute mengembalikan HTTP ${response.status}.`);
        const data = await response.json();
        if (data.code !== 'Ok' || !Array.isArray(data.routes)) {
          throw new Error(data.message || 'Tidak ditemukan jalur jalan untuk pasangan lokasi ini.');
        }

        const options = data.routes
          .filter(route => route.geometry && Array.isArray(route.geometry.coordinates)
            && route.geometry.coordinates.length > 1
            && Number.isFinite(route.distance) && Number.isFinite(route.duration))
          .sort((a, b) => a.duration - b.duration || a.distance - b.distance)
          .slice(0, 2)
          .map(route => ({
            coordinates: route.geometry.coordinates
              .filter(point => Array.isArray(point) && point.length >= 2
                && Number.isFinite(point[0]) && Number.isFinite(point[1]))
              .map(point => [point[1], point[0]]),
            distance: route.distance / 1000,
            duration: route.duration / 60
          }))
          .filter(route => route.coordinates.length > 1);
        if (!options.length) throw new Error('Layanan rute tidak mengembalikan geometri jalan yang valid.');
        if (requestId !== routeRequestSequence) return;

        currentRoutePlan = {
          options,
          originLabel: warehouse.name,
          destinationLabel: incident.title
        };
        const primaryRoute = options[0];
        const eta = formatRouteDuration(primaryRoute.duration);
        const shipmentId = `SHP-${Date.now().toString(36).toUpperCase()}`;
        state.shipments.unshift({
          id: shipmentId,
          vehicle: vehicleSelect.value,
          origin: warehouse.name,
          destination: incident.title,
          distance: `${primaryRoute.distance.toFixed(1)} km`,
          eta,
          cargo,
          status: 'Dalam Perjalanan'
        });
        saveState();
        renderShipmentsTable();

        const routeSummary = options.map((route, index) => {
          const label = index === 0 ? 'Rute utama tercepat' : 'Rute alternatif';
          return `<div class="text-slate-300"><strong>${label}:</strong> ${route.distance.toFixed(1)} km · ETA ${formatRouteDuration(route.duration)}</div>`;
        }).join('');
        const alternativeNote = options.length > 1
          ? ''
          : '<div class="text-amber-300">Layanan tidak menyediakan rute alternatif untuk pasangan lokasi ini.</div>';
        resultBox.innerHTML = `
          <div class="font-bold text-emerald-400">Rute siap · Pengiriman ${shipmentId} dibuat</div>
          ${routeSummary}
          ${alternativeNote}
          <div class="text-slate-400">Jalur terhambat pada peta adalah skenario simulasi; data lalu lintas waktu nyata belum tersedia.</div>
        `;
        const mapButton = document.createElement('button');
        mapButton.type = 'button';
        mapButton.className = 'mt-2 w-full py-1.5 rounded-lg bg-cyan-600 text-white font-bold';
        mapButton.textContent = 'Lihat Rute Utama & Alternatif di Peta →';
        mapButton.addEventListener('click', drawCalculatedRoutesOnMap);
        resultBox.appendChild(mapButton);
      } catch (error) {
        if (requestId !== routeRequestSequence) return;
        const message = controller.signal.aborted
          ? 'Permintaan rute melewati batas waktu 15 detik. Coba lagi.'
          : `Rute gagal dihitung: ${error.message}`;
        console.error('[Route]', error);
        showRouteCalculationError(message);
      } finally {
        clearTimeout(timeoutId);
        if (requestId === routeRequestSequence) {
          activeRouteRequest = null;
          if (calculateButton) {
            calculateButton.disabled = false;
            calculateButton.textContent = previousButtonText;
          }
        }
      }
    }

    function drawCalculatedRoutesOnMap() {
      if (!currentRoutePlan) {
        showToast('Hitung rute terlebih dahulu.', 'info');
        return;
      }
      displayCalculatedRoutesOnMap(
        currentRoutePlan.options,
        currentRoutePlan.originLabel,
        currentRoutePlan.destinationLabel
      );
    }

    function clearMapRoute(silent = false) {
      Object.keys(routeLayers).forEach(key => {
        if (routeLayers[key] && map && map.hasLayer(routeLayers[key])) map.removeLayer(routeLayers[key]);
        routeLayers[key] = null;
      });
      routeVisibility = { primary: false, alt: false, delayed: false };
      syncMapRouteControls();
      if (!silent) showToast('Semua rute disembunyikan dari peta.', 'info');
    }

    function renderShipmentsTable() {
      const tbody = document.getElementById('shipments-table-body');
      const badge = document.getElementById('shipment-count-badge');
      if (badge) badge.textContent = `${state.shipments.length} pengiriman`;
      if (!tbody) return;
      tbody.innerHTML = state.shipments.map(shipment => `
        <tr>
          <td class="py-3 px-3"><div class="font-mono font-bold text-white">${shipment.id}</div><div class="text-slate-400 text-[11px]">${shipment.vehicle}</div></td>
          <td class="py-3 px-3"><div class="text-slate-300">${shipment.origin}</div><div class="text-cyan-400 font-semibold">&rarr; ${shipment.destination}</div></td>
          <td class="py-3 px-3 font-mono"><div class="text-white font-bold">${shipment.distance}</div><div class="text-amber-400 text-[11px]">ETA: ${shipment.eta}</div></td>
          <td class="py-3 px-3"><span class="px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 text-[11px] font-bold">${shipment.status}</span></td>
          <td class="py-3 px-3 text-right">${shipment.status !== 'Tiba di Posko' ? `<button onclick="markShipmentArrived('${shipment.id}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px]">Konfirmasi Tiba</button>` : 'Selesai'}</td>
        </tr>
      `).join('');
    }

    function markShipmentArrived(id) {
      const shipment = state.shipments.find(item => item.id === id);
      if (shipment) {
        shipment.status = 'Tiba di Posko';
        saveState();
        renderShipmentsTable();
        showToast('Status diperbarui.', 'success');
      }
    }
