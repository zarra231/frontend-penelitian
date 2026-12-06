import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Info, KeyRound, Lock, LogIn, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { APP_IDENTITY } from "../../config/constants";
import { getRoleDashboardPath } from "../../config/roles";
import Button from "../../components/common/Button";
import { FormField, TextInput } from "../../components/common/FormControls";

const PILL_FEATURES = ["Penelitian", "Publikasi Karya", "HKI"];
const REMEMBER_EMAIL_KEY = "sipen_v2_remember_email";

function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBER_EMAIL_KEY) || "";
  } catch {
    return "";
  }
}

export default function LoginPage() {
  const { user, isAuthenticated, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState(() => getRememberedEmail());
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()));
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated && user) {
    return <Navigate to={getRoleDashboardPath(user.role)} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const nextUser = login(email, password);
      try {
        if (rememberMe) {
          localStorage.setItem(
            REMEMBER_EMAIL_KEY,
            String(email || "").trim().toLowerCase()
          );
        } else {
          localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      } catch {
        // Abaikan jika localStorage tidak tersedia
      }
      toast.success(
        `Selamat datang kembali, ${nextUser.nama}.`,
        "Autentikasi Berhasil"
      );
      navigate(getRoleDashboardPath(nextUser.role), { replace: true });
    } catch (err) {
      toast.error(err.message || "Gagal masuk ke sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      {/* Latar Belakang Penuh Kampus UIKA + Overlay Navy Transparan */}
      <img
        src="/images/uika-bg.jpg"
        alt="Latar Kampus UIKA Bogor"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1D3D]/85 via-[#0F2A56]/78 to-[#1D4ED8]/70" />

      {/* Floating Split-Screen Card dengan Outline Hint Gold */}
      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-[#D4A24C]/80 shadow-2xl ring-1 ring-[#D4A24C]/35 lg:grid-cols-12">
        {/* Sisi Kiri: Visual Foto Model & Identitas Sistem */}
        <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden p-7 text-white sm:p-9 lg:col-span-7 lg:min-h-[540px]">
          <img
            src="/images/model.jpg"
            alt="Civitas Akademika UIKA Bogor"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3D]/95 via-[#0F2A56]/45 to-[#0F2A56]/25" />

          {/* Header Logo dengan Outline Hint Gold tanpa background putih */}
          <div className="relative z-10 flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D4A24C]/85 bg-transparent p-1.5 ring-1 ring-[#D4A24C]/35">
              <img
                src={APP_IDENTITY.logoPath}
                alt="Logo UIKA Bogor"
                className="h-full w-full object-contain drop-shadow"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy">
                Sistem Pencatatan Penelitian
              </p>
              <p className="text-xs font-medium text-white/90">
                Universitas Ibn Khaldun
              </p>
            </div>
          </div>

          {/* Informasi Sistem & Pill Luaran */}
          <div className="relative z-10 mt-20 space-y-3 lg:mt-auto">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#D4A24C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A24C]">
                Portal Akademik Terpadu
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {APP_IDENTITY.name}
            </h1>

            <p className="text-sm leading-relaxed text-white/90">
              {APP_IDENTITY.subtitle} — pengelolaan terintegrasi bagi Dosen,
              Mahasiswa, Reviewer, dan Admin LPPM.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {PILL_FEATURES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/25 bg-[#0F2A56]/70 px-3 py-1 text-xs font-semibold text-white/95 backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Panel Form Glassmorphism Halus */}
        <div className="flex flex-col justify-between border-t border-white/40 bg-white/85 p-7 backdrop-blur-md sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:border-white/60 lg:p-8">
          <div>
            <div className="border-b border-borderSoft pb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSoft bg-softBlue px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-royal">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                Autentikasi Akun
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
                Masuk ke Portal Akademik
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Gunakan email dan kata sandi akun Anda untuk mengakses layanan SIPEN UIKA.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <FormField label="Email Anda" htmlFor="loginEmail" required>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    strokeWidth={1.75}
                  />
                  <TextInput
                    id="loginEmail"
                    type="email"
                    mono
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                    className="py-2.5 pl-10"
                    required
                  />
                </div>
              </FormField>

              <FormField label="Kata Sandi" htmlFor="loginPassword" required>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    strokeWidth={1.75}
                  />
                  <TextInput
                    id="loginPassword"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="py-2.5 pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-softBlue hover:text-royal"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </FormField>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <label className="inline-flex cursor-pointer select-none items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setRememberMe(checked);
                      if (!checked) {
                        try {
                          localStorage.removeItem(REMEMBER_EMAIL_KEY);
                        } catch {
                          // Abaikan jika localStorage tidak tersedia
                        }
                      }
                    }}
                    className="h-4 w-4 rounded border-inputBorder text-royal focus:ring-royal"
                  />
                  <span>Ingat saya</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowForgotInfo((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-royal-dark hover:underline"
                >
                  <KeyRound className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Lupa Kata Sandi?
                </button>
              </div>

              {showForgotInfo && (
                <div className="flex items-start gap-2.5 rounded-xl border border-borderSoft bg-softBlue/85 p-3.5 text-xs leading-relaxed text-slate-700">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                    strokeWidth={1.75}
                  />
                  <p>
                    Lupa kata sandi?{" "}
                    <strong className="font-semibold text-slate-900">
                      Hubungi Sekretariat LPPM UIKA
                    </strong>{" "}
                    atau Admin Sistem dengan membawa kartu identitas resmi (NIDN/NPM/NIP) untuk pengaturan ulang kredensial.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={LogIn}
                loading={loading}
                className="w-full py-2.5 shadow-sm"
              >
                Masuk
              </Button>
            </form>
          </div>

          <div className="mt-8 border-t border-borderMuted pt-4 text-center text-[11px] text-slate-500">
            Lembaga Penelitian dan Pengabdian kepada Masyarakat • Universitas Ibn Khaldun Bogor
          </div>
        </div>
      </div>
    </div>
  );
}
