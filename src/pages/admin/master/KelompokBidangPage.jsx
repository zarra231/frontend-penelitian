import MasterCrudView from "../../../components/admin/MasterCrudView";

export default function MasterKelompokBidangPage() {
  return (
    <MasterCrudView
      sectionKey="kelompokBidang"
      title="Master Kelompok Bidang"
      subtitle="Kelola daftar kelompok bidang keilmuan yang digunakan pada formulir Penelitian"
      itemLabel="Nama Kelompok Bidang"
      showCode={true}
    />
  );
}
