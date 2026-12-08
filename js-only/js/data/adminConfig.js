/* Daftar email Administrator (login Google).
   HARUS SAMA dengan daftar email di Firestore Rules (fungsi isAdmin). */
const ADMIN_EMAILS = [
  // 'emailadminmu@gmail.com'
];
function isAdminEmail(email) {
  const e = (email || '').toLowerCase();
  return ADMIN_EMAILS.some(a => a.toLowerCase() === e);
}
