import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { KeyRound, Mail, Save, ShieldCheck } from "lucide-react";
import PageHeader from "../layout/PageHeader";
import Card from "../common/Card";
import Button from "../common/Button";
import ConfirmModal from "../common/ConfirmModal";
import { FormField, TextInput } from "../common/FormControls";
import { SETTING_TABS } from "../../config/navigation";
import { getRoleLabel } from "../../config/roles";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  changeAccountPassword,
  updateAccountEmail,
} from "../../services/authService";
import { syncProfileInstitutionalEmail } from "../../services/profilService";

export default function SettingView() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const activeHash =
    location.hash === "#akun" ? "#akun" : "#change-password";

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [emailInput, setEmailInput] = useState(user?.email || "");
  const [submittingPassword, setSubmittingPassword] = useState(false);
  const [submittingEmail, setSubmittingEmail] = useState(false);
  const [confirmMode, setConfirmMode] = useState(null); // 'password' | 'email' | null

  useEffect(() => {
    setEmailInput(user?.email || "");
  }, [user?.email]);

  useEffect(() => {
    if (!location.hash) {
      navigate(`${location.pathname}#change-password`, { replace: true });
    }
  }, [location.hash, location.pathname, navigate]);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Konfirmasi kata sandi baru tidak cocok.");
      return;
    }
    setConfirmMode("password");
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setConfirmMode("email");
  };

  const handleConfirmSettingSave = () => {
    if (confirmMode === "password") {
      setSubmittingPassword(true);
      try {
        changeAccountPassword(
          user.user_id,
          passwordForm.currentPassword,
          passwordForm.newPassword
        );
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        toast.success("Kata sandi akun berhasil diperbarui.");
      } catch (err) {
        toast.error(err.message || "Gagal memperbarui kata sandi.");
      } finally {
        setSubmittingPassword(false);
        setConfirmMode(null);
      }
      return;
    }

    if (confirmMode === "email") {
      setSubmittingEmail(true);
      try {
        const updated = updateAccountEmail(user.user_id, emailInput);
        syncProfileInstitutionalEmail(updated, updated.email);
        refreshUser();
        toast.success("Alamat email akun berhasil diperbarui.");
      } catch (err) {
        toast.error(err.message || "Gagal memperbarui email akun.");
      } finally {
        setSubmittingEmail(false);
        setConfirmMode(null);
      }
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pengaturan Akun"
        subtitle="Kelola keamanan kata sandi dan informasi identitas akun SIPEN UIKA"
        tabs={SETTING_TABS}
        activeTab={activeHash}
      />

      {activeHash === "#change-password" ? (
        <Card
          title="Ubah Kata Sandi"
          subtitle="Gunakan kata sandi yang kuat minimal 6 karakter untuk keamanan akun akademik Anda"
        >
          <form onSubmit={handlePasswordSubmit} className="max-w-xl space-y-4">
            <FormField
              label="Kata Sandi Saat Ini"
              htmlFor="currentPassword"
              required
            >
              <TextInput
                id="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    currentPassword: e.target.value,
                  }))
                }
                placeholder="Masukkan kata sandi saat ini"
                required
              />
            </FormField>

            <FormField
              label="Kata Sandi Baru"
              htmlFor="newPassword"
              required
              hint="Minimal 6 karakter dan berbeda dari kata sandi sebelumnya."
            >
              <TextInput
                id="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    newPassword: e.target.value,
                  }))
                }
                placeholder="Masukkan kata sandi baru"
                required
              />
            </FormField>

            <FormField
              label="Konfirmasi Kata Sandi Baru"
              htmlFor="confirmPassword"
              required
            >
              <TextInput
                id="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }))
                }
                placeholder="Ulangi kata sandi baru"
                required
              />
            </FormField>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="submit"
                variant="primary"
                icon={KeyRound}
                loading={submittingPassword}
              >
                Simpan Kata Sandi
              </Button>
              <Button
                type="button"
                variant="cancel"
                onClick={() =>
                  setPasswordForm({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  })
                }
              >
                Reset Isian
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card
            title="Identitas Terdaftar"
            subtitle="Data otentik institusi yang dikelola oleh unit kepegawaian/LPPM"
          >
            <dl className="space-y-3.5 text-sm">
              <div className="rounded-lg border border-borderSoft bg-iceCanvas px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {user?.identifierLabel || "Nomor Identitas"}
                </dt>
                <dd className="mt-1 font-mono text-base font-semibold text-slate-900">
                  {user?.identifier}
                </dd>
              </div>
              <div className="rounded-lg border border-borderSoft bg-iceCanvas px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Nama Lengkap
                </dt>
                <dd className="mt-1 font-medium text-slate-900">{user?.nama}</dd>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-borderSoft bg-iceCanvas px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Peran Akun
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold text-royal">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                    {getRoleLabel(user?.role)}
                  </dd>
                </div>
                <div className="rounded-lg border border-borderSoft bg-iceCanvas px-4 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Unit Kerja / Prodi
                  </dt>
                  <dd className="mt-1 font-medium text-slate-800">{user?.unit}</dd>
                </div>
              </div>
            </dl>
          </Card>

          <Card
            title="Perbarui Email Akun"
            subtitle="Alamat email digunakan sebagai kredensial masuk SIPEN UIKA"
          >
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <FormField
                label="Email"
                htmlFor="emailInput"
                required
                hint="Perubahan email akan langsung disinkronkan ke tab Alamat & Kontak."
              >
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    strokeWidth={1.75}
                  />
                  <TextInput
                    id="emailInput"
                    type="email"
                    mono
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="nama@gmail.com"
                    className="pl-9"
                    required
                  />
                </div>
              </FormField>

              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  icon={Save}
                  loading={submittingEmail}
                >
                  Simpan Email
                </Button>
                <Button
                  type="button"
                  variant="cancel"
                  onClick={() => setEmailInput(user?.email || "")}
                >
                  Batal
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      <ConfirmModal
        open={Boolean(confirmMode)}
        onClose={() => setConfirmMode(null)}
        onConfirm={handleConfirmSettingSave}
        tone="edit"
        loading={submittingPassword || submittingEmail}
        title={
          confirmMode === "password"
            ? "Simpan Perubahan Kata Sandi"
            : "Simpan Perubahan Email"
        }
        confirmLabel="Ya, Simpan Perubahan"
        message={
          confirmMode === "password"
            ? "Apakah Anda yakin ingin memperbarui kata sandi akun Anda?"
            : `Apakah Anda yakin ingin mengubah email akun menjadi "${emailInput}"?`
        }
      />
    </div>
  );
}
