import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, UserPlus, Users } from "lucide-react";
import Combobox from "./Combobox";
import KolaboratorAutocomplete from "./KolaboratorAutocomplete";
import ModalKolaboratorExternal from "./ModalKolaboratorExternal";
import Button from "./Button";
import { TextInput } from "./FormControls";
import {
  getReferensiDosen,
  getReferensiMahasiswa,
} from "../../services/masterService";
import { ROLES } from "../../config/roles";
import { useToast } from "../../context/ToastContext";

const AUTHOR_PERAN_OPTIONS = [
  "Penulis",
  "Editor",
  "Penerjemah",
  "Penemu",
  "Anggota",
];

const RESEARCH_PERAN_OPTIONS = ["Ketua", "Anggota"];

const EMPTY_GROUPS = {
  dosen: [],
  mahasiswa: [],
  external: [],
};

function createCreatorRow(user, mode) {
  if (!user?.user_id) return null;
  const defaultPeran = mode === "research" ? "Ketua" : "Penulis";
  return {
    row_id: `row-${user.user_id}`,
    user_id: user.user_id,
    nama: user.nama,
    afiliasi: "Universitas Ibn Khaldun Bogor",
    peran: defaultPeran,
    urutan: 1,
    is_corresponding: true,
    is_aktif: true,
    locked: true,
  };
}

