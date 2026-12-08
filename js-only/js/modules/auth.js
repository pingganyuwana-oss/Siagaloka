/* Modul Autentikasi & peran (admin/publik) */

    // ==================== AUTHENTICATION & UTILITIES ====================
    const DEMO_ACCOUNTS = {
      'admin@siagaloka.id': { name: 'Koordinator Pusdalops', role: 'Administrator', desc: 'Akses penuh kendali operasi.' },
      'warga@siagaloka.id': { name: 'Relawan & Masyarakat', role: 'Pelapor & Donatur', desc: 'Akses pelaporan & donasi.' }
    };

    function togglePasswordVisibility(inputId, openId, closedId) {
      const inp = document.getElementById(inputId), op = document.getElementById(openId), cl = document.getElementById(closedId);
      if (!inp) return;
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      if (op && cl) { op.classList.toggle('hidden', isPass); cl.classList.toggle('hidden', !isPass); }
    }
    function quickEnterRole(email) {
      const acct = DEMO_ACCOUNTS[email];
      state.donations = [];
      state.currentUser = { email, ...acct };
      saveState(); enterApplicationFromGate(); refreshAllUI();
      showToast(`Selamat datang, ${acct.name}.`, 'success');
    }
    function handleGateFormLogin(e) {
      e.preventDefault();
      const k = document.getElementById('gate-username').value.trim().toLowerCase();
      const acct = DEMO_ACCOUNTS[k] || { name: k.split('@')[0] || 'Operator', role: k.includes('admin') ? 'Administrator' : 'Pelapor & Donatur', desc: 'Sesi aktif.' };
      state.donations = [];
      state.currentUser = { email: k, ...acct };
      saveState(); enterApplicationFromGate(); refreshAllUI();
    }
    function handleLogin(e) {
      e.preventDefault();
      const k = document.getElementById('login-username').value.trim().toLowerCase();
      const acct = DEMO_ACCOUNTS[k] || { name: k.split('@')[0] || 'Operator', role: 'Administrator', desc: 'Sesi aktif.' };
      state.donations = [];
      state.currentUser = { email: k, ...acct };
      saveState(); enterApplicationFromGate(); refreshAllUI(); closeModal('modal-login');
    }
    function enterApplicationFromGate() {
      const g = document.getElementById('auth-gate-screen');
      if (g) g.classList.add('hidden');
      setTimeout(() => { if (map) map.invalidateSize(true); }, 120);
    }
    function returnToLoginGate() {
      const g = document.getElementById('auth-gate-screen');
      if (g) g.classList.remove('hidden');
    }
    function logoutOperator() {
      state.currentUser = null;
      state.donations = [];
      if (typeof window.firebaseSignOut === 'function') window.firebaseSignOut();
      saveState(); refreshAllUI(); closeModal('modal-login'); returnToLoginGate();
    }
    function isCurrentUserAdmin() {
      return !!(state.currentUser && state.currentUser.role === 'Administrator');
    }
    function applyRoleBasedInterface() {
      const isAdmin = isCurrentUserAdmin();
      const roleBadge = document.getElementById('role-mode-badge');
      const publicDonateBtn = document.getElementById('header-public-donate-btn');

      document.querySelectorAll('.admin-only-nav, .admin-only-el').forEach(el => {
        el.classList.toggle('hidden', !isAdmin);
      });
      document.querySelectorAll('.public-only-nav, .public-only-el').forEach(el => {
        el.classList.toggle('hidden', isAdmin);
      });

      if (publicDonateBtn) publicDonateBtn.classList.toggle('hidden', isAdmin);

      if (roleBadge) {
        if (isAdmin) {
          roleBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#e25b00]"></span><span>MODE KENDALI ADMIN</span>`;
          roleBadge.className = 'hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#23150b] border border-[#e25b00]/70 text-[10px] font-extrabold text-[#dbcd0f] tracking-wider uppercase shrink-0';
        } else {
          roleBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span><span>PORTAL PELAPOR &amp; DONATUR</span>`;
          roleBadge.className = 'hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#23150b] border border-emerald-500/60 text-[10px] font-extrabold text-emerald-300 tracking-wider uppercase shrink-0';
        }
      }

      // Jaga agar perpindahan peran tidak meninggalkan pengguna pada tab yang tidak boleh diakses.
      if (!isAdmin) {
        const adminViews = ['route', 'stock', 'reports', 'datastructures'];
        const activeAdminView = adminViews.find(v => {
          const el = document.getElementById('view-' + v);
          return el && !el.classList.contains('hidden');
        });
        if (activeAdminView) switchTab('map');
      }
    }
    function updateAuthUI() {
      const label = document.getElementById('auth-label'), avatar = document.getElementById('auth-avatar'), icon = document.getElementById('auth-icon');
      const form = document.getElementById('login-form'), box = document.getElementById('logged-in-box');
      if (!label) return;
      if (state.currentUser) {
        label.textContent = state.currentUser.name;
        if (state.currentUser.photoURL) {
          avatar.src = state.currentUser.photoURL; avatar.classList.remove('hidden'); icon.classList.add('hidden');
        } else {
          avatar.classList.add('hidden'); icon.classList.remove('hidden');
        }
        form.classList.add('hidden'); box.classList.remove('hidden');
        document.getElementById('session-user-info').textContent = `${state.currentUser.name} (${state.currentUser.role})`;
        document.getElementById('session-user-email').textContent = state.currentUser.email || '';
        const roleDescEl = document.getElementById('session-role-desc');
        if (roleDescEl) roleDescEl.textContent = state.currentUser.desc || '';
      } else {
        label.textContent = 'Login operator';
        avatar.classList.add('hidden'); icon.classList.remove('hidden');
        form.classList.remove('hidden'); box.classList.add('hidden');
      }
      applyRoleBasedInterface();
    }
