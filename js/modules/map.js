/* Modul Peta: Leaflet, basemap, marker, heatmap, rute default */

    // ==================== MAP ENGINE ====================
    let map;
    let primaryTileLayer;
    let referenceLabelLayer;
    let searchPinLayerGroup;
    let incidentLayerGroup;
    let warehouseLayerGroup;
    let responderLayerGroup;
    let heatmapLayerGroup;
    let routeLayers = { primary: null, alt: null, delayed: null };
    let routeVisibility = { primary: true, alt: true, delayed: true };
    let routeDefinitions = {};

    function applyBasemapLayers(mode) {
      if (!map) return;
      if (primaryTileLayer) map.removeLayer(primaryTileLayer);
      if (referenceLabelLayer) {
        map.removeLayer(referenceLabelLayer);
        referenceLabelLayer = null;
      }

      if (mode === 'street') {
        primaryTileLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18,
          attribution: '&copy; Esri, OpenStreetMap contributors &amp; SIAGALOKA GIS'
        }).addTo(map);
      } else if (mode === 'satellite') {
        primaryTileLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18,
          attribution: '&copy; Esri World Imagery &amp; SIAGALOKA GIS'
        }).addTo(map);
        referenceLabelLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18
        }).addTo(map);
      } else {
        primaryTileLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 16,
          attribution: '&copy; Esri Dark Gray Canvas &amp; SIAGALOKA GIS'
        }).addTo(map);
        referenceLabelLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 16
        }).addTo(map);
      }

      primaryTileLayer.bringToBack();
      if (referenceLabelLayer) referenceLabelLayer.bringToFront();
    }

    function initMap() {
      if (typeof L === 'undefined') {
        setTimeout(initMap, 250);
        return;
      }

      map = L.map('map', {
        center: [-2.5, 118.0],
        zoom: 5,
        minZoom: 4,
        maxZoom: 18,
        zoomControl: false
      });

      applyBasemapLayers('dark');
      L.control.zoom({ position: 'bottomleft' }).addTo(map);

      [100, 350, 800, 1500].forEach(d => setTimeout(() => { if (map) map.invalidateSize(true); }, d));
      window.addEventListener('resize', () => { if (map) map.invalidateSize(true); });
      map.on('moveend zoomend', () => { if (map) map.invalidateSize(false); });

      incidentLayerGroup = L.layerGroup().addTo(map);
      warehouseLayerGroup = L.layerGroup().addTo(map);
      responderLayerGroup = L.layerGroup().addTo(map);
      heatmapLayerGroup = L.layerGroup().addTo(map);
      searchPinLayerGroup = L.layerGroup().addTo(map);

      renderMapMarkers();
      renderOperationalMarkers();
      drawDefaultScenarioRoutes();
    }

    function setBasemap(type) {
      state.basemap = type;
      applyBasemapLayers(type);

      document.querySelectorAll('.bm-top-btn').forEach(btn => {
        btn.classList.remove('bg-[#e25b00]', 'text-white', 'font-bold');
        btn.classList.add('bg-[#23150b]', 'text-amber-100', 'font-semibold');
      });
      const activeBtn = document.getElementById('bm-top-' + type);
      if (activeBtn) {
        activeBtn.classList.remove('bg-[#23150b]', 'text-amber-100', 'font-semibold');
        activeBtn.classList.add('bg-[#e25b00]', 'text-white', 'font-bold');
      }
      if (map) map.invalidateSize();
    }


    async function searchMapAddress() {
      const inputEl = document.getElementById('map-address-search-input');
      const btnEl = document.getElementById('btn-search-address');
      if (!inputEl || !map) return;

      const query = inputEl.value.trim();
      if (!query) {
        showToast('Masukkan nama alamat, kota, atau lokasi tujuan terlebih dahulu.', 'info');
        inputEl.focus();
        return;
      }

      if (btnEl) btnEl.textContent = 'Mencari...';
      searchPinLayerGroup.clearLayers();

      // 1. Cek kecocokan langsung pada data kejadian, gudang, atau posko yang ada di SIAGALOKA
      const qLower = query.toLowerCase();
      const matchedIncident = state.incidents.find(i =>
        i.title.toLowerCase().includes(qLower) ||
        i.location.toLowerCase().includes(qLower) ||
        i.city.toLowerCase().includes(qLower)
      );

      if (matchedIncident) {
        if (btnEl) btnEl.textContent = 'Cari Lokasi';
        focusIncidentOnMap(matchedIncident.id);
        showToast(`Menuju lokasi kejadian: ${matchedIncident.title} (${matchedIncident.city})`, 'success');
        return;
      }

      // 2. Geocoding Alamat Indonesia via OpenStreetMap Nominatim
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&countrycodes=id&limit=1&q=${encodeURIComponent(query)}`);
        const results = await res.json();

        if (results && results.length > 0) {
          const place = results[0];
          const lat = parseFloat(place.lat);
          const lng = parseFloat(place.lon);

          const pinIcon = L.divIcon({
            className: 'search-pin-icon',
            html: `<div class="awasana-marker pulse-critical" style="background:#dbcd0f; border-color:#180f08; width:34px; height:34px; border-radius:9999px;">
                     <i data-lucide="map-pin" style="width:18px; height:18px; color:#180f08;"></i>
                   </div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17]
          });

          const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(searchPinLayerGroup);
          marker.bindPopup(`
            <div style="min-width:210px; font-family:Inter,sans-serif;">
              <div style="font-size:10px; font-weight:800; color:#dbcd0f; text-transform:uppercase; margin-bottom:3px;">Lokasi Tujuan Ditemukan</div>
              <div style="font-size:12px; font-weight:700; color:#ffffff; margin-bottom:4px;">${place.display_name}</div>
              <div style="font-size:10px; font-family:monospace; color:#cbd5e1;">Koordinat: ${lat.toFixed(5)}, ${lng.toFixed(5)}</div>
            </div>
          `);

          map.flyTo([lat, lng], 13, { duration: 1.2 });
          setTimeout(() => marker.openPopup(), 1250);
          if (window.lucide) lucide.createIcons();
          showToast('Alamat ditemukan! Peta diarahkan ke lokasi tujuan.', 'success');
        } else {
          showToast(`Alamat "${query}" tidak ditemukan. Coba gunakan nama kota atau jalan yang lebih spesifik.`, 'info');
        }
      } catch (err) {
        showToast('Gagal menghubungi layanan pencarian alamat. Periksa koneksi internet Anda.', 'info');
      } finally {
        if (btnEl) btnEl.textContent = 'Cari Lokasi';
      }
    }

    function resetMapNusantara() {
      if (map) map.flyTo([-2.2, 117.5], 5, { duration: 1.1 });
    }

    function toggleHeatmapLayer() {
      if (!heatmapLayerGroup || !map) return;
      heatmapLayerGroup.clearLayers();
      const checked = document.getElementById('layer-heatmap')?.checked;
      if (checked) {
        state.incidents
          .filter(i => i.category === 'Kebakaran / Karhutla' || i.category === 'Gunung api')
          .forEach(inc => {
            L.circle([inc.lat, inc.lng], {
              radius: 95000,
              color: '#e25b00',
              fillColor: '#e25b00',
              fillOpacity: 0.32,
              weight: 1
            }).addTo(heatmapLayerGroup);
          });
        showToast('Heatmap sebaran panas satelit diaktifkan.', 'info');
      }
    }

    function syncMapRouteControls() {
      const routeNames = {
        primary: 'Rute Utama',
        alt: 'Rute Alternatif',
        delayed: 'Rute Terlambat / Terhambat'
      };
      let anyVisible = false;
      Object.keys(routeNames).forEach(key => {
        const layer = routeLayers[key];
        const visible = !!(map && layer && map.hasLayer(layer));
        routeVisibility[key] = visible;
        anyVisible = anyVisible || visible;
        const button = document.getElementById('btn-route-' + key);
        if (!button) return;
        const available = !!routeDefinitions[key];
        button.disabled = !available;
        button.setAttribute('aria-pressed', String(visible));
        button.classList.toggle('opacity-50', !visible || !available);
        button.title = available ? `${visible ? 'Sembunyikan' : 'Tampilkan'} ${routeNames[key]}` : `${routeNames[key]} tidak tersedia untuk rute ini`;
      });
      const clearButton = document.getElementById('btn-clear-map-route');
      if (clearButton) clearButton.classList.toggle('hidden', !anyVisible);
    }

    function createRoutePopup(definition) {
      const content = document.createElement('div');
      const heading = document.createElement('strong');
      heading.textContent = definition.title;
      content.appendChild(heading);
      if (definition.details) {
        content.appendChild(document.createElement('br'));
        const details = document.createElement('span');
        details.textContent = definition.details;
        content.appendChild(details);
      }
      return content;
    }

    function addRouteLayer(routeKey) {
      const definition = routeDefinitions[routeKey];
      if (!map || !definition) return null;
      const layer = L.polyline(definition.coordinates, definition.style).addTo(map);
      layer.bindPopup(createRoutePopup(definition));
      routeLayers[routeKey] = layer;
      routeVisibility[routeKey] = true;
      return layer;
    }

    function setRouteDefinitions(definitions, visibleKeys) {
      Object.keys(routeLayers).forEach(key => {
        if (routeLayers[key] && map && map.hasLayer(routeLayers[key])) map.removeLayer(routeLayers[key]);
      });
      routeDefinitions = definitions;
      routeLayers = { primary: null, alt: null, delayed: null };
      routeVisibility = { primary: false, alt: false, delayed: false };
      visibleKeys.forEach(key => addRouteLayer(key));
      syncMapRouteControls();
    }

    function drawDefaultScenarioRoutes() {
      if (!map) return;
      setRouteDefinitions({
        primary: {
          coordinates: [[-7.2575, 112.7521], [-7.5512, 112.7235], [-7.8826, 112.5283], [-8.1077, 112.9224]],
          style: { color: '#dbcd0f', weight: 4.5, opacity: 0.92 },
          title: 'Rute Utama Distribusi Logistik',
          details: 'Surabaya → Batu → Semeru (skenario simulasi)'
        },
        alt: {
          coordinates: [[-7.2575, 112.7521], [-7.4682, 112.4331], [-8.0451, 112.7422], [-8.1077, 112.9224]],
          style: { color: '#d9840b', weight: 4, dashArray: '10, 8', opacity: 0.85 },
          title: 'Rute Alternatif',
          details: 'Via Mojokerto – Malang Selatan (skenario simulasi)'
        },
        delayed: {
          coordinates: [[-6.2250, 106.9004], [-6.6215, 107.4122], [-6.9885, 107.6186]],
          style: { color: '#e25b00', weight: 4.5, dashArray: '6, 8', opacity: 0.92 },
          title: 'Jalur Terhambat (Simulasi)',
          details: 'Koridor Cipularang KM 92 – Dayeuhkolot; bukan data lalu lintas langsung'
        }
      }, ['primary', 'alt', 'delayed']);
    }

    function displayCalculatedRoutesOnMap(routes, originLabel, destinationLabel) {
      if (!map || !routes || routes.length === 0) {
        showToast('Belum ada rute jalan yang dapat ditampilkan.', 'info');
        return;
      }
      const styles = [
        { color: '#dbcd0f', weight: 6, opacity: 0.95 },
        { color: '#d9840b', weight: 5, dashArray: '10, 8', opacity: 0.9 }
      ];
      const definitions = {};
      routes.slice(0, 2).forEach((route, index) => {
        const key = index === 0 ? 'primary' : 'alt';
        const eta = formatRouteDuration(route.duration);
        definitions[key] = {
          coordinates: route.coordinates,
          style: styles[index],
          title: index === 0 ? 'Rute Utama Tercepat' : 'Rute Alternatif',
          details: `${originLabel} → ${destinationLabel} · ${route.distance.toFixed(1)} km · ETA ${eta}`
        };
      });
      setRouteDefinitions(definitions, Object.keys(definitions));
      switchTab('map');
      const visibleLayers = Object.values(routeLayers).filter(layer => layer && map.hasLayer(layer));
      if (visibleLayers.length) {
        const bounds = L.featureGroup(visibleLayers).getBounds();
        if (bounds.isValid()) map.fitBounds(bounds, { padding: [60, 60] });
      }
      if (routeLayers.primary) routeLayers.primary.openPopup();
      showToast(routes.length > 1 ? 'Rute utama dan alternatif ditampilkan.' : 'Rute utama ditampilkan; alternatif tidak tersedia.', 'success');
    }

    function toggleMapRouteLayer(routeKey) {
      if (!map || !Object.prototype.hasOwnProperty.call(routeLayers, routeKey)) return;
      let layer = routeLayers[routeKey];
      const created = !layer && !!routeDefinitions[routeKey];
      if (created) layer = addRouteLayer(routeKey);
      if (!layer) {
        syncMapRouteControls();
        showToast('Jalur ini tidak tersedia pada perhitungan rute saat ini.', 'info');
        return;
      }
      if (!created && map.hasLayer(layer)) {
        map.removeLayer(layer);
        routeVisibility[routeKey] = false;
        showToast('Rute disembunyikan dari peta.', 'info');
      } else {
        layer.addTo(map);
        routeVisibility[routeKey] = true;
        map.fitBounds(layer.getBounds(), { padding: [80, 80] });
        layer.openPopup();
        showToast('Rute ditampilkan pada peta.', 'info');
      }
      syncMapRouteControls();
    }

    function createIncidentDivIcon(category, severity) {
      const cat = CATEGORIES[category] || CATEGORIES['Kebakaran / Karhutla'];
      const pulseClass = severity === 'KRITIS' ? 'pulse-critical' : '';
      return L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="awasana-marker ${pulseClass}" style="background:${cat.color}; width:34px; height:34px;">
                 <i data-lucide="${cat.icon}" style="width:17px; height:17px; color:#ffffff;"></i>
               </div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18]
      });
    }

    function renderMapMarkers() {
      if (!incidentLayerGroup) return;
      incidentLayerGroup.clearLayers();
      const filtered = getFilteredIncidents();

      filtered.forEach(inc => {
        const cat = CATEGORIES[inc.category] || { color: '#e25b00', label: inc.category };
        const marker = L.marker([inc.lat, inc.lng], {
          icon: createIncidentDivIcon(inc.category, inc.severity)
        });
        marker.bindPopup(`
          <div style="min-width:220px; font-family:Inter,sans-serif;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
              <span style="background:${cat.color};color:#fff;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;">${cat.label}</span>
              <span style="color:#34d399;font-size:10px;font-weight:700;">Terverifikasi ${inc.confidence || 88}%</span>
            </div>
            <div style="font-weight:800;font-size:13px;color:#fff;margin-bottom:3px;">${inc.title}</div>
            <div style="font-size:11px;color:#cbd5e1;margin-bottom:8px;">${inc.city}</div>
            <div style="display:flex;gap:6px;">
              <button onclick="openIncidentDetail('${inc.id}')" style="flex:1;background:#0891b2;color:#fff;border:none;padding:6px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Detail &amp; Rute</button>
              <button onclick="goToDonateForIncident('${inc.id}')" style="flex:1;background:#e25b00;color:#fff;border:none;padding:6px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;">Donasi</button>
            </div>
          </div>
        `);
        incidentLayerGroup.addLayer(marker);
      });
      if (window.lucide) lucide.createIcons();
    }

    function renderOperationalMarkers() {
      if (!warehouseLayerGroup || !responderLayerGroup) return;
      warehouseLayerGroup.clearLayers();
      responderLayerGroup.clearLayers();

      const showWh = document.getElementById('layer-warehouses')?.checked ?? true;
      const showResp = document.getElementById('layer-responders')?.checked ?? true;

      if (showWh) {
        state.warehouses.forEach(wh => {
          const icon = L.divIcon({
            className: 'wh-icon',
            html: `<div class="awasana-marker" style="background:#0284c7; border-color:#ffffff; width:32px; height:32px; border-radius:9999px;">
                     <i data-lucide="warehouse" style="width:15px; height:15px; color:#ffffff;"></i>
                   </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          });
          L.marker([wh.lat, wh.lng], { icon })
            .bindPopup(`<div style="font-size:12px;"><strong>${wh.name}</strong><br><span style="color:#dbcd0f;">Kapasitas: ${wh.capacity.toLocaleString('id-ID')} unit</span></div>`)
            .addTo(warehouseLayerGroup);
        });
      }

      if (showResp) {
        state.responders.forEach(resp => {
          const icon = L.divIcon({
            className: 'resp-icon',
            html: `<div class="awasana-marker" style="background:#16a34a; border-color:#ffffff; width:30px; height:30px; border-radius:9999px;">
                     <i data-lucide="tent" style="width:15px; height:15px; color:#ffffff;"></i>
                   </div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
          });
          L.marker([resp.lat, resp.lng], { icon })
            .bindPopup(`<div style="font-size:12px;"><strong>${resp.name}</strong><br><span style="color:#86efac;">Status: ${resp.status}</span></div>`)
            .addTo(responderLayerGroup);
        });
      }
      if (window.lucide) lucide.createIcons();
    }

    function toggleOperationalLayers() { renderOperationalMarkers(); }
