import { useState } from "react";
import { useAuth } from "./lib/auth";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nama, setNama] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  function fillDemo(e: string, p: string) {
    setMode("login");
    setEmail(e);
    setPassword(p);
    setErr("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      if (mode === "login") await login(email, password);
      else await register({ nama, email, password, phone });
    } catch (e: any) {
      setErr(e.message || "Gagal");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{
      background: "linear-gradient(135deg, #073521 0%, #0d5e3d 50%, #1a7a52 100%)",
    }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex w-16 h-16 rounded-2xl items-center justify-center mb-3" style={{ background: "#c9a961" }}>
            <span className="text-3xl">🕋</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Travel Umroh</h1>
          <p className="text-sm text-white/70 mt-1">Perjalanan suci menuju Baitullah</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6">
          <div className="text-center mb-4">
            <h2 className="font-display text-xl font-bold text-emerald-900">
              {mode === "login" ? "Masuk ke Akun" : "Daftar Akun Baru"}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {mode === "login" ? "Selamat datang kembali" : "Mulai perjalanan umroh Anda"}
            </p>
          </div>

          <form onSubmit={submit} className="space-y-3">
            {mode === "register" && (
              <>
                <Field label="Nama Lengkap" value={nama} onChange={setNama} placeholder="Contoh: Ahmad Hidayat" required />
                <Field label="No. HP" value={phone} onChange={setPhone} placeholder="0812-3456-7890" />
              </>
            )}
            <Field label="Email" value={email} onChange={setEmail} type="email" placeholder="email@anda.com" required />
            <Field label="Password" value={password} onChange={setPassword} type="password" placeholder="Min. 6 karakter" required />

            {err && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 flex items-start gap-2">
                <span>⚠️</span>
                <span>{err}</span>
              </div>
            )}

            <button type="submit" disabled={busy}
              className="w-full py-3 rounded-2xl font-bold text-white text-sm disabled:opacity-60 active:scale-[0.98] transition-transform"
              style={{ background: "#0d5e3d" }}>
              {busy ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar Sekarang"}
            </button>
          </form>

          {/* Switcher login ↔ register */}
          <div className="relative mt-5 mb-3">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-[11px] text-gray-400 uppercase tracking-wider">atau</span></div>
          </div>

          {mode === "login" ? (
            <button
              onClick={() => { setMode("register"); setErr(""); }}
              className="w-full py-3 rounded-2xl font-bold text-sm border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              Belum punya akun? <span className="underline">Daftar di sini</span>
            </button>
          ) : (
            <button
              onClick={() => { setMode("login"); setErr(""); }}
              className="w-full py-3 rounded-2xl font-bold text-sm border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              Sudah punya akun? <span className="underline">Masuk di sini</span>
            </button>
          )}

          {mode === "login" && (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-[11px] font-semibold text-amber-900 mb-1.5">💡 Demo akun (klik untuk auto-fill):</p>
              <div className="space-y-1">
                <button type="button" onClick={() => fillDemo("ahmad@email.com", "jamaah123")}
                  className="w-full text-left text-[11px] text-amber-800 hover:bg-amber-100 rounded px-2 py-1 transition-colors">
                  → Jamaah/Agen: <b>ahmad@email.com</b> / jamaah123
                </button>
                <button type="button" onClick={() => fillDemo("super@umroh.id", "admin123")}
                  className="w-full text-left text-[11px] text-amber-800 hover:bg-amber-100 rounded px-2 py-1 transition-colors">
                  → Super Admin: <b>super@umroh.id</b> / admin123
                </button>
                <button type="button" onClick={() => fillDemo("admin@umroh.id", "admin123")}
                  className="w-full text-left text-[11px] text-amber-800 hover:bg-amber-100 rounded px-2 py-1 transition-colors">
                  → Admin: <b>admin@umroh.id</b> / admin123
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-white/60 mt-4">v2.0 • Travel Umroh Mitra</p>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, required }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-[11px] font-semibold text-gray-600 mb-1 block">{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} required={required}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
        style={{ background: "#faf6ee" }}
      />
    </div>
  );
}
