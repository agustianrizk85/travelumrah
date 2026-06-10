import { useEffect, useState } from "react";
import { ChevronLeft, Bell, Check, AlertCircle, Tag, Info } from "lucide-react";
import { apiNotif } from "./lib/api";

type Notif = {
  id: string; tipe: string; judul: string; pesan: string;
  link?: string; dibaca: number; created_at: string;
};

export default function NotifPage({ onBack }: { onBack: () => void }) {
  const [list, setList] = useState<Notif[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const r = await apiNotif.list();
      setList(r.notifikasi || []);
    } catch {} finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function readAll() {
    await apiNotif.readAll();
    load();
  }

  const iconFor = (t: string) =>
    t === "success" ? <Check size={16} className="text-emerald-700" />
    : t === "warning" || t === "danger" ? <AlertCircle size={16} className="text-amber-700" />
    : t === "promo" ? <Tag size={16} className="text-rose-700" />
    : <Info size={16} className="text-sky-700" />;

  const bgFor = (t: string) =>
    t === "success" ? "bg-emerald-50"
    : t === "warning" || t === "danger" ? "bg-amber-50"
    : t === "promo" ? "bg-rose-50"
    : "bg-sky-50";

  return (
    <div className="min-h-full pb-6" style={{ background: "#faf6ee" }}>
      <div className="sticky top-0 z-30 bg-[#faf6ee]/95 backdrop-blur-xl border-b border-[#f3ecdb]">
        <div className="flex items-center justify-between px-4 py-3.5">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
            <ChevronLeft size={20} />
          </button>
          <h1 className="font-display text-lg font-semibold">Notifikasi</h1>
          <button onClick={readAll} className="text-[11px] font-bold text-emerald-800">Tandai semua</button>
        </div>
      </div>

      <div className="px-4 pt-4 space-y-2">
        {loading ? (
          <p className="text-center text-sm text-gray-400 mt-10">Memuat...</p>
        ) : list.length === 0 ? (
          <div className="text-center py-16">
            <Bell size={36} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-400">Belum ada notifikasi</p>
          </div>
        ) : list.map(n => (
          <div key={n.id} className={`rounded-2xl p-3 border ${n.dibaca ? "bg-white border-[#f3ecdb]" : `${bgFor(n.tipe)} border-transparent`} flex gap-3`}>
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
              {iconFor(n.tipe)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-2">
                <p className="font-semibold text-sm">{n.judul}</p>
                {!n.dibaca && <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0 mt-1.5" />}
              </div>
              <p className="text-xs text-gray-600 mt-0.5">{n.pesan}</p>
              <p className="text-[10px] text-gray-400 mt-1">{new Date(n.created_at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
