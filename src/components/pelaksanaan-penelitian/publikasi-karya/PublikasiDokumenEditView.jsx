import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import PageHeader from "../../layout/PageHeader";
import Card from "../../common/Card";
import Button from "../../common/Button";
import ConfirmModal from "../../common/ConfirmModal";
import UploadDokumenModal from "../../common/UploadDokumenModal";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import { getRecordPermissions } from "../../../config/permissions";
import { getById, updateDokumen } from "../../../services/publikasiService";
import { RevisiBanner } from "../SharedPanels";

export default function PublikasiDokumenEditView({ role }) {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isAddMode = searchParams.get("add") === "1";

  const base = `/${role}/pelaksanaan-penelitian/publikasi-karya`;
  const [record, setRecord] = useState(null);
  const [dokumen, setDokumen] = useState([]);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);

  useEffect(() => {
    const found = getById(id);
    if (!found) {
      toast.error("Data publikasi karya tidak ditemukan.");
      navigate(base, { replace: true });
      return;
    }

    const perm = getRecordPermissions(found, user);
    if (!perm.canEdit) {
      toast.error(
        "Dokumen hanya dapat diperbarui saat status Proses atau Ditolak."
      );
      navigate(`${base}/detail/${id}`, { replace: true });
      return;
    }

    setRecord(found);
    setDokumen(Array.isArray(found.dokumen) ? found.dokumen : []);
  }, [id, user, navigate, base, toast]);

  if (!record) return null;

  const handleSave = () => {
    if (dokumen.length === 0) {
      toast.error("Minimal 1 dokumen publikasi harus tersedia.");
      return;
    }
    setConfirmSaveOpen(true);
  };

  const handleConfirmSave = () => {
    try {
      updateDokumen(id, dokumen, user);
      toast.success(
        "Dokumen publikasi berhasil disimpan dan dikirim ulang untuk diproses."
      );
      setConfirmSaveOpen(false);
      navigate(`${base}/detail/${id}`);
    } catch (err) {
      toast.error(err.message || "Gagal memperbarui dokumen.");
      setConfirmSaveOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kelola Dokumen Publikasi Karya"
        subtitle={record.judul_artikel}
        actions={
          <Button
            variant="outline"
            icon={ArrowLeft}
            onClick={() => navigate(`${base}/detail/${id}`)}
          >
            Kembali ke Detail
          </Button>
        }
      />

      {Number(record.status) === 2 && (
        <RevisiBanner catatan={record.catatan_revisi} />
      )}

      <Card
        title="Lampiran Berkas PDF & Tautan"
        subtitle="Tambahkan berkas revisi atau hapus lampiran yang sudah tidak diperlukan"
      >
        <UploadDokumenModal
          documents={dokumen}
          onChange={setDokumen}
          defaultOpen={isAddMode}
        />

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-borderMuted pt-4">
          <Button
            type="button"
            variant="cancel"
            onClick={() => navigate(`${base}/detail/${id}`)}
          >
            Batal
          </Button>
          <Button
            type="button"
            variant="primary"
            icon={Save}
            onClick={handleSave}
          >
            Simpan &amp; Submit Ulang
          </Button>
        </div>
      </Card>

      <ConfirmModal
        open={confirmSaveOpen}
        onClose={() => setConfirmSaveOpen(false)}
        onConfirm={handleConfirmSave}
        tone="edit"
        title="Simpan Perubahan Dokumen"
        confirmLabel="Ya, Simpan Dokumen"
        message="Apakah Anda yakin ingin menyimpan perubahan daftar dokumen publikasi ini?"
      />
    </div>
  );
}
