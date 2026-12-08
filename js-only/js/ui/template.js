/* Tampilan (markup HTML) dibangun lewat JavaScript */

document.body.className = "min-h-screen flex flex-col select-none sm:select-auto";

document.body.insertAdjacentHTML('afterbegin', `
  <!-- ==================== FULLSCREEN LOGIN GATE (AWAL SEBELUM MASUK) ==================== -->
  <div id="auth-gate-screen" class="fixed inset-0 z-[200] bg-[#120c07] flex items-center justify-center p-3 overflow-y-auto">
    <div class="w-full max-w-sm eoc-glass rounded-2xl p-5 space-y-3.5 border border-[#d9840b]/60 shadow-2xl my-auto">
      <div class="flex flex-col items-center text-center space-y-1.5">
        <div class="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#2b180c] to-[#160b05] border border-[#dbcd0f]/80 flex items-center justify-center shadow-lg shadow-[#e25b00]/25">
          <svg viewBox="0 0 40 40" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gateShieldGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#dbcd0f"/>
                <stop offset="52%" stop-color="#e25b00"/>
                <stop offset="100%" stop-color="#77391a"/>
              </linearGradient>
              <linearGradient id="gatePinGrad" x1="14" y1="10" x2="26" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="100%" stop-color="#d9840b"/>
              </linearGradient>
            </defs>
            <path d="M20 3L34 10.5V22.5C34 29.8 28.1 34.9 20 37C11.9 34.9 6 29.8 6 22.5V10.5L20 3Z" stroke="url(#gateShieldGrad)" stroke-width="2.4" fill="#e25b00" fill-opacity="0.16"/>
            <path d="M12.5 16.5C14.3 13.7 17 12 20 12C23 12 25.7 13.7 27.5 16.5" stroke="#dbcd0f" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
            <path d="M20 14.5C16.96 14.5 14.5 16.96 14.5 20C14.5 24.1 20 29.5 20 29.5C20 29.5 25.5 24.1 25.5 20C25.5 16.96 23.04 14.5 20 14.5Z" fill="url(#gatePinGrad)"/>
            <circle cx="20" cy="19.8" r="2.3" fill="#180f08"/>
          </svg>
        </div>
        <div>
          <div class="font-extrabold tracking-wider text-white text-xl leading-none flex items-center justify-center gap-1">
            <span>SIAGA</span><span class="text-[#dbcd0f]">LOKA</span>
          </div>
          <p class="text-[10px] text-[#d9840b] font-semibold tracking-wider uppercase mt-1">Peta Darurat &amp; Logistik RI</p>
        </div>
        <p class="text-[11px] text-slate-400 leading-snug">
          Silakan masuk menggunakan <strong class="text-white">Akun Google</strong> atau email terdaftar untuk mengakses Peta Darurat &amp; Donasi Bencana.
        </p>
      </div>

      <div>
        <button type="button" id="btn-google-signin" onclick="signInWithGoogleFirebase()" class="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 active:scale-[0.99] text-slate-900 font-bold text-xs flex items-center justify-center gap-2.5 shadow-md transition cursor-pointer">
          <svg class="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
          </svg>
          <span id="google-btn-text">Masuk dengan Akun Google</span>
        </button>
        <p id="gate-error-msg" class="hidden mt-1.5 text-[11px] text-amber-300 bg-red-950/70 border border-red-500/40 rounded-lg px-2.5 py-1.5 text-center"></p>
      </div>

      <div class="relative flex py-0.5 items-center">
        <div class="flex-grow border-t border-[#77391a]"></div>
        <span class="flex-shrink mx-2.5 text-[10px] text-slate-400 uppercase font-semibold">Atau Login dengan Email</span>
        <div class="flex-grow border-t border-[#77391a]"></div>
      </div>

      <form onsubmit="handleGateFormLogin(event)" class="space-y-2.5 text-xs">
        <div>
          <label class="block text-[11px] font-semibold text-slate-300 mb-1">Email / ID Pengguna</label>
          <input type="text" id="gate-username" required placeholder="admin@siagaloka.id" class="w-full bg-[#23150b] border border-[#77391a] rounded-xl px-3 py-2 text-xs text-white focus:border-[#dbcd0f] focus:outline-none">
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-300 mb-1">Kata Sandi</label>
          <div class="relative">
            <input type="password" id="gate-password" required placeholder="••••••••" class="w-full bg-[#23150b] border border-[#77391a] rounded-xl pl-3 pr-10 py-2 text-xs text-white focus:border-[#dbcd0f] focus:outline-none">
            <button type="button" onclick="togglePasswordVisibility('gate-password', 'gate-eye-open', 'gate-eye-closed')" title="Lihat / Sembunyikan Kata Sandi" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-[#dbcd0f] transition p-1">
              <svg id="gate-eye-open" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg id="gate-eye-closed" class="w-4 h-4 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
                <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
                <line x1="2" x2="22" y1="2" y2="22"/>
              </svg>
            </button>
          </div>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#e25b00] to-[#d9840b] hover:opacity-95 text-white font-extrabold text-xs shadow-lg transition">
          Masuk ke SIAGALOKA
        </button>
      </form>

      <div class="pt-2 border-t border-[#77391a]/70">
        <div class="text-[10px] text-slate-400 text-center mb-1.5">Akses Cepat Uji Peran:</div>
        <div class="grid grid-cols-2 gap-2 text-[10px]">
          <button type="button" onclick="quickEnterRole('admin@siagaloka.id')" class="p-2 rounded-xl bg-[#23150b] hover:bg-[#77391a]/50 border border-[#77391a] text-left transition">
            <div class="font-bold text-[#dbcd0f]">Administrator</div>
            <div class="text-slate-400 text-[9px]">Kelola Sistem &amp; Verifikasi</div>
          </button>
          <button type="button" onclick="quickEnterRole('warga@siagaloka.id')" class="p-2 rounded-xl bg-[#23150b] hover:bg-[#77391a]/50 border border-[#77391a] text-left transition">
            <div class="font-bold text-[#e25b00]">Pelapor &amp; Donatur</div>
            <div class="text-slate-400 text-[9px]">Lapor Bencana &amp; Donasi</div>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== HEADER 2-BARIS (PERSIS SEPERTI GAMBAR REFERENSI) ==================== -->
  <header class="sticky top-0 z-50 bg-[#180f08]/95 backdrop-blur-md border-b border-[#77391a] shadow-xl no-print">
    <!-- BARIS 1: BRAND + LIVE CLOCK + 3 KARTU STATISTIK + TOMBOL AKSI -->
    <div class="px-3 lg:px-5 py-2 flex items-center justify-between gap-2 border-b border-[#77391a]/60">
      <!-- Brand + Live Clock -->
      <div class="flex items-center gap-2.5 shrink-0">
        <button onclick="switchTab('map')" class="flex items-center gap-2.5 text-left focus:outline-none">
          <div class="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#2b180c] to-[#160b05] border border-[#d9840b]/80 flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 40 40" class="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="siagalokaShieldGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#dbcd0f"/>
                  <stop offset="52%" stop-color="#e25b00"/>
                  <stop offset="100%" stop-color="#77391a"/>
                </linearGradient>
                <linearGradient id="siagalokaPinGrad" x1="14" y1="10" x2="26" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#fef08a"/>
                  <stop offset="100%" stop-color="#d9840b"/>
                </linearGradient>
              </defs>
              <path d="M20 3L34 10.5V22.5C34 29.8 28.1 34.9 20 37C11.9 34.9 6 29.8 6 22.5V10.5L20 3Z" stroke="url(#siagalokaShieldGrad)" stroke-width="2.4" fill="#e25b00" fill-opacity="0.14"/>
              <path d="M12.5 16.5C14.3 13.7 17 12 20 12C23 12 25.7 13.7 27.5 16.5" stroke="#dbcd0f" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
              <path d="M20 14.5C16.96 14.5 14.5 16.96 14.5 20C14.5 24.1 20 29.5 20 29.5C20 29.5 25.5 24.1 25.5 20C25.5 16.96 23.04 14.5 20 14.5Z" fill="url(#siagalokaPinGrad)"/>
              <circle cx="20" cy="19.8" r="2.3" fill="#180f08"/>
            </svg>
          </div>
          <div>
            <div class="font-extrabold tracking-wider text-white text-base leading-none flex items-center gap-1">
              <span>SIAGA</span><span class="text-[#dbcd0f]">LOKA</span>
            </div>
            <div class="text-[9px] text-[#d9840b] font-bold tracking-wider uppercase mt-1">PETA DARURAT &amp; LOGISTIK RI</div>
          </div>
        </button>

        <!-- LIVE + JAM WIB -->
        <div class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#23150b] border border-[#77391a] text-xs font-mono">
          <span class="w-2.5 h-2.5 rounded-full bg-[#dbcd0f] animate-ping"></span>
          <span class="font-bold text-[#dbcd0f]">LIVE</span>
          <span id="live-clock" class="text-white font-bold">00.00.00 WIB</span>
        </div>
      </div>

      <!-- 3 KARTU STATISTIK REAL-TIME DI TENGAH HEADER -->
      <div class="hidden xl:flex items-center px-3 py-1.5 rounded-xl bg-[#23150b] border border-[#77391a] divide-x divide-[#77391a]">
        <div class="flex items-center gap-2 pr-3.5">
          <span id="stat-active-count" class="text-lg font-extrabold text-white leading-none">11</span>
          <div class="text-[9px] font-bold text-slate-400 leading-tight uppercase">KEJADIAN<br>AKTIF</div>
        </div>
        <div class="flex items-center gap-2 px-3.5">
          <span id="stat-critical-count" class="text-lg font-extrabold text-[#e25b00] leading-none">5</span>
          <div class="text-[9px] font-bold text-slate-400 leading-tight uppercase">KRITIS</div>
        </div>
        <div class="flex items-center gap-2 pl-3.5">
          <span id="stat-responders-count" class="text-lg font-extrabold text-[#dbcd0f] leading-none">14</span>
          <div class="text-[9px] font-bold text-slate-400 leading-tight uppercase">PETUGAS<br>DIKIRIM</div>
        </div>
      </div>

      <!-- KANAN: LOGIN OPERATOR, LAPOR KEJADIAN, MODE TERANG, 112 DARURAT -->
      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button id="btn-auth-status" onclick="openModal('modal-login')" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#23150b] hover:bg-[#77391a]/50 border border-[#77391a] text-xs font-semibold text-amber-100 transition">
          <img id="auth-avatar" src="" alt="Avatar" class="hidden w-4 h-4 rounded-full object-cover border border-[#dbcd0f]">
          <i id="auth-icon" data-lucide="log-in" class="w-3.5 h-3.5 text-[#d9840b]"></i>
          <span id="auth-label" class="hidden sm:inline max-w-[115px] truncate">Login operator</span>
        </button>

        <button onclick="openModal('modal-report')" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#23150b] hover:bg-[#77391a]/50 border border-[#77391a] text-xs font-semibold text-amber-100 transition">
          <i data-lucide="megaphone" class="w-3.5 h-3.5 text-[#d9840b]"></i>
          <span class="hidden md:inline">Lapor kejadian</span>
        </button>

        <button id="header-public-donate-btn" onclick="switchTab('donation')" class="hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition">
          <i data-lucide="heart-handshake" class="w-3.5 h-3.5"></i>
          <span class="hidden md:inline">Donasi Sekarang</span>
        </button>

        <button id="theme-toggle-btn" onclick="toggleTheme()" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#23150b] hover:bg-[#77391a]/50 border border-[#77391a] text-xs font-semibold text-amber-100 transition">
          <i id="theme-icon" data-lucide="sun" class="w-3.5 h-3.5 text-[#dbcd0f]"></i>
          <span id="theme-label" class="hidden lg:inline">Mode Terang</span>
        </button>

        <button onclick="openModal('modal-112')" class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#e25b00] hover:bg-[#c24d00] text-white text-xs font-extrabold tracking-wide shadow-lg shadow-[#e25b00]/40 transition">
          <i data-lucide="phone-call" class="w-3.5 h-3.5"></i>
          <span>112 DARURAT</span>
        </button>
      </div>
    </div>

    <!-- BARIS 2: SUB-NAVIGASI MODUL & BADGE PERAN PENGGUNA -->
    <div class="px-3 lg:px-5 py-1.5 flex items-center justify-between gap-2 overflow-x-auto text-xs">
      <nav class="flex items-center gap-1.5 shrink-0">
        <button onclick="switchTab('map')" data-nav="map" class="nav-btn active-nav flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition bg-[#e25b00] text-white">
          <i data-lucide="map" class="w-3.5 h-3.5"></i> Peta Darurat
        </button>
        <button onclick="switchTab('route')" data-nav="route" class="nav-btn admin-only-nav flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="route" class="w-3.5 h-3.5 text-[#dbcd0f]"></i> Optimasi Rute
        </button>
        <button onclick="switchTab('stock')" data-nav="stock" class="nav-btn admin-only-nav flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="package" class="w-3.5 h-3.5 text-[#d9840b]"></i> Manajemen Stok &amp; Gudang
        </button>
        <button onclick="switchTab('reports')" data-nav="reports" class="nav-btn admin-only-nav flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="bar-chart-3" class="w-3.5 h-3.5 text-[#dbcd0f]"></i> Laporan &amp; Statistik
        </button>
        <button onclick="switchTab('donation')" data-nav="donation" class="nav-btn flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="heart-handshake" class="w-3.5 h-3.5 text-[#e25b00]"></i> Donasi Siagaloka
        </button>
        <button onclick="switchTab('publicinfo')" data-nav="publicinfo" class="nav-btn public-only-nav hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[#dbcd0f]"></i> Panduan &amp; Riwayat Laporan Saya
        </button>
        <button onclick="switchTab('datastructures')" data-nav="datastructures" class="nav-btn admin-only-nav hidden flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-amber-100/80 hover:text-white hover:bg-[#77391a]/40 transition">
          <i data-lucide="network" class="w-3.5 h-3.5 text-[#dbcd0f]"></i> Fitur Sistem
        </button>
      </nav>

      <div id="role-mode-badge" class="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#23150b] border border-[#77391a] text-[10px] font-extrabold text-[#dbcd0f] tracking-wider uppercase shrink-0">
        MODE SIMULASI DEMO
      </div>
    </div>
  </header>

  <!-- Toast Notification Container -->
  <div id="toast-container" class="fixed top-28 left-1/2 -translate-x-1/2 z-[120] flex flex-col gap-2 w-full max-w-md px-4 pointer-events-none"></div>

  <!-- ==================== VIEW 1: PETA DARURAT ==================== -->
  <main id="view-map" class="relative flex-1 w-full min-h-[calc(100vh-6rem)] overflow-hidden">
    
    <!-- Full-Viewport Interactive Leaflet Map -->
    <div id="map" class="absolute inset-0 w-full h-full z-0"></div>

    <!-- LEFT FLOATING PANEL: LAYER PETA -->
    <aside id="left-panel" class="eoc-glass absolute top-3 left-3 z-20 w-[250px] sm:w-[260px] max-h-[calc(100vh-7.75rem)] rounded-2xl flex flex-col overflow-hidden transition-all duration-300">
      <div class="px-3.5 py-2.5 border-b border-[#77391a] flex items-center justify-between">
        <span class="text-xs font-extrabold tracking-wider text-white uppercase">LAYER PETA</span>
        <button onclick="collapseLeftPanel()" title="Sembunyikan/Tampilkan Panel" class="text-amber-200/75 hover:text-white p-1 rounded-lg hover:bg-[#77391a]/50">
          <i data-lucide="panel-left-close" class="w-4 h-4"></i>
        </button>
      </div>

      <div id="left-panel-body" class="p-3.5 overflow-y-auto space-y-3.5 text-xs">
        <!-- Jenis Bahaya -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="text-[10px] font-bold tracking-wider text-slate-400 uppercase">JENIS BAHAYA</label>
            <button onclick="toggleAllCategories()" class="text-[11px] text-amber-200 hover:underline font-semibold">Sembunyikan semua</button>
          </div>
          <div id="category-filter-list" class="space-y-1.5">
            <!-- Populated via JS -->
          </div>
        </div>

        <!-- Sebaran Panas / Heatmap Kebakaran -->
        <div class="pt-3 border-t border-[#77391a]/70 space-y-1.5">
          <label class="block text-[10px] font-bold tracking-wider text-slate-400 uppercase">SEBARAN PANAS</label>
          <label class="flex items-start gap-2.5 cursor-pointer py-1">
            <input type="checkbox" id="layer-heatmap" onchange="toggleHeatmapLayer()" class="mt-0.5 accent-[#e25b00] rounded">
            <div>
              <div class="flex items-center gap-1.5 font-bold text-white">
                <i data-lucide="flame" class="w-3.5 h-3.5 text-[#e25b00]"></i>
                <span>Heatmap kebakaran</span>
              </div>
              <p class="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                Nyalakan untuk melihat sebaran panas dari satelit, CCTV, dan laporan warga (Simulasi Demo).
              </p>
            </div>
          </label>
        </div>

        <!-- Layer Operasional -->
        <div class="pt-3 border-t border-[#77391a]/70 space-y-1.5">
          <label class="block text-[10px] font-bold tracking-wider text-slate-400 uppercase">OPERASIONAL</label>
          <label class="flex items-center gap-2 cursor-pointer py-1 text-slate-200">
            <input type="checkbox" id="layer-warehouses" checked onchange="toggleOperationalLayers()" class="accent-[#0284c7] rounded">
            <i data-lucide="warehouse" class="w-3.5 h-3.5 text-sky-400"></i>
            <span>Gudang Logistik (\${state.warehouses.length})</span>
          </label>
          <label class="flex items-center gap-2 cursor-pointer py-1 text-slate-200">
            <input type="checkbox" id="layer-responders" checked onchange="toggleOperationalLayers()" class="accent-[#16a34a] rounded">
            <i data-lucide="tent" class="w-3.5 h-3.5 text-emerald-400"></i>
            <span>Posko &amp; Tim SAR</span>
          </label>
        </div>
      </div>
    </aside>

    <!-- FLOATING TOP CENTER BAR: PENCARIAN ALAMAT & TAMPILAN PETA -->
    <div class="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 w-[90vw] max-w-[540px] pointer-events-none">
      <!-- Bar Pencarian Alamat / Lokasi Tujuan -->
      <div class="pointer-events-auto w-full eoc-glass px-3 py-1.5 rounded-2xl flex items-center gap-2 shadow-xl border border-[#d9840b]/60">
        <i data-lucide="search" class="w-4 h-4 text-[#dbcd0f] shrink-0"></i>
        <input
          type="text"
          id="map-address-search-input"
          onkeydown="if(event.key === 'Enter'){ event.preventDefault(); searchMapAddress(); }"
          placeholder="Cari alamat, kota, atau lokasi tujuan (mis: Surabaya, Semeru, Bandung)..."
          class="flex-1 bg-transparent border-none text-xs text-white placeholder-slate-400 focus:outline-none py-1"
        />
        <button
          type="button"
          id="btn-search-address"
          onclick="searchMapAddress()"
          class="px-3 py-1 rounded-xl bg-[#e25b00] hover:bg-[#c24d00] text-white font-bold text-[11px] shrink-0 transition cursor-pointer"
        >
          Cari Lokasi
        </button>
      </div>

      <!-- Bar Tampilan Peta -->
      <div class="pointer-events-auto eoc-glass flex flex-wrap justify-center px-3 py-1.5 rounded-2xl items-center gap-1.5 text-[11px] shadow-xl">
        <span class="flex items-center gap-1 text-[#dbcd0f] font-bold px-1">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#dbcd0f]"></i> Tampilan Peta:
        </span>
        <button onclick="setBasemap('dark')" id="bm-top-dark" class="bm-top-btn px-2.5 py-1 rounded-lg bg-[#e25b00] text-white font-bold transition cursor-pointer">Malam EOC (Dark)</button>
        <button onclick="setBasemap('street')" id="bm-top-street" class="bm-top-btn px-2.5 py-1 rounded-lg bg-[#23150b] hover:bg-[#77391a]/50 text-amber-100 font-semibold transition cursor-pointer">Peta Jalan Terang</button>
        <button onclick="setBasemap('satellite')" id="bm-top-satellite" class="bm-top-btn px-2.5 py-1 rounded-lg bg-[#23150b] hover:bg-[#77391a]/50 text-amber-100 font-semibold transition cursor-pointer">Citra Satelit</button>
        <span class="text-[#77391a] hidden sm:inline">|</span>
        <button onclick="resetMapNusantara()" class="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#23150b] hover:bg-[#77391a]/50 text-[#dbcd0f] font-bold transition cursor-pointer">
          <i data-lucide="maximize-2" class="w-3 h-3"></i> Seluruh Indonesia
        </button>
      </div>
    </div>

    <!-- FLOATING BUTTON TO RESTORE RIGHT SIDEBAR WHEN HIDDEN -->
    <button type="button" id="btn-show-right-panel" onclick="toggleRightSidebar(true)" class="hidden eoc-glass absolute top-3 right-3 z-30 px-3.5 py-2.5 rounded-xl border border-[#dbcd0f]/60 hover:border-[#dbcd0f] text-xs font-extrabold text-[#dbcd0f] flex items-center gap-2 shadow-xl transition cursor-pointer">
      <i data-lucide="panel-right-open" class="w-4 h-4"></i>
      <span>Kejadian Aktif</span>
    </button>

    <!-- RIGHT FLOATING PANEL: KEJADIAN AKTIF -->
    <aside id="right-panel" class="eoc-glass hidden md:flex absolute top-3 right-3 z-30 w-[330px] max-h-[calc(100vh-7.75rem)] rounded-2xl flex-col overflow-hidden transition-all duration-300">
      <div class="px-3.5 py-2.5 border-b border-[#77391a] flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-xs font-extrabold tracking-wider text-white uppercase">KEJADIAN AKTIF</span>
          <span id="active-incident-badge" class="text-[11px] font-bold text-[#dbcd0f]">11 ditampilkan</span>
        </div>
        <button type="button" onclick="toggleRightSidebar(false)" title="Sembunyikan Sidebar" class="p-1.5 rounded-lg bg-[#23150b] hover:bg-[#77391a]/60 border border-[#77391a] text-amber-200/80 hover:text-white transition cursor-pointer">
          <i data-lucide="panel-right-close" class="w-4 h-4 pointer-events-none"></i>
        </button>
      </div>

      <!-- Status Filter Tabs -->
      <div class="px-3 py-2 border-b border-[#77391a]/70 flex items-center gap-1.5 text-[11px]">
        <button onclick="setIncidentStatusFilter('ALL')" data-incfilter="ALL" class="inc-filter-btn px-3 py-1 rounded-lg bg-[#e25b00] text-white font-bold">Semua</button>
        <button onclick="setIncidentStatusFilter('CRITICAL')" data-incfilter="CRITICAL" class="inc-filter-btn px-3 py-1 rounded-lg bg-[#23150b] text-amber-100/80 hover:bg-[#77391a]/40 font-semibold">Kritis</button>
        <button onclick="setIncidentStatusFilter('UNVERIFIED')" data-incfilter="UNVERIFIED" class="inc-filter-btn px-3 py-1 rounded-lg bg-[#23150b] text-amber-100/80 hover:bg-[#77391a]/40 font-semibold">Perlu Verifikasi</button>
      </div>

      <!-- Incident Cards List -->
      <div id="active-incidents-list" class="p-2.5 overflow-y-auto space-y-2.5 flex-1">
        <!-- Populated dynamically via JS -->
      </div>
    </aside>

    <!-- BOTTOM CENTER FLOATING ROUTE & STATUS BAR -->
    <div class="eoc-glass absolute bottom-3 left-1/2 -translate-x-1/2 z-30 px-3.5 py-2 rounded-2xl flex flex-wrap items-center justify-center gap-2 text-[11px] max-w-[95vw] shadow-2xl">
      <button type="button" id="btn-route-primary" onclick="toggleMapRouteLayer('primary')" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#dbcd0f]/60 bg-[#dbcd0f]/15 text-amber-100 font-semibold hover:bg-[#dbcd0f]/25 transition cursor-pointer">
        <span class="w-3.5 h-1 rounded-full bg-[#dbcd0f] inline-block pointer-events-none"></span>
        <span class="pointer-events-none">Rute Utama</span>
      </button>
      <button type="button" id="btn-route-alt" onclick="toggleMapRouteLayer('alt')" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#d9840b]/60 bg-[#d9840b]/15 text-amber-100 font-semibold hover:bg-[#d9840b]/25 transition cursor-pointer">
        <span class="w-3.5 h-1 rounded-full bg-[#d9840b] inline-block pointer-events-none"></span>
        <span class="pointer-events-none">Alternatif</span>
      </button>
      <button type="button" id="btn-route-delayed" onclick="toggleMapRouteLayer('delayed')" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#e25b00]/60 bg-[#e25b00]/15 text-amber-100 font-semibold hover:bg-[#e25b00]/25 transition cursor-pointer">
        <span class="w-3.5 h-1 rounded-full bg-[#e25b00] inline-block pointer-events-none"></span>
        <span class="pointer-events-none">Terlambat / Terhambat</span>
      </button>
      <button type="button" id="btn-clear-map-route" onclick="clearMapRoute()" class="hidden text-[#dbcd0f] hover:underline font-bold px-1.5 py-1 cursor-pointer">Hapus Rute</button>
      <button type="button" id="btn-posko-aid-request" onclick="openModal('modal-aid-request')" class="admin-only-el px-3 py-1.5 rounded-lg bg-[#e25b00] hover:bg-[#c24d00] text-white font-bold transition shadow cursor-pointer">
        + Permintaan Bantuan Posko
      </button>
      <button type="button" id="btn-public-quick-report" onclick="openModal('modal-report')" class="public-only-el hidden px-3 py-1.5 rounded-lg bg-[#e25b00] hover:bg-[#c24d00] text-white font-bold transition shadow cursor-pointer">
        + Laporkan Bencana di Sekitar Anda
      </button>
    </div>
  </main>

  <!-- ==================== VIEW 2: OPTIMASI RUTE & PENGIRIMAN LOGISTIK ==================== -->
  <section id="view-route" class="hidden flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
      <div>
        <h1 class="text-xl font-extrabold text-white flex items-center gap-2">
          <i data-lucide="route" class="w-5 h-5 text-[#dbcd0f]"></i> Optimasi Rute &amp; Pengiriman Logistik Bencana
        </h1>
        <p class="text-xs text-slate-400 mt-1">Hitung rute darat tercepat dari gudang regional menuju lokasi bencana dengan estimasi waktu tiba (ETA) dan pengiriman armada.</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="switchTab('map')" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-1.5">
          <i data-lucide="map" class="w-4 h-4 text-[#dbcd0f]"></i> Kembali ke Peta Darurat
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Form Kalkulator & Pengiriman Rute -->
      <div class="eoc-glass rounded-2xl p-5 space-y-4">
        <h2 class="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          <i data-lucide="navigation" class="w-4 h-4 text-[#e25b00]"></i> Rencanakan Pengiriman Bantuan
        </h2>
        <div class="space-y-3 text-xs">
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Gudang Asal Pengiriman</label>
            <select id="route-origin" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></select>
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Lokasi Bencana / Posko Tujuan</label>
            <select id="route-destination" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></select>
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Armada Kendaraan</label>
            <select id="route-vehicle" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
              <option value="Truk Logistik BNPB (Heavy 6x4)">Truk Logistik BNPB (Heavy 6x4)</option>
              <option value="Mobil Rescue 4x4 Off-Road">Mobil Rescue 4x4 Off-Road</option>
              <option value="Ambulans Gawat Darurat & Medis">Ambulans Gawat Darurat &amp; Medis</option>
              <option value="Helikopter Angkut Logistik SAR">Helikopter Angkut Logistik SAR</option>
            </select>
          </div>
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Muatan Bantuan</label>
            <input type="text" id="route-cargo" value="500 Paket Sembako, Air Bersih & Selimut" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
          </div>
          <button type="button" id="btn-calculate-route" onclick="calculateAndShowRoute()" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#e25b00] to-[#d9840b] hover:opacity-95 text-white font-extrabold text-xs shadow-lg transition cursor-pointer">
            Hitung Rute Tercepat &amp; Kirim Armada
          </button>
          <p class="text-[11px] text-slate-400">Rute utama dan alternatif dihitung dari jaringan jalan OSRM. Data lalu lintas langsung belum tersedia; jalur terhambat di peta adalah skenario simulasi.</p>
          <div id="route-calc-result" class="hidden p-3 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs space-y-1.5"></div>
        </div>
      </div>

      <!-- Tabel Pemantauan Armada & Pengiriman -->
      <div class="lg:col-span-2 eoc-glass rounded-2xl p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-extrabold text-white uppercase tracking-wider">Daftar Pengiriman Logistik Aktif</h2>
          <span id="shipment-count-badge" class="px-2.5 py-1 rounded-lg bg-[#23150b] border border-[#77391a] text-[11px] font-bold text-[#dbcd0f]">2 pengiriman</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="text-[11px] uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th class="py-2.5 px-3">ID &amp; Armada</th>
                <th class="py-2.5 px-3">Asal &rarr; Tujuan</th>
                <th class="py-2.5 px-3">Jarak &amp; ETA</th>
                <th class="py-2.5 px-3">Status</th>
                <th class="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody id="shipments-table-body" class="divide-y divide-slate-800/70"></tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== VIEW KHUSUS PELAPOR & DONATUR: PANDUAN & RIWAYAT SAYA ==================== -->
  <section id="view-publicinfo" class="hidden flex-1 max-w-6xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div class="eoc-glass rounded-2xl p-6 bg-gradient-to-r from-[#23150b] via-[#2b180c] to-[#1a1009] border-[#d9840b]/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="space-y-1.5">
        <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold">
          PORTAL MASYARAKAT, PELAPOR &amp; DONATUR SIAGALOKA
        </span>
        <h1 class="text-xl sm:text-2xl font-extrabold text-white">Panduan Tanggap Darurat &amp; Kontribusi Anda</h1>
        <p class="text-xs text-slate-300 max-w-2xl">
          Pantau status laporan kejadian yang Anda kirimkan ke Pusdalops, riwayat penyaluran bantuan Anda, serta langkah keselamatan saat terjadi bencana.
        </p>
      </div>
      <div class="flex flex-wrap gap-2 shrink-0">
        <button onclick="openModal('modal-report')" class="px-4 py-2.5 rounded-xl bg-[#e25b00] hover:bg-[#c24d00] text-white text-xs font-extrabold shadow">
          + Buat Laporan Darurat
        </button>
        <button onclick="switchTab('donation')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow">
          Salurkan Donasi
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
      <div class="eoc-glass rounded-2xl p-4 space-y-2">
        <div class="w-8 h-8 rounded-lg bg-[#e25b00]/20 text-[#e25b00] flex items-center justify-center font-extrabold">1</div>
        <h3 class="font-extrabold text-white text-sm">Laporkan Kejadian Akurat</h3>
        <p class="text-slate-300 leading-relaxed">Sertakan titik lokasi dan kebutuhan mendesak (perahu karet, medis, sembako). Tim Pusdalops akan memverifikasi laporan Anda dalam hitungan menit.</p>
      </div>
      <div class="eoc-glass rounded-2xl p-4 space-y-2">
        <div class="w-8 h-8 rounded-lg bg-[#dbcd0f]/20 text-[#dbcd0f] flex items-center justify-center font-extrabold">2</div>
        <h3 class="font-extrabold text-white text-sm">Pantau Jalur Evakuasi Aman</h3>
        <p class="text-slate-300 leading-relaxed">Gunakan fitur pencarian alamat di Peta Darurat untuk mengecek titik bahaya aktif dan jalur yang terhambat di sekitar wilayah Anda.</p>
      </div>
      <div class="eoc-glass rounded-2xl p-4 space-y-2">
        <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold">3</div>
        <h3 class="font-extrabold text-white text-sm">Penyaluran Bantuan Langsung</h3>
        <p class="text-slate-300 leading-relaxed">Pilih lokasi penyalur, catat rencana bantuan barang, dan gunakan kode referensi untuk koordinasi.</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="eoc-glass rounded-2xl p-5 space-y-3">
        <h2 class="text-sm font-extrabold text-white uppercase tracking-wider">Status Laporan Kejadian Warga Terbaru</h2>
        <div id="public-user-reports-list" class="space-y-2.5 max-h-72 overflow-y-auto text-xs"></div>
      </div>
      <div class="eoc-glass rounded-2xl p-5 space-y-3">
        <h2 class="text-sm font-extrabold text-white uppercase tracking-wider">Riwayat Penyaluran Anda</h2>
        <div id="public-user-donations-list" class="space-y-2.5 max-h-72 overflow-y-auto text-xs"></div>
      </div>
    </div>
  </section>

  <!-- ==================== VIEW 3: MANAJEMEN STOK & GUDANG ==================== -->
  <section id="view-stock" class="hidden flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
      <div>
        <h1 class="text-xl font-extrabold text-white flex items-center gap-2">
          <i data-lucide="warehouse" class="w-5 h-5 text-emerald-400"></i> Manajemen Stok &amp; Gudang Logistik Bencana
        </h1>
        <p class="text-xs text-slate-400 mt-1">Pemantauan stok barang bantuan secara real-time di gudang regional dengan peringatan otomatis apabila stok menipis.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button onclick="openModal('modal-add-stock')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white flex items-center gap-1.5">
          <i data-lucide="plus" class="w-4 h-4"></i> Tambah Barang Baru
        </button>
        <button onclick="openModal('modal-aid-request')" class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-xs font-bold text-white flex items-center gap-1.5">
          <i data-lucide="package-check" class="w-4 h-4"></i> Simulasi Permintaan Bantuan
        </button>
      </div>
    </div>
    <div id="warehouse-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"></div>
    <div class="eoc-glass rounded-2xl p-5 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 class="text-sm font-bold text-white uppercase tracking-wider">Inventaris Logistik Seluruh Gudang</h2>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <select id="stock-filter-warehouse" onchange="renderStockTable()" class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white"></select>
          <select id="stock-filter-category" onchange="renderStockTable()" class="bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-white">
            <option value="ALL">Semua Kategori</option>
            <option value="Makanan">Makanan</option>
            <option value="Air & Minuman">Air &amp; Minuman</option>
            <option value="Kesehatan">Kesehatan</option>
            <option value="Perlengkapan Pengungsian">Perlengkapan Pengungsian</option>
            <option value="Pakaian">Pakaian</option>
            <option value="Peralatan Darurat">Peralatan Darurat</option>
          </select>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead class="text-[11px] uppercase text-slate-400 border-b border-slate-800">
            <tr>
              <th class="py-2.5 px-3">Kode</th>
              <th class="py-2.5 px-3">Nama Barang</th>
              <th class="py-2.5 px-3">Kategori</th>
              <th class="py-2.5 px-3">Gudang</th>
              <th class="py-2.5 px-3">Stok Tersedia</th>
              <th class="py-2.5 px-3">Status</th>
              <th class="py-2.5 px-3 text-right">Penyesuaian Cepat</th>
            </tr>
          </thead>
          <tbody id="stock-table-body" class="divide-y divide-slate-800/70"></tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- ==================== VIEW 4: LAPORAN & STATISTIK ==================== -->
  <section id="view-reports" class="hidden flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
      <div>
        <h1 class="text-xl font-extrabold text-white flex items-center gap-2">
          <i data-lucide="bar-chart-3" class="w-5 h-5 text-purple-400"></i> Laporan Operasional &amp; Statistik Bencana
        </h1>
        <p class="text-xs text-slate-400 mt-1">Statistik terpadu kejadian darurat, kinerja distribusi logistik, serta ekspor laporan resmi.</p>
      </div>
      <div class="flex gap-2 no-print">
        <button onclick="exportReportCSV()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white flex items-center gap-1.5">
          <i data-lucide="download" class="w-4 h-4 text-cyan-400"></i> Ekspor CSV
        </button>
        <button onclick="window.print()" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5">
          <i data-lucide="printer" class="w-4 h-4"></i> Cetak Laporan
        </button>
      </div>
    </div>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="eoc-glass rounded-2xl p-4">
        <div class="text-xs text-slate-400">Total Kejadian Tercatat</div>
        <div id="kpi-total-incidents" class="text-2xl font-extrabold text-white mt-1">0</div>
        <div id="kpi-verified-incidents" class="text-[11px] text-emerald-400 mt-1">0 terverifikasi resmi</div>
      </div>
      <div class="eoc-glass rounded-2xl p-4">
        <div class="text-xs text-slate-400">Warga Terdampak / Mengungsi</div>
        <div id="kpi-total-victims" class="text-2xl font-extrabold text-amber-400 mt-1">0</div>
        <div class="text-[11px] text-slate-400 mt-1">Estimasi laporan lapangan</div>
      </div>
      <div class="eoc-glass rounded-2xl p-4">
        <div class="text-xs text-slate-400">Total Unit Logistik Tersedia</div>
        <div id="kpi-total-stock" class="text-2xl font-extrabold text-cyan-400 mt-1">0</div>
        <div id="kpi-low-stock" class="text-[11px] text-red-400 mt-1">0 item stok menipis</div>
      </div>
      <div class="eoc-glass rounded-2xl p-4">
        <div class="text-xs text-slate-400">Penyaluran Terverifikasi</div>
        <div id="kpi-total-donation" class="text-xl font-extrabold text-emerald-400 mt-1">0</div>
        <div class="text-[11px] text-slate-400 mt-1">Jumlah penyerahan yang telah diperiksa</div>
      </div>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="eoc-glass rounded-2xl p-5">
        <h3 class="text-sm font-bold text-white mb-3">Distribusi Kejadian Berdasarkan Kategori Bencana</h3>
        <div class="h-64"><canvas id="chart-category"></canvas></div>
      </div>
      <div class="eoc-glass rounded-2xl p-5">
        <h3 class="text-sm font-bold text-white mb-3">Kapasitas Stok Logistik per Gudang Regional</h3>
        <div class="h-64"><canvas id="chart-warehouse"></canvas></div>
      </div>
    </div>
    <div class="eoc-glass rounded-2xl p-5">
      <h3 class="text-sm font-bold text-white mb-3">Log Audit &amp; Riwayat Penyaluran Bantuan Terbaru</h3>
      <div id="audit-log-list" class="space-y-2 text-xs max-h-60 overflow-y-auto"></div>
    </div>
  </section>

  <!-- ==================== VIEW 5: DONASI SIAGALOKA ==================== -->
  <section id="view-donation" class="hidden flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div role="note" class="rounded-2xl border border-amber-500/60 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
      Catatan: SIAGALOKA tidak menerima atau menampung dana secara langsung. Penyaluran dilakukan langsung melalui lokasi posko terdekat atau kontak resmi lembaga penyalur.
    </div>

    <div class="eoc-glass rounded-2xl border-[#d9840b]/50 bg-gradient-to-r from-[#23150b] via-[#2b180c] to-[#1a1009] p-5 sm:p-6 space-y-4">
      <div>
        <span class="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-[11px] font-bold text-amber-300">
          <i data-lucide="package-check" class="h-4 w-4"></i> PENYALURAN BARANG LANGSUNG
        </span>
        <h1 class="mt-3 text-xl sm:text-2xl font-extrabold text-white">Salurkan bantuan langsung ke posko atau lembaga</h1>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">Pilih lokasi, catat rencana penyerahan, lalu simpan kode referensi untuk koordinasi dan verifikasi.</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p class="text-xs text-emerald-200">Penyerahan terverifikasi</p>
          <p id="donation-verified-count" class="mt-1 text-2xl font-extrabold text-white">0</p>
        </div>
        <div class="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <p class="text-xs text-amber-200">Komitmen aktif</p>
          <p id="donation-active-count" class="mt-1 text-2xl font-extrabold text-white">0</p>
        </div>
      </div>
    </div>

    <section class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-5">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h2 class="text-lg font-extrabold text-white">Posko &amp; Lembaga Penyalur</h2>
          <p class="mt-1 text-sm text-slate-400">Daftar contoh untuk demonstrasi. Periksa status dan kontak resmi sebelum mengantar bantuan.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:min-w-[460px]">
          <div>
            <label for="donation-aid-type" class="mb-1.5 block text-xs font-semibold text-slate-300">Jenis bantuan</label>
            <select id="donation-aid-type" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
              <option value="Logistik / Barang">Logistik / Barang</option>
              <option value="Penyaluran Langsung ke Lembaga">Penyaluran Langsung ke Lembaga</option>
            </select>
          </div>
          <div>
            <label for="donation-location-select" class="mb-1.5 block text-xs font-semibold text-slate-300">Lokasi manual (cadangan)</label>
            <select id="donation-location-select" onchange="selectDonationCity(this.value)" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
              <option value="Surabaya">Surabaya</option>
              <option value="Bandung">Bandung</option>
              <option value="Lumajang">Lumajang</option>
              <option value="Jakarta">Jakarta</option>
              <option value="Mamuju">Mamuju</option>
            </select>
          </div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p id="donation-location-status" class="text-xs text-slate-400" aria-live="polite">Menggunakan lokasi pilihan manual.</p>
        <button type="button" onclick="requestDonationLocation()" class="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 hover:border-amber-400 hover:text-amber-200 transition">
          <i data-lucide="locate-fixed" class="h-4 w-4"></i> Gunakan Lokasi Saya
        </button>
      </div>
      <div id="donation-recipient-list" class="grid grid-cols-1 lg:grid-cols-2 gap-4" aria-live="polite"></div>
    </section>

    <section id="donation-pledge-section" class="hidden eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
      <div class="border-b border-slate-800 pb-4">
        <h2 class="text-lg font-extrabold text-white">Form Niat Penyaluran</h2>
        <p id="donation-selected-recipient" class="mt-1 text-sm text-amber-300"></p>
        <p class="mt-1 text-xs text-slate-400">Data kontak digunakan untuk koordinasi penyerahan dan tidak ditampilkan pada riwayat publik.</p>
      </div>
      <form onsubmit="submitDonationForm(event)" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="don-name" class="mb-1.5 block text-xs font-semibold text-slate-300">Nama donatur</label>
            <input id="don-name" type="text" maxlength="80" required placeholder="Nama Anda" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
            <label class="mt-2 inline-flex items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" id="don-anonymous" onchange="toggleAnonymousDonorName()" class="accent-[#e25b00]">
              Kirim sebagai Anonim
            </label>
          </div>
          <div>
            <label for="don-whatsapp" class="mb-1.5 block text-xs font-semibold text-slate-300">Nomor WhatsApp untuk koordinasi</label>
            <input id="don-whatsapp" type="tel" inputmode="tel" maxlength="24" required placeholder="Contoh: 0812 3456 7890" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
          </div>
        </div>
        <div>
          <label for="don-details" class="mb-1.5 block text-xs font-semibold text-slate-300">Rincian bantuan</label>
          <textarea id="don-details" rows="3" maxlength="500" required placeholder="Contoh: 2 dus air mineral, 5 selimut" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white"></textarea>
        </div>
        <div>
          <label for="don-distribution-method" class="mb-1.5 block text-xs font-semibold text-slate-300">Cara penyaluran</label>
          <select id="don-distribution-method" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
            <option value="Antar Langsung ke Posko Terdekat">Antar Langsung ke Posko Terdekat</option>
            <option value="Hubungi Penyalur untuk Koordinasi">Hubungi Penyalur untuk Koordinasi</option>
          </select>
        </div>
        <button id="donation-submit-button" type="submit" class="w-full rounded-xl bg-gradient-to-r from-[#e25b00] to-[#d9840b] px-4 py-3 text-sm font-extrabold text-white shadow-lg hover:opacity-95 transition">Buat Kode Referensi</button>
      </form>
    </section>

    <section id="donation-instructions" class="hidden eoc-glass rounded-2xl border-emerald-500/40 p-5 sm:p-6 space-y-4" aria-live="polite">
      <div>
        <h2 class="text-lg font-extrabold text-white">Instruksi Penyaluran Aman</h2>
        <p class="mt-1 text-sm text-slate-400">Gunakan kode ini saat mengantar barang atau menghubungi penyalur.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-2">
        <input id="donation-reference-code" readonly class="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 font-mono text-lg font-bold tracking-wider text-amber-300">
        <button type="button" onclick="copyDonationReference()" class="rounded-xl border border-amber-500/50 px-4 py-2.5 text-sm font-bold text-amber-200 hover:bg-amber-500/10">Salin Kode</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a id="donation-maps-link" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e25b00] px-4 py-3 text-sm font-bold text-white hover:bg-[#c24d00]">
          <i data-lucide="map" class="h-4 w-4"></i> Buka Rute Google Maps
        </a>
        <a id="donation-whatsapp-link" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-500">
          <i data-lucide="message-circle" class="h-4 w-4"></i> Hubungi Penyalur (WhatsApp)
        </a>
      </div>
      <p id="donation-instruction-note" class="text-xs text-slate-400">Pastikan nama posko dan alamat sesuai. Data contoh bertanda simulasi bukan kontak resmi.</p>
    </section>

    <section class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 class="text-lg font-extrabold text-white">Verifikasi &amp; Riwayat Donasi</h2>
          <p id="donation-live-status" class="mt-1 text-xs text-slate-400" aria-live="polite">Menghubungkan ke riwayat penyaluran...</p>
        </div>
        <div class="w-full sm:max-w-xs">
          <label for="donation-reference-search" class="mb-1 block text-xs font-semibold text-slate-300">Cari dengan Kode Referensi</label>
          <input id="donation-reference-search" type="search" oninput="renderDonationHistory()" placeholder="SGL-2026-XXXX" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white">
        </div>
      </div>
      <div id="donation-admin-panel" class="hidden rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-2">
        <h3 class="text-sm font-bold text-amber-200">Panel Verifikasi Administrator</h3>
        <label class="inline-flex items-center gap-2 text-xs text-slate-300">
          <input id="donation-simulation-toggle" type="checkbox" onchange="toggleDonationSimulationMode()" class="accent-[#e25b00]">
          Mode simulasi petugas untuk demonstrasi
        </label>
        <p class="text-[11px] text-slate-400">Mode ini hanya untuk data contoh. Verifikasi PIN pada aplikasi klien bukan pengganti pemeriksaan server.</p>
      </div>
      <div id="donation-ledger-list" class="grid grid-cols-1 lg:grid-cols-2 gap-3" aria-live="polite"></div>
    </section>
  </section>

  <div id="modal-donation-proof" class="hidden fixed inset-0 z-[130] flex bg-black/75 backdrop-blur-sm items-center justify-center p-4">
    <div class="eoc-glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-4">
      <div class="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h2 class="text-lg font-extrabold text-white">Konfirmasi &amp; Unggah Bukti</h2>
          <p id="donation-proof-reference" class="mt-1 font-mono text-sm text-amber-300"></p>
        </div>
        <button type="button" onclick="closeDonationProofForm()" aria-label="Tutup formulir bukti" class="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">✕</button>
      </div>
      <form onsubmit="submitDonationProof(event)" class="space-y-3">
        <div>
          <label for="donation-proof-file" class="mb-1 block text-xs font-semibold text-slate-300">Foto bukti serah-terima</label>
          <input id="donation-proof-file" type="file" accept="image/*" required class="w-full rounded-xl border border-slate-700 bg-slate-900 p-2 text-xs text-slate-200 file:mr-3 file:rounded-lg file:border-0 file:bg-amber-600 file:px-3 file:py-2 file:font-bold file:text-white">
          <p class="mt-1 text-[11px] text-slate-400">Gambar akan diperkecil di perangkat Anda sebelum dikirim.</p>
        </div>
        <div>
          <label for="donation-proof-note" class="mb-1 block text-xs font-semibold text-slate-300">Catatan singkat</label>
          <textarea id="donation-proof-note" rows="2" maxlength="300" placeholder="Contoh: Diserahkan kepada petugas posko." class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"></textarea>
        </div>
        <div>
          <label for="donation-officer-pin" class="mb-1 block text-xs font-semibold text-slate-300">PIN Petugas Posko (opsional)</label>
          <input id="donation-officer-pin" type="password" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="Kosongkan jika belum diverifikasi petugas" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white">
        </div>
        <button id="donation-proof-submit" type="submit" class="w-full rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-500 transition">Kirim Bukti Penyerahan</button>
      </form>
    </div>
  </div>

  <!-- ==================== VIEW 6: FITUR SISTEM ==================== -->
  <section id="view-datastructures" class="hidden flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 space-y-6">
    <div id="features-menu-view" class="space-y-6">
      <div class="border-b border-slate-800 pb-5">
        <h1 class="text-xl font-extrabold text-white flex items-center gap-2">
          <i data-lucide="shield-check" class="w-5 h-5 text-amber-400"></i> Fitur Sistem SIAGALOKA
        </h1>
        <p class="text-sm text-slate-300 mt-2">Pilih fitur layanan dan pemantauan darurat SIAGALOKA sesuai kebutuhan Anda.</p>
        <p class="text-xs text-amber-300/90 mt-1">Contoh yang Anda tambahkan berlaku selama sesi halaman dan tidak disimpan ke Firestore.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button type="button" onclick="openSystemFeature('activity')" aria-label="Buka Riwayat Aktivitas Terkini" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-purple-500/15 text-purple-300 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></span>
            <span id="feature-badge-activity" class="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-1 text-[11px] font-semibold text-purple-200">0 aktivitas</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Riwayat Aktivitas Terkini</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Pantau aktivitas sistem terbaru; catatan paling baru selalu tampil lebih dahulu.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>

        <button type="button" onclick="openSystemFeature('aid-queue')" aria-label="Buka Antrean Bantuan Darurat" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-300 flex items-center justify-center"><i data-lucide="life-buoy" class="w-5 h-5"></i></span>
            <span id="feature-badge-aid-queue" class="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-200">0 tiket</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Antrean Bantuan Darurat</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Kelola permintaan bantuan secara adil sesuai urutan waktu masuk.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>

        <button type="button" onclick="openSystemFeature('distribution')" aria-label="Buka Alur Distribusi Logistik" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center"><i data-lucide="truck" class="w-5 h-5"></i></span>
            <span id="feature-badge-distribution" class="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">0 tahapan</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Alur Distribusi Logistik</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Lacak tahapan penyaluran bantuan dari posko asal hingga lokasi tujuan.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>

        <button type="button" onclick="openSystemFeature('impact')" aria-label="Buka Pelacakan Wilayah Terdampak" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center"><i data-lucide="map-pin" class="w-5 h-5"></i></span>
            <span id="feature-badge-impact" class="rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-200">0 kejadian</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Pelacakan Wilayah Terdampak</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Telusuri dampak dari area luas hingga wilayah terkecil secara bertahap.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>

        <button type="button" onclick="openSystemFeature('coordination')" aria-label="Buka Hirarki Posko dan Koordinasi" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center"><i data-lucide="network" class="w-5 h-5"></i></span>
            <span id="feature-badge-coordination" class="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">0 wilayah</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Hirarki Posko &amp; Koordinasi</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Lihat pembagian wilayah koordinasi dari pusat hingga daerah.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>

        <button type="button" onclick="openSystemFeature('routes')" aria-label="Buka Jaringan Rute dan Jalur Evakuasi" class="group eoc-glass rounded-2xl p-5 text-left hover:border-amber-400/70 hover:-translate-y-0.5 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400">
          <div class="flex items-start justify-between gap-3">
            <span class="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-300 flex items-center justify-center"><i data-lucide="route" class="w-5 h-5"></i></span>
            <span id="feature-badge-routes" class="rounded-full border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-200">0 titik</span>
          </div>
          <h2 class="mt-4 text-base font-extrabold text-white group-hover:text-amber-200">Jaringan Rute &amp; Jalur Evakuasi</h2>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">Lihat koneksi antar-posko dan cari jalur distribusi atau evakuasi terbaik.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-300">Buka fitur <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4 text-xs text-slate-400">
        <span>Status koneksi: <span id="multiuser-connection-status" class="text-slate-200">Memeriksa koneksi...</span></span>
        <span><span id="multiuser-session-id" class="font-mono text-cyan-300">SES-0000</span> · <span id="multiuser-active-role" class="font-semibold text-emerald-300">Publik</span></span>
      </div>
      <div id="multiuser-log-box" class="hidden" aria-hidden="true"></div>
    </div>

    <section id="feature-detail-activity" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Riwayat Aktivitas Terkini</h2>
            <p class="mt-1 text-sm text-slate-400">Pantau catatan terbaru di bagian atas. Catatan contoh dapat ditambahkan dan dihapus kembali.</p>
          </div>
          <span id="stack-size-badge" class="rounded-full bg-purple-500/10 px-3 py-1.5 text-xs font-semibold text-purple-200">0 aktivitas</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="demoPushStack()" class="rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-500 transition">+ Tambah Catatan</button>
          <button id="stack-pop-demo-button" type="button" onclick="popDemoStack()" disabled class="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-bold text-white hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-40 transition">Hapus Catatan Teratas</button>
        </div>
        <p class="text-xs text-slate-400">Tombol hapus hanya berlaku untuk catatan contoh, bukan perubahan data operasional.</p>
        <div id="stack-visual-list" class="space-y-2 max-h-[60vh] overflow-y-auto text-sm" aria-live="polite"></div>
      </div>
    </section>

    <section id="feature-detail-aid-queue" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Antrean Bantuan Darurat</h2>
            <p class="mt-1 text-sm text-slate-400">Permintaan ditangani sesuai urutan masuk agar layanan berjalan adil.</p>
          </div>
          <span id="queue-size-badge" class="rounded-full bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">0 tiket</span>
        </div>
        <div>
          <label for="queue-input-ticket" class="mb-1.5 block text-sm font-semibold text-slate-300">Rincian permintaan bantuan</label>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="queue-input-ticket" type="text" maxlength="120" onkeydown="if(event.key==='Enter'){event.preventDefault();handleEnqueueTicket()}" placeholder="Contoh: Selimut untuk Posko A" class="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
            <button type="button" onclick="handleEnqueueTicket()" class="rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-cyan-500 transition">Tambahkan Permintaan</button>
            <button id="queue-dequeue-button" type="button" onclick="handleDequeueTicket()" disabled class="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 transition">Layani Permintaan Berikutnya</button>
          </div>
        </div>
        <div id="queue-visual-list" class="space-y-2 max-h-[60vh] overflow-y-auto text-sm" aria-live="polite"></div>
      </div>
    </section>

    <section id="feature-detail-distribution" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Alur Distribusi Logistik</h2>
            <p class="mt-1 text-sm text-slate-400">Susun titik penyaluran secara berurutan dari posko atau gudang asal hingga lokasi tujuan.</p>
          </div>
          <span id="ll-size-badge" class="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-200">0 tahapan</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-end">
          <div>
            <label for="ll-node-name" class="mb-1.5 block text-xs font-semibold text-slate-300">Posko atau gudang asal</label>
            <input id="ll-node-name" type="text" maxlength="80" onkeydown="if(event.key==='Enter'){event.preventDefault();handleLinkedListAdd()}" placeholder="Contoh: Gudang Surabaya" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
          </div>
          <div>
            <label for="ll-node-city" class="mb-1.5 block text-xs font-semibold text-slate-300">Lokasi tujuan</label>
            <input id="ll-node-city" type="text" maxlength="80" onkeydown="if(event.key==='Enter'){event.preventDefault();handleLinkedListAdd()}" placeholder="Contoh: Posko Kali Lamong" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
          </div>
          <button type="button" onclick="handleLinkedListAdd()" class="rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-500 transition">Tambah Tahap</button>
        </div>
        <div>
          <label for="ll-search-input" class="mb-1.5 block text-xs font-semibold text-slate-300">Cari posko, gudang, atau tujuan</label>
          <input id="ll-search-input" type="search" oninput="renderLinkedListPanel()" placeholder="Ketik untuk memfilter alur..." class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
        </div>
        <p id="ll-results-count" class="text-xs text-slate-400"></p>
        <div id="ll-visual-chain" class="space-y-2 max-h-[50vh] overflow-y-auto text-sm" aria-live="polite"></div>
      </div>
    </section>

    <section id="feature-detail-impact" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Pelacakan Wilayah Terdampak</h2>
            <p class="mt-1 text-sm text-slate-400">Telusuri cakupan kejadian dari area luas hingga wilayah terkecil. Jumlah di setiap area mencakup wilayah di bawahnya.</p>
          </div>
          <span id="impact-results-badge" class="rounded-full bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-200">0 kejadian</span>
        </div>
        <div>
          <label for="tree-search-input" class="mb-1.5 block text-sm font-semibold text-slate-300">Cari wilayah terdampak</label>
          <input id="tree-search-input" type="search" placeholder="Contoh: Surabaya" oninput="renderRegionTree()" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
        </div>
        <div id="tree-visual-container" class="max-h-[60vh] space-y-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm" aria-live="polite"></div>
      </div>
    </section>

    <section id="feature-detail-coordination" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 class="text-lg font-extrabold text-white">Hirarki Posko &amp; Koordinasi</h2>
            <p class="mt-1 text-sm text-slate-400">Lihat pembagian wilayah koordinasi dari pusat hingga daerah, lalu tambahkan area di bawah wilayah induk yang sesuai.</p>
          </div>
          <span id="coordination-results-badge" class="rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">0 wilayah</span>
        </div>
        <div>
          <label for="coord-search-input" class="mb-1.5 block text-sm font-semibold text-slate-300">Cari wilayah koordinasi</label>
          <input id="coord-search-input" type="search" placeholder="Contoh: Jawa Timur" oninput="renderRegionTree()" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
        </div>
        <div class="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 space-y-2">
          <p class="text-sm font-bold text-emerald-200">Tambah wilayah koordinasi</p>
          <label for="tree-parent-select" class="block text-xs font-semibold text-slate-300">Wilayah induk</label>
          <select id="tree-parent-select" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white"></select>
          <div class="flex flex-col sm:flex-row gap-2">
            <label for="tree-new-region-name" class="sr-only">Nama wilayah baru</label>
            <input id="tree-new-region-name" type="text" maxlength="80" onkeydown="if(event.key==='Enter'){event.preventDefault();addSubRegionNode()}" placeholder="Nama wilayah baru" class="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white">
            <button type="button" onclick="addSubRegionNode()" class="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 transition">Tambah Wilayah</button>
          </div>
        </div>
        <div id="coord-tree-visual-container" class="max-h-[50vh] space-y-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-sm" aria-live="polite"></div>
      </div>
    </section>

    <section id="feature-detail-routes" class="hidden space-y-5">
      <button type="button" onclick="returnToFeatureMenu()" class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-amber-300 hover:bg-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400">← Kembali ke Menu Fitur</button>
      <div class="eoc-glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="border-b border-slate-800 pb-4">
          <h2 class="text-lg font-extrabold text-white">Jaringan Rute &amp; Jalur Evakuasi</h2>
          <p class="mt-1 text-sm text-slate-400">Pilih titik asal dan tujuan untuk mencari jalur dengan jarak tempuh paling singkat.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="graph-start-node" class="mb-1.5 block text-sm font-semibold text-slate-300">Titik asal</label>
            <select id="graph-start-node" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white"></select>
          </div>
          <div>
            <label for="graph-end-node" class="mb-1.5 block text-sm font-semibold text-slate-300">Titik tujuan</label>
            <select id="graph-end-node" class="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white"></select>
          </div>
        </div>
        <button type="button" onclick="runGraphDijkstraDemo()" class="w-full sm:w-auto rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-500 transition">Cari Rute Terbaik</button>
        <div id="graph-result-panel" class="min-h-16 rounded-xl border border-amber-500/30 bg-slate-900/90 p-4 text-sm text-slate-300" aria-live="polite">
          <p class="text-slate-400">Pilih titik asal dan tujuan, lalu cari rute terbaik.</p>
        </div>
      </div>
    </section>
  </section>

  <!-- ==================== MODALS ==================== -->
  <div id="modal-login" class="hidden fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="eoc-glass rounded-2xl max-w-md w-full p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-base font-extrabold text-white">Autentikasi Sesi Pengguna SIAGALOKA</h3>
        <button onclick="closeModal('modal-login')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div id="logged-in-box" class="hidden p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 space-y-2 text-xs">
        <div class="flex items-center gap-2.5">
          <img id="session-user-avatar" src="" alt="Avatar" class="hidden w-9 h-9 rounded-full border border-[#dbcd0f]">
          <div>
            <div class="text-emerald-300 font-bold">Sesi Terautentikasi Aktif</div>
            <div id="session-user-info" class="text-white font-semibold"></div>
            <div id="session-user-email" class="text-[11px] text-slate-400"></div>
          </div>
        </div>
        <div id="session-role-desc" class="text-slate-300"></div>
        <button onclick="logoutOperator()" class="mt-2 w-full py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold">Keluar (Logout) &amp; Kembali ke Login</button>
      </div>
      <form id="login-form" onsubmit="handleLogin(event)" class="space-y-3 text-xs">
        <button type="button" onclick="signInWithGoogleFirebase()" class="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs flex items-center justify-center gap-2 shadow transition">
          <svg class="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
          </svg>
          <span>Masuk dengan Akun Google</span>
        </button>
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1">Username / Email Pengguna</label>
          <input type="text" id="login-username" required placeholder="admin@siagaloka.id" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white">
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-1">Kata Sandi</label>
          <div class="relative">
            <input type="password" id="login-password" required placeholder="••••••••" class="w-full bg-slate-900 border border-slate-700 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white">
            <button type="button" onclick="togglePasswordVisibility('login-password', 'modal-eye-open', 'modal-eye-closed')" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white p-1">
              <svg id="modal-eye-open" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg id="modal-eye-closed" class="w-4 h-4 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
            </button>
          </div>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs">Masuk ke Sistem SIAGALOKA</button>
      </form>
    </div>
  </div>

  <!-- MODAL LAPOR KEJADIAN -->
  <div id="modal-report" class="hidden fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="eoc-glass rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-base font-extrabold text-white">Lapor Kejadian Darurat / Bencana</h3>
        <button onclick="closeModal('modal-report')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="submitIncidentReport(event)" class="space-y-3 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Nama Pelapor *</label>
            <input type="text" id="rep-reporter" required placeholder="Nama lengkap Anda" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Jenis Bahaya *</label>
            <select id="rep-category" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
              <option value="Kebakaran / Karhutla">Kebakaran / Karhutla</option>
              <option value="Banjir">Banjir</option>
              <option value="Gempa">Gempa Bumi</option>
              <option value="Longsor">Tanah Longsor</option>
              <option value="Kecelakaan">Kecelakaan Lalu Lintas</option>
              <option value="Gunung api">Gunung api</option>
              <option value="Kriminal">Kriminal</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block font-semibold text-slate-300 mb-1">Judul Kejadian *</label>
          <input type="text" id="rep-title" required placeholder="Contoh: Banjir luapan sungai merendam pemukiman" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Titik Lokasi *</label>
            <input type="text" id="rep-location" required placeholder="Jl. Raya / Desa" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Kabupaten / Kota *</label>
            <input type="text" id="rep-city" required placeholder="Surabaya, Jawa Timur" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
          </div>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Keparahan</label>
            <select id="rep-severity" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
              <option value="KRITIS">KRITIS</option>
              <option value="TINGGI">TINGGI</option>
              <option value="SEDANG">SEDANG</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Latitude</label>
            <input type="number" step="any" id="rep-lat" placeholder="-7.2575" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono">
          </div>
          <div>
            <label class="block font-semibold text-slate-300 mb-1">Longitude</label>
            <input type="number" step="any" id="rep-lng" placeholder="112.7521" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono">
          </div>
        </div>
        <div>
          <label class="block font-semibold text-slate-300 mb-1">Deskripsi &amp; Kebutuhan *</label>
          <textarea id="rep-desc" rows="2" required class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></textarea>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" onclick="closeModal('modal-report')" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">Batal</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold">Kirim Laporan Darurat</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL 112 DARURAT -->
  <div id="modal-112" class="hidden fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="eoc-glass border-red-500/60 rounded-2xl max-w-md w-full p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-base font-extrabold text-white">LAYANAN DARURAT TERPADU 112</h3>
        <button onclick="closeModal('modal-112')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="space-y-2.5 text-xs">
        <a href="tel:112" class="flex items-center justify-between p-3.5 rounded-xl bg-red-600/20 border border-red-500/60">
          <div><div class="font-extrabold text-white text-sm">Panggilan Darurat Nasional</div><div class="text-slate-300">Pusat Kendali Darurat</div></div>
          <span class="font-mono text-lg font-extrabold text-red-400">112</span>
        </a>
        <a href="tel:115" class="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div><div class="font-bold text-white">BASARNAS</div><div class="text-slate-400">Pencarian &amp; Pertolongan</div></div>
          <span class="font-mono text-base font-bold text-orange-400">115</span>
        </a>
        <a href="tel:117" class="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div><div class="font-bold text-white">BNPB</div><div class="text-slate-400">Pusdalops Nasional</div></div>
          <span class="font-mono text-base font-bold text-cyan-400">117</span>
        </a>
      </div>
    </div>
  </div>

  <!-- MODAL DETAIL KEJADIAN -->
  <div id="modal-incident-detail" class="hidden fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div id="incident-detail-content" class="eoc-glass rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4"></div>
  </div>

  <!-- MODAL TAMBAH BARANG -->
  <div id="modal-add-stock" class="hidden fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="eoc-glass rounded-2xl max-w-md w-full p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-base font-extrabold text-white">Tambah Logistik Baru ke Gudang</h3>
        <button onclick="closeModal('modal-add-stock')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="handleAddStockItem(event)" class="space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-slate-300 mb-1">Kode Barang</label><input type="text" id="new-item-code" required placeholder="LOG-099" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"></div>
          <div><label class="block text-slate-300 mb-1">Kategori</label><select id="new-item-cat" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"><option value="Makanan">Makanan</option><option value="Kesehatan">Kesehatan</option><option value="Perlengkapan Pengungsian">Perlengkapan Pengungsian</option></select></div>
        </div>
        <div><label class="block text-slate-300 mb-1">Nama Barang</label><input type="text" id="new-item-name" required class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></div>
        <div><label class="block text-slate-300 mb-1">Gudang</label><select id="new-item-wh" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></select></div>
        <div class="grid grid-cols-3 gap-3">
          <div><label class="block text-slate-300 mb-1">Stok</label><input type="number" id="new-item-qty" required value="200" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></div>
          <div><label class="block text-slate-300 mb-1">Min.</label><input type="number" id="new-item-min" required value="50" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></div>
          <div><label class="block text-slate-300 mb-1">Satuan</label><input type="text" id="new-item-unit" required value="Paket" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" onclick="closeModal('modal-add-stock')" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">Batal</button>
          <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold">Simpan</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL PERMINTAAN BANTUAN POSKO -->
  <div id="modal-aid-request" class="hidden fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="eoc-glass rounded-2xl max-w-lg w-full p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 class="text-base font-extrabold text-white">Permintaan Bantuan Logistik Posko</h3>
        <button onclick="closeModal('modal-aid-request')" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form onsubmit="processAidRequest(event)" class="space-y-3 text-xs">
        <div><label class="block text-slate-300 mb-1">Posko Tujuan</label><select id="req-incident" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></select></div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block text-slate-300 mb-1">Jenis Barang</label><select id="req-item-name" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></select></div>
          <div><label class="block text-slate-300 mb-1">Jumlah</label><input type="number" id="req-qty" required value="300" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"></div>
        </div>
        <div id="aid-request-feedback" class="hidden p-3 rounded-xl text-xs"></div>
        <div class="flex justify-end gap-2">
          <button type="button" onclick="closeModal('modal-aid-request')" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">Tutup</button>
          <button type="submit" class="px-4 py-2 rounded-xl bg-amber-600 text-white font-bold">Cek Stok &amp; Alokasi</button>
        </div>
      </form>
    </div>
  </div>

`);
