import MasterCrudView from "../../../components/admin/MasterCrudView";

export default function MasterSkimKegiatanPage() {
  return (
    <MasterCrudView
      sectionKey="skimKegiatan"
      title="Master Skim Kegiatan"
      subtitle="Kelola daftar skim kegiatan dan hibah penelitian internal maupun eksternal"
      itemLabel="Nama Skim Kegiatan"
      showCode={true}
    />
  );
}
