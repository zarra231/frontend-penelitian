import MasterCrudView from "../../../components/admin/MasterCrudView";

export default function MasterJenisDokumenPage() {
  return (
    <MasterCrudView
      sectionKey="jenisDokumen"
      title="Master Jenis Dokumen"
      subtitle="Kelola klasifikasi berkas lampiran yang tersedia pada modal unggah dokumen"
      itemLabel="Nama Jenis Dokumen"
    />
  );
}
