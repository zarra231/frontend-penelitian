import MasterCrudView from "../../../components/admin/MasterCrudView";

export default function MasterKategoriPublikasiPage() {
  return (
    <MasterCrudView
      sectionKey="kategoriPublikasi"
      title="Master Jenis Publikasi"
      subtitle="Kelola kategori, tingkatan, dan bobot poin jenis publikasi karya ilmiah"
      itemLabel="Nama Jenis Publikasi"
    />
  );
}
