/* Login Google & Email via Firebase (ES module) */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAkZm2j7xv7t9HaDRQFD7vOOmA1K7UAz1s",
  authDomain: "siagaloka-app.firebaseapp.com",
  projectId: "siagaloka-app",
  storageBucket: "siagaloka-app.firebasestorage.app",
  messagingSenderId: "963730867414",
  appId: "1:963730867414:web:64e077bd0cd00543c57577"
};

let firebaseAuth = null;
let googleProvider = null;
export let firebaseApp = null;

function showGateError(msg) {
  const errEl = document.getElementById('gate-error-msg');
  if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
  if (typeof showToast === 'function') showToast(msg, 'info');
}

try {
  firebaseApp = initializeApp(firebaseConfig);
  firebaseAuth = getAuth(firebaseApp);
  googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });

  getRedirectResult(firebaseAuth).catch((err) => {
    if (err && err.code) showGateError('Autentikasi Google (' + err.code + '): ' + err.message);
  });

  onAuthStateChanged(firebaseAuth, (user) => {
    if (user) {
      const email = user.email || '';
      const admin = isAdminEmail(email);
      state.currentUser = {
        uid: user.uid,
        name: user.displayName || (admin ? 'Koordinator Pusdalops' : email.split('@')[0] || 'Pengguna'),
        email,
        photoURL: user.photoURL || '',
        role: admin ? 'Administrator' : 'Pelapor & Donatur',
        desc: admin ? 'Akses penuh kendali operasi.' : 'Terautentikasi via Firebase.'
      };
      saveState(); enterApplicationFromGate(); refreshAllUI();
    }
  });
} catch (err) {
  console.error('[Firebase Auth] Inisialisasi Firebase gagal.', err);
  showGateError('Firebase tidak dapat diinisialisasi. Periksa konfigurasi aplikasi.');
}

window.signInWithGoogleFirebase = async function () {
  const btnText = document.getElementById('google-btn-text');
  const errEl = document.getElementById('gate-error-msg');
  if (errEl) errEl.classList.add('hidden');

  if (window.location.protocol === 'file:') {
    showGateError('Browser memblokir Login Google pada file:///. Buka melalui http://localhost:5500 (Live Server).');
    return;
  }

  if (btnText) btnText.textContent = 'Membuka jendela Akun Google...';
  try {
    const result = await signInWithPopup(firebaseAuth, googleProvider);
    const user = result.user;
    const email = user.email || '';
    const admin = isAdminEmail(email);
    state.currentUser = {
      uid: user.uid,
      name: user.displayName || (admin ? 'Koordinator Pusdalops' : email.split('@')[0] || 'Pengguna Google'),
      email,
      photoURL: user.photoURL || '',
      role: admin ? 'Administrator' : 'Pelapor & Donatur',
      desc: admin ? 'Akses penuh kendali operasi.' : 'Terautentikasi via Akun Google.'
    };
    saveState(); enterApplicationFromGate(); refreshAllUI(); closeModal('modal-login');
    showToast(`Selamat datang, ${state.currentUser.name}!`, 'success');
  } catch (error) {
    if (error.code === 'auth/popup-blocked') {
      await signInWithRedirect(firebaseAuth, googleProvider);
      return;
    }
    if (error.code === 'auth/unauthorized-domain') {
      showGateError(`Domain "${window.location.hostname}" belum diizinkan. Ubah URL browser menjadi localhost:5500.`);
    } else if (error.code !== 'auth/popup-closed-by-user') {
      showGateError(`Login Google gagal (${error.code}): ${error.message}`);
    }
  } finally {
    if (btnText) btnText.textContent = 'Masuk dengan Akun Google';
  }
};

// Fungsi baru untuk Login Email & Password resmi ke Firebase
window.signInWithEmailFirebase = async function (email, password) {
  const errEl = document.getElementById('gate-error-msg');
  if (errEl) errEl.classList.add('hidden');

  try {
    const result = await signInWithEmailAndPassword(firebaseAuth, email, password);
    const user = result.user;
    const userEmail = user.email || email;
    const admin = isAdminEmail(userEmail);

    state.donations = [];
    state.currentUser = {
      uid: user.uid,
      name: admin ? 'Koordinator Pusdalops' : (userEmail.split('@')[0] || 'Operator'),
      email: userEmail,
      photoURL: '',
      role: admin ? 'Administrator' : 'Pelapor & Donatur',
      desc: admin ? 'Akses penuh kendali operasi.' : 'Sesi aktif.'
    };
    saveState(); enterApplicationFromGate(); refreshAllUI(); closeModal('modal-login');
    showToast(`Selamat datang, ${state.currentUser.name}!`, 'success');
  } catch (error) {
    if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      showGateError('Email atau kata sandi salah.');
    } else {
      showGateError(`Login gagal (${error.code}): ${error.message}`);
    }
  }
};

window.firebaseSignOut = async function () {
  if (firebaseAuth) { try { await signOut(firebaseAuth); } catch (e) {} }
};