import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Pencil } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import { useAuth } from "../../context/AuthContext";
import { getJabfungById } from "../../services/profilService";

export default function JabfungDetailView() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const item = getJabfungById(user, id);
  const backPath = "/dosen/profil#jabatan-fungsional";

  if (!item) {
    return (
      <div className="space-y-6">
        <PageHeader title="Detail Jabatan Fungsional Tidak Ditemukan" />
        <Card>
          <p className="text-sm text-slate-600">
            Data jabatan fungsional tidak ditemukan atau telah dihapus.
          </p>
          <div className="mt-4">
            <Button variant="outline" icon={ArrowLeft} onClick={() => navigate(backPath)}>
              Kembali ke Profil
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const fields = [
    { label: "Jabatan Fungsional", value: item.jabatan_fungsional },
    { label: "Angka Kredit (KUM)", value: item.angka_kredit, mono: true },
    { label: "Nomor SK", value: item.nomor_sk, mono: true },
    { label: "Pejabat Penetap", value: item.pejabat_penetap },
    { label: "Tanggal SK", value: item.tanggal_sk, mono: true },
    { label: "TMT Jabatan", value: item.tmt_jabatan, mono: true },
    { label: "Nama Berkas SK", value: item.file_sk_nama || "-", mono: true },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detail Jabatan Fungsional"
        subtitle={`${item.jabatan_fungsional} — Angka Kredit ${item.angka_kredit}`}
        actions={
          <>
            <Button
              variant="outline"
              icon={ArrowLeft}
              onClick={() => navigate(backPath)}
            >
              Kembali
            </Button>
            <Link to={`/dosen/profil/jabatan-fungsional/edit/${item.id}`}>
              <Button variant="primary" icon={Pencil}>
                Edit Data
              </Button>
            </Link>
          </>
        }
      />

      <Card title="Rincian Surat Keputusan Jabatan Fungsional">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <div
              key={field.label}
              className="rounded-lg border border-borderSoft bg-iceCanvas/60 px-4 py-3"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {field.label}
              </dt>
              <dd
                className={`mt-1 text-sm font-medium text-slate-900 ${
                  field.mono ? "font-mono text-[13px]" : ""
                }`}
              >
                {field.value || "-"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 rounded-lg border border-borderSoft bg-iceCanvas/60 px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Keterangan
          </p>
          <p className="mt-1 text-sm text-slate-800">{item.keterangan || "-"}</p>
        </div>

        {item.file_sk_nama && (
          <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-borderSoft bg-softBlue/60 px-4 py-3 text-xs text-royal">
            <FileText className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="font-mono font-medium">{item.file_sk_nama}</span>
          </div>
        )}
      </Card>
    </div>
  );
}
