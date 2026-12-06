import MasterCrudView from "../../../components/admin/MasterCrudView";

export default function MasterKategoriHkiPage() {
  return (
    <MasterCrudView
      sectionKey="kategoriHki"
      title="Master Kategori Capaian"
      subtitle="Kelola jenis dan kategori Capaian yang tersedia pada formulir Publikasi Karya dan HKI"
      itemLabel="Nama Kategori Capaian"
    />
  );
}
