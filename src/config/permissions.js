import { ROLES } from "./roles";
import { STATUS_PENGAJUAN } from "./constants";

function extractMemberLists(record) {
  if (!record || typeof record !== "object") {
    return [];
  }

  const candidates = [
    record.anggota?.dosen,
    record.anggota?.mahasiswa,
    record.dosen,
    record.mahasiswa,
    record.anggota_dosen,
    record.anggota_mahasiswa,
  ];

  return candidates.flatMap((list) => (Array.isArray(list) ? list : []));
}

/**
 * Mengevaluasi hak akses record-level untuk Penelitian, Publikasi Karya, dan HKI.
 */
export function getRecordPermissions(record, user) {
  if (!record || !user?.user_id) {
    return {
      isPengirim: false,
      isCorresponding: false,
      isMember: false,
      canView: false,
      canEdit: false,
      canDelete: false,
      accessRoleLabel: "Anggota",
    };
  }

  const userId = user.user_id;
  const members = extractMemberLists(record);

  const isPengirim =
    record.created_by === userId || record.user_id === userId;

  const isMember = members.some((item) => item?.user_id === userId);

  const isCorresponding = members.some(
    (item) =>
      item?.user_id === userId &&
      (item?.is_corresponding === true || item?.correspond === true)
  );

  const canView =
    user.role === ROLES.ADMIN ||
    user.role === ROLES.REVIEWER ||
    isPengirim ||
    isMember;

  const isAdmin = user.role === ROLES.ADMIN;
  const statusNum = Number(record.status);
  const isEditableStatus =
    statusNum === STATUS_PENGAJUAN.PROSES ||
    statusNum === STATUS_PENGAJUAN.DITOLAK;
  const canEdit = isAdmin || (isEditableStatus && (isPengirim || isCorresponding));
  const canDelete = isAdmin || (isEditableStatus && isPengirim);

  let accessRoleLabel = "Anggota";
  if (isPengirim) {
    accessRoleLabel = "Ketua";
  } else if (isCorresponding) {
    accessRoleLabel = "Corresponding Author";
  }

  return {
    isPengirim,
    isCorresponding,
    isMember,
    canView,
    canEdit,
    canDelete,
    accessRoleLabel,
  };
}
