/* Tampilan fitur layanan dan pemantauan */

    let regionTreeNodeOptions = [];

    function renderAllDataStructuresUI() {
      const stackList = document.getElementById('stack-visual-list');
      const stackBadge = document.getElementById('stack-size-badge');
      const stackPopButton = document.getElementById('stack-pop-demo-button');
      const stackItems = activityStack.toArrayReversed();
      if (stackBadge) stackBadge.textContent = `${stackItems.length} aktivitas`;
      if (stackPopButton) stackPopButton.disabled = !(activityStack.peek() && activityStack.peek().demoEntry);
      if (stackList) {
        stackList.replaceChildren();
        if (stackItems.length === 0) {
          renderDataStructureEmptyState(stackList, 'Belum ada aktivitas.');
        } else {
          stackItems.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1';
            const description = document.createElement('span');
            description.textContent = `${index === 0 ? '[TERBARU] ' : ''}${item.desc || item.type || 'Aktivitas'}`;
            const meta = document.createElement('span');
            meta.className = 'font-mono text-[10px] text-slate-400';
            meta.textContent = `${item.demoEntry ? 'CONTOH • ' : ''}${item.timestamp || ''}`;
            row.append(description, meta);
            stackList.appendChild(row);
          });
        }
      }

      const queueList = document.getElementById('queue-visual-list');
      const queueBadge = document.getElementById('queue-size-badge');
      const dequeueButton = document.getElementById('queue-dequeue-button');
      if (queueBadge) queueBadge.textContent = `${serviceQueue.size()} tiket`;
      if (dequeueButton) dequeueButton.disabled = serviceQueue.size() === 0;
      if (queueList) {
        queueList.replaceChildren();
        if (serviceQueue.size() === 0) {
          renderDataStructureEmptyState(queueList, 'Antrean kosong. Tambahkan tiket untuk memulai.');
        } else {
          serviceQueue.items.forEach((ticket, index) => {
            const row = document.createElement('div');
            row.className = 'p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1';
            const title = document.createElement('span');
            title.textContent = `${index === 0 ? '[BERIKUTNYA] ' : ''}${ticket.id}: ${ticket.title}`;
            const time = document.createElement('span');
            time.className = 'font-mono text-[10px] text-slate-400';
            time.textContent = ticket.time || '';
            row.append(title, time);
            queueList.appendChild(row);
          });
        }
      }

      renderLinkedListPanel();
      renderRegionTree();
      populateGraphSelects();
      const sessionId = document.getElementById('multiuser-session-id');
      if (sessionId) sessionId.textContent = SESSION_TERMINAL_ID;
      const activeRole = document.getElementById('multiuser-active-role');
      if (activeRole) activeRole.textContent = state.currentUser ? state.currentUser.role : 'Publik';
      const connection = document.getElementById('multiuser-connection-status');
      if (connection) {
        connection.textContent = window.firestoreSync
          ? window.firestoreSync.getConnectionStatus()
          : 'Firestore tidak tersedia. Periksa konfigurasi Firebase.';
      }
    }

    function updateFeatureMenuBadges() {
      const setBadge = (id, value) => {
        const badge = document.getElementById(id);
        if (badge) badge.textContent = value;
      };
      setBadge('feature-badge-activity', `${activityStack.items.length} aktivitas`);
      setBadge('feature-badge-aid-queue', `${serviceQueue.size()} tiket`);
      setBadge('feature-badge-distribution', `${poskoLinkedList.toArray().length} tahapan`);
      setBadge('feature-badge-impact', `${regionTreeRoot ? countIncidentsRecursive(regionTreeRoot) : 0} kejadian`);
      setBadge('feature-badge-coordination', `${regionTreeRoot ? countRegionNodes(regionTreeRoot) : 0} wilayah`);
      setBadge('feature-badge-routes', `${Object.keys(logisticsGraph.adjList).length} titik`);

      const impactBadge = document.getElementById('impact-results-badge');
      if (impactBadge) impactBadge.textContent = `${regionTreeRoot ? countIncidentsRecursive(regionTreeRoot) : 0} kejadian`;
      const coordinationBadge = document.getElementById('coordination-results-badge');
      if (coordinationBadge) coordinationBadge.textContent = `${regionTreeRoot ? countRegionNodes(regionTreeRoot) : 0} wilayah`;
    }

    function countRegionNodes(node) {
      return 1 + node.children.reduce((sum, child) => sum + countRegionNodes(child), 0);
    }

    function renderDataStructureEmptyState(container, message) {
      const empty = document.createElement('p');
      empty.className = 'p-3 rounded-xl border border-dashed border-slate-700 text-slate-400 text-xs';
      empty.textContent = message;
      container.replaceChildren(empty);
    }

    function demoPushStack() {
      activityStack.push({ desc: 'Contoh aktivitas simulasi', demoEntry: true });
      renderAllDataStructuresUI();
      showToast('Catatan contoh berhasil ditambahkan.', 'success');
    }

    function popDemoStack() {
      const top = activityStack.peek();
      if (!top || !top.demoEntry) {
        showToast('Hapus hanya tersedia untuk catatan contoh teratas.', 'info');
        return;
      }
      activityStack.pop();
      renderAllDataStructuresUI();
      showToast('Catatan contoh teratas berhasil dihapus.', 'success');
    }

    function handleEnqueueTicket() {
      const input = document.getElementById('queue-input-ticket');
      const title = input.value.trim();
      if (!title) {
        showToast('Tulis permintaan bantuan sebelum menambahkan ke antrean.', 'info');
        input.focus();
        return;
      }
      serviceQueue.enqueue(title);
      input.value = '';
      renderAllDataStructuresUI();
      input.focus();
    }

    function handleDequeueTicket() {
      const ticket = serviceQueue.dequeue();
      if (!ticket) {
        showToast('Antrean sedang kosong.', 'info');
        return;
      }
      renderAllDataStructuresUI();
      showToast(`Permintaan ${ticket.id} mulai ditangani.`, 'success');
    }

    function renderLinkedListPanel() {
      const container = document.getElementById('ll-visual-chain');
      const badge = document.getElementById('ll-size-badge');
      const resultCount = document.getElementById('ll-results-count');
      if (!container) return;

      const items = poskoLinkedList.toArray();
      const searchInput = document.getElementById('ll-search-input');
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const visibleItems = query
        ? poskoLinkedList.search(query)
        : items;
      if (badge) badge.textContent = `${items.length} tahapan`;
      if (resultCount) resultCount.textContent = query
        ? `${visibleItems.length} tahap ditemukan`
        : 'Urutan penyaluran dari asal menuju tujuan';

      container.replaceChildren();
      if (visibleItems.length === 0) {
        renderDataStructureEmptyState(container, query ? 'Lokasi tidak ditemukan.' : 'Belum ada tahapan distribusi.');
        return;
      }

      visibleItems.forEach(node => {
        const sequence = items.indexOf(node) + 1;
        const row = document.createElement('div');
        row.className = 'p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3';
        const details = document.createElement('div');
        details.className = 'min-w-0';
        const name = document.createElement('p');
        name.className = 'font-bold text-white break-words';
        name.textContent = `Tahap ${sequence} • ${node.id}`;
        const location = document.createElement('p');
        location.className = 'mt-1 text-sm text-slate-300 break-words';
        location.textContent = `${node.name} → ${node.city}`;
        details.append(name, location);

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'self-start sm:self-auto px-3 py-1.5 rounded-lg border border-red-500/40 text-red-300 hover:bg-red-500/10 text-xs font-bold';
        deleteButton.textContent = 'Hapus Tahap';
        deleteButton.setAttribute('aria-label', `Hapus tahap ${sequence}: ${node.name}`);
        deleteButton.addEventListener('click', () => {
          if (poskoLinkedList.deleteById(node.id)) {
            renderLinkedListPanel();
            showToast(`Tahap ${node.name} dihapus dari alur.`, 'success');
          }
        });
        row.append(details, deleteButton);
        container.appendChild(row);
      });
    }

    function handleLinkedListAdd() {
      const originInput = document.getElementById('ll-node-name');
      const destinationInput = document.getElementById('ll-node-city');
      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();
      if (!origin || !destination) {
        showToast('Lengkapi posko asal dan lokasi tujuan.', 'info');
        (origin ? destinationInput : originInput).focus();
        return;
      }
      const existingIds = poskoLinkedList.toArray().map(node => Number(node.id.replace('PSK-', '')) || 0);
      const nextId = Math.max(100, ...existingIds) + 1;
      poskoLinkedList.insertTail(`PSK-${nextId}`, origin, destination, 500);
      originInput.value = '';
      destinationInput.value = '';
      const searchInput = document.getElementById('ll-search-input');
      if (searchInput) searchInput.value = '';
      renderLinkedListPanel();
      originInput.focus();
      showToast(`Tahap distribusi dari ${origin} ke ${destination} ditambahkan.`, 'success');
    }

    function renderRegionTree() {
      if (!regionTreeRoot) return;
      const parentSelect = document.getElementById('tree-parent-select');
      if (parentSelect) {
        const previousValue = parentSelect.value;
        const options = [];
        regionTreeNodeOptions = [];
        const collectNodes = (node, depth) => {
          const index = regionTreeNodeOptions.push(node) - 1;
          options.push({ index, depth, node });
          node.children.forEach(child => collectNodes(child, depth + 1));
        };
        collectNodes(regionTreeRoot, 0);
        parentSelect.replaceChildren();
        options.forEach(({ index, depth, node }) => {
          const option = document.createElement('option');
          option.value = String(index);
          option.textContent = `${'— '.repeat(depth)}${node.name}`;
          parentSelect.appendChild(option);
        });
        if (options.some(option => String(option.index) === previousValue)) {
          parentSelect.value = previousValue;
        }
      }

      const impactSearch = document.getElementById('tree-search-input');
      const coordinationSearch = document.getElementById('coord-search-input');
      renderRegionTreeView(
        document.getElementById('tree-visual-container'),
        impactSearch ? impactSearch.value.trim().toLowerCase() : '',
        true
      );
      renderRegionTreeView(
        document.getElementById('coord-tree-visual-container'),
        coordinationSearch ? coordinationSearch.value.trim().toLowerCase() : '',
        false
      );
      updateFeatureMenuBadges();
    }

    function renderRegionTreeView(container, query, showImpactCounts) {
      if (!container) return;
      const buildNode = (node, depth) => {
        const children = node.children
          .map(child => buildNode(child, depth + 1))
          .filter(Boolean);
        const matches = !query
          || node.name.toLowerCase().includes(query)
          || node.keyword.toLowerCase().includes(query);
        if (query && !matches && children.length === 0) return null;

        const section = document.createElement('div');
        const row = document.createElement('div');
        row.className = 'flex items-start justify-between gap-3 py-2 border-b border-slate-800/80';
        row.style.paddingLeft = `${Math.min(depth, 12) * 14}px`;
        const label = document.createElement('span');
        label.className = 'text-slate-200 break-words';
        const displayedName = showImpactCounts
          ? node.name
          : depth === 0
            ? 'Pusat Koordinasi Nasional'
            : ['Provinsi', 'Pulau'].includes(node.level)
              ? `Koordinasi ${node.level} ${node.name}`
              : node.name;
        label.textContent = `${depth === 0 ? '◎' : '↳'} ${displayedName}`;
        const summary = document.createElement('span');
        summary.className = 'shrink-0 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-300';
        summary.textContent = showImpactCounts
          ? `${countIncidentsRecursive(node)} kejadian`
          : node.level;
        row.append(label, summary);
        section.appendChild(row);
        children.forEach(child => section.appendChild(child));
        return section;
      };

      const tree = buildNode(regionTreeRoot, 0);
      if (tree) container.replaceChildren(tree);
      else renderDataStructureEmptyState(container, 'Wilayah tidak ditemukan.');
    }

    function addSubRegionNode() {
      const nameInput = document.getElementById('tree-new-region-name');
      const name = nameInput.value.trim();
      const parentIndex = Number(document.getElementById('tree-parent-select').value);
      const parent = regionTreeNodeOptions[parentIndex];
      if (!name) {
        showToast('Masukkan nama wilayah baru.', 'info');
        nameInput.focus();
        return;
      }
      if (!parent) {
        showToast('Pilih wilayah induk yang valid.', 'info');
        return;
      }
      if (parent.children.some(child => child.name.toLowerCase() === name.toLowerCase())) {
        showToast('Wilayah tersebut sudah ada di bawah induk yang dipilih.', 'info');
        return;
      }
      parent.addChild(new RegionTreeNode(name, 'Wilayah', name));
      nameInput.value = '';
      ['tree-search-input', 'coord-search-input'].forEach(id => {
        const searchInput = document.getElementById(id);
        if (searchInput) searchInput.value = '';
      });
      renderRegionTree();
      showToast(`${name} ditambahkan di bawah ${parent.name}.`, 'success');
    }

    function populateGraphSelects() {
      const startSelect = document.getElementById('graph-start-node');
      const endSelect = document.getElementById('graph-end-node');
      if (!startSelect || !endSelect) return;

      const previousStart = startSelect.value;
      const previousEnd = endSelect.value;
      const vertices = Object.keys(logisticsGraph.adjList);
      [startSelect, endSelect].forEach(select => {
        select.replaceChildren();
        vertices.forEach(vertex => {
          const option = document.createElement('option');
          option.value = vertex;
          option.textContent = vertex;
          select.appendChild(option);
        });
      });
      if (vertices.includes(previousStart)) startSelect.value = previousStart;
      if (vertices.includes(previousEnd)) endSelect.value = previousEnd;
      else if (vertices.length > 1) endSelect.selectedIndex = 1;
    }

    function runGraphDijkstraDemo() {
      const start = document.getElementById('graph-start-node').value;
      const end = document.getElementById('graph-end-node').value;
      const resultPanel = document.getElementById('graph-result-panel');
      const result = logisticsGraph.dijkstra(start, end);
      resultPanel.replaceChildren();

      const summary = document.createElement('p');
      summary.className = 'font-bold text-white';
      if (result.distance === Infinity) {
        summary.textContent = 'Tidak ada jalur yang menghubungkan titik tersebut.';
        resultPanel.appendChild(summary);
        return;
      }
      summary.textContent = 'Jalur terpendek';
      const path = document.createElement('p');
      path.className = 'mt-1 text-blue-200 break-words';
      path.textContent = result.path.join(' → ');
      const distance = document.createElement('p');
      distance.className = 'mt-2 text-xs text-slate-400';
      distance.textContent = `Total jarak: ${result.distance} km`;
      resultPanel.append(summary, path, distance);
    }

    function openSystemFeature(featureName) {
      const featureIds = ['activity', 'aid-queue', 'distribution', 'impact', 'coordination', 'routes'];
      const selectedFeature = document.getElementById(`feature-detail-${featureName}`);
      if (!featureIds.includes(featureName) || !selectedFeature) {
        showToast('Fitur yang dipilih tidak tersedia.', 'info');
        return;
      }

      document.getElementById('features-menu-view').classList.add('hidden');
      featureIds.forEach(name => {
        const detail = document.getElementById(`feature-detail-${name}`);
        if (detail) detail.classList.toggle('hidden', name !== featureName);
      });
      selectedFeature.scrollIntoView({ block: 'start', behavior: 'smooth' });
      const backButton = selectedFeature.querySelector('button');
      if (backButton) backButton.focus({ preventScroll: true });
      if (window.lucide) lucide.createIcons();
    }

    function returnToFeatureMenu() {
      const menu = document.getElementById('features-menu-view');
      if (!menu) return;
      menu.classList.remove('hidden');
      ['activity', 'aid-queue', 'distribution', 'impact', 'coordination', 'routes'].forEach(name => {
        const detail = document.getElementById(`feature-detail-${name}`);
        if (detail) detail.classList.add('hidden');
      });
      menu.scrollIntoView({ block: 'start', behavior: 'smooth' });
      const firstCard = menu.querySelector('button');
      if (firstCard) firstCard.focus({ preventScroll: true });
    }

    function broadcastMultiUserPing() {
      logMultiUserEvent(`[BROADCAST] Ping sinkronisasi dari ${SESSION_TERMINAL_ID}`);
    }

    function logMultiUserEvent(message) {
      const box = document.getElementById('multiuser-log-box');
      if (box) {
        const entry = document.createElement('div');
        entry.textContent = message;
        box.prepend(entry);
      }
    }
