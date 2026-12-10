/* Instansiasi struktur data & BroadcastChannel multi-user */

    const activityStack = new ActivityStack();
    const serviceQueue = new ServiceQueue();
    const poskoLinkedList = new PoskoDoublyLinkedList();
    let regionTreeRoot = null;
    const logisticsGraph = new LogisticsGraph();
    let syncChannel = null;

    function initDataStructures() {
      activityStack.push({ type: 'INIT', desc: 'Inisialisasi Pusat Kendali SIAGALOKA', undoable: false });
      activityStack.push({ type: 'VERIFY', desc: 'Sinkronisasi data BPBD, CCTV AI & BMKG', undoable: false });

      serviceQueue.enqueue('Permintaan 300 selimut Posko Kali Lamong Surabaya');
      serviceQueue.enqueue('Verifikasi laporan kebakaran Halmahera Tengah');

      poskoLinkedList.insertTail('PSK-101', 'Posko Banjir Benowo', 'Surabaya Barat', 1200);
      poskoLinkedList.insertTail('PSK-102', 'Posko GOR Baleendah', 'Kab. Bandung', 1500);
      poskoLinkedList.insertTail('PSK-103', 'Posko Utama Candipuro', 'Kab. Lumajang', 1100);

      regionTreeRoot = new RegionTreeNode('Republik Indonesia', 'Nasional', 'Indonesia');
      const jatim = regionTreeRoot.addChild(new RegionTreeNode('Jawa Timur', 'Provinsi', 'Jawa Timur'));
      jatim.addChild(new RegionTreeNode('Kota Surabaya', 'Kota', 'Surabaya'));
      jatim.addChild(new RegionTreeNode('Kota Batu', 'Kota', 'Batu'));
      jatim.addChild(new RegionTreeNode('Kab. Lumajang', 'Kabupaten', 'Lumajang'));

      const jabar = regionTreeRoot.addChild(new RegionTreeNode('Jawa Barat', 'Provinsi', 'Jawa Barat'));
      jabar.addChild(new RegionTreeNode('Kab. Purwakarta', 'Kabupaten', 'Purwakarta'));
      jabar.addChild(new RegionTreeNode('Kab. Bandung', 'Kabupaten', 'Bandung'));
      jabar.addChild(new RegionTreeNode('Kab. Cianjur', 'Kabupaten', 'Cianjur'));

      const sulawesi = regionTreeRoot.addChild(new RegionTreeNode('Sulawesi', 'Pulau', 'Sulawesi'));
      sulawesi.addChild(new RegionTreeNode('Kab. Mamuju', 'Kabupaten', 'Mamuju'));
      sulawesi.addChild(new RegionTreeNode('Kab. Morowali Utara', 'Kabupaten', 'Morowali'));

      logisticsGraph.addEdge('Gudang Surabaya', 'Posko Kali Lamong', 18);
      logisticsGraph.addEdge('Gudang Surabaya', 'Posko Kota Batu', 95);
      logisticsGraph.addEdge('Posko Kota Batu', 'Posko Lumajang', 88);
      logisticsGraph.addEdge('Gudang Surabaya', 'Posko Lumajang', 164);
      logisticsGraph.addEdge('Gudang Jakarta', 'Tol Cipularang KM 92', 92);
      logisticsGraph.addEdge('Tol Cipularang KM 92', 'Gudang Bandung', 58);

      if ('BroadcastChannel' in window) {
        syncChannel = new BroadcastChannel('siagaloka_multiuser_db');
        syncChannel.onmessage = (ev) => {
          if (ev.data && ev.data.sender !== SESSION_TERMINAL_ID) {
            logMultiUserEvent(`[SYNC-IN] Pembaruan dari ${ev.data.sender}`);
            loadState(); refreshAllUI();
          }
        };
      }
    }
