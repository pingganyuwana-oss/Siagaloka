/* Daftar email Administrator */
const ADMIN_EMAILS = [
  'admin@siagaloka.id'
];

function isAdminEmail(email) {
  const e = (email || '').toLowerCase();
  return ADMIN_EMAILS.some(a => a.toLowerCase() === e);
}