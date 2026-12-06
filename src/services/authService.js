import { ROLES } from "../config/roles";
import { STORAGE_KEYS } from "../config/constants";

const DEFAULT_ACCOUNTS = [
  {
    user_id: "usr-dosen-01",
    role: ROLES.DOSEN,
    nama: "Fitrah Satrya Fajar Kusumah, M.Kom.",
    email: "fitrah.kusumah@gmail.com",
    password: "uika2026",
    identifierLabel: "NIDN",
    identifier: "0412058901",
    unit: "Prodi Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    status_aktif: true,
  },
  {
    user_id: "usr-mhs-01",
    role: ROLES.MAHASISWA,
    nama: "Zahra Aulia",
    email: "zahra.aulia@gmail.com",
    password: "uika2026",
    identifierLabel: "NPM",
    identifier: "211106041234",
    unit: "Prodi Teknik Informatika",
    fakultas: "Fakultas Teknik dan Sains",
    status_aktif: true,
  },
  {
    user_id: "usr-rev-01",
    role: ROLES.REVIEWER,
    nama: "Dr. H. Ahmad Fauzi, M.Si.",
    email: "ahmad.fauzi@gmail.com",
    password: "uika2026",
    identifierLabel: "NIDN",
    identifier: "0408037802",
    unit: "Komite Penilai LPPM",
    fakultas: "Lembaga Penelitian dan Pengabdian kepada Masyarakat",
    status_aktif: true,
  },
  {
    user_id: "usr-adm-01",
    role: ROLES.ADMIN,
    nama: "Staf Sekretariat LPPM UIKA",
    email: "admin.lppm@gmail.com",
    password: "uika2026",
    identifierLabel: "NIP",
    identifier: "199004152018011001",
    unit: "Unit LPPM UIKA Bogor",
    fakultas: "Lembaga Penelitian dan Pengabdian kepada Masyarakat",
    status_aktif: true,
  },
];

const LEGACY_EMAIL_MAP = {
  "fitrah.kusumah@uika-bogor.ac.id": "fitrah.kusumah@gmail.com",
  "zahra.aulia@student.uika-bogor.ac.id": "zahra.aulia@gmail.com",
  "ahmad.fauzi@uika-bogor.ac.id": "ahmad.fauzi@gmail.com",
  "admin.lppm@uika-bogor.ac.id": "admin.lppm@gmail.com",
};

function normalizeToGmail(email) {
  const lower = String(email || "").trim().toLowerCase();
  if (!lower) return lower;
  if (LEGACY_EMAIL_MAP[lower]) return LEGACY_EMAIL_MAP[lower];
  if (lower.endsWith("@student.uika-bogor.ac.id")) {
    return lower.replace(/@student\.uika-bogor\.ac\.id$/, "@gmail.com");
  }
  if (lower.endsWith("@uika-bogor.ac.id")) {
    return lower.replace(/@uika-bogor\.ac\.id$/, "@gmail.com");
  }
  return lower;
}

function safeReadAccounts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(DEFAULT_ACCOUNTS));
      return DEFAULT_ACCOUNTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(DEFAULT_ACCOUNTS));
      return DEFAULT_ACCOUNTS;
    }

    let changed = false;
    const migrated = parsed.map((acc) => {
      const nextEmail = normalizeToGmail(acc?.email);
      if (nextEmail && nextEmail !== acc?.email) {
        changed = true;
        return { ...acc, email: nextEmail };
      }
      return acc;
    });

    if (changed) {
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(migrated));
    }

    return migrated;
  } catch {
    return DEFAULT_ACCOUNTS;
  }
}

export function getStoredAccounts() {
  return safeReadAccounts();
}

function saveAccounts(accounts) {
  localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
}

function sanitizeUser(account) {
  if (!account) return null;
  const { password: _removed, ...rest } = account;
  return rest;
}

export function getDemoAccounts() {
  return safeReadAccounts().map(sanitizeUser);
}

export function getSessionUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.user_id) return null;
    const latest = safeReadAccounts().find((acc) => acc.user_id === session.user_id);
    if (!latest) return null;
    return sanitizeUser(latest);
  } catch {
    return null;
  }
}

export function loginWithCredentials(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const inputPassword = String(password || "");

  if (!normalizedEmail || !inputPassword) {
    throw new Error("Email dan kata sandi wajib diisi.");
  }

  const accounts = safeReadAccounts();
  const matched = accounts.find(
    (acc) => acc.email.toLowerCase() === normalizedEmail
  );

  if (!matched || matched.password !== inputPassword) {
    throw new Error("Email atau kata sandi tidak sesuai.");
  }

  if (matched.status_aktif === false) {
    throw new Error("Akun ini berstatus nonaktif. Silakan hubungi Admin LPPM.");
  }

  const safeUser = sanitizeUser(matched);
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUser));
  return safeUser;
}

export function loginAsDemo(roleOrId) {
  const accounts = safeReadAccounts();
  const matched = accounts.find(
    (acc) => acc.role === roleOrId || acc.user_id === roleOrId
  );
  if (!matched) {
    throw new Error("Akun demo tidak ditemukan.");
  }
  const safeUser = sanitizeUser(matched);
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUser));
  return safeUser;
}

export function logoutSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

export function updateAccountName(userId, newName) {
  const trimmed = String(newName || "").trim();
  if (!trimmed) return null;
  const accounts = safeReadAccounts();
  const next = accounts.map((acc) =>
    acc.user_id === userId ? { ...acc, nama: trimmed } : acc
  );
  saveAccounts(next);
  const updated = next.find((acc) => acc.user_id === userId);
  if (updated) {
    const current = getSessionUser();
    if (current?.user_id === userId) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sanitizeUser(updated)));
    }
  }
  return sanitizeUser(updated);
}

export function updateAccountEmail(userId, newEmail) {
  const normalized = String(newEmail || "").trim().toLowerCase();
  if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new Error("Format alamat email tidak valid.");
  }

  const accounts = safeReadAccounts();
  const duplicate = accounts.find(
    (acc) => acc.email.toLowerCase() === normalized && acc.user_id !== userId
  );
  if (duplicate) {
    throw new Error("Alamat email sudah digunakan oleh akun lain.");
  }

  const next = accounts.map((acc) =>
    acc.user_id === userId ? { ...acc, email: normalized } : acc
  );
  saveAccounts(next);

  const updated = sanitizeUser(next.find((acc) => acc.user_id === userId));
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(updated));
  return updated;
}

export function changeAccountPassword(userId, currentPassword, newPassword) {
  const accounts = safeReadAccounts();
  const target = accounts.find((acc) => acc.user_id === userId);
  if (!target) {
    throw new Error("Akun pengguna tidak ditemukan.");
  }

  if (target.password !== String(currentPassword || "")) {
    throw new Error("Kata sandi saat ini tidak sesuai.");
  }

  if (String(newPassword || "").length < 6) {
    throw new Error("Kata sandi baru minimal terdiri dari 6 karakter.");
  }

  if (currentPassword === newPassword) {
    throw new Error("Kata sandi baru harus berbeda dari kata sandi sebelumnya.");
  }

  const next = accounts.map((acc) =>
    acc.user_id === userId ? { ...acc, password: String(newPassword) } : acc
  );
  saveAccounts(next);
  return true;
}
