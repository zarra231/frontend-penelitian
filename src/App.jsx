import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { ROLES } from "./config/roles";
import Layout from "./components/layout/Layout";
import RouteGuard from "./components/layout/RouteGuard";

import LoginPage from "./pages/auth/LoginPage";
import ForbiddenPage from "./pages/ForbiddenPage";

// Admin pages
import AdminDashboardPage from "./pages/admin/DashboardPage";
import AdminSettingPage from "./pages/admin/SettingPage";
import AdminMonitoringPenelitianListPage from "./pages/admin/monitoring/PenelitianListPage";
import AdminMonitoringPenelitianDetailPage from "./pages/admin/monitoring/PenelitianDetailPage";
import AdminMonitoringPublikasiListPage from "./pages/admin/monitoring/PublikasiListPage";
import AdminMonitoringPublikasiDetailPage from "./pages/admin/monitoring/PublikasiDetailPage";
import AdminMonitoringHkiListPage from "./pages/admin/monitoring/HkiListPage";
import AdminMonitoringHkiDetailPage from "./pages/admin/monitoring/HkiDetailPage";
import MasterKelompokBidangPage from "./pages/admin/master/KelompokBidangPage";
import MasterSkimKegiatanPage from "./pages/admin/master/SkimKegiatanPage";
import MasterJenisDokumenPage from "./pages/admin/master/JenisDokumenPage";
import MasterKategoriPublikasiPage from "./pages/admin/master/KategoriPublikasiPage";
import MasterKategoriHkiPage from "./pages/admin/master/KategoriHkiPage";
import ManajemenPenggunaPage from "./pages/admin/sistem/ManajemenPenggunaPage";
import DynamicModulePage from "./pages/admin/sistem/DynamicModulePage";
import AdminProfilPage from "./pages/admin/profil/ProfilPage";
import AdminEditProfilPage from "./pages/admin/profil/EditProfilPage";
import AdminEditKependudukanPage from "./pages/admin/profil/EditKependudukanPage";
import AdminEditAlamatKontakPage from "./pages/admin/profil/EditAlamatKontakPage";
import AdminEditKeluargaPage from "./pages/admin/profil/EditKeluargaPage";

// Reviewer pages
import ReviewerDashboardPage from "./pages/reviewer/DashboardPage";
import ReviewerSettingPage from "./pages/reviewer/SettingPage";
import ReviewerPenelitianListPage from "./pages/reviewer/penelitian/ListPage";
import ReviewerPenelitianDetailPage from "./pages/reviewer/penelitian/DetailPage";
import ReviewerPublikasiListPage from "./pages/reviewer/publikasi-karya/ListPage";
import ReviewerPublikasiDetailPage from "./pages/reviewer/publikasi-karya/DetailPage";
import ReviewerHkiListPage from "./pages/reviewer/hki/ListPage";
import ReviewerHkiDetailPage from "./pages/reviewer/hki/DetailPage";
import ReviewerProfilPage from "./pages/reviewer/profil/ProfilPage";
import ReviewerEditProfilPage from "./pages/reviewer/profil/EditProfilPage";
import ReviewerEditKependudukanPage from "./pages/reviewer/profil/EditKependudukanPage";
import ReviewerEditAlamatKontakPage from "./pages/reviewer/profil/EditAlamatKontakPage";
import ReviewerEditKeluargaPage from "./pages/reviewer/profil/EditKeluargaPage";