export default function AnggotaTable({
  value = EMPTY_GROUPS,
  onChange,
  mode = "author", // 'author' | 'research'
  peranOptions: customPeranOptions,
  currentUser,
  readOnly = false,
}) {
  const toast = useToast();
  const [createExtModalOpen, setCreateExtModalOpen] = useState(false);
  const isAuthorMode = mode === "author";
  const peranOptions =
    customPeranOptions ||
    (isAuthorMode ? AUTHOR_PERAN_OPTIONS : RESEARCH_PERAN_OPTIONS);

  const dosenList = useMemo(() => getReferensiDosen(), []);
  const mahasiswaList = useMemo(() => getReferensiMahasiswa(), []);

  const groups = {
    dosen: Array.isArray(value?.dosen) ? value.dosen : [],
    mahasiswa: Array.isArray(value?.mahasiswa) ? value.mahasiswa : [],
    external: Array.isArray(value?.external) ? value.external : [],
  };

  // Otomatis mengisi user login pada baris pertama jika kelompok terkait masih kosong
  useEffect(() => {
    if (readOnly || !currentUser?.user_id || !onChange) return;

    const targetGroup =
      currentUser.role === ROLES.MAHASISWA ? "mahasiswa" : "dosen";
    const list = groups[targetGroup];
    const hasCreator = list.some(
      (item) => item.user_id === currentUser.user_id
    );

    if (!hasCreator && list.length === 0) {
      const creatorRow = createCreatorRow(currentUser, mode);
      if (creatorRow) {
        onChange({
          ...groups,
          [targetGroup]: [creatorRow],
        });
      }
    }
  }, [currentUser?.user_id, currentUser?.role, mode, readOnly]);

  const updateGroup = (groupKey, nextList) => {
    onChange?.({
      ...groups,
      [groupKey]: nextList,
    });
  };

  const handleAddRow = (groupKey) => {
    const totalCurrent =
      groups.dosen.length + groups.mahasiswa.length + groups.external.length;
    const newRow = {
      row_id: `row-${groupKey}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 5)}`,
      user_id: "",
      external_id: "",
      nama: "",
      afiliasi:
        groupKey === "external" ? "" : "Universitas Ibn Khaldun Bogor",
      negara: groupKey === "external" ? "" : "Indonesia",
      peran: isAuthorMode ? "Penulis" : "Anggota",
      urutan: totalCurrent + 1,
      is_corresponding: false,
      is_aktif: true,
      locked: false,
    };
    updateGroup(groupKey, [...groups[groupKey], newRow]);
  };

  const handleRemoveRow = (groupKey, rowIndex) => {
    const target = groups[groupKey][rowIndex];
    if (
      target?.locked ||
      (currentUser?.user_id && target?.user_id === currentUser.user_id)
    ) {
      toast.error("Pengaju utama tidak dapat dihapus dari daftar tim.");
      return;
    }
    const next = groups[groupKey].filter((_, idx) => idx !== rowIndex);
    updateGroup(groupKey, next);
  };

  const handleUpdateField = (groupKey, rowIndex, patch) => {
    if (isAuthorMode && Object.prototype.hasOwnProperty.call(patch, "is_corresponding")) {
      const checked = Boolean(patch.is_corresponding);
      const mapGroup = (arr, key) =>
        arr.map((item, idx) => ({
          ...item,
          is_corresponding:
            key === groupKey && idx === rowIndex
              ? checked
              : checked
              ? false
              : Boolean(item.is_corresponding),
        }));
      onChange?.({
        dosen: mapGroup(groups.dosen, "dosen"),
        mahasiswa: mapGroup(groups.mahasiswa, "mahasiswa"),
        external: mapGroup(groups.external, "external"),
      });
      return;
    }

    const next = groups[groupKey].map((item, idx) =>
      idx === rowIndex ? { ...item, ...patch } : item
    );
    updateGroup(groupKey, next);
  };

  const handleExternalCreated = (created) => {
    if (!created?.id) return;
    const alreadyExists = groups.external.some(
      (r) => String(r.external_id) === String(created.id)
    );
    if (alreadyExists) {
      toast.info(`${created.nama} sudah ada di daftar kolaborator.`);
      return;
    }

    const emptyIndex = groups.external.findIndex(
      (r) => !r.external_id && !r.nama
    );
    if (emptyIndex >= 0) {
      handleUpdateField("external", emptyIndex, {
        external_id: created.id,
        nama: created.nama,
        afiliasi: created.instansi,
        negara: created.negara || "Indonesia",
      });
      return;
    }

    const totalCurrent =
      groups.dosen.length + groups.mahasiswa.length + groups.external.length;
    const newRow = {
      row_id: `row-external-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 5)}`,
      user_id: "",
      external_id: created.id,
      nama: created.nama,
      afiliasi: created.instansi,
      negara: created.negara || "Indonesia",
      peran: isAuthorMode ? "Penulis" : "Anggota",
      urutan: totalCurrent + 1,
      is_corresponding: false,
      is_aktif: true,
      locked: false,
    };
    updateGroup("external", [...groups.external, newRow]);
  };

  const renderInternalGroup = (groupKey, title, refList, idLabel) => {
    const rows = groups[groupKey];
    const selectedIds = rows.map((r) => r.user_id).filter(Boolean);

    return (
      <div className="overflow-hidden rounded-xl border border-borderSoft bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderSoft bg-tableHeader/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-royal" strokeWidth={1.75} />
            <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-royal ring-1 ring-borderSoft">
              {rows.length}
            </span>
          </div>
          {!readOnly && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              icon={Plus}
              onClick={() => handleAddRow(groupKey)}
            >
              Tambah {groupKey === "dosen" ? "Dosen" : "Mahasiswa"}
            </Button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="border-b border-borderSoft bg-tableHeader text-xs font-bold uppercase tracking-wider text-slate-800">
              <tr>
                <th className="min-w-[240px] px-3.5 py-2.5 font-bold">Nama</th>
                {isAuthorMode && (
                  <th className="w-24 px-3.5 py-2.5 font-bold">Urutan</th>
                )}
                {isAuthorMode && (
                  <th className="min-w-[200px] px-3.5 py-2.5 font-bold">Afiliasi</th>
                )}
                <th className="min-w-[170px] px-3.5 py-2.5 font-bold">Peran</th>
                {isAuthorMode && (
                  <th className="w-32 px-3.5 py-2.5 text-center font-bold">
                    Corresponding
                  </th>
                )}
                {!isAuthorMode && (
                  <th className="w-28 px-3.5 py-2.5 font-bold">Status</th>
                )}
                {!readOnly && (
                  <th className="w-20 px-3.5 py-2.5 text-right font-bold">Aksi</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-borderMuted">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      isAuthorMode
                        ? readOnly
                          ? 5
                          : 6
                        : readOnly
                        ? 3
                        : 4
                    }
                    className="px-4 py-5 text-center text-xs text-slate-500"
                  >
                    Belum ada anggota {groupKey === "dosen" ? "dosen" : "mahasiswa"} ditambahkan.
                  </td>
                </tr>
              ) : (
                rows.map((row, idx) => {
                  const isSelf =
                    row.locked ||
                    (currentUser?.user_id &&
                      row.user_id === currentUser.user_id);

                  const comboOptions = refList.map((refItem) => {
                    const alreadyUsedElsewhere =
                      selectedIds.includes(refItem.user_id) &&
                      refItem.user_id !== row.user_id;
                    return {
                      value: refItem.user_id,
                      label: refItem.nama_lengkap,
                      sublabel: `${idLabel}: ${
                        refItem.nidn || refItem.npm
                      } — ${refItem.prodi}`,
                      disabled: alreadyUsedElsewhere,
                    };
                  });

                  return (
                    <tr key={row.row_id || `${groupKey}-${idx}`}>
                      <td className="px-3.5 py-2.5">
                        {readOnly || isSelf ? (
                          <div>
                            <p className="font-medium text-slate-900">
                              {row.nama || "-"}
                            </p>
                            {isSelf && (
                              <span className="mt-0.5 inline-block rounded-md bg-softBlue px-1.5 py-0.5 text-[10px] font-semibold text-royal">
                                Pengaju Utama
                              </span>
                            )}
                          </div>
                        ) : (
                          <Combobox
                            options={comboOptions}
                            value={row.user_id}
                            placeholder={`Pilih ${
                              groupKey === "dosen" ? "dosen" : "mahasiswa"
                            }...`}
                            onChange={(selectedId) => {
                              const picked = refList.find(
                                (r) => r.user_id === selectedId
                              );
                              if (!picked) return;
                              handleUpdateField(groupKey, idx, {
                                user_id: picked.user_id,
                                nama: picked.nama_lengkap,
                                afiliasi:
                                  picked.afiliasi ||
                                  "Universitas Ibn Khaldun Bogor",
                              });
                            }}
                          />
                        )}
                      </td>

                      {isAuthorMode && (
                        <td className="px-3.5 py-2.5">
                          {readOnly ? (
                            <span className="font-mono text-xs font-semibold">
                              {row.urutan ?? idx + 1}
                            </span>
                          ) : (
                            <TextInput
                              type="number"
                              min="1"
                              mono
                              value={row.urutan ?? idx + 1}
                              onChange={(e) =>
                                handleUpdateField(groupKey, idx, {
                                  urutan: Number(e.target.value || 1),
                                })
                              }
                              className="py-1.5 text-center"
                            />
                          )}
                        </td>
                      )}

                      {isAuthorMode && (
                        <td className="px-3.5 py-2.5">
                          {readOnly ? (
                            <span className="text-xs text-slate-700">
                              {row.afiliasi || "-"}
                            </span>
                          ) : (
                            <TextInput
                              value={row.afiliasi || ""}
                              onChange={(e) =>
                                handleUpdateField(groupKey, idx, {
                                  afiliasi: e.target.value,
                                })
                              }
                              className="py-1.5 text-xs"
                            />
                          )}
                        </td>
                      )}

                      <td className="px-3.5 py-2.5">
                        {readOnly ? (
                          <span className="rounded-md border border-borderSoft bg-iceCanvas px-2 py-0.5 text-xs font-medium text-slate-800">
                            {row.peran === "Pendamping"
                              ? "Anggota"
                              : row.peran === "Penemu/Inventor"
                              ? "Penemu"
                              : row.peran || "-"}
                          </span>
                        ) : (
                          <Combobox
                            searchable={false}
                            options={peranOptions}
                            value={row.peran}
                            onChange={(val) =>
                              handleUpdateField(groupKey, idx, { peran: val })
                            }
                            placeholder="Pilih peran..."
                          />
                        )}
                      </td>

                      {isAuthorMode && (
                        <td className="px-3.5 py-2.5 text-center">
                          <input
                            type="checkbox"
                            disabled={readOnly}
                            checked={Boolean(row.is_corresponding)}
                            onChange={(e) =>
                              handleUpdateField(groupKey, idx, {
                                is_corresponding: e.target.checked,
                              })
                            }
                            aria-label="Corresponding"
                            className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                          />
                        </td>
                      )}

                      {!isAuthorMode && (
                        <td className="px-3.5 py-2.5 whitespace-nowrap">
                          <label
                            className={`inline-flex items-center gap-2 text-xs font-medium text-slate-700 ${
                              readOnly ? "cursor-default" : "cursor-pointer"
                            }`}
                          >
                            <input
                              type="checkbox"
                              disabled={readOnly}
                              checked={row.is_aktif !== false}
                              onChange={(e) =>
                                handleUpdateField(groupKey, idx, {
                                  is_aktif: e.target.checked,
                                })
                              }
                              aria-label="Status Aktif"
                              className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                            />
                            <span>Aktif</span>
                          </label>
                        </td>
                      )}

                      {!readOnly && (
                        <td className="px-3.5 py-2.5 text-right">
                          <button
                            type="button"
                            disabled={isSelf}
                            onClick={() => handleRemoveRow(groupKey, idx)}
                            title={
                              isSelf
                                ? "Pengaju utama tidak dapat dihapus"
                                : "Hapus anggota"
                            }
                            className="inline-flex items-center justify-center rounded-md border border-danger-border bg-danger-soft p-1.5 text-danger-dark transition-colors hover:bg-red-200/70 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderExternalGroup = () => {
    const rows = groups.external;
    const selectedExtIds = rows.map((r) => r.external_id).filter(Boolean);

    return (
      <div className="overflow-hidden rounded-xl border border-borderSoft bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderSoft bg-tableHeader/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-royal" strokeWidth={1.75} />
            <h4 className="text-sm font-semibold text-slate-900">
              Kolaborator External
            </h4>
            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-royal ring-1 ring-borderSoft">
              {rows.length}
            </span>
          </div>
          {!readOnly && (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="primary"
                icon={UserPlus}
                onClick={() => setCreateExtModalOpen(true)}
              >
                Buat Kolaborator Baru
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                icon={Plus}
                onClick={() => handleAddRow("external")}
              >
                Tambah Kolaborator External
              </Button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="border-b border-borderSoft bg-tableHeader text-xs font-bold uppercase tracking-wider text-slate-800">
              <tr>
                <th className="min-w-[260px] px-3.5 py-2.5 font-bold">
                  Nama Kolaborator External
                </th>
                {isAuthorMode && (
                  <th className="w-24 px-3.5 py-2.5 font-bold">Urutan</th>
                )}
                <th className="min-w-[200px] px-3.5 py-2.5 font-bold">
                  Afiliasi / Instansi
                </th>
                <th className="min-w-[170px] px-3.5 py-2.5 font-bold">Peran</th>
                {isAuthorMode && (
                  <th className="w-32 px-3.5 py-2.5 text-center font-bold">
                    Corresponding
                  </th>
                )}
                {!isAuthorMode && (
                  <th className="w-28 px-3.5 py-2.5 font-bold">Status</th>
                )}
                {!readOnly && (
                  <th className="w-20 px-3.5 py-2.5 text-right font-bold">Aksi</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-borderMuted">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      isAuthorMode
                        ? readOnly
                          ? 5
                          : 6
                        : readOnly
                        ? 4
                        : 5
                    }
                    className="px-4 py-5 text-center text-xs text-slate-500"
                  >
                    Belum ada kolaborator eksternal ditambahkan.
                  </td>
                </tr>
              ) : (
                rows.map((row, idx) => (
                  <tr key={row.row_id || `ext-${idx}`}>
                    <td className="px-3.5 py-2.5">
                      {readOnly ? (
                        <div>
                          <p className="font-medium text-slate-900">
                            {row.nama || "-"}
                          </p>
                          {row.negara && (
                            <p className="text-[11px] text-slate-500">
                              {row.negara}
                            </p>
                          )}
                        </div>
                      ) : (
                        <KolaboratorAutocomplete
                          value={row.external_id}
                          selectedItem={
                            row.nama
                              ? {
                                  id: row.external_id,
                                  nama: row.nama,
                                  instansi: row.afiliasi,
                                  negara: row.negara || "Indonesia",
                                }
                              : null
                          }
                          excludeIds={selectedExtIds}
                          onSelect={(picked) =>
                            handleUpdateField("external", idx, {
                              external_id: picked.id,
                              nama: picked.nama,
                              afiliasi: picked.instansi,
                              negara: picked.negara || "Indonesia",
                            })
                          }
                        />
                      )}
                    </td>

                    {isAuthorMode && (
                      <td className="px-3.5 py-2.5">
                        {readOnly ? (
                          <span className="font-mono text-xs font-semibold">
                            {row.urutan ?? idx + 1}
                          </span>
                        ) : (
                          <TextInput
                            type="number"
                            min="1"
                            mono
                            value={row.urutan ?? idx + 1}
                            onChange={(e) =>
                              handleUpdateField("external", idx, {
                                urutan: Number(e.target.value || 1),
                              })
                            }
                            className="py-1.5 text-center"
                          />
                        )}
                      </td>
                    )}

                    <td className="px-3.5 py-2.5">
                      {readOnly ? (
                        <span className="text-xs text-slate-700">
                          {row.afiliasi || "-"}
                        </span>
                      ) : (
                        <TextInput
                          value={row.afiliasi || ""}
                          onChange={(e) =>
                            handleUpdateField("external", idx, {
                              afiliasi: e.target.value,
                            })
                          }
                          placeholder="Otomatis terisi dari kolaborator"
                          className="py-1.5 text-xs"
                        />
                      )}
                    </td>

                    <td className="px-3.5 py-2.5">
                      {readOnly ? (
                        <span className="rounded-md border border-borderSoft bg-iceCanvas px-2 py-0.5 text-xs font-medium text-slate-800">
                          {row.peran === "Pendamping"
                            ? "Anggota"
                            : row.peran === "Penemu/Inventor"
                            ? "Penemu"
                            : row.peran || "-"}
                        </span>
                      ) : (
                        <Combobox
                          searchable={false}
                          options={peranOptions}
                          value={row.peran}
                          onChange={(val) =>
                            handleUpdateField("external", idx, { peran: val })
                          }
                          placeholder="Pilih peran..."
                        />
                      )}
                    </td>

                    {isAuthorMode && (
                      <td className="px-3.5 py-2.5 text-center">
                        <input
                          type="checkbox"
                          disabled={readOnly}
                          checked={Boolean(row.is_corresponding)}
                          onChange={(e) =>
                            handleUpdateField("external", idx, {
                              is_corresponding: e.target.checked,
                            })
                          }
                          aria-label="Corresponding External"
                          className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                        />
                      </td>
                    )}

                    {!isAuthorMode && (
                      <td className="px-3.5 py-2.5 whitespace-nowrap">
                        <label
                          className={`inline-flex items-center gap-2 text-xs font-medium text-slate-700 ${
                            readOnly ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled={readOnly}
                            checked={row.is_aktif !== false}
                            onChange={(e) =>
                              handleUpdateField("external", idx, {
                                is_aktif: e.target.checked,
                              })
                            }
                            aria-label="Status Aktif External"
                            className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                          />
                          <span>Aktif</span>
                        </label>
                      </td>
                    )}

                    {!readOnly && (
                      <td className="px-3.5 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveRow("external", idx)}
                          aria-label="Hapus kolaborator eksternal"
                          className="inline-flex items-center justify-center rounded-md border border-danger-border bg-danger-soft p-1.5 text-danger-dark transition-colors hover:bg-red-200/70"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {renderInternalGroup("dosen", "Anggota Dosen", dosenList, "NIDN")}
      {renderInternalGroup(
        "mahasiswa",
        "Anggota Mahasiswa",
        mahasiswaList,
        "NPM"
      )}
      {renderExternalGroup()}

      <ModalKolaboratorExternal
        open={createExtModalOpen}
        onClose={() => setCreateExtModalOpen(false)}
        onSuccess={handleExternalCreated}
      />
    </div>
  );
}
