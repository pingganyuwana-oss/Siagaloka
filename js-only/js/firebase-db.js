/* Sinkronisasi multi-user lewat Firebase Firestore (ES module).
   Koleksi: incidents, stock, shipments, auditLogs.
   Dijalankan otomatis setelah pengguna login Google. */
import { getApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const KEYS = ['incidents', 'stock', 'shipments', 'auditLogs'];

const canon = (v) => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : (v && typeof v === 'object') ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  : JSON.stringify(v);

const hashText = (s) => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) | 0; return 'L' + (h >>> 0).toString(36); };

class FirestoreSync {
  constructor() {
    this.db = getFirestore(getApp());
    this.unsubs = [];
    this.cache = {};   // key -> { docId: canonicalJSON }
    this.ready = {};   // key -> sudah menerima snapshot pertama
    this.ts = {};      // docId audit log -> _ts
    this.active = false;
    this.announced = false;
    this.error = null;
  }

  start() {
    if (this.active) return;
    this.active = true; this.announced = false;
    this.error = null;
    KEYS.forEach(key => {
      this.cache[key] = {};
      const unsub = onSnapshot(collection(this.db, key),
        (snap) => this.onSnapshot(key, snap),
        (err) => this.onError(err));
      this.unsubs.push(unsub);
    });
  }

  stop() {
    this.unsubs.forEach(u => u());
    this.unsubs = []; this.cache = {}; this.ready = {}; this.active = false;
  }

  getConnectionStatus() {
    if (!this.active) return 'Login dengan Google untuk mengaktifkan sinkronisasi Firestore multi-user.';
    if (this.error) return 'Koneksi Firestore bermasalah. Periksa konfigurasi dan izin akses.';
    return KEYS.every(key => this.ready[key])
      ? 'Firestore tersambung; data disinkronkan antar pengguna.'
      : 'Menghubungkan ke Firestore...';
  }

  onError(err) {
    this.error = err;
    console.error('[Firestore]', err);
    const hint = err.code === 'permission-denied' ? ' (periksa Firestore Rules & daftar email admin)' : '';
    if (typeof showToast === 'function') showToast('Firestore: ' + err.code + hint, 'info');
    if (typeof renderAllDataStructuresUI === 'function') renderAllDataStructuresUI();
  }

  onSnapshot(key, snap) {
    const rows = snap.docs.map(d => ({ id: d.id, data: d.data() }));
    if (!this.ready[key]) {
      this.ready[key] = true;
      if (rows.length === 0) {
        this.push();
        if (typeof renderAllDataStructuresUI === 'function') renderAllDataStructuresUI();
        return;
      } // koleksi kosong -> isi dengan data awal
    }
    rows.sort((a, b) => (b.data._ts || 0) - (a.data._ts || 0));
    this.cache[key] = {};
    rows.forEach(r => { this.cache[key][r.id] = canon(r.data); });
    if (key === 'auditLogs') {
      rows.forEach(r => { this.ts[r.id] = r.data._ts; });
      state.auditLogs = rows
        .map(r => r.data.text)
        .filter(text => !/DON-\d+|Rp\s*[\d.]+/i.test(text || ''));
    } else {
      state[key] = rows.map(r => r.data);
    }
    if (!this.announced && KEYS.every(k => this.ready[k])) {
      this.announced = true;
      if (typeof showToast === 'function') showToast('Tersambung ke database Firestore (multi-user aktif).', 'success');
    }
    if (typeof refreshAllUI === 'function') refreshAllUI();
  }

  // Kirim item baru/berubah ke Firestore (dipanggil dari saveState)
  push() {
    if (!this.active) return;
    const now = Date.now();
    KEYS.forEach(key => {
      if (!this.ready[key]) return;
      const isLog = key === 'auditLogs';
      (state[key] || []).forEach((item, i) => {
        let id, data;
        if (isLog) {
          id = hashText(item);
          if (this.ts[id] === undefined) this.ts[id] = now - i;
          data = { text: item, _ts: this.ts[id] };
        } else {
          if (item._ts === undefined) item._ts = now - i;
          id = item.id;
          data = JSON.parse(JSON.stringify(item));
        }
        const c = canon(data);
        if (this.cache[key][id] === c) return;
        this.cache[key][id] = c;
        setDoc(doc(this.db, key, id), data).catch(err => {
          delete this.cache[key][id];
          this.onError(err);
        });
      });
    });
  }
}

const sync = new FirestoreSync();
window.firestoreSync = sync;
onAuthStateChanged(getAuth(getApp()), (user) => {
  if (user) sync.start();
  else sync.stop();
  if (typeof renderAllDataStructuresUI === 'function') renderAllDataStructuresUI();
});