// Dosen pages
import DosenDashboardPage from "./pages/dosen/DashboardPage";
import DosenSettingPage from "./pages/dosen/SettingPage";
import DosenPenelitianListPage from "./pages/dosen/penelitian/ListPage";
import DosenPenelitianCreatePage from "./pages/dosen/penelitian/CreatePage";
import DosenPenelitianDetailPage from "./pages/dosen/penelitian/DetailPage";
import DosenPenelitianEditPage from "./pages/dosen/penelitian/EditPage";
import DosenPenelitianDokumenEditPage from "./pages/dosen/penelitian/DokumenEditPage";
import DosenPublikasiListPage from "./pages/dosen/publikasi-karya/ListPage";
import DosenPublikasiCreatePage from "./pages/dosen/publikasi-karya/CreatePage";
import DosenPublikasiDetailPage from "./pages/dosen/publikasi-karya/DetailPage";
import DosenPublikasiEditPage from "./pages/dosen/publikasi-karya/EditPage";
import DosenPublikasiDokumenEditPage from "./pages/dosen/publikasi-karya/DokumenEditPage";
import DosenHkiListPage from "./pages/dosen/hki/ListPage";
import DosenHkiCreatePage from "./pages/dosen/hki/CreatePage";
import DosenHkiDetailPage from "./pages/dosen/hki/DetailPage";
import DosenHkiEditPage from "./pages/dosen/hki/EditPage";
import DosenHkiDokumenEditPage from "./pages/dosen/hki/DokumenEditPage";
import DosenProfilPage from "./pages/dosen/profil/ProfilPage";
import DosenEditProfilPage from "./pages/dosen/profil/EditProfilPage";
import DosenEditKependudukanPage from "./pages/dosen/profil/EditKependudukanPage";
import DosenEditAlamatKontakPage from "./pages/dosen/profil/EditAlamatKontakPage";
import DosenEditKeluargaPage from "./pages/dosen/profil/EditKeluargaPage";
import DosenEditLainyaPage from "./pages/dosen/profil/EditLainyaPage";
import DosenKepangkatanCreatePage from "./pages/dosen/profil/kepangkatan/CreatePage";
import DosenKepangkatanDetailPage from "./pages/dosen/profil/kepangkatan/DetailPage";
import DosenKepangkatanEditPage from "./pages/dosen/profil/kepangkatan/EditPage";
import DosenJabfungCreatePage from "./pages/dosen/profil/jabatan-fungsional/CreatePage";
import DosenJabfungDetailPage from "./pages/dosen/profil/jabatan-fungsional/DetailPage";
import DosenJabfungEditPage from "./pages/dosen/profil/jabatan-fungsional/EditPage";

