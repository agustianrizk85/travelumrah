// Tipis API client dengan token Bearer di localStorage.

const TOKEN_KEY = "umroh.token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(t: string | null) {
  if (t) localStorage.setItem(TOKEN_KEY, t);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function api(
  path: string,
  opts: { method?: string; body?: any; auth?: boolean } = {},
): Promise<any> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (opts.auth !== false) {
    const t = getToken();
    if (t) headers["Authorization"] = "Bearer " + t;
  }
  const res = await fetch("/api" + path, {
    method: opts.method || "GET",
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const text = await res.text();
  const data = text ? safeJson(text) : null;
  if (!res.ok) {
    const msg = (data && data.message) || res.statusText || "Request gagal";
    throw new Error(msg);
  }
  return data;
}

function safeJson(t: string) {
  try { return JSON.parse(t); } catch { return null; }
}

// Endpoints
export const apiAuth = {
  login: (email: string, password: string) => api("/auth/login", { method: "POST", body: { email, password }, auth: false }),
  register: (data: any) => api("/auth/register", { method: "POST", body: data, auth: false }),
  me: () => api("/auth/me"),
  logout: () => api("/auth/logout", { method: "POST" }),
  updateProfile: (data: any) => api("/auth/profile", { method: "PUT", body: data }),
};

export const apiPaket = {
  list: (kategori?: string) => api("/paket" + (kategori ? "?kategori=" + kategori : ""), { auth: false }),
  detail: (id: string) => api("/paket/" + id, { auth: false }),
};

export const apiTabungan = {
  get: () => api("/tabungan"),
  setor: (amount: number, label?: string) => api("/tabungan/setor", { method: "POST", body: { amount, label } }),
  updateTarget: (target_amount: number, target_paket?: string, setor_bulanan?: number) =>
    api("/tabungan/target", { method: "PUT", body: { target_amount, target_paket, setor_bulanan } }),
};

export const apiBooking = {
  list: () => api("/booking"),
  create: (paket_id: string, jumlah_jamaah = 1) => api("/booking", { method: "POST", body: { paket_id, jumlah_jamaah } }),
};

export const apiCicilan = {
  list: () => api("/cicilan"),
  create: (data: any) => api("/cicilan", { method: "POST", body: data }),
};

export const apiDokumen = {
  list: () => api("/dokumen"),
  upload: (data: any) => api("/dokumen", { method: "POST", body: data }),
};

export const apiFamily = {
  list: () => api("/family"),
  create: (data: any) => api("/family", { method: "POST", body: data }),
  update: (id: string, data: any) => api("/family/" + id, { method: "PUT", body: data }),
  remove: (id: string) => api("/family/" + id, { method: "DELETE" }),
};

export const apiNotif = {
  list: () => api("/notifikasi"),
  readAll: () => api("/notifikasi/read-all", { method: "POST" }),
};

export const apiPublic = {
  banner: () => api("/banner", { auth: false }),
  doa: (kategori?: string) => api("/doa" + (kategori && kategori !== "all" ? "?kategori=" + kategori : ""), { auth: false }),
  kajian: () => api("/kajian", { auth: false }),
  komunitas: () => api("/komunitas", { auth: false }),
};

export const apiAdmin = {
  stats: () => api("/admin/stats"),
  jamaah: () => api("/admin/jamaah"),
  booking: () => api("/admin/booking"),
  users: (role?: string) => api("/admin/users" + (role ? "?role=" + role : "")),
  createUser: (data: any) => api("/admin/users", { method: "POST", body: data }),
  updateUser: (id: string, data: any) => api("/admin/users/" + id, { method: "PUT", body: data }),
  deleteUser: (id: string) => api("/admin/users/" + id, { method: "DELETE" }),
};
