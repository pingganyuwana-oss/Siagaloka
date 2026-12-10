/* Alur penyaluran barang, bukti serah-terima, dan verifikasi donasi */

    const DONATION_RECIPIENTS = [
      {
        id: 'sim-surabaya',
        name: 'Posko Simulasi Kali Lamong',
        address: 'Area Contoh, Benowo, Surabaya Barat',
        city: 'Surabaya',
        latitude: -7.2356,
        longitude: 112.6152,
        urgentNeeds: 'Air bersih, selimut, dan paket makanan',
        contactName: 'Petugas Demo Surabaya',
        contactPhone: '15555550100',
        simulationPin: '2468',
        badge: 'Data Simulasi'
      },
      {
        id: 'sim-bandung',
        name: 'Posko Simulasi Baleendah',
        address: 'Area Contoh, Baleendah, Kabupaten Bandung',
        city: 'Bandung',
        latitude: -6.9885,
        longitude: 107.6186,
        urgentNeeds: 'Air minum, selimut, dan perlengkapan keluarga',
        contactName: 'Petugas Demo Bandung',
        contactPhone: '15555550101',
        simulationPin: '2468',
        badge: 'Data Simulasi'
      },
      {
        id: 'sim-lumajang',
        name: 'Posko Simulasi Candipuro',
        address: 'Area Contoh, Candipuro, Kabupaten Lumajang',
        city: 'Lumajang',
        latitude: -8.1077,
        longitude: 112.9224,
        urgentNeeds: 'Masker, air mineral, dan kebutuhan pengungsian',
        contactName: 'Petugas Demo Lumajang',
        contactPhone: '15555550102',
        simulationPin: '2468',
        badge: 'Data Simulasi'
      },
      {
        id: 'sim-jakarta',
        name: 'Lembaga Simulasi Tanggap Nusantara',
        address: 'Area Contoh, Jakarta Timur',
        city: 'Jakarta',
        latitude: -6.2250,
        longitude: 106.9004,
        urgentNeeds: 'Perlengkapan kesehatan dan logistik umum',
        contactName: 'Petugas Demo Jakarta',
        contactPhone: '15555550103',
        simulationPin: '2468',
        badge: 'Data Simulasi'
      },
      {
        id: 'sim-mamuju',
        name: 'Posko Simulasi Mamuju',
        address: 'Area Contoh, Mamuju, Sulawesi Barat',
        city: 'Mamuju',
        latitude: -2.6748,
        longitude: 118.8885,
        urgentNeeds: 'Tenda, terpal, makanan siap saji, dan air bersih',
        contactName: 'Petugas Demo Mamuju',
        contactPhone: '15555550104',
        simulationPin: '2468',
        badge: 'Data Simulasi'
      }
    ];

    const DONATION_CITY_COORDINATES = {
      Surabaya: { latitude: -7.2575, longitude: 112.7521 },
      Bandung: { latitude: -6.9175, longitude: 107.6191 },
      Lumajang: { latitude: -8.1333, longitude: 113.2167 },
      Jakarta: { latitude: -6.2088, longitude: 106.8456 },
      Mamuju: { latitude: -2.6748, longitude: 118.8885 }
    };
    const MAX_DONATION_PROOF_LENGTH = 150 * 1024;
    let donationUserCoordinates = DONATION_CITY_COORDINATES.Surabaya;
    let donationLocationSource = 'Lokasi manual: Surabaya';
    let donationGeolocationRequested = false;
    let selectedDonationRecipientId = null;

    function renderDonationSection() {
      updateDonationSummary();
      renderDonationRecipients();
      renderDonationHistory();
      renderDonationAdminPanel();

      const currentName = state.currentUser && state.currentUser.name;
      const donorName = document.getElementById('don-name');
      if (donorName && !donorName.value && currentName) donorName.value = currentName;

      const connectionStatus = document.getElementById('donation-live-status');
      if (connectionStatus) {
        connectionStatus.textContent = window.donationFirestoreStatus
          || 'Menyiapkan koneksi riwayat penyaluran...';
      }

      const view = document.getElementById('view-donation');
      if (view && !view.classList.contains('hidden') && !donationGeolocationRequested) {
        requestDonationLocation();
      }
    }

    function updateDonationSummary() {
      const pledges = Array.isArray(state.donations) ? state.donations : [];
      const verifiedCount = pledges.filter(pledge => (
        pledge.status === 'TERVERIFIKASI' && pledge.verificationMode !== 'SIMULASI'
      )).length;
      const activeCount = pledges.filter(pledge => (
        pledge.status === 'MENUNGGU_PENYERAHAN'
        || pledge.status === 'MENUNGGU_VERIFIKASI'
      )).length;
      const verified = document.getElementById('donation-verified-count');
      const active = document.getElementById('donation-active-count');
      if (verified) verified.textContent = String(verifiedCount);
      if (active) active.textContent = String(activeCount);
    }

    function requestDonationLocation() {
      donationGeolocationRequested = true;
      const status = document.getElementById('donation-location-status');
      if (!navigator.geolocation) {
        donationLocationSource = 'Lokasi manual dipakai; geolokasi tidak tersedia di browser ini.';
        if (status) status.textContent = donationLocationSource;
        renderDonationRecipients();
        return;
      }

      if (status) status.textContent = 'Meminta izin lokasi perangkat...';
      navigator.geolocation.getCurrentPosition(
        position => {
          donationUserCoordinates = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          donationLocationSource = 'Lokasi perangkat digunakan untuk mengurutkan daftar.';
          if (status) status.textContent = donationLocationSource;
          renderDonationRecipients();
        },
        error => {
          donationLocationSource = error.code === 1
            ? 'Izin lokasi tidak diberikan; pilih kota secara manual.'
            : 'Lokasi perangkat tidak tersedia; pilih kota secara manual.';
          if (status) status.textContent = donationLocationSource;
          renderDonationRecipients();
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
      );
    }

    function selectDonationCity(city) {
      const coordinates = DONATION_CITY_COORDINATES[city];
      if (!coordinates) {
        showToast('Pilihan kota tidak tersedia.', 'info');
        return;
      }
      donationUserCoordinates = coordinates;
      donationLocationSource = `Lokasi manual dipakai: ${city}.`;
      const status = document.getElementById('donation-location-status');
      if (status) status.textContent = donationLocationSource;
      renderDonationRecipients();
    }

    function renderDonationRecipients() {
      const container = document.getElementById('donation-recipient-list');
      if (!container) return;
      container.replaceChildren();

      const sortedRecipients = DONATION_RECIPIENTS
        .map(recipient => ({
          recipient,
          distance: haversineKm(
            donationUserCoordinates.latitude,
            donationUserCoordinates.longitude,
            recipient.latitude,
            recipient.longitude
          )
        }))
        .sort((a, b) => a.distance - b.distance);

      sortedRecipients.forEach(({ recipient, distance }) => {
        const card = document.createElement('article');
        card.className = 'rounded-2xl border border-slate-700 bg-slate-900/80 p-4 sm:p-5 space-y-3';

        const top = document.createElement('div');
        top.className = 'flex items-start justify-between gap-3';
        const title = document.createElement('h3');
        title.className = 'font-extrabold text-white';
        title.textContent = recipient.name;
        const badge = document.createElement('span');
        badge.className = 'shrink-0 rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-200';
        badge.textContent = recipient.badge;
        top.append(title, badge);

        const address = createDonationText('p', 'text-xs text-slate-300', recipient.address);
        const distanceText = createDonationText('p', 'text-xs font-semibold text-amber-300', `Jarak: ${distance.toFixed(1)} km`);
        const needs = createDonationText('p', 'text-xs leading-relaxed text-slate-300', `Kebutuhan mendesak: ${recipient.urgentNeeds}`);
        const contact = createDonationText(
          'p',
          'text-xs text-slate-400',
          `Kontak Penyalur: ${recipient.contactName} · +${recipient.contactPhone} (nomor simulasi)`
        );
        const choose = document.createElement('button');
        choose.type = 'button';
        choose.className = 'w-full rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-300 transition';
        choose.textContent = 'Pilih Posko Ini';
        choose.addEventListener('click', () => openDonationPledgeForm(recipient.id));

        card.append(top, address, distanceText, needs, contact, choose);
        container.appendChild(card);
      });
    }

    function createDonationText(tagName, className, value) {
      const element = document.createElement(tagName);
      element.className = className;
      element.textContent = value;
      return element;
    }

    function openDonationPledgeForm(recipientId) {
      const recipient = DONATION_RECIPIENTS.find(item => item.id === recipientId);
      if (!recipient) {
        showToast('Posko yang dipilih tidak ditemukan.', 'info');
        return;
      }
      selectedDonationRecipientId = recipient.id;
      const selectedLabel = document.getElementById('donation-selected-recipient');
      if (selectedLabel) selectedLabel.textContent = `${recipient.name} · ${recipient.address} · ${recipient.badge}`;
      const formSection = document.getElementById('donation-pledge-section');
      if (formSection) {
        formSection.classList.remove('hidden');
        formSection.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
      const donorName = document.getElementById('don-name');
      if (donorName) donorName.value = state.currentUser ? state.currentUser.name || '' : '';
      const anonymous = document.getElementById('don-anonymous');
      if (anonymous) anonymous.checked = false;
      toggleAnonymousDonorName();
      if (window.lucide) lucide.createIcons();
    }

    function toggleAnonymousDonorName() {
      const anonymous = document.getElementById('don-anonymous');
      const name = document.getElementById('don-name');
      if (!anonymous || !name) return;
      name.disabled = anonymous.checked;
      name.required = !anonymous.checked;
      name.classList.toggle('opacity-50', anonymous.checked);
      if (!anonymous.checked && !name.value && state.currentUser) {
        name.value = state.currentUser.name || '';
      }
    }

    function goToDonateForIncident(incidentId) {
      closeModal('modal-incident-detail');
      switchTab('donation');
      const incident = state.incidents.find(item => item.id === incidentId);
      const details = document.getElementById('don-details');
      if (incident && details) details.value = incident.needs || '';
    }

    function normalizeDonationPhone(rawPhone) {
      let digits = rawPhone.replace(/\D/g, '');
      if (digits.startsWith('00')) digits = digits.slice(2);
      if (digits.startsWith('0')) digits = '62' + digits.slice(1);
      else if (digits.startsWith('8')) digits = '62' + digits;
      return digits.length >= 10 && digits.length <= 15 ? digits : null;
    }

    function generateDonationReference() {
      const suffixLength = 36 ** 4;
      for (let attempt = 0; attempt < 20; attempt++) {
        const randomValue = new Uint32Array(1);
        if (window.crypto && window.crypto.getRandomValues) {
          window.crypto.getRandomValues(randomValue);
        } else {
          randomValue[0] = Math.floor(Math.random() * 0x100000000);
        }
        const suffix = (randomValue[0] % suffixLength).toString(36).toUpperCase().padStart(4, '0');
        const code = `SGL-2026-${suffix}`;
        if (!state.donations.some(pledge => pledge.referenceCode === code)) return code;
      }
      throw new Error('Kode referensi belum dapat dibuat. Silakan coba kembali.');
    }

    async function submitDonationForm(event) {
      event.preventDefault();
      const recipient = DONATION_RECIPIENTS.find(item => item.id === selectedDonationRecipientId);
      if (!recipient) {
        showToast('Pilih posko penyalur sebelum mengirim formulir.', 'info');
        return;
      }
      if (!window.donationFirestore || typeof window.donationFirestore.addPledge !== 'function') {
        showToast('Layanan pencatatan belum tersedia. Periksa koneksi Firestore.', 'info');
        return;
      }

      const anonymous = document.getElementById('don-anonymous').checked;
      const donorName = anonymous
        ? 'Donatur Anonim'
        : document.getElementById('don-name').value.trim();
      const donorWhatsApp = normalizeDonationPhone(document.getElementById('don-whatsapp').value);
      const assistanceDetails = document.getElementById('don-details').value.trim();
      if (!donorName || !donorWhatsApp || !assistanceDetails) {
        showToast('Lengkapi nama, nomor WhatsApp, dan rincian bantuan dengan benar.', 'info');
        return;
      }

      const submitButton = event.submitter || document.getElementById('donation-submit-button');
      if (submitButton) submitButton.disabled = true;
      try {
        const referenceCode = generateDonationReference();
        const pledge = {
          recordType: 'goods-pledge',
          referenceCode,
          uid: state.currentUser && state.currentUser.uid ? state.currentUser.uid : 'guest',
          donorName,
          donorWhatsApp,
          anonymous,
          assistanceType: document.getElementById('donation-aid-type').value,
          assistanceDetails,
          distributionMethod: document.getElementById('don-distribution-method').value,
          recipientId: recipient.id,
          recipientName: recipient.name,
          recipientAddress: recipient.address,
          recipientCity: recipient.city,
          recipientLatitude: recipient.latitude,
          recipientLongitude: recipient.longitude,
          recipientContactName: recipient.contactName,
          recipientContactPhone: recipient.contactPhone,
          recipientBadge: recipient.badge,
          status: 'MENUNGGU_PENYERAHAN'
        };
        const documentRef = await window.donationFirestore.addPledge(pledge);
        const localPledge = { ...pledge, id: documentRef.id, createdAt: new Date().toISOString() };
        state.donations = [
          localPledge,
          ...state.donations.filter(item => item.id !== localPledge.id)
        ];
        saveState();
        refreshAllUI();
        showDonationInstructions(localPledge, recipient);
        event.target.reset();
        const nameInput = document.getElementById('don-name');
        if (nameInput) nameInput.value = state.currentUser ? state.currentUser.name || '' : '';
        toggleAnonymousDonorName();
        showToast(`Kode ${referenceCode} berhasil dibuat.`, 'success');
      } catch (error) {
        console.error('[Donasi] Gagal mencatat niat penyaluran.', error);
        showToast(`Niat penyaluran gagal dicatat: ${error.code || error.message || 'periksa izin Firestore.'}`, 'info');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    }

    function showDonationInstructions(pledge, recipient) {
      const instructions = document.getElementById('donation-instructions');
      const codeInput = document.getElementById('donation-reference-code');
      const mapsLink = document.getElementById('donation-maps-link');
      const whatsappLink = document.getElementById('donation-whatsapp-link');
      const instructionNote = document.getElementById('donation-instruction-note');
      if (!instructions || !codeInput || !mapsLink || !whatsappLink) return;

      codeInput.value = pledge.referenceCode;
      mapsLink.href = `https://www.google.com/maps/dir/?api=1&destination=${recipient.latitude},${recipient.longitude}`;
      const whatsappMessage = [
        'Halo, saya ingin berkoordinasi mengenai penyaluran bantuan.',
        `Kode Referensi: ${pledge.referenceCode}`,
        `Nama Donatur: ${pledge.donorName}`,
        `Rincian Bantuan: ${pledge.assistanceDetails}`
      ].join('\n');
      whatsappLink.href = `https://wa.me/${recipient.contactPhone}?text=${encodeURIComponent(whatsappMessage)}`;
      if (instructionNote && pledge.uid === 'guest') {
        instructionNote.textContent = 'Simpan kode ini untuk koordinasi. Niat tamu tidak memiliki riwayat atau unggah bukti di aplikasi; masuk dengan Google sebelum membuat komitmen jika memerlukan verifikasi online.';
      }
      instructions.classList.remove('hidden');
      instructions.scrollIntoView({ block: 'start', behavior: 'smooth' });
      if (window.lucide) lucide.createIcons();
    }

    async function copyDonationReference() {
      const input = document.getElementById('donation-reference-code');
      if (!input || !input.value) {
        showToast('Belum ada kode referensi untuk disalin.', 'info');
        return;
      }
      try {
        if (!navigator.clipboard) throw new Error('Clipboard tidak tersedia.');
        await navigator.clipboard.writeText(input.value);
        showToast('Kode referensi berhasil disalin.', 'success');
      } catch (error) {
        input.focus();
        input.select();
        const copied = document.execCommand('copy');
        if (copied) showToast('Kode referensi berhasil disalin.', 'success');
        else showToast('Salin kode secara manual dari kolom yang tersedia.', 'info');
      }
    }

    function isDonationAdministrator() {
      const user = state.currentUser;
      if (!user || user.role !== 'Administrator') return false;
      if (typeof isAdminEmail === 'function' && isAdminEmail(user.email)) return true;
      return !user.uid && user.email === 'admin@siagaloka.id';
    }

    function renderDonationAdminPanel() {
      const panel = document.getElementById('donation-admin-panel');
      if (!panel) return;
      const isAdmin = isDonationAdministrator();
      panel.classList.toggle('hidden', !isAdmin);
      const simulationToggle = document.getElementById('donation-simulation-toggle');
      if (simulationToggle) simulationToggle.checked = Boolean(state.donationSimulationMode);
    }

    function toggleDonationSimulationMode() {
      if (!isDonationAdministrator()) {
        showToast('Mode demonstrasi hanya tersedia untuk Administrator.', 'info');
        renderDonationAdminPanel();
        return;
      }
      const toggle = document.getElementById('donation-simulation-toggle');
      state.donationSimulationMode = Boolean(toggle && toggle.checked);
      saveState();
      showToast(
        state.donationSimulationMode ? 'Mode simulasi petugas diaktifkan.' : 'Mode simulasi petugas dinonaktifkan.',
        'info'
      );
    }

    function renderDonationHistory() {
      const container = document.getElementById('donation-ledger-list');
      if (!container) return;
      container.replaceChildren();

      const search = document.getElementById('donation-reference-search');
      const searchTerm = search ? search.value.trim().toUpperCase() : '';
      const isAdmin = isDonationAdministrator();
      const currentUid = state.currentUser && state.currentUser.uid ? state.currentUser.uid : 'guest';
      const pledges = (Array.isArray(state.donations) ? state.donations : [])
        .filter(pledge => pledge && pledge.recordType === 'goods-pledge')
        .filter(pledge => isAdmin || pledge.uid === currentUid)
        .filter(pledge => !searchTerm || String(pledge.referenceCode || '').toUpperCase().includes(searchTerm));

      if (pledges.length === 0) {
        renderDonationEmptyState(
          container,
          searchTerm
            ? 'Kode referensi tidak ditemukan pada riwayat yang dapat Anda akses.'
            : 'Belum ada niat penyaluran pada riwayat ini.'
        );
        return;
      }

      pledges.forEach(pledge => {
        const card = document.createElement('article');
        card.className = 'rounded-2xl border border-slate-700 bg-slate-900/80 p-4 space-y-3';

        const heading = document.createElement('div');
        heading.className = 'flex flex-wrap items-start justify-between gap-2';
        const code = createDonationText('p', 'font-mono font-extrabold text-amber-300', pledge.referenceCode || 'Kode belum tersedia');
        const status = createDonationText('span', `rounded-full border px-2.5 py-1 text-[10px] font-bold ${donationStatusClass(pledge.status)}`, donationStatusLabel(pledge.status));
        heading.append(code, status);

        const details = document.createElement('div');
        details.className = 'space-y-1 text-xs text-slate-300';
        details.append(
          createDonationText('p', 'font-bold text-white', pledge.recipientName || 'Posko penyalur'),
          createDonationText('p', '', pledge.recipientAddress || ''),
          createDonationText('p', '', `Nama: ${pledge.donorName || 'Donatur Anonim'}`),
          createDonationText('p', '', `Jenis bantuan: ${pledge.assistanceType || 'Logistik / Barang'}`),
          createDonationText('p', '', `Rincian: ${pledge.assistanceDetails || '-'}`),
          createDonationText('p', '', `Penyaluran: ${pledge.distributionMethod || '-'}`),
          createDonationText('p', 'text-slate-500', `Dibuat: ${formatDonationTimestamp(pledge.createdAt)}`)
        );
        card.append(heading, details);

        if (pledge.handoverNote) {
          card.appendChild(createDonationText('p', 'rounded-lg bg-slate-800/70 p-2 text-xs text-slate-300', `Catatan serah-terima: ${pledge.handoverNote}`));
        }
        if (pledge.proofImage) {
          const proofImage = document.createElement('img');
          proofImage.src = pledge.proofImage;
          proofImage.alt = `Bukti serah-terima ${pledge.referenceCode}`;
          proofImage.loading = 'lazy';
          proofImage.className = 'max-h-56 w-auto rounded-xl border border-slate-700 object-contain';
          card.appendChild(proofImage);
        }

        const actions = document.createElement('div');
        actions.className = 'flex flex-wrap gap-2';
        if (pledge.status === 'MENUNGGU_PENYERAHAN' && isDonationOwner(pledge)) {
          if (pledge.uid === 'guest') {
            actions.appendChild(createDonationText('p', 'text-xs text-slate-400', 'Simpan kode untuk koordinasi. Untuk riwayat dan unggah bukti di aplikasi, masuk dengan Google sebelum membuat komitmen.'));
          } else {
            actions.appendChild(createDonationButton('Konfirmasi & Unggah Bukti', 'bg-amber-600 hover:bg-amber-500', () => openDonationProofForm(pledge.id)));
          }
        }
        if (isAdmin && pledge.status === 'MENUNGGU_VERIFIKASI') {
          actions.append(
            createDonationButton('Verifikasi Sah', 'bg-emerald-600 hover:bg-emerald-500', () => reviewDonation(pledge.id, 'TERVERIFIKASI')),
            createDonationButton('Tolak', 'bg-red-700 hover:bg-red-600', () => reviewDonation(pledge.id, 'DITOLAK'))
          );
        }
        if (actions.childElementCount > 0) card.appendChild(actions);
        container.appendChild(card);
      });
    }

    function renderDonationEmptyState(container, message) {
      container.replaceChildren(createDonationText(
        'p',
        'col-span-full rounded-xl border border-dashed border-slate-700 p-4 text-sm text-slate-400',
        message
      ));
    }

    function createDonationButton(label, colorClass, onClick) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `rounded-xl ${colorClass} px-3 py-2 text-xs font-bold text-white transition`;
      button.textContent = label;
      button.addEventListener('click', onClick);
      return button;
    }

    function donationStatusLabel(status) {
      const labels = {
        MENUNGGU_PENYERAHAN: 'Menunggu Penyerahan',
        MENUNGGU_VERIFIKASI: 'Menunggu Verifikasi',
        TERVERIFIKASI: 'Terverifikasi',
        DITOLAK: 'Ditolak'
      };
      return labels[status] || 'Status Tidak Dikenal';
    }

    function donationStatusClass(status) {
      if (status === 'TERVERIFIKASI') return 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300';
      if (status === 'DITOLAK') return 'border-red-500/40 bg-red-500/10 text-red-300';
      if (status === 'MENUNGGU_VERIFIKASI') return 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300';
      return 'border-amber-500/40 bg-amber-500/10 text-amber-300';
    }

    function formatDonationTimestamp(value) {
      if (!value) return 'Menunggu waktu server';
      const date = typeof value.toDate === 'function'
        ? value.toDate()
        : new Date(value);
      if (Number.isNaN(date.getTime())) return 'Waktu tidak tersedia';
      return date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    }

    function isDonationOwner(pledge) {
      const currentUid = state.currentUser && state.currentUser.uid ? state.currentUser.uid : 'guest';
      return pledge.uid === currentUid;
    }

    function openDonationProofForm(donationId) {
      const pledge = state.donations.find(item => item.id === donationId);
      if (!pledge || pledge.status !== 'MENUNGGU_PENYERAHAN') {
        showToast('Niat penyaluran ini tidak menunggu bukti penyerahan.', 'info');
        return;
      }
      if (!isDonationOwner(pledge) && !isDonationAdministrator()) {
        showToast('Anda hanya dapat mengirim bukti untuk niat penyaluran milik sendiri.', 'info');
        return;
      }
      const modal = document.getElementById('modal-donation-proof');
      const reference = document.getElementById('donation-proof-reference');
      const form = modal && modal.querySelector('form');
      if (!modal || !reference || !form) return;
      modal.dataset.donationId = donationId;
      reference.textContent = pledge.referenceCode;
      form.reset();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeDonationProofForm() {
      const modal = document.getElementById('modal-donation-proof');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      delete modal.dataset.donationId;
    }

    async function compressDonationProof(file) {
      if (!file || !file.type.startsWith('image/')) {
        throw new Error('Pilih berkas foto yang valid.');
      }
      if (file.size > 12 * 1024 * 1024) {
        throw new Error('Ukuran foto asli terlalu besar. Pilih foto di bawah 12 MB.');
      }

      const imageUrl = URL.createObjectURL(file);
      try {
        const image = await new Promise((resolve, reject) => {
          const loadedImage = new Image();
          loadedImage.onload = () => resolve(loadedImage);
          loadedImage.onerror = () => reject(new Error('Foto tidak dapat dibuka.'));
          loadedImage.src = imageUrl;
        });
        const originalWidth = image.naturalWidth;
        const originalHeight = image.naturalHeight;
        if (!originalWidth || !originalHeight) throw new Error('Ukuran foto tidak valid.');

        let scale = Math.min(1, 1280 / originalWidth, 1280 / originalHeight);
        let quality = 0.82;
        for (let attempt = 0; attempt < 16; attempt++) {
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(originalWidth * scale));
          canvas.height = Math.max(1, Math.round(originalHeight * scale));
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Kanvas foto tidak tersedia di browser.');
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const compressed = canvas.toDataURL('image/jpeg', quality);
          if (compressed.length <= MAX_DONATION_PROOF_LENGTH) return compressed;
          if (quality > 0.5) quality -= 0.1;
          else {
            scale *= 0.8;
            quality = 0.78;
          }
        }
      } finally {
        URL.revokeObjectURL(imageUrl);
      }
      throw new Error('Foto tidak dapat diperkecil hingga batas 150 KB. Gunakan foto yang lebih kecil.');
    }

    async function submitDonationProof(event) {
      event.preventDefault();
      const modal = document.getElementById('modal-donation-proof');
      const donationId = modal && modal.dataset.donationId;
      const pledge = state.donations.find(item => item.id === donationId);
      if (!pledge || !window.donationFirestore) {
        showToast('Niat penyaluran atau layanan penyimpanan tidak tersedia.', 'info');
        return;
      }

      const fileInput = document.getElementById('donation-proof-file');
      const note = document.getElementById('donation-proof-note').value.trim();
      const pin = document.getElementById('donation-officer-pin').value.trim();
      const submitButton = document.getElementById('donation-proof-submit');
      if (!fileInput.files || !fileInput.files[0]) {
        showToast('Pilih foto bukti serah-terima terlebih dahulu.', 'info');
        return;
      }
      if (submitButton) submitButton.disabled = true;

      try {
        const proofImage = await compressDonationProof(fileInput.files[0]);
        const recipient = DONATION_RECIPIENTS.find(item => item.id === pledge.recipientId);
        const simulationEnabled = Boolean(state.donationSimulationMode && isDonationAdministrator());
        const validSimulationPin = Boolean(
          pin
          && simulationEnabled
          && recipient
          && recipient.badge === 'Data Simulasi'
          && recipient.simulationPin === pin
        );
        const patch = {
          proofImage,
          handoverNote: note,
          status: validSimulationPin ? 'TERVERIFIKASI' : 'MENUNGGU_VERIFIKASI',
          verificationMode: validSimulationPin ? 'SIMULASI' : 'PEMERIKSAAN_ADMIN',
          proofSubmittedAt: new Date().toISOString()
        };
        await window.donationFirestore.updatePledge(pledge.id, patch);
        Object.assign(pledge, patch);
        saveState();
        refreshAllUI();
        closeDonationProofForm();
        showToast(
          validSimulationPin
            ? 'Bukti tercatat; status simulasi terverifikasi.'
            : 'Bukti tercatat dan menunggu verifikasi administrator.',
          'success'
        );
      } catch (error) {
        console.error('[Donasi] Gagal mengirim bukti serah-terima.', error);
        showToast(`Bukti gagal dikirim: ${error.code || error.message || 'periksa koneksi Firestore.'}`, 'info');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    }

    async function reviewDonation(donationId, decision) {
      if (!isDonationAdministrator()) {
        showToast('Aksi ini hanya tersedia untuk Administrator.', 'info');
        return;
      }
      if (!['TERVERIFIKASI', 'DITOLAK'].includes(decision)) {
        showToast('Keputusan verifikasi tidak valid.', 'info');
        return;
      }
      const pledge = state.donations.find(item => item.id === donationId);
      if (!pledge || pledge.status !== 'MENUNGGU_VERIFIKASI') {
        showToast('Niat ini tidak menunggu verifikasi.', 'info');
        return;
      }

      try {
        await window.donationFirestore.updatePledge(donationId, {
          status: decision,
          verificationMode: 'ADMIN',
          verifiedBy: state.currentUser.email || 'Administrator',
          verifiedAt: new Date().toISOString()
        });
        pledge.status = decision;
        pledge.verificationMode = 'ADMIN';
        pledge.verifiedBy = state.currentUser.email || 'Administrator';
        saveState();
        refreshAllUI();
        showToast(
          decision === 'TERVERIFIKASI' ? 'Penyaluran berhasil diverifikasi.' : 'Niat penyaluran ditolak.',
          decision === 'TERVERIFIKASI' ? 'success' : 'info'
        );
      } catch (error) {
        console.error('[Donasi] Gagal memperbarui status verifikasi.', error);
        showToast(`Status gagal diperbarui: ${error.code || error.message || 'periksa izin Firestore.'}`, 'info');
      }
    }

    function renderDonationHistoryStatus() {
      const status = document.getElementById('donation-live-status');
      if (status && window.donationFirestoreStatus) {
        status.textContent = window.donationFirestoreStatus;
      }
    }

    function renderPublicInfoView() {
      const reportList = document.getElementById('public-user-reports-list');
      const donationList = document.getElementById('public-user-donations-list');
      if (reportList) {
        reportList.innerHTML = state.incidents.slice(0, 6).map(incident => `
          <div class="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-2">
            <div>
              <div class="font-bold text-white">${incident.title}</div>
              <div class="text-[11px] text-slate-400">${incident.city} &bull; Pelapor: ${incident.reporter}</div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${incident.status === 'VERIFIED' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}">
              ${incident.status === 'VERIFIED' ? 'Terverifikasi' : 'Diproses'}
            </span>
          </div>
        `).join('');
      }
      if (donationList) {
        donationList.replaceChildren();
        const pledges = (Array.isArray(state.donations) ? state.donations : [])
          .filter(pledge => pledge && pledge.recordType === 'goods-pledge');
        if (pledges.length === 0) {
          renderDonationEmptyState(donationList, 'Belum ada riwayat penyaluran pada sesi ini.');
          return;
        }
        pledges.forEach(pledge => {
          const row = document.createElement('div');
          row.className = 'rounded-xl border border-slate-800 bg-slate-900 p-3 flex items-start justify-between gap-3';
          const text = document.createElement('div');
          text.className = 'space-y-1';
          text.append(
            createDonationText('p', 'font-mono font-bold text-amber-300', pledge.referenceCode || 'Kode referensi'),
            createDonationText('p', 'font-bold text-white', pledge.recipientName || 'Posko penyalur'),
            createDonationText('p', 'text-[11px] text-slate-400', pledge.assistanceDetails || '')
          );
          const badge = createDonationText('span', `shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${donationStatusClass(pledge.status)}`, donationStatusLabel(pledge.status));
          row.append(text, badge);
          donationList.appendChild(row);
        });
      }
    }