// Mahasiswa pages
import MahasiswaDashboardPage from "./pages/mahasiswa/DashboardPage";
import MahasiswaSettingPage from "./pages/mahasiswa/SettingPage";
import MahasiswaPenelitianListPage from "./pages/mahasiswa/penelitian/ListPage";
import MahasiswaPenelitianDetailPage from "./pages/mahasiswa/penelitian/DetailPage";
import MahasiswaPenelitianEditPage from "./pages/mahasiswa/penelitian/EditPage";
import MahasiswaPenelitianDokumenEditPage from "./pages/mahasiswa/penelitian/DokumenEditPage";
import MahasiswaPublikasiListPage from "./pages/mahasiswa/publikasi-karya/ListPage";
import MahasiswaPublikasiCreatePage from "./pages/mahasiswa/publikasi-karya/CreatePage";
import MahasiswaPublikasiDetailPage from "./pages/mahasiswa/publikasi-karya/DetailPage";
import MahasiswaPublikasiEditPage from "./pages/mahasiswa/publikasi-karya/EditPage";
import MahasiswaPublikasiDokumenEditPage from "./pages/mahasiswa/publikasi-karya/DokumenEditPage";
import MahasiswaHkiListPage from "./pages/mahasiswa/hki/ListPage";
import MahasiswaHkiCreatePage from "./pages/mahasiswa/hki/CreatePage";
import MahasiswaHkiDetailPage from "./pages/mahasiswa/hki/DetailPage";
import MahasiswaHkiEditPage from "./pages/mahasiswa/hki/EditPage";
import MahasiswaHkiDokumenEditPage from "./pages/mahasiswa/hki/DokumenEditPage";
import MahasiswaProfilPage from "./pages/mahasiswa/profil/ProfilPage";
import MahasiswaEditProfilPage from "./pages/mahasiswa/profil/EditProfilPage";
import MahasiswaEditKependudukanPage from "./pages/mahasiswa/profil/EditKependudukanPage";
import MahasiswaEditAlamatKontakPage from "./pages/mahasiswa/profil/EditAlamatKontakPage";
import MahasiswaEditKeluargaPage from "./pages/mahasiswa/profil/EditKeluargaPage";
import MahasiswaEditWaliPage from "./pages/mahasiswa/profil/EditWaliPage";
import MahasiswaEditLainyaPage from "./pages/mahasiswa/profil/EditLainyaPage";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/403" element={<ForbiddenPage />} />

            {/* Rute Khusus Admin LPPM */}
            <Route element={<RouteGuard allowedRoles={[ROLES.ADMIN]} />}>
              <Route path="/admin" element={<Layout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />

                {/* Monitoring & Detail Data Admin (Hanya Detail) */}
                <Route
                  path="pelaksanaan-penelitian/penelitian"
                  element={<AdminMonitoringPenelitianListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/create"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/detail/:id"
                  element={<AdminMonitoringPenelitianDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/edit/:id"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya"
                  element={<AdminMonitoringPublikasiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/create"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/detail/:id"
                  element={<AdminMonitoringPublikasiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/edit/:id"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki"
                  element={<AdminMonitoringHkiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/create"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/detail/:id"
                  element={<AdminMonitoringHkiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/edit/:id"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/:slug"
                  element={<DynamicModulePage />}
                />

                {/* Master Penelitian & Kategori */}
                <Route
                  path="master-penelitian/kelompok-bidang"
                  element={<MasterKelompokBidangPage />}
                />
                <Route
                  path="master-penelitian/skim-kegiatan"
                  element={<MasterSkimKegiatanPage />}
                />
                <Route
                  path="master-penelitian/jenis-dokumen"
                  element={<MasterJenisDokumenPage />}
                />
                <Route
                  path="master-penelitian/kategori-publikasi"
                  element={<MasterKategoriPublikasiPage />}
                />
                <Route
                  path="master-penelitian/kategori-hki"
                  element={<MasterKategoriHkiPage />}
                />

                {/* Manajemen Pengguna */}
                <Route
                  path="manajemen-sistem/manajemen-pengguna"
                  element={<ManajemenPenggunaPage />}
                />
                <Route
                  path="manajemen-sistem/manajemen-modul"
                  element={
                    <Navigate
                      to="/admin/manajemen-sistem/manajemen-pengguna"
                      replace
                    />
                  }
                />

                <Route path="profil" element={<AdminProfilPage />} />
                <Route path="profil/edit" element={<AdminEditProfilPage />} />
                <Route
                  path="profil/kependudukan/edit"
                  element={<AdminEditKependudukanPage />}
                />
                <Route
                  path="profil/alamat-dan-kontak/edit"
                  element={<AdminEditAlamatKontakPage />}
                />
                <Route
                  path="profil/keluarga/edit"
                  element={<AdminEditKeluargaPage />}
                />
                <Route path="setting" element={<AdminSettingPage />} />
              </Route>
            </Route>

            {/* Rute Khusus Reviewer */}
            <Route element={<RouteGuard allowedRoles={[ROLES.REVIEWER]} />}>
              <Route path="/reviewer" element={<Layout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<ReviewerDashboardPage />} />

                {/* Verifikasi Reviewer */}
                <Route
                  path="pelaksanaan-penelitian/penelitian"
                  element={<ReviewerPenelitianListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/detail/:id"
                  element={<ReviewerPenelitianDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya"
                  element={<ReviewerPublikasiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/detail/:id"
                  element={<ReviewerPublikasiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki"
                  element={<ReviewerHkiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/detail/:id"
                  element={<ReviewerHkiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/:slug"
                  element={<DynamicModulePage />}
                />

                {/* Master Penelitian & Kategori (Akses Penuh Reviewer) */}
                <Route
                  path="master-penelitian/kelompok-bidang"
                  element={<MasterKelompokBidangPage />}
                />
                <Route
                  path="master-penelitian/skim-kegiatan"
                  element={<MasterSkimKegiatanPage />}
                />
                <Route
                  path="master-penelitian/jenis-dokumen"
                  element={<MasterJenisDokumenPage />}
                />
                <Route
                  path="master-penelitian/kategori-publikasi"
                  element={<MasterKategoriPublikasiPage />}
                />
                <Route
                  path="master-penelitian/kategori-hki"
                  element={<MasterKategoriHkiPage />}
                />

                <Route path="profil" element={<ReviewerProfilPage />} />
                <Route path="profil/edit" element={<ReviewerEditProfilPage />} />
                <Route
                  path="profil/kependudukan/edit"
                  element={<ReviewerEditKependudukanPage />}
                />
                <Route
                  path="profil/alamat-dan-kontak/edit"
                  element={<ReviewerEditAlamatKontakPage />}
                />
                <Route
                  path="profil/keluarga/edit"
                  element={<ReviewerEditKeluargaPage />}
                />
                <Route path="setting" element={<ReviewerSettingPage />} />
              </Route>
            </Route>

            {/* Rute Khusus Dosen */}
            <Route element={<RouteGuard allowedRoles={[ROLES.DOSEN]} />}>
              <Route path="/dosen" element={<Layout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<DosenDashboardPage />} />

                {/* Penelitian Dosen */}
                <Route
                  path="pelaksanaan-penelitian/penelitian"
                  element={<DosenPenelitianListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/create"
                  element={<DosenPenelitianCreatePage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/detail/:id"
                  element={<DosenPenelitianDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/edit/:id"
                  element={<DosenPenelitianEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/dokumen/:id/edit"
                  element={<DosenPenelitianDokumenEditPage />}
                />

                {/* Publikasi Karya Dosen */}
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya"
                  element={<DosenPublikasiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/create"
                  element={<DosenPublikasiCreatePage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/detail/:id"
                  element={<DosenPublikasiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/edit/:id"
                  element={<DosenPublikasiEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/dokumen/:id/edit"
                  element={<DosenPublikasiDokumenEditPage />}
                />

                {/* HKI Dosen */}
                <Route
                  path="pelaksanaan-penelitian/hki"
                  element={<DosenHkiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/create"
                  element={<DosenHkiCreatePage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/detail/:id"
                  element={<DosenHkiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/edit/:id"
                  element={<DosenHkiEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/dokumen/:id/edit"
                  element={<DosenHkiDokumenEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/:slug"
                  element={<DynamicModulePage />}
                />

                {/* Profil Dosen */}
                <Route path="profil" element={<DosenProfilPage />} />
                <Route path="profil/edit" element={<DosenEditProfilPage />} />
                <Route
                  path="profil/kependudukan/edit"
                  element={<DosenEditKependudukanPage />}
                />
                <Route
                  path="profil/alamat-dan-kontak/edit"
                  element={<DosenEditAlamatKontakPage />}
                />
                <Route
                  path="profil/keluarga/edit"
                  element={<DosenEditKeluargaPage />}
                />
                <Route
                  path="profil/lainya/edit"
                  element={<DosenEditLainyaPage />}
                />
                <Route
                  path="profil/kepangkatan/create"
                  element={<DosenKepangkatanCreatePage />}
                />
                <Route
                  path="profil/kepangkatan/detail/:id"
                  element={<DosenKepangkatanDetailPage />}
                />
                <Route
                  path="profil/kepangkatan/edit/:id"
                  element={<DosenKepangkatanEditPage />}
                />
                <Route
                  path="profil/jabatan-fungsional/create"
                  element={<DosenJabfungCreatePage />}
                />
                <Route
                  path="profil/jabatan-fungsional/detail/:id"
                  element={<DosenJabfungDetailPage />}
                />
                <Route
                  path="profil/jabatan-fungsional/edit/:id"
                  element={<DosenJabfungEditPage />}
                />
                <Route path="setting" element={<DosenSettingPage />} />
              </Route>
            </Route>

            {/* Rute Khusus Mahasiswa */}
            <Route element={<RouteGuard allowedRoles={[ROLES.MAHASISWA]} />}>
              <Route path="/mahasiswa" element={<Layout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<MahasiswaDashboardPage />} />

                {/* Penelitian Mahasiswa (Tanpa Create) */}
                <Route
                  path="pelaksanaan-penelitian/penelitian"
                  element={<MahasiswaPenelitianListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/create"
                  element={<Navigate to="/403" replace />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/detail/:id"
                  element={<MahasiswaPenelitianDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/edit/:id"
                  element={<MahasiswaPenelitianEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/penelitian/dokumen/:id/edit"
                  element={<MahasiswaPenelitianDokumenEditPage />}
                />

                {/* Publikasi Karya Mahasiswa */}
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya"
                  element={<MahasiswaPublikasiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/create"
                  element={<MahasiswaPublikasiCreatePage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/detail/:id"
                  element={<MahasiswaPublikasiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/edit/:id"
                  element={<MahasiswaPublikasiEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/publikasi-karya/dokumen/:id/edit"
                  element={<MahasiswaPublikasiDokumenEditPage />}
                />

                {/* HKI Mahasiswa */}
                <Route
                  path="pelaksanaan-penelitian/hki"
                  element={<MahasiswaHkiListPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/create"
                  element={<MahasiswaHkiCreatePage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/detail/:id"
                  element={<MahasiswaHkiDetailPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/edit/:id"
                  element={<MahasiswaHkiEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/hki/dokumen/:id/edit"
                  element={<MahasiswaHkiDokumenEditPage />}
                />
                <Route
                  path="pelaksanaan-penelitian/:slug"
                  element={<DynamicModulePage />}
                />

                {/* Profil Mahasiswa */}
                <Route path="profil" element={<MahasiswaProfilPage />} />
                <Route path="profil/edit" element={<MahasiswaEditProfilPage />} />
                <Route
                  path="profil/kependudukan/edit"
                  element={<MahasiswaEditKependudukanPage />}
                />
                <Route
                  path="profil/alamat-dan-kontak/edit"
                  element={<MahasiswaEditAlamatKontakPage />}
                />
                <Route
                  path="profil/keluarga/edit"
                  element={<MahasiswaEditKeluargaPage />}
                />
                <Route
                  path="profil/wali/edit"
                  element={<MahasiswaEditWaliPage />}
                />
                <Route
                  path="profil/lainya/edit"
                  element={<MahasiswaEditLainyaPage />}
                />
                <Route path="setting" element={<MahasiswaSettingPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
