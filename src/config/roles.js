export const ROLES = {
  ADMIN: "admin",
  REVIEWER: "reviewer",
  DOSEN: "dosen",
  MAHASISWA: "mahasiswa",
};

export const ROLE_LIST = [
  ROLES.ADMIN,
  ROLES.REVIEWER,
  ROLES.DOSEN,
  ROLES.MAHASISWA,
];

export const ROLE_LABELS = {
  [ROLES.ADMIN]: "Admin LPPM",
  [ROLES.REVIEWER]: "Reviewer",
  [ROLES.DOSEN]: "Dosen",
  [ROLES.MAHASISWA]: "Mahasiswa",
};

export function isValidRole(role) {
  return ROLE_LIST.includes(role);
}

export function getRoleLabel(role) {
  return ROLE_LABELS[role] || "Pengguna";
}

export function getRoleDashboardPath(role) {
  if (!isValidRole(role)) return "/login";
  return `/${role}/dashboard`;
}
