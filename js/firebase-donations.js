import { firebaseApp } from './firebase-auth.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

let auth = null;
let db = null;
let unsubscribeDonations = null;
const donationsCollectionName = 'donations';
const allowedUpdateFields = new Set([
  'proofImage',
  'handoverNote',
  'status',
  'verificationMode',
  'proofSubmittedAt',
  'verifiedBy',
  'verifiedAt'
]);

function publishDonationStatus(message) {
  window.donationFirestoreStatus = message;
  if (typeof renderDonationHistoryStatus === 'function') renderDonationHistoryStatus();
}

function isConfiguredAdministrator(user) {
  return Boolean(user && typeof isAdminEmail === 'function' && isAdminEmail(user.email || ''));
}

function sortNewestFirst(a, b) {
  const timestamp = value => {
    if (!value) return 0;
    if (typeof value.toMillis === 'function') return value.toMillis();
    if (typeof value.toDate === 'function') return value.toDate().getTime();
    const parsed = new Date(value).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  };
  return timestamp(b.createdAt) - timestamp(a.createdAt);
}

function showDonationSnapshotError(error) {
  console.error('[Firestore Donations] Gagal memuat riwayat.', error);
  publishDonationStatus(`Riwayat Firestore tidak dapat dimuat (${error.code || 'kesalahan koneksi'}).`);
  if (typeof showToast === 'function') {
    const hint = error.code === 'permission-denied' ? ' Periksa aturan akses Firestore.' : '';
    showToast(`Riwayat penyaluran gagal dimuat.${hint}`, 'info');
  }
}

if (!firebaseApp) {
  publishDonationStatus('Firestore belum siap. Periksa konfigurasi Firebase.');
} else {
  auth = getAuth(firebaseApp);
  db = getFirestore(firebaseApp);
  publishDonationStatus('Masuk dengan Akun Google untuk memantau riwayat secara real-time.');
  onAuthStateChanged(auth, user => {
    if (unsubscribeDonations) {
      unsubscribeDonations();
      unsubscribeDonations = null;
    }

    state.donations = [];
    if (!user) {
      publishDonationStatus('Masuk dengan Akun Google untuk memantau riwayat secara real-time.');
      if (typeof refreshAllUI === 'function') refreshAllUI();
      return;
    }

    const donationsRef = collection(db, donationsCollectionName);
    const donationsQuery = isConfiguredAdministrator(user)
      ? query(donationsRef, orderBy('createdAt', 'desc'))
      : query(donationsRef, where('uid', '==', user.uid));
    publishDonationStatus('Menghubungkan ke riwayat penyaluran...');
    unsubscribeDonations = onSnapshot(
      donationsQuery,
      snapshot => {
        state.donations = snapshot.docs
          .map(document => ({ id: document.id, ...document.data() }))
          .filter(pledge => pledge.recordType === 'goods-pledge')
          .sort(sortNewestFirst);
        publishDonationStatus('Riwayat penyaluran tersambung dan diperbarui secara real-time.');
        if (typeof refreshAllUI === 'function') refreshAllUI();
      },
      showDonationSnapshotError
    );
  }, error => {
    showDonationSnapshotError(error);
  });
}

window.donationFirestore = {
  async addPledge(pledge) {
    if (!db) throw new Error('Firestore belum siap.');
    if (!pledge || pledge.recordType !== 'goods-pledge' || !pledge.referenceCode) {
      throw new Error('Data niat penyaluran tidak valid.');
    }
    const firebaseUser = auth && auth.currentUser;
    if (firebaseUser && pledge.uid !== firebaseUser.uid) {
      throw new Error('Identitas pengguna tidak cocok dengan sesi Google aktif.');
    }
    if (!firebaseUser && pledge.uid !== 'guest') {
      throw new Error('Sesi Google tidak tersedia untuk identitas pengguna ini.');
    }

    if (firebaseUser) {
      const ownerQuery = query(
        collection(db, donationsCollectionName),
        where('uid', '==', firebaseUser.uid)
      );
      const ownedPledges = await getDocs(ownerQuery);
      if (ownedPledges.docs.some(document => document.data().referenceCode === pledge.referenceCode)) {
        throw new Error('Kode referensi sudah digunakan. Silakan buat kode baru.');
      }
    }
    return addDoc(collection(db, donationsCollectionName), {
      ...pledge,
      createdAt: serverTimestamp()
    });
  },

  async updatePledge(documentId, updates) {
    if (!db || !auth || !auth.currentUser) {
      throw new Error('Masuk dengan Akun Google untuk mengirim bukti atau memverifikasi penyaluran.');
    }
    if (!documentId || !updates || typeof updates !== 'object') {
      throw new Error('Perubahan data penyaluran tidak valid.');
    }
    const invalidFields = Object.keys(updates).filter(key => !allowedUpdateFields.has(key));
    if (invalidFields.length > 0) {
      throw new Error(`Kolom perubahan tidak diizinkan: ${invalidFields.join(', ')}`);
    }

    const currentUid = state.currentUser && state.currentUser.uid;
    const firebaseUser = auth.currentUser;
    const isAdmin = isConfiguredAdministrator(firebaseUser);
    if (!isAdmin && (!currentUid || firebaseUser.uid !== currentUid)) {
      throw new Error('Akun Google aktif tidak memiliki akses ke riwayat ini.');
    }
    return updateDoc(doc(db, donationsCollectionName, documentId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
  }
};
