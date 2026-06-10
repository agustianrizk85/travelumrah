import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Users, Package, Wallet, FileText, Settings, LogOut,
  ChevronDown, ChevronRight, Search, Bell, Plus, Filter, MoreVertical,
  TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, DollarSign,
  CheckCircle, Clock, XCircle, AlertCircle, Calendar, MapPin, Phone,
  Mail, Edit, Trash2, Eye, Download, Upload, Share2, Copy, Check,
  Link2, Image, Tag, Gift, Award, Target, Activity, BarChart3,
  PieChart as PieIcon, FileSpreadsheet, Receipt, CreditCard, Crown,
  Briefcase, ClipboardList, ClipboardCheck, UserCheck, Coffee,
  TrendingUp as TrendUp, Megaphone, Palette, Layout, Shield, Lock,
  ChevronLeft, X, Send, ExternalLink, Star, Flame, Zap, Building2,
  CalendarDays, Timer, BookOpen, Banknote, Save, User
} from 'lucide-react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

// ============================================================
// STYLES
// ============================================================
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
    
    :root {
      --emerald-deep: #082f1f;
      --emerald-dark: #0a4a30;
      --emerald: #0d5e3d;
      --emerald-light: #1a7a52;
      --emerald-pale: #e8f0ec;
      --gold: #c9a961;
      --gold-light: #e0c896;
      --gold-dark: #9a7e3f;
      --gold-pale: #f5edd9;
      --cream: #f8f5ef;
      --cream-warm: #efe9d9;
      --paper: #ffffff;
      --ink: #1a1a1a;
      --ink-soft: #4a4a4a;
      --ink-mute: #8a8a8a;
      --ink-faint: #c0c0c0;
      --line: #e8e3d4;
      --danger: #a23b3b;
      --danger-pale: #fce8e8;
      --warning: #b8862b;
      --warning-pale: #fdf3dd;
    }
    
    * { -webkit-tap-highlight-color: transparent; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; }
    
    .font-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .font-body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }
    
    .scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
    .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
    .scrollbar-thin::-webkit-scrollbar-thumb { background: var(--line); border-radius: 3px; }
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
    
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes modalIn { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
    @keyframes toastIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .fade-in { animation: fadeIn 0.4s ease-out forwards; }
    .modal-in { animation: modalIn 0.25s ease-out forwards; }
    .toast-in { animation: toastIn 0.3s ease-out forwards; }
    
    .pattern-dots {
      background-image: radial-gradient(circle, rgba(13, 94, 61, 0.04) 1px, transparent 1px);
      background-size: 20px 20px;
    }
  `}</style>
);

// ============================================================
// ROLES & PERMISSIONS
// ============================================================
const ROLES = {
  super_admin: { label: 'Super Admin', color: 'var(--gold-dark)', icon: Crown, desc: 'Akses penuh seluruh sistem', menu: ['dashboard', 'users', 'roles', 'jamaah', 'packages', 'transactions', 'commission', 'finance', 'rab', 'tasks', 'kpi', 'attendance', 'reports', 'affiliate', 'landing', 'banner', 'coupon', 'settings'] },
  admin: { label: 'Admin', color: 'var(--emerald)', icon: Shield, desc: 'Kelola data operasional', menu: ['dashboard', 'jamaah', 'packages', 'transactions', 'reports', 'settings'] },
  finance: { label: 'Finance', color: 'var(--gold-dark)', icon: Banknote, desc: 'Manajemen keuangan & komisi', menu: ['dashboard', 'finance', 'commission', 'rab', 'transactions', 'reports'] },
  agen: { label: 'Agen', color: 'var(--emerald-light)', icon: Award, desc: 'Affiliate & promosi', menu: ['dashboard', 'commission', 'affiliate', 'landing', 'banner', 'coupon'] },
  management: { label: 'Management/HRD', color: 'var(--emerald-deep)', icon: Briefcase, desc: 'Task manager & SDM', menu: ['dashboard', 'tasks', 'kpi', 'attendance', 'reports'] }
};

const MENU_ITEMS = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard, group: 'overview' },
  users: { label: 'Manajemen User', icon: Users, group: 'admin' },
  roles: { label: 'Roles & Permission', icon: Lock, group: 'admin' },
  jamaah: { label: 'Data Jamaah', icon: UserCheck, group: 'data' },
  packages: { label: 'Paket Umroh & Haji', icon: Package, group: 'data' },
  transactions: { label: 'Transaksi', icon: Receipt, group: 'data' },
  commission: { label: 'Komisi & Bonus', icon: Gift, group: 'finance' },
  finance: { label: 'Keuangan', icon: Wallet, group: 'finance' },
  rab: { label: 'RAB & Budget', icon: FileSpreadsheet, group: 'finance' },
  tasks: { label: 'Task Manager', icon: ClipboardList, group: 'hr' },
  kpi: { label: 'KPI Karyawan', icon: Target, group: 'hr' },
  attendance: { label: 'Absensi', icon: Clock, group: 'hr' },
  reports: { label: 'Laporan', icon: FileText, group: 'reports' },
  affiliate: { label: 'Link Affiliate', icon: Link2, group: 'promo' },
  landing: { label: 'Landing Page', icon: Layout, group: 'promo' },
  banner: { label: 'Banner Library', icon: Image, group: 'promo' },
  coupon: { label: 'Kupon & Voucher', icon: Tag, group: 'promo' },
  settings: { label: 'Pengaturan', icon: Settings, group: 'system' },
};

const GROUP_LABELS = {
  overview: 'Overview', admin: 'Administrasi', data: 'Data Operasional',
  finance: 'Keuangan', hr: 'Manajemen SDM', reports: 'Laporan',
  promo: 'Promosi & Affiliate', system: 'Sistem'
};

// ============================================================
// UTILITIES & DATA
// ============================================================
const formatIDR = (n) => 'Rp ' + (n || 0).toLocaleString('id-ID');
const formatShort = (n) => {
  if (n >= 1e9) return 'Rp ' + (n/1e9).toFixed(1) + 'M';
  if (n >= 1e6) return 'Rp ' + (n/1e6).toFixed(1) + 'jt';
  if (n >= 1e3) return 'Rp ' + (n/1e3).toFixed(0) + 'rb';
  return 'Rp ' + n;
};

const REVENUE_DATA = [
  { month: 'Jan', revenue: 245000000, profit: 38000000 },
  { month: 'Feb', revenue: 312000000, profit: 52000000 },
  { month: 'Mar', revenue: 478000000, profit: 78000000 },
  { month: 'Apr', revenue: 524000000, profit: 86000000 },
  { month: 'Mei', revenue: 689000000, profit: 124000000 },
];

const PACKAGE_DIST = [
  { name: 'Umroh Reguler', value: 142, color: '#0d5e3d' },
  { name: 'Backpacker', value: 67, color: '#1a7a52' },
  { name: 'Premium Plus', value: 38, color: '#c9a961' },
  { name: 'Haji Furoda', value: 12, color: '#9a7e3f' },
];

const CASHFLOW_DATA = [
  { day: 'Sen', masuk: 45, keluar: 28 }, { day: 'Sel', masuk: 62, keluar: 35 },
  { day: 'Rab', masuk: 38, keluar: 42 }, { day: 'Kam', masuk: 78, keluar: 31 },
  { day: 'Jum', masuk: 95, keluar: 48 }, { day: 'Sab', masuk: 52, keluar: 24 },
  { day: 'Min', masuk: 32, keluar: 18 },
];

const INITIAL_USERS = [
  { id: 1, name: 'Sutarno Wahyudi', email: 'sutarno@travel.id', role: 'super_admin', status: 'aktif', join: '12 Jan 2024', phone: '0812-1111-1111' },
  { id: 2, name: 'Rini Kusumawati', email: 'rini@travel.id', role: 'admin', status: 'aktif', join: '03 Mar 2024', phone: '0812-2222-2222' },
  { id: 3, name: 'Hendra Pratama', email: 'hendra@travel.id', role: 'finance', status: 'aktif', join: '15 Apr 2024', phone: '0812-3333-3333' },
  { id: 4, name: 'Ahmad Hidayat', email: 'ahmad.h@gmail.com', role: 'agen', status: 'aktif', join: '20 Jul 2024', phone: '0812-4444-4444' },
  { id: 5, name: 'Siti Maryam', email: 'siti.m@gmail.com', role: 'agen', status: 'aktif', join: '08 Sep 2024', phone: '0812-5555-5555' },
  { id: 6, name: 'Bagus Setiawan', email: 'bagus@travel.id', role: 'management', status: 'aktif', join: '11 Nov 2024', phone: '0812-6666-6666' },
  { id: 7, name: 'Dewi Lestari', email: 'dewi@travel.id', role: 'admin', status: 'nonaktif', join: '02 Feb 2024', phone: '0812-7777-7777' },
];

const INITIAL_JAMAAH = [
  { id: 1, name: 'H. Mahmud Ali', phone: '0812-3456-7890', package: 'Umroh Reguler 9H', status: 'lunas', total: 32500000, paid: 32500000, departure: '15 Jun 2026', nik: '3201111111111111' },
  { id: 2, name: 'Hj. Aminah Sari', phone: '0813-9876-5432', package: 'Premium 12H', status: 'cicilan', total: 45900000, paid: 18000000, departure: '22 Jul 2026', nik: '3202222222222222' },
  { id: 3, name: 'Bapak Sudirman', phone: '0821-1111-2222', package: 'Backpacker 9H', status: 'lunas', total: 22500000, paid: 22500000, departure: '20 Jun 2026', nik: '3203333333333333' },
  { id: 4, name: 'Ibu Fatimah', phone: '0822-3333-4444', package: 'Haji Furoda VVIP', status: 'cicilan', total: 295000000, paid: 88500000, departure: '01 Jun 2026', nik: '3204444444444444' },
  { id: 5, name: 'H. Rahmat Hakim', phone: '0856-5555-6666', package: 'Umroh Plus Turki', status: 'dp', total: 52000000, paid: 10000000, departure: '10 Agt 2026', nik: '3205555555555555' },
];

const INITIAL_PACKAGES = [
  { id: 1, name: 'Umroh Reguler 9 Hari', price: 32500000, type: 'Umroh', seats: 50, booked: 42, status: 'aktif', date: '15 Jun 2026' },
  { id: 2, name: 'Umroh Premium 12 Hari', price: 45900000, type: 'Umroh', seats: 30, booked: 25, status: 'aktif', date: '22 Jul 2026' },
  { id: 3, name: 'Backpacker Hemat', price: 22500000, type: 'Backpacker', seats: 40, booked: 25, status: 'aktif', date: '20 Jun 2026' },
  { id: 4, name: 'Haji Furoda VVIP', price: 295000000, type: 'Haji', seats: 10, booked: 7, status: 'aktif', date: '01 Jun 2026' },
  { id: 5, name: 'Umroh Plus Turki', price: 52000000, type: 'Umroh Plus', seats: 25, booked: 13, status: 'aktif', date: '10 Agt 2026' },
];

const INITIAL_TRANSACTIONS = [
  { id: 'TRX0001', type: 'masuk', label: 'Pelunasan H. Mahmud Ali', amount: 14500000, date: '12 Mei 2026', method: 'Transfer BSI' },
  { id: 'TRX0002', type: 'masuk', label: 'DP Cicilan Hj. Aminah', amount: 5000000, date: '12 Mei 2026', method: 'VA BSI' },
  { id: 'TRX0003', type: 'keluar', label: 'Pembayaran Hotel Movenpick', amount: 78000000, date: '11 Mei 2026', method: 'Wire SAR' },
  { id: 'TRX0004', type: 'keluar', label: 'Komisi Agen Mei', amount: 24500000, date: '10 Mei 2026', method: 'Transfer' },
  { id: 'TRX0005', type: 'masuk', label: 'Pelunasan Ibu Fatimah', amount: 30000000, date: '10 Mei 2026', method: 'Transfer BCA' },
];

const INITIAL_COMMISSIONS = [
  { id: 1, agen: 'Ahmad Hidayat', level: 'Gold', jamaah: 24, total: 12750000, pending: 2400000, status: 'aktif' },
  { id: 2, agen: 'Siti Maryam', level: 'Silver', jamaah: 12, total: 5400000, pending: 850000, status: 'aktif' },
  { id: 3, agen: 'Budi Santoso', level: 'Bronze', jamaah: 4, total: 980000, pending: 0, status: 'aktif' },
  { id: 4, agen: 'Fitri Andini', level: 'Silver', jamaah: 9, total: 4200000, pending: 1200000, status: 'aktif' },
  { id: 5, agen: 'Rahmat Putra', level: 'Platinum', jamaah: 35, total: 28900000, pending: 4500000, status: 'aktif' },
];

const INITIAL_RAB = [
  { id: 1, kategori: 'Operasional Kantor', budget: 45000000, terpakai: 32500000 },
  { id: 2, kategori: 'Marketing & Promosi', budget: 80000000, terpakai: 67200000 },
  { id: 3, kategori: 'Komisi Agen', budget: 150000000, terpakai: 124000000 },
  { id: 4, kategori: 'Penggajian SDM', budget: 95000000, terpakai: 95000000 },
  { id: 5, kategori: 'Akomodasi Saudi', budget: 480000000, terpakai: 312000000 },
  { id: 6, kategori: 'Pengembangan IT', budget: 25000000, terpakai: 18500000 },
];

const INITIAL_TASKS = [
  { id: 1, title: 'Follow-up jamaah Furoda Juni', assignee: 'Rini K.', priority: 'high', deadline: '15 Mei 2026', status: 'progress', progress: 60 },
  { id: 2, title: 'Update brosur paket 2027', assignee: 'Bagus S.', priority: 'medium', deadline: '20 Mei 2026', status: 'progress', progress: 30 },
  { id: 3, title: 'Audit keuangan Q1 2026', assignee: 'Hendra P.', priority: 'high', deadline: '18 Mei 2026', status: 'done', progress: 100 },
  { id: 4, title: 'Pelatihan agen baru batch 5', assignee: 'Bagus S.', priority: 'medium', deadline: '25 Mei 2026', status: 'todo', progress: 0 },
  { id: 5, title: 'Kontrak hotel Movenpick 2027', assignee: 'Sutarno W.', priority: 'high', deadline: '30 Mei 2026', status: 'progress', progress: 45 },
  { id: 6, title: 'Desain banner promo Ramadhan', assignee: 'Dewi L.', priority: 'low', deadline: '22 Mei 2026', status: 'todo', progress: 0 },
];

const INITIAL_KPI = [
  { id: 1, name: 'Rini Kusumawati', role: 'Admin', target: 50, achieved: 47 },
  { id: 2, name: 'Hendra Pratama', role: 'Finance', target: 100, achieved: 92 },
  { id: 3, name: 'Bagus Setiawan', role: 'Management', target: 80, achieved: 78 },
  { id: 4, name: 'Ahmad Hidayat', role: 'Agen Gold', target: 30, achieved: 24 },
  { id: 5, name: 'Siti Maryam', role: 'Agen Silver', target: 15, achieved: 12 },
];

const INITIAL_AFFILIATE = [
  { id: 1, name: 'Umroh Reguler Mei', url: 'travel.id/ref/AHMAD2026/umroh-mei', clicks: 1247, conv: 18, earning: 6750000 },
  { id: 2, name: 'Backpacker Promo', url: 'travel.id/ref/AHMAD2026/backpacker', clicks: 892, conv: 12, earning: 2400000 },
  { id: 3, name: 'Haji Furoda 2026', url: 'travel.id/ref/AHMAD2026/furoda', clicks: 245, conv: 2, earning: 4200000 },
];

const INITIAL_LANDING = [
  { id: 1, name: 'Umroh Ramadhan 2026', url: '/lp/ramadhan-26', views: 12450, conversion: 4.2, status: 'aktif' },
  { id: 2, name: 'Haji Furoda Premium', url: '/lp/furoda', views: 5230, conversion: 2.1, status: 'aktif' },
  { id: 3, name: 'Backpacker Muda', url: '/lp/backpacker', views: 8970, conversion: 3.8, status: 'aktif' },
  { id: 4, name: 'Cicilan Tanpa Bunga', url: '/lp/cicilan', views: 6720, conversion: 5.1, status: 'draft' },
];

const INITIAL_COUPONS = [
  { id: 1, code: 'RAMADHAN26', discount: '5%', max: 'Rp 2.5jt', used: 47, quota: 100, status: 'aktif', expires: '30 Mei 2026' },
  { id: 2, code: 'NEWAGEN10', discount: '10%', max: 'Rp 5jt', used: 23, quota: 50, status: 'aktif', expires: '15 Jun 2026' },
  { id: 3, code: 'CICILAN0', discount: '0% Margin', max: 'Cicilan', used: 89, quota: 200, status: 'aktif', expires: '31 Jul 2026' },
  { id: 4, code: 'KELUARGA15', discount: '15%', max: 'Rp 7jt', used: 12, quota: 30, status: 'aktif', expires: '20 Jun 2026' },
];

const ATTENDANCE = [
  { name: 'Rini Kusumawati', date: '13 Mei 2026', in: '08:02', out: '17:15', status: 'tepat waktu', hours: '9j 13m' },
  { name: 'Hendra Pratama', date: '13 Mei 2026', in: '07:58', out: '17:30', status: 'tepat waktu', hours: '9j 32m' },
  { name: 'Bagus Setiawan', date: '13 Mei 2026', in: '08:25', out: '17:05', status: 'terlambat', hours: '8j 40m' },
  { name: 'Dewi Lestari', date: '13 Mei 2026', in: '08:00', out: '-', status: 'aktif', hours: '5j 20m' },
  { name: 'Sutarno Wahyudi', date: '13 Mei 2026', in: '07:45', out: '-', status: 'aktif', hours: '5j 35m' },
];

const BANNERS = [
  { name: 'Banner Hero Ramadhan', size: '1920x600', downloads: 247, format: 'JPG, PSD' },
  { name: 'Story Instagram Umroh', size: '1080x1920', downloads: 1840, format: 'JPG, PNG' },
  { name: 'Feed IG Square', size: '1080x1080', downloads: 967, format: 'JPG' },
  { name: 'WA Status Promo', size: '1080x1920', downloads: 2340, format: 'JPG' },
  { name: 'Spanduk Outdoor', size: '6000x2000', downloads: 89, format: 'PDF, AI' },
  { name: 'Brosur A4 Lipat 3', size: '2100x2970', downloads: 134, format: 'PDF, AI' },
];

// ============================================================
// REUSABLE COMPONENTS
// ============================================================
const StatCard = ({ label, value, change, icon: Icon, accent = 'emerald', sub }) => {
  const accentMap = { emerald: 'var(--emerald)', gold: 'var(--gold-dark)', light: 'var(--emerald-light)', danger: 'var(--danger)' };
  return (
    <div className="bg-white rounded-2xl p-5 border border-[var(--line)]">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background: `${accentMap[accent]}15`}}>
          <Icon size={20} style={{color: accentMap[accent]}} />
        </div>
        {change !== undefined && (
          <span className={`text-xs font-bold flex items-center gap-0.5 ${change >= 0 ? 'text-[var(--emerald)]' : 'text-[var(--danger)]'}`}>
            {change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{Math.abs(change)}%
          </span>
        )}
      </div>
      <p className="font-body text-xs text-[var(--ink-mute)] uppercase tracking-wider">{label}</p>
      <p className="font-display text-2xl font-bold mt-1">{value}</p>
      {sub && <p className="font-body text-[11px] text-[var(--ink-mute)] mt-1">{sub}</p>}
    </div>
  );
};

const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-[var(--cream-warm)] text-[var(--ink-soft)]',
    success: 'bg-[var(--emerald)]/10 text-[var(--emerald)]',
    warning: 'bg-[var(--warning-pale)] text-[var(--warning)]',
    danger: 'bg-[var(--danger-pale)] text-[var(--danger)]',
    gold: 'bg-[var(--gold-pale)] text-[var(--gold-dark)]',
    info: 'bg-blue-50 text-blue-700',
  };
  return <span className={`inline-flex items-center text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${variants[variant]}`}>{children}</span>;
};

const Btn = ({ children, variant = 'primary', icon: Icon, onClick, className = '', size = 'md', type }) => {
  const variants = {
    primary: 'bg-[var(--emerald)] text-white hover:bg-[var(--emerald-dark)]',
    gold: 'bg-[var(--gold-dark)] text-white hover:bg-[var(--gold)]',
    outline: 'border border-[var(--line)] text-[var(--ink)] bg-white hover:bg-[var(--cream)]',
    ghost: 'text-[var(--ink-soft)] hover:bg-[var(--cream-warm)]',
    danger: 'bg-[var(--danger)] text-white hover:opacity-90',
  };
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-5 py-3 text-base' };
  return (
    <button type={type} onClick={onClick} className={`font-body font-semibold rounded-xl transition-all active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${variants[variant]} ${sizes[size]} ${className}`}>
      {Icon && <Icon size={size === 'sm' ? 14 : 16} />}{children}
    </button>
  );
};

const PageHeader = ({ title, desc, action }) => (
  <div className="flex items-start justify-between mb-6 pb-5 border-b border-[var(--line)]">
    <div>
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      {desc && <p className="font-body text-sm text-[var(--ink-mute)] mt-1">{desc}</p>}
    </div>
    {action}
  </div>
);

const ChartCard = ({ title, subtitle, children, action }) => (
  <div className="bg-white rounded-2xl p-5 border border-[var(--line)]">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        {subtitle && <p className="font-body text-xs text-[var(--ink-mute)] mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
    {children}
  </div>
);

// Modal (large form)
const Modal = ({ open, onClose, title, children, footer, size = 'md' }) => {
  if (!open) return null;
  const sizeClass = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' }[size];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className={`bg-white w-full ${sizeClass} rounded-3xl max-h-[90vh] flex flex-col modal-in`} onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-[var(--line)] flex items-center justify-between">
          <h3 className="font-display text-xl font-bold">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[var(--cream-warm)] flex items-center justify-center hover:bg-[var(--line)]"><X size={16} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">{children}</div>
        {footer && <div className="p-5 border-t border-[var(--line)] flex gap-2 justify-end">{footer}</div>}
      </div>
    </div>
  );
};

// Confirm Dialog
const ConfirmDialog = ({ open, onClose, onConfirm, title, message, danger }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-md w-full modal-in" onClick={e => e.stopPropagation()}>
        <div className={`w-12 h-12 rounded-full ${danger ? 'bg-[var(--danger-pale)]' : 'bg-[var(--emerald)]/10'} flex items-center justify-center mb-3`}>
          <AlertCircle size={22} className={danger ? 'text-[var(--danger)]' : 'text-[var(--emerald)]'} />
        </div>
        <h3 className="font-display font-bold text-xl">{title}</h3>
        <p className="font-body text-sm text-[var(--ink-soft)] mt-1">{message}</p>
        <div className="flex gap-2 mt-5 justify-end">
          <Btn variant="ghost" onClick={onClose}>Batal</Btn>
          <Btn variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>Konfirmasi</Btn>
        </div>
      </div>
    </div>
  );
};

// Toast
const Toast = ({ msg, show, type = 'success' }) => {
  if (!show) return null;
  const colors = {
    success: 'bg-[var(--emerald)]',
    danger: 'bg-[var(--danger)]',
    warning: 'bg-[var(--warning)]'
  };
  return (
    <div className={`fixed bottom-6 right-6 ${colors[type]} text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl z-[100] toast-in flex items-center gap-2`}>
      {type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}{msg}
    </div>
  );
};

// Form Input
const Input = ({ label, value, onChange, type = 'text', placeholder, required }) => (
  <div className="mb-4">
    {label && (
      <label className="font-body text-xs font-semibold text-[var(--ink-soft)] mb-1.5 block">
        {label}{required && <span className="text-[var(--danger)] ml-0.5">*</span>}
      </label>
    )}
    <input
      type={type}
      value={value || ''}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-[var(--cream)] border border-[var(--line)] rounded-xl px-3 py-2.5 font-body text-sm focus:outline-none focus:border-[var(--emerald)] focus:bg-white"
    />
  </div>
);

const Select = ({ label, value, onChange, options, required }) => (
  <div className="mb-4">
    {label && <label className="font-body text-xs font-semibold text-[var(--ink-soft)] mb-1.5 block">{label}{required && <span className="text-[var(--danger)] ml-0.5">*</span>}</label>}
    <select value={value} onChange={onChange} className="w-full bg-[var(--cream)] border border-[var(--line)] rounded-xl px-3 py-2.5 font-body text-sm focus:outline-none focus:border-[var(--emerald)] focus:bg-white">
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Textarea = ({ label, value, onChange, rows = 3, placeholder }) => (
  <div className="mb-4">
    {label && <label className="font-body text-xs font-semibold text-[var(--ink-soft)] mb-1.5 block">{label}</label>}
    <textarea value={value || ''} onChange={onChange} rows={rows} placeholder={placeholder} className="w-full bg-[var(--cream)] border border-[var(--line)] rounded-xl px-3 py-2.5 font-body text-sm focus:outline-none focus:border-[var(--emerald)] focus:bg-white resize-none" />
  </div>
);

// ============================================================
// DASHBOARD VIEWS
// ============================================================
const DashboardView = ({ role, setActiveMenu }) => {
  const [stats, setStats] = useState({ revenue: 0, jamaah: 0, booking_active: 0, paket_active: 0 });
  useEffect(() => {
    import('./lib/api').then(m => m.apiAdmin.stats().then(r => setStats(r.stats)).catch(() => {}));
  }, []);
  if (role === 'super_admin') {
    return (
      <div className="fade-in">
        <PageHeader title="Dashboard Super Admin" desc="Overview seluruh operasional travel umroh" action={<Btn variant="primary" icon={Download} size="sm">Export Laporan</Btn>} />
        
        {/* Quick Access Shortcuts */}
        <div className="bg-gradient-to-r from-[var(--emerald)] to-[var(--emerald-light)] rounded-2xl p-5 mb-6 text-white">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-display text-lg font-bold">Pintasan Cepat</p>
              <p className="font-body text-xs opacity-80">Klik untuk kelola data (tambah, edit, hapus)</p>
            </div>
            <Zap size={28} className="opacity-60" />
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[
              { key: 'users', label: 'User', icon: Users },
              { key: 'jamaah', label: 'Jamaah', icon: UserCheck },
              { key: 'packages', label: 'Paket', icon: Package },
              { key: 'transactions', label: 'Transaksi', icon: Receipt },
              { key: 'tasks', label: 'Task', icon: ClipboardList },
              { key: 'coupon', label: 'Kupon', icon: Tag },
            ].map(s => (
              <button key={s.key} onClick={() => setActiveMenu(s.key)} className="bg-white/10 hover:bg-white/20 backdrop-blur rounded-xl p-3 flex flex-col items-center gap-1.5 transition-all active:scale-95">
                <s.icon size={20} />
                <span className="font-body text-xs font-semibold">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Revenue" value="Rp 2.25M" change={18.5} icon={DollarSign} sub="Mei 2026" />
          <StatCard label="Total Jamaah" value="259" change={12.3} icon={Users} accent="gold" sub="Aktif terdaftar" />
          <StatCard label="Komisi Agen" value="Rp 52.2jt" change={-3.2} icon={Gift} accent="light" sub="Belum cair" />
          <StatCard label="Profit Margin" value="18.7%" change={2.4} icon={TrendUp} sub="vs target 17%" />
        </div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-2">
            <ChartCard title="Revenue & Profit" subtitle="5 bulan terakhir">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d5e3d" stopOpacity={0.3}/><stop offset="100%" stopColor="#0d5e3d" stopOpacity={0}/></linearGradient>
                    <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9a961" stopOpacity={0.3}/><stop offset="100%" stopColor="#c9a961" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e3d4" />
                  <XAxis dataKey="month" stroke="#8a8a8a" style={{fontSize: 11}} />
                  <YAxis stroke="#8a8a8a" style={{fontSize: 11}} tickFormatter={(v) => `${v/1e6}jt`} />
                  <Tooltip contentStyle={{borderRadius: 12, border: '1px solid #e8e3d4', fontSize: 12}} formatter={(v) => formatShort(v)} />
                  <Area type="monotone" dataKey="revenue" stroke="#0d5e3d" strokeWidth={2.5} fill="url(#grad1)" name="Revenue" />
                  <Area type="monotone" dataKey="profit" stroke="#c9a961" strokeWidth={2.5} fill="url(#grad2)" name="Profit" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
          <ChartCard title="Distribusi Paket" subtitle="Bulan ini">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={PACKAGE_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={2} dataKey="value">
                  {PACKAGE_DIST.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{borderRadius: 12, border: '1px solid #e8e3d4', fontSize: 12}} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {PACKAGE_DIST.map((p, i) => (
                <div key={i} className="flex items-center justify-between text-xs font-body">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-sm" style={{background: p.color}} /><span className="text-[var(--ink-soft)]">{p.name}</span></div>
                  <span className="font-bold">{p.value}</span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <ChartCard title="Cash Flow Mingguan" subtitle="Dalam juta rupiah">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={CASHFLOW_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8e3d4" />
                <XAxis dataKey="day" stroke="#8a8a8a" style={{fontSize: 11}} />
                <YAxis stroke="#8a8a8a" style={{fontSize: 11}} />
                <Tooltip contentStyle={{borderRadius: 12, border: '1px solid #e8e3d4', fontSize: 12}} />
                <Bar dataKey="masuk" fill="#0d5e3d" radius={[4,4,0,0]} name="Masuk" />
                <Bar dataKey="keluar" fill="#c9a961" radius={[4,4,0,0]} name="Keluar" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
          <div className="bg-white rounded-2xl p-5 border border-[var(--line)]">
            <h3 className="font-display text-lg font-semibold mb-4">Aktivitas Terkini</h3>
            <div className="space-y-3">
              {[
                { icon: UserCheck, text: 'Siti Maryam mendaftarkan jamaah baru', time: '15 menit lalu', color: 'var(--emerald)' },
                { icon: DollarSign, text: 'Pelunasan Rp 14.5jt dari H. Mahmud', time: '32 menit lalu', color: 'var(--gold-dark)' },
                { icon: Gift, text: 'Pencairan komisi 5 agen disetujui', time: '1 jam lalu', color: 'var(--emerald-light)' },
                { icon: AlertCircle, text: 'RAB Akomodasi capai 65%', time: '2 jam lalu', color: 'var(--warning)' },
                { icon: Package, text: 'Paket Umroh Plus Turki ditambahkan', time: '3 jam lalu', color: 'var(--emerald)' },
              ].map((a, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center" style={{background: `${a.color}15`}}><a.icon size={14} style={{color: a.color}} /></div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm">{a.text}</p>
                    <p className="font-body text-[11px] text-[var(--ink-mute)] mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (role === 'admin') {
    return (
      <div className="fade-in">
        <PageHeader title="Dashboard Admin" desc="Kelola data jamaah, paket, dan transaksi" />
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Jamaah Aktif" value="259" icon={UserCheck} change={12} />
          <StatCard label="Paket Aktif" value="14" icon={Package} accent="gold" />
          <StatCard label="Transaksi Hari Ini" value="23" icon={Receipt} accent="light" change={8} />
          <StatCard label="Belum Lunas" value="47" icon={AlertCircle} accent="danger" />
        </div>
        <div className="bg-[var(--gold-pale)] border border-[var(--gold)]/30 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Lock size={20} className="text-[var(--gold-dark)] mt-0.5" />
            <div>
              <p className="font-display font-semibold">Akses Terbatas</p>
              <p className="font-body text-sm text-[var(--ink-soft)] mt-1">Role Admin tidak memiliki akses ke modul Komisi, Keuangan, RAB, dan Manajemen User.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (role === 'finance') {
    return (
      <div className="fade-in">
        <PageHeader title="Dashboard Finance" desc="Manajemen keuangan, RAB, dan pencairan komisi" action={<Btn variant="gold" icon={Banknote} size="sm">Cairkan Komisi</Btn>} />
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Kas Masuk Mei" value="Rp 689jt" change={31.4} icon={ArrowDownLeft} />
          <StatCard label="Kas Keluar Mei" value="Rp 412jt" change={18.2} icon={ArrowUpRight} accent="gold" />
          <StatCard label="Net Cash Flow" value="Rp 277jt" change={45.8} icon={Wallet} accent="light" />
          <StatCard label="Komisi Tertunda" value="Rp 52.2jt" icon={Clock} accent="danger" sub="12 agen menunggu" />
        </div>
        <ChartCard title="Cash Flow 7 Hari">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={CASHFLOW_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e3d4" />
              <XAxis dataKey="day" stroke="#8a8a8a" style={{fontSize: 11}} />
              <YAxis stroke="#8a8a8a" style={{fontSize: 11}} />
              <Tooltip contentStyle={{borderRadius: 12, border: '1px solid #e8e3d4', fontSize: 12}} />
              <Line type="monotone" dataKey="masuk" stroke="#0d5e3d" strokeWidth={3} dot={{r:5}} name="Masuk (jt)" />
              <Line type="monotone" dataKey="keluar" stroke="#c9a961" strokeWidth={3} dot={{r:5}} name="Keluar (jt)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    );
  }
  
  if (role === 'agen') {
    return (
      <div className="fade-in">
        <PageHeader title="Dashboard Agen" desc="Performa affiliate & komisi Anda" />
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="Komisi Bulan Ini" value="Rp 4.2jt" change={28} icon={Gift} accent="gold" />
          <StatCard label="Jamaah Diakuisisi" value="8" change={14} icon={UserCheck} sub="dari 30 target" />
          <StatCard label="Klik Affiliate" value="2,951" change={12} icon={Link2} accent="light" />
          <StatCard label="Conversion Rate" value="3.4%" change={0.8} icon={Target} />
        </div>
        <div className="bg-gradient-to-br from-[var(--gold-dark)] to-[var(--gold)] rounded-2xl p-6 text-white">
          <p className="font-body text-xs uppercase tracking-widest opacity-80">Status Agen</p>
          <div className="flex items-center gap-2 mt-1"><Crown size={24} /><p className="font-display text-3xl font-bold">GOLD ★★★</p></div>
          <p className="font-body text-sm opacity-90 mt-2">7 jamaah lagi untuk naik ke Platinum (10% komisi)</p>
        </div>
      </div>
    );
  }
  
  // management
  return (
    <div className="fade-in">
      <PageHeader title="Dashboard Management" desc="Task manager & SDM" />
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Task Aktif" value="18" icon={ClipboardList} change={5} />
        <StatCard label="Selesai Minggu Ini" value="12" icon={CheckCircle} accent="light" change={20} />
        <StatCard label="Karyawan Hadir" value="14/16" icon={UserCheck} accent="gold" sub="13 Mei 2026" />
        <StatCard label="Avg KPI Score" value="89%" icon={Target} change={3.2} sub="dari target 85%" />
      </div>
    </div>
  );
};

// ============================================================
// USERS — Full CRUD
// ============================================================
const UsersView = ({ showToast }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ nama: '', email: '', phone: '', role: 'admin', password: '', status: 'active' });

  async function load() {
    setLoading(true);
    try {
      const m = await import('./lib/api');
      const r = await m.apiAdmin.users();
      setUsers(r.users || []);
    } catch (e) { showToast(e.message || 'Gagal load', 'danger'); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const filtered = users.filter(u =>
    ((u.nama || '').toLowerCase().includes(search.toLowerCase()) || (u.email || '').toLowerCase().includes(search.toLowerCase())) &&
    (filterRole === 'all' || u.role === filterRole)
  );

  const openAdd = () => { setForm({ nama: '', email: '', phone: '', role: 'admin', password: '', status: 'active' }); setModal('add'); };
  const openEdit = (u) => { setForm({ nama: u.nama, email: u.email, phone: u.phone || '', role: u.role, password: '', status: u.status, id: u.id }); setModal({ edit: u }); };

  const handleSave = async () => {
    if (!form.nama || !form.email) { showToast('Nama dan email wajib diisi', 'warning'); return; }
    if (modal === 'add' && (!form.password || form.password.length < 6)) { showToast('Password min 6 karakter', 'warning'); return; }
    setBusy(true);
    try {
      const m = await import('./lib/api');
      if (modal === 'add') {
        await m.apiAdmin.createUser(form);
        showToast('User berhasil ditambahkan');
      } else {
        const patch = { ...form };
        if (!patch.password) delete patch.password;
        delete patch.id;
        await m.apiAdmin.updateUser(modal.edit.id, patch);
        showToast('User berhasil diupdate');
      }
      setModal(null);
      load();
    } catch (e) { showToast(e.message || 'Gagal simpan', 'danger'); }
    finally { setBusy(false); }
  };

  const handleDelete = async () => {
    try {
      const m = await import('./lib/api');
      await m.apiAdmin.deleteUser(deleting.id);
      showToast('User dihapus', 'danger');
      setDeleting(null);
      load();
    } catch (e) { showToast(e.message || 'Gagal hapus', 'danger'); }
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Manajemen User" desc="Kelola pengguna dan akses sistem" action={<Btn variant="primary" icon={Plus} onClick={openAdd}>Tambah User</Btn>} />
      
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <div className="p-4 border-b border-[var(--line)] flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau email..." className="w-full pl-9 pr-3 py-2 bg-[var(--cream)] rounded-lg text-sm font-body focus:outline-none" />
          </div>
          <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className="px-3 py-2 bg-[var(--cream)] rounded-lg text-sm font-body focus:outline-none">
            <option value="all">Semua Role</option>
            {Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}
          </select>
          <Btn variant="outline" icon={Download} size="sm" onClick={() => showToast('CSV diexport')}>Export</Btn>
        </div>
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">Nama</th>
              <th className="text-left px-4 py-3">Email</th>
              <th className="text-left px-4 py-3">Telepon</th>
              <th className="text-left px-4 py-3">Role</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Bergabung</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="text-center py-12 text-[var(--ink-mute)]">Memuat...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-12 text-[var(--ink-mute)]">Tidak ada data</td></tr>
            ) : filtered.map((u) => (
              <tr key={u.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--emerald)]/10 flex items-center justify-center font-display font-bold text-[var(--emerald)] text-sm">{(u.nama || '?')[0]}</div>
                    <span className="font-semibold">{u.nama}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[var(--ink-mute)]">{u.email}</td>
                <td className="px-4 py-3 font-mono text-xs">{u.phone || '-'}</td>
                <td className="px-4 py-3"><Badge variant={u.role === 'super_admin' ? 'gold' : u.role === 'agen' ? 'info' : 'success'}>{ROLES[u.role]?.label || u.role}</Badge></td>
                <td className="px-4 py-3"><Badge variant={u.status === 'active' ? 'success' : 'danger'}>{u.status}</Badge></td>
                <td className="px-4 py-3 text-[var(--ink-mute)] text-xs">{u.member_sejak ? new Date(u.member_sejak).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-end">
                    <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]" title="Edit"><Edit size={14} /></button>
                    <button onClick={() => setDeleting(u)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]" title="Hapus"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Tambah User Baru' : 'Edit User'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={handleSave} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Btn>
      </>}>
        <Input label="Nama Lengkap" required value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} placeholder="Ahmad Hidayat" />
        <Input label="Email" type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="user@travel.id" />
        <Input label="No. Telepon" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="0812-xxxx-xxxx" />
        <Select label="Role" required value={form.role} onChange={e => setForm({...form, role: e.target.value})} options={Object.entries(ROLES).map(([k, r]) => ({ value: k, label: r.label }))} />
        <Input label={modal === 'add' ? 'Password (wajib, min 6)' : 'Password (kosongkan jika tidak diubah)'} type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Minimal 6 karakter" />
        <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'active', label:'Aktif'}, {value:'suspended', label:'Suspended'}, {value:'pending', label:'Pending'}]} />
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={handleDelete} title="Hapus User?" message={`User "${deleting?.nama}" akan dihapus permanen. Aksi ini tidak dapat dibatalkan.`} danger />
    </div>
  );
};

// ============================================================
// ROLES — Permission Editor
// ============================================================
const RolesView = ({ showToast }) => {
  const [roles, setRoles] = useState(ROLES);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [newRole, setNewRole] = useState({ key: '', label: '', desc: '', menu: [] });
  
  const toggleMenu = (key, m) => {
    setRoles({
      ...roles,
      [key]: {
        ...roles[key],
        menu: roles[key].menu.includes(m) ? roles[key].menu.filter(x => x !== m) : [...roles[key].menu, m]
      }
    });
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Roles & Permission" desc="Kelola hak akses tiap role" action={<Btn variant="primary" icon={Plus} onClick={() => setAdding(true)}>Buat Role Baru</Btn>} />
      <div className="grid grid-cols-2 gap-4">
        {Object.entries(roles).map(([key, role]) => {
          const Icon = role.icon;
          return (
            <div key={key} className="bg-white rounded-2xl p-5 border border-[var(--line)]">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{background: `${role.color}15`}}><Icon size={20} style={{color: role.color}} /></div>
                  <div>
                    <p className="font-display font-bold text-lg">{role.label}</p>
                    <p className="font-body text-xs text-[var(--ink-mute)]">{role.desc}</p>
                  </div>
                </div>
                <Btn variant="ghost" size="sm" icon={Edit} onClick={() => setEditing(key)}>Edit</Btn>
              </div>
              <p className="font-body text-xs uppercase tracking-wider text-[var(--ink-mute)] mb-2">{role.menu.length} permission aktif</p>
              <div className="flex flex-wrap gap-1.5">
                {role.menu.map(m => MENU_ITEMS[m] && (
                  <span key={m} className="bg-[var(--emerald)]/8 text-[var(--emerald)] text-[10px] font-medium px-2 py-1 rounded-md font-body">{MENU_ITEMS[m].label}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Permission editor */}
      <Modal open={!!editing} onClose={() => setEditing(null)} title={`Edit Permission: ${roles[editing]?.label}`} size="lg" footer={<>
        <Btn variant="ghost" onClick={() => setEditing(null)}>Tutup</Btn>
        <Btn variant="primary" icon={Save} onClick={() => { setEditing(null); showToast('Permission diupdate'); }}>Simpan</Btn>
      </>}>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(MENU_ITEMS).map(([k, item]) => {
            const enabled = editing && roles[editing].menu.includes(k);
            return (
              <button key={k} onClick={() => toggleMenu(editing, k)} className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${enabled ? 'border-[var(--emerald)] bg-[var(--emerald)]/5' : 'border-[var(--line)] bg-white'}`}>
                <item.icon size={18} className={enabled ? 'text-[var(--emerald)]' : 'text-[var(--ink-mute)]'} />
                <span className={`font-body text-sm flex-1 ${enabled ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                {enabled && <Check size={16} className="text-[var(--emerald)]" />}
              </button>
            );
          })}
        </div>
      </Modal>
      
      {/* Add new role */}
      <Modal open={adding} onClose={() => setAdding(false)} title="Buat Role Baru" footer={<>
        <Btn variant="ghost" onClick={() => setAdding(false)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!newRole.key || !newRole.label) { showToast('Key dan label wajib diisi', 'warning'); return; }
          setRoles({ ...roles, [newRole.key]: { ...newRole, color: 'var(--emerald-light)', icon: Shield, menu: newRole.menu.length ? newRole.menu : ['dashboard'] } });
          setAdding(false); setNewRole({ key: '', label: '', desc: '', menu: [] });
          showToast('Role baru dibuat');
        }}>Buat Role</Btn>
      </>}>
        <Input label="Role Key" required value={newRole.key} onChange={e => setNewRole({...newRole, key: e.target.value.toLowerCase().replace(/\s/g, '_')})} placeholder="contoh: marketing" />
        <Input label="Label Tampilan" required value={newRole.label} onChange={e => setNewRole({...newRole, label: e.target.value})} placeholder="Marketing" />
        <Input label="Deskripsi" value={newRole.desc} onChange={e => setNewRole({...newRole, desc: e.target.value})} placeholder="Tim marketing & promosi" />
        <p className="font-body text-xs text-[var(--ink-mute)] mt-2">💡 Setelah dibuat, edit role untuk mengatur permission</p>
      </Modal>
    </div>
  );
};

// ============================================================
// JAMAAH — Full CRUD
// ============================================================
const JamaahView = ({ role, showToast }) => {
  const [jamaah, setJamaah] = useState(INITIAL_JAMAAH);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [form, setForm] = useState({ name: '', phone: '', nik: '', package: 'Umroh Reguler 9H', status: 'dp', total: 32500000, paid: 0, departure: '' });
  
  const canEdit = role === 'admin' || role === 'super_admin';
  
  const filtered = jamaah.filter(j =>
    (j.name.toLowerCase().includes(search.toLowerCase()) || j.phone.includes(search)) &&
    (filterStatus === 'all' || j.status === filterStatus)
  );
  
  const openAdd = () => { setForm({ name: '', phone: '', nik: '', package: 'Umroh Reguler 9H', status: 'dp', total: 32500000, paid: 0, departure: '' }); setModal('add'); };
  const openEdit = (j) => { setForm({ ...j }); setModal({ edit: j }); };
  
  const handleSave = () => {
    if (!form.name || !form.phone) { showToast('Nama dan telepon wajib diisi', 'warning'); return; }
    if (modal === 'add') {
      setJamaah([{ id: Date.now(), ...form, total: parseInt(form.total), paid: parseInt(form.paid) }, ...jamaah]);
      showToast('Jamaah berhasil ditambahkan');
    } else {
      setJamaah(jamaah.map(j => j.id === modal.edit.id ? { ...j, ...form, total: parseInt(form.total), paid: parseInt(form.paid) } : j));
      showToast('Data jamaah diupdate');
    }
    setModal(null);
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Data Jamaah" desc="Kelola data jamaah umroh & haji" action={canEdit && <Btn variant="primary" icon={Plus} onClick={openAdd}>Tambah Jamaah</Btn>} />
      
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <div className="p-4 border-b border-[var(--line)] flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau telepon..." className="w-full pl-9 pr-3 py-2 bg-[var(--cream)] rounded-lg text-sm font-body focus:outline-none" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-3 py-2 bg-[var(--cream)] rounded-lg text-sm font-body focus:outline-none">
            <option value="all">Semua Status</option>
            <option value="lunas">Lunas</option>
            <option value="cicilan">Cicilan</option>
            <option value="dp">DP Saja</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full font-body text-sm">
            <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
              <tr>
                <th className="text-left px-4 py-3">Nama</th>
                <th className="text-left px-4 py-3">Kontak</th>
                <th className="text-left px-4 py-3">Paket</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Total</th>
                <th className="text-right px-4 py-3">Dibayar</th>
                <th className="text-left px-4 py-3">Keberangkatan</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((j) => (
                <tr key={j.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                  <td className="px-4 py-3 font-semibold">{j.name}</td>
                  <td className="px-4 py-3 text-[var(--ink-mute)] font-mono text-xs">{j.phone}</td>
                  <td className="px-4 py-3 text-xs">{j.package}</td>
                  <td className="px-4 py-3"><Badge variant={j.status === 'lunas' ? 'success' : j.status === 'cicilan' ? 'warning' : 'danger'}>{j.status}</Badge></td>
                  <td className="px-4 py-3 text-right font-mono text-xs">{formatIDR(j.total)}</td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-[var(--emerald)] font-semibold">{formatIDR(j.paid)}</td>
                  <td className="px-4 py-3 text-xs text-[var(--ink-mute)]">{j.departure}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 justify-end">
                      <button onClick={() => setViewing(j)} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]" title="Detail"><Eye size={14} /></button>
                      {canEdit && (
                        <>
                          <button onClick={() => openEdit(j)} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]" title="Edit"><Edit size={14} /></button>
                          <button onClick={() => setDeleting(j)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]" title="Hapus"><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Add/Edit Modal */}
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Tambah Jamaah Baru' : 'Edit Data Jamaah'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={handleSave}>Simpan</Btn>
      </>}>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Nama Lengkap" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <Input label="No. Telepon" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="0812-xxxx-xxxx" />
        </div>
        <Input label="NIK" value={form.nik} onChange={e => setForm({...form, nik: e.target.value})} placeholder="16 digit NIK" />
        <Select label="Paket" value={form.package} onChange={e => setForm({...form, package: e.target.value})} options={INITIAL_PACKAGES.map(p => ({ value: p.name, label: p.name }))} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Total Biaya (Rp)" type="number" value={form.total} onChange={e => setForm({...form, total: e.target.value})} />
          <Input label="Sudah Dibayar (Rp)" type="number" value={form.paid} onChange={e => setForm({...form, paid: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Select label="Status Bayar" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'lunas',label:'Lunas'},{value:'cicilan',label:'Cicilan'},{value:'dp',label:'DP Saja'}]} />
          <Input label="Tgl Keberangkatan" value={form.departure} onChange={e => setForm({...form, departure: e.target.value})} placeholder="15 Jun 2026" />
        </div>
      </Modal>
      
      {/* Detail View */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Detail Jamaah" footer={<Btn variant="primary" onClick={() => setViewing(null)}>Tutup</Btn>}>
        {viewing && (
          <div className="space-y-3">
            <div className="bg-[var(--cream)] rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center font-display font-bold text-[var(--emerald)] text-xl">{viewing.name[0]}</div>
                <div>
                  <p className="font-display font-bold text-lg">{viewing.name}</p>
                  <p className="font-mono text-xs text-[var(--ink-mute)]">{viewing.phone}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-[var(--ink-mute)] text-xs">NIK</p><p className="font-mono">{viewing.nik}</p></div>
                <div><p className="text-[var(--ink-mute)] text-xs">Status</p><Badge variant={viewing.status === 'lunas' ? 'success' : 'warning'}>{viewing.status}</Badge></div>
                <div><p className="text-[var(--ink-mute)] text-xs">Paket</p><p className="font-semibold">{viewing.package}</p></div>
                <div><p className="text-[var(--ink-mute)] text-xs">Keberangkatan</p><p className="font-semibold">{viewing.departure}</p></div>
              </div>
            </div>
            <div className="bg-[var(--emerald)]/5 rounded-2xl p-4">
              <p className="font-body text-xs uppercase tracking-wider text-[var(--ink-mute)] mb-2">Pembayaran</p>
              <div className="flex justify-between mb-1"><span>Total:</span><span className="font-bold">{formatIDR(viewing.total)}</span></div>
              <div className="flex justify-between mb-2"><span className="text-[var(--emerald)]">Dibayar:</span><span className="font-bold text-[var(--emerald)]">{formatIDR(viewing.paid)}</span></div>
              <div className="h-2 bg-[var(--cream-warm)] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)]" style={{width: `${(viewing.paid/viewing.total)*100}%`}} />
              </div>
              <p className="text-right text-xs font-bold text-[var(--emerald)] mt-1">{((viewing.paid/viewing.total)*100).toFixed(0)}%</p>
            </div>
          </div>
        )}
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setJamaah(jamaah.filter(j => j.id !== deleting.id)); setDeleting(null); showToast('Data jamaah dihapus', 'danger'); }} title="Hapus Jamaah?" message={`Data "${deleting?.name}" akan dihapus permanen.`} danger />
    </div>
  );
};

// ============================================================
// PACKAGES — Full CRUD
// ============================================================
const PackagesView = ({ role, showToast }) => {
  const [packages, setPackages] = useState(INITIAL_PACKAGES);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ name: '', price: 0, type: 'Umroh', seats: 30, booked: 0, status: 'aktif', date: '' });
  const canEdit = role === 'admin' || role === 'super_admin';
  
  const openAdd = () => { setForm({ name: '', price: 0, type: 'Umroh', seats: 30, booked: 0, status: 'aktif', date: '' }); setModal('add'); };
  const openEdit = (p) => { setForm({ ...p }); setModal({ edit: p }); };
  
  const handleSave = () => {
    if (!form.name || !form.price) { showToast('Nama dan harga wajib', 'warning'); return; }
    if (modal === 'add') {
      setPackages([{ id: Date.now(), ...form, price: parseInt(form.price), seats: parseInt(form.seats), booked: parseInt(form.booked) }, ...packages]);
      showToast('Paket berhasil ditambahkan');
    } else {
      setPackages(packages.map(p => p.id === modal.edit.id ? { ...p, ...form, price: parseInt(form.price), seats: parseInt(form.seats), booked: parseInt(form.booked) } : p));
      showToast('Paket diupdate');
    }
    setModal(null);
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Paket Umroh & Haji" desc="Kelola paket perjalanan" action={canEdit && <Btn variant="primary" icon={Plus} onClick={openAdd}>Tambah Paket</Btn>} />
      <div className="grid grid-cols-3 gap-4">
        {packages.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl overflow-hidden border border-[var(--line)]">
            <div className="h-24 bg-gradient-to-br from-[var(--emerald-deep)] to-[var(--emerald-light)] relative p-4 flex items-end">
              <div className="text-white">
                <Badge variant="gold">{p.type}</Badge>
                <p className="font-display font-bold text-lg leading-tight mt-1">{p.name}</p>
              </div>
            </div>
            <div className="p-4">
              <p className="font-display text-xl font-bold text-[var(--emerald)]">{formatIDR(p.price)}</p>
              <p className="font-body text-xs text-[var(--ink-mute)] mt-1">{p.date}</p>
              <div className="flex justify-between mt-2 text-xs">
                <span className="text-[var(--ink-mute)]">{p.booked}/{p.seats} terisi</span>
                <span className="font-bold text-[var(--gold-dark)]">{((p.booked/p.seats)*100).toFixed(0)}%</span>
              </div>
              <div className="h-1.5 bg-[var(--cream-warm)] rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)] rounded-full" style={{width: `${(p.booked/p.seats)*100}%`}} />
              </div>
              {canEdit && (
                <div className="flex gap-1.5 mt-3">
                  <Btn variant="outline" icon={Edit} size="sm" className="flex-1" onClick={() => openEdit(p)}>Edit</Btn>
                  <Btn variant="ghost" icon={Trash2} size="sm" onClick={() => setDeleting(p)} className="text-[var(--danger)]"></Btn>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Tambah Paket Baru' : 'Edit Paket'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={handleSave}>Simpan</Btn>
      </>}>
        <Input label="Nama Paket" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Umroh Reguler 9 Hari" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Tipe" value={form.type} onChange={e => setForm({...form, type: e.target.value})} options={[{value:'Umroh',label:'Umroh'},{value:'Backpacker',label:'Backpacker'},{value:'Umroh Plus',label:'Umroh Plus'},{value:'Haji',label:'Haji'}]} />
          <Input label="Harga (Rp)" type="number" required value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Total Kursi" type="number" value={form.seats} onChange={e => setForm({...form, seats: e.target.value})} />
          <Input label="Sudah Terisi" type="number" value={form.booked} onChange={e => setForm({...form, booked: e.target.value})} />
        </div>
        <Input label="Tanggal Keberangkatan" value={form.date} onChange={e => setForm({...form, date: e.target.value})} placeholder="15 Jun 2026" />
        <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'aktif',label:'Aktif'},{value:'penuh',label:'Penuh'},{value:'tutup',label:'Ditutup'}]} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setPackages(packages.filter(p => p.id !== deleting.id)); setDeleting(null); showToast('Paket dihapus', 'danger'); }} title="Hapus Paket?" message={`Paket "${deleting?.name}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// TRANSACTIONS — CRUD
// ============================================================
const TransactionsView = ({ showToast }) => {
  const [trans, setTrans] = useState(INITIAL_TRANSACTIONS);
  const [modal, setModal] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ type: 'masuk', label: '', amount: 0, method: 'Transfer BSI' });
  
  return (
    <div className="fade-in">
      <PageHeader title="Riwayat Transaksi" desc="Semua transaksi masuk dan keluar" action={<>
        <Btn variant="outline" icon={Download} className="mr-2" onClick={() => showToast('Excel diexport')}>Export</Btn>
        <Btn variant="primary" icon={Plus} onClick={() => setModal(true)}>Catat Transaksi</Btn>
      </>} />
      
      <div className="grid grid-cols-3 gap-4 mb-5">
        <StatCard label="Total Masuk" value={formatShort(trans.filter(t => t.type === 'masuk').reduce((s,t) => s+t.amount, 0))} icon={ArrowDownLeft} />
        <StatCard label="Total Keluar" value={formatShort(trans.filter(t => t.type === 'keluar').reduce((s,t) => s+t.amount, 0))} icon={ArrowUpRight} accent="gold" />
        <StatCard label="Net Flow" value={formatShort(trans.filter(t => t.type === 'masuk').reduce((s,t) => s+t.amount, 0) - trans.filter(t => t.type === 'keluar').reduce((s,t) => s+t.amount, 0))} icon={Wallet} accent="light" />
      </div>
      
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Keterangan</th>
              <th className="text-left px-4 py-3">Tanggal</th>
              <th className="text-left px-4 py-3">Metode</th>
              <th className="text-left px-4 py-3">Tipe</th>
              <th className="text-right px-4 py-3">Jumlah</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {trans.map((t) => (
              <tr key={t.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                <td className="px-4 py-3 font-mono text-xs text-[var(--ink-mute)]">{t.id}</td>
                <td className="px-4 py-3 font-semibold">{t.label}</td>
                <td className="px-4 py-3 text-[var(--ink-mute)] text-xs">{t.date}</td>
                <td className="px-4 py-3 text-xs">{t.method}</td>
                <td className="px-4 py-3"><Badge variant={t.type === 'masuk' ? 'success' : 'warning'}>{t.type}</Badge></td>
                <td className={`px-4 py-3 text-right font-mono font-bold ${t.type === 'masuk' ? 'text-[var(--emerald)]' : 'text-[var(--gold-dark)]'}`}>
                  {t.type === 'masuk' ? '+' : '-'}{formatIDR(t.amount)}
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => setDeleting(t)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)] float-right"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <Modal open={modal} onClose={() => setModal(false)} title="Catat Transaksi Baru" footer={<>
        <Btn variant="ghost" onClick={() => setModal(false)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.label || !form.amount) { showToast('Lengkapi data', 'warning'); return; }
          const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
          setTrans([{ id: 'TRX' + String(Date.now()).slice(-4), ...form, amount: parseInt(form.amount), date: today }, ...trans]);
          setModal(false); setForm({ type: 'masuk', label: '', amount: 0, method: 'Transfer BSI' });
          showToast('Transaksi dicatat');
        }}>Simpan</Btn>
      </>}>
        <Select label="Tipe Transaksi" required value={form.type} onChange={e => setForm({...form, type: e.target.value})} options={[{value:'masuk',label:'Kas Masuk'},{value:'keluar',label:'Kas Keluar'}]} />
        <Input label="Keterangan" required value={form.label} onChange={e => setForm({...form, label: e.target.value})} placeholder="Pelunasan jamaah X" />
        <Input label="Jumlah (Rp)" type="number" required value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
        <Select label="Metode" value={form.method} onChange={e => setForm({...form, method: e.target.value})} options={[{value:'Transfer BSI',label:'Transfer BSI'},{value:'Transfer BCA',label:'Transfer BCA'},{value:'VA BSI',label:'VA BSI'},{value:'Tunai',label:'Tunai'},{value:'Wire SAR',label:'Wire SAR'}]} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setTrans(trans.filter(t => t.id !== deleting.id)); setDeleting(null); showToast('Transaksi dihapus', 'danger'); }} title="Hapus Transaksi?" message={`Transaksi ${deleting?.id} akan dihapus permanen.`} danger />
    </div>
  );
};

// ============================================================
// COMMISSION — Approve & Disburse
// ============================================================
const CommissionView = ({ role, showToast }) => {
  const [comms, setComms] = useState(INITIAL_COMMISSIONS);
  const [confirming, setConfirming] = useState(null);
  
  const cair = (c) => {
    setComms(comms.map(x => x.id === c.id ? { ...x, total: x.total + x.pending, pending: 0 } : x));
    setConfirming(null);
    showToast(`Komisi ${c.agen} berhasil dicairkan`);
  };
  
  const cairSemua = () => {
    setComms(comms.map(c => ({ ...c, total: c.total + c.pending, pending: 0 })));
    showToast('Semua komisi pending dicairkan');
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Komisi & Bonus Agen" desc={role === 'finance' ? 'Setujui pencairan komisi agen' : 'Pantau dan kelola komisi'} action={role === 'finance' && <Btn variant="gold" icon={Banknote} onClick={cairSemua}>Cairkan Semua</Btn>} />
      <div className="grid grid-cols-4 gap-4 mb-5">
        <StatCard label="Total Dibayar" value={formatShort(comms.reduce((s,c) => s+c.total, 0))} icon={CheckCircle} />
        <StatCard label="Pending Cair" value={formatShort(comms.reduce((s,c) => s+c.pending, 0))} icon={Clock} accent="gold" />
        <StatCard label="Agen Aktif" value={comms.length} icon={Users} accent="light" />
        <StatCard label="Rata-rata Komisi" value={formatShort(comms.reduce((s,c) => s+c.total, 0) / comms.length)} icon={TrendUp} />
      </div>
      
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">Agen</th>
              <th className="text-left px-4 py-3">Level</th>
              <th className="text-center px-4 py-3">Jamaah</th>
              <th className="text-right px-4 py-3">Total Komisi</th>
              <th className="text-right px-4 py-3">Pending</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {comms.map((c) => (
              <tr key={c.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--gold)]/15 flex items-center justify-center font-display font-bold text-[var(--gold-dark)] text-sm">{c.agen[0]}</div>
                    <span className="font-semibold">{c.agen}</span>
                  </div>
                </td>
                <td className="px-4 py-3"><Badge variant={c.level === 'Platinum' ? 'gold' : c.level === 'Gold' ? 'warning' : c.level === 'Silver' ? 'info' : 'default'}>{c.level}</Badge></td>
                <td className="px-4 py-3 text-center font-bold">{c.jamaah}</td>
                <td className="px-4 py-3 text-right font-mono text-[var(--emerald)] font-bold">{formatIDR(c.total)}</td>
                <td className="px-4 py-3 text-right font-mono text-[var(--gold-dark)] font-semibold">{c.pending > 0 ? formatIDR(c.pending) : '-'}</td>
                <td className="px-4 py-3 text-right">
                  {role === 'finance' && c.pending > 0 ? (
                    <Btn variant="gold" size="sm" icon={Banknote} onClick={() => setConfirming(c)}>Cairkan</Btn>
                  ) : (
                    <span className="text-xs text-[var(--ink-mute)]">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <ConfirmDialog open={!!confirming} onClose={() => setConfirming(null)} onConfirm={() => cair(confirming)} title="Cairkan Komisi?" message={`Cairkan komisi pending ${formatIDR(confirming?.pending)} untuk ${confirming?.agen}?`} />
    </div>
  );
};

// ============================================================
// FINANCE
// ============================================================
const FinanceView = ({ showToast }) => (
  <div className="fade-in">
    <PageHeader title="Manajemen Keuangan" desc="Kas, P&L, dan arus kas perusahaan" />
    <div className="grid grid-cols-4 gap-4 mb-6">
      <StatCard label="Kas & Bank" value="Rp 1.42M" icon={Wallet} change={18.5} sub="Per 13 Mei 2026" />
      <StatCard label="Piutang Jamaah" value="Rp 287jt" icon={Clock} accent="gold" sub="47 jamaah" />
      <StatCard label="Hutang Vendor" value="Rp 156jt" icon={ArrowUpRight} accent="danger" sub="8 vendor" />
      <StatCard label="Profit Margin" value="18.7%" icon={TrendUp} accent="light" change={2.4} />
    </div>
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <ChartCard title="Revenue & Profit">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={REVENUE_DATA}>
              <defs><linearGradient id="grevenue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d5e3d" stopOpacity={0.4}/><stop offset="100%" stopColor="#0d5e3d" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e3d4" />
              <XAxis dataKey="month" stroke="#8a8a8a" style={{fontSize: 11}} />
              <YAxis stroke="#8a8a8a" style={{fontSize: 11}} tickFormatter={(v) => `${v/1e6}jt`} />
              <Tooltip contentStyle={{borderRadius: 12, border: '1px solid #e8e3d4', fontSize: 12}} formatter={(v) => formatShort(v)} />
              <Area type="monotone" dataKey="revenue" stroke="#0d5e3d" strokeWidth={3} fill="url(#grevenue)" name="Revenue" />
              <Line type="monotone" dataKey="profit" stroke="#c9a961" strokeWidth={3} name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-[var(--line)]">
        <h3 className="font-display font-semibold mb-4">P&L Mei 2026</h3>
        <div className="space-y-2.5 font-body text-sm">
          {[
            { label: 'Pendapatan Paket', value: 689000000, type: 'in' },
            { label: 'Pendapatan Komisi', value: 12500000, type: 'in' },
            { label: 'HPP Akomodasi', value: -312000000, type: 'out' },
            { label: 'Biaya Operasional', value: -67200000, type: 'out' },
            { label: 'Komisi Agen', value: -24500000, type: 'out' },
            { label: 'Gaji & Tunjangan', value: -95000000, type: 'out' },
          ].map((p, i) => (
            <div key={i} className="flex justify-between py-1 border-b border-[var(--line)] last:border-0">
              <span className="text-[var(--ink-soft)]">{p.label}</span>
              <span className={`font-mono font-semibold ${p.type === 'in' ? 'text-[var(--emerald)]' : 'text-[var(--danger)]'}`}>{p.type === 'in' ? '+' : ''}{formatShort(p.value).replace('Rp ', '')}</span>
            </div>
          ))}
          <div className="pt-3 mt-2 flex justify-between font-bold">
            <span className="font-display">Net Profit</span>
            <span className="font-display text-[var(--emerald)]">Rp 202.8jt</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================
// RAB — CRUD
// ============================================================
const RABView = ({ showToast }) => {
  const [items, setItems] = useState(INITIAL_RAB);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ kategori: '', budget: 0, terpakai: 0 });
  
  const totalBudget = items.reduce((s,r) => s+r.budget, 0);
  const totalTerpakai = items.reduce((s,r) => s+r.terpakai, 0);
  
  return (
    <div className="fade-in">
      <PageHeader title="RAB & Budget" desc="Rencana Anggaran Biaya per kategori" action={<>
        <Btn variant="outline" icon={Download} className="mr-2" onClick={() => showToast('RAB diexport')}>Export</Btn>
        <Btn variant="primary" icon={Plus} onClick={() => { setForm({kategori:'', budget:0, terpakai:0}); setModal('add'); }}>Tambah RAB</Btn>
      </>} />
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Budget" value={formatShort(totalBudget)} icon={Wallet} />
        <StatCard label="Terpakai" value={formatShort(totalTerpakai)} icon={ArrowUpRight} accent="gold" sub={`${((totalTerpakai/totalBudget)*100).toFixed(0)}%`} />
        <StatCard label="Sisa" value={formatShort(totalBudget - totalTerpakai)} icon={CheckCircle} accent="light" />
      </div>
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <div className="p-5 space-y-5">
          {items.map((r) => {
            const pct = (r.terpakai / r.budget) * 100;
            const sisa = r.budget - r.terpakai;
            return (
              <div key={r.id} className="pb-5 last:pb-0 border-b border-[var(--line)] last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-display font-semibold">{r.kategori}</p>
                    <p className="font-body text-xs text-[var(--ink-mute)]">Budget: {formatIDR(r.budget)}</p>
                  </div>
                  <div className="text-right flex items-start gap-2">
                    <div>
                      <p className="font-mono font-bold text-sm">{formatIDR(r.terpakai)} <span className="text-[var(--ink-mute)] font-normal text-xs">/ {pct.toFixed(0)}%</span></p>
                      <p className="font-body text-xs text-[var(--emerald)] font-semibold">Sisa: {formatIDR(sisa)}</p>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button onClick={() => { setForm({...r}); setModal({ edit: r }); }} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Edit size={14} /></button>
                      <button onClick={() => setDeleting(r)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
                <div className="h-3 bg-[var(--cream-warm)] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{width: `${Math.min(pct, 100)}%`, background: pct >= 100 ? 'var(--danger)' : pct >= 80 ? 'var(--warning)' : 'var(--emerald)'}} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Tambah Kategori RAB' : 'Edit RAB'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.kategori || !form.budget) { showToast('Lengkapi data', 'warning'); return; }
          if (modal === 'add') {
            setItems([...items, { id: Date.now(), ...form, budget: parseInt(form.budget), terpakai: parseInt(form.terpakai) }]);
            showToast('RAB ditambahkan');
          } else {
            setItems(items.map(i => i.id === modal.edit.id ? {...i, ...form, budget: parseInt(form.budget), terpakai: parseInt(form.terpakai)} : i));
            showToast('RAB diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Kategori" required value={form.kategori} onChange={e => setForm({...form, kategori: e.target.value})} placeholder="Operasional Kantor" />
        <Input label="Budget (Rp)" type="number" required value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} />
        <Input label="Sudah Terpakai (Rp)" type="number" value={form.terpakai} onChange={e => setForm({...form, terpakai: e.target.value})} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setItems(items.filter(i => i.id !== deleting.id)); setDeleting(null); showToast('RAB dihapus', 'danger'); }} title="Hapus Kategori RAB?" message={`"${deleting?.kategori}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// TASKS — Full CRUD with Kanban
// ============================================================
const TasksView = ({ showToast }) => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ title: '', assignee: '', priority: 'medium', deadline: '', status: 'todo', progress: 0 });
  
  const cols = ['todo', 'progress', 'done'];
  const colsLabel = { todo: 'Belum Mulai', progress: 'Dikerjakan', done: 'Selesai' };
  const colsColor = { todo: 'var(--ink-mute)', progress: 'var(--warning)', done: 'var(--emerald)' };
  
  const moveTask = (taskId, newStatus) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus, progress: newStatus === 'done' ? 100 : t.progress } : t));
    showToast('Status task diupdate');
  };
  
  return (
    <div className="fade-in">
      <PageHeader title="Task Manager" desc="Kelola tugas tim — terpisah dari modul promosi" action={<Btn variant="primary" icon={Plus} onClick={() => { setForm({title:'',assignee:'',priority:'medium',deadline:'',status:'todo',progress:0}); setModal('add'); }}>Buat Task Baru</Btn>} />
      <div className="grid grid-cols-3 gap-4">
        {cols.map(col => (
          <div key={col} className="bg-[var(--cream)]/50 rounded-2xl p-3">
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{background: colsColor[col]}} />
                <p className="font-display font-bold">{colsLabel[col]}</p>
                <span className="bg-white text-xs font-bold px-2 py-0.5 rounded-md font-body">{tasks.filter(t => t.status === col).length}</span>
              </div>
              <button onClick={() => { setForm({title:'',assignee:'',priority:'medium',deadline:'',status:col,progress:0}); setModal('add'); }} className="p-1 hover:bg-white rounded-md"><Plus size={14} /></button>
            </div>
            <div className="space-y-2">
              {tasks.filter(t => t.status === col).map((t) => (
                <div key={t.id} className="bg-white rounded-xl p-3 border border-[var(--line)] hover:shadow-sm cursor-pointer group">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant={t.priority === 'high' ? 'danger' : t.priority === 'medium' ? 'warning' : 'default'}>{t.priority}</Badge>
                    <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setForm({...t}); setModal({ edit: t }); }} className="p-1 rounded hover:bg-[var(--cream-warm)]"><Edit size={11} /></button>
                      <button onClick={() => setDeleting(t)} className="p-1 rounded hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={11} /></button>
                    </div>
                  </div>
                  <p className="font-body font-semibold text-sm leading-snug mb-2">{t.title}</p>
                  {t.progress > 0 && (
                    <div className="mb-2">
                      <div className="flex justify-between text-[10px] text-[var(--ink-mute)] mb-1">
                        <span>Progress</span><span>{t.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-[var(--cream-warm)] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--emerald)] rounded-full" style={{width: `${t.progress}%`}} />
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--line)]">
                    <span className="font-body text-[11px] text-[var(--ink-mute)] flex items-center gap-1"><Calendar size={11} />{t.deadline}</span>
                    <div className="w-6 h-6 rounded-full bg-[var(--emerald)]/10 flex items-center justify-center font-bold text-[10px] text-[var(--emerald)]" title={t.assignee}>
                      {t.assignee.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  {/* Quick move */}
                  <div className="mt-2 flex gap-1">
                    {cols.filter(c => c !== col).map(c => (
                      <button key={c} onClick={() => moveTask(t.id, c)} className="flex-1 text-[10px] font-body py-1 rounded bg-[var(--cream)] hover:bg-[var(--cream-warm)]">→ {colsLabel[c]}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Buat Task Baru' : 'Edit Task'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.title || !form.assignee) { showToast('Judul dan assignee wajib', 'warning'); return; }
          if (modal === 'add') {
            setTasks([{ id: Date.now(), ...form, progress: parseInt(form.progress) }, ...tasks]);
            showToast('Task dibuat');
          } else {
            setTasks(tasks.map(t => t.id === modal.edit.id ? {...t, ...form, progress: parseInt(form.progress)} : t));
            showToast('Task diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Judul Task" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <Input label="Assignee" required value={form.assignee} onChange={e => setForm({...form, assignee: e.target.value})} placeholder="Nama karyawan" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Prioritas" value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} options={[{value:'low',label:'Rendah'},{value:'medium',label:'Sedang'},{value:'high',label:'Tinggi'}]} />
          <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'todo',label:'Belum Mulai'},{value:'progress',label:'Dikerjakan'},{value:'done',label:'Selesai'}]} />
        </div>
        <Input label="Deadline" value={form.deadline} onChange={e => setForm({...form, deadline: e.target.value})} placeholder="15 Mei 2026" />
        <Input label="Progress (%)" type="number" value={form.progress} onChange={e => setForm({...form, progress: e.target.value})} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setTasks(tasks.filter(t => t.id !== deleting.id)); setDeleting(null); showToast('Task dihapus', 'danger'); }} title="Hapus Task?" message={`Task "${deleting?.title}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// KPI — CRUD
// ============================================================
const KpiView = ({ showToast }) => {
  const [kpis, setKpis] = useState(INITIAL_KPI);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', target: 0, achieved: 0 });
  
  const avgScore = (kpis.reduce((s,k) => s + (k.achieved/k.target)*100, 0) / kpis.length).toFixed(0);
  
  return (
    <div className="fade-in">
      <PageHeader title="KPI Karyawan" desc="Pantau performa dan target karyawan" action={<Btn variant="primary" icon={Plus} onClick={() => { setForm({name:'',role:'',target:0,achieved:0}); setModal('add'); }}>Set KPI Baru</Btn>} />
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Avg KPI" value={avgScore + '%'} icon={Target} />
        <StatCard label="Above Target" value={kpis.filter(k => k.achieved >= k.target).length + '/' + kpis.length} icon={CheckCircle} accent="light" />
        <StatCard label="On Track" value={kpis.filter(k => (k.achieved/k.target) >= 0.7 && k.achieved < k.target).length + '/' + kpis.length} icon={Clock} accent="gold" />
        <StatCard label="Below Target" value={kpis.filter(k => (k.achieved/k.target) < 0.7).length + '/' + kpis.length} icon={AlertCircle} accent="danger" />
      </div>
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">Karyawan</th>
              <th className="text-left px-4 py-3">Role</th>
              <th className="text-center px-4 py-3">Target</th>
              <th className="text-center px-4 py-3">Tercapai</th>
              <th className="text-left px-4 py-3">Progress</th>
              <th className="text-right px-4 py-3">Score</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {kpis.map((k) => {
              const score = Math.min(100, Math.round((k.achieved/k.target)*100));
              return (
                <tr key={k.id} className="border-t border-[var(--line)]">
                  <td className="px-4 py-3 font-semibold">{k.name}</td>
                  <td className="px-4 py-3 text-[var(--ink-mute)]">{k.role}</td>
                  <td className="px-4 py-3 text-center font-mono">{k.target}</td>
                  <td className="px-4 py-3 text-center font-mono font-bold text-[var(--emerald)]">{k.achieved}</td>
                  <td className="px-4 py-3"><div className="h-2 bg-[var(--cream-warm)] rounded-full overflow-hidden w-32"><div className="h-full bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)] rounded-full" style={{width: `${score}%`}} /></div></td>
                  <td className="px-4 py-3 text-right"><span className={`font-display font-bold ${score >= 90 ? 'text-[var(--emerald)]' : score >= 75 ? 'text-[var(--gold-dark)]' : 'text-[var(--danger)]'}`}>{score}%</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 justify-end">
                      <button onClick={() => { setForm({...k}); setModal({edit: k}); }} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Edit size={14} /></button>
                      <button onClick={() => setDeleting(k)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Set KPI Baru' : 'Edit KPI'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.name) { showToast('Nama wajib', 'warning'); return; }
          if (modal === 'add') {
            setKpis([...kpis, { id: Date.now(), ...form, target: parseInt(form.target), achieved: parseInt(form.achieved) }]);
            showToast('KPI ditambahkan');
          } else {
            setKpis(kpis.map(k => k.id === modal.edit.id ? {...k, ...form, target: parseInt(form.target), achieved: parseInt(form.achieved)} : k));
            showToast('KPI diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Nama Karyawan" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <Input label="Role/Posisi" value={form.role} onChange={e => setForm({...form, role: e.target.value})} placeholder="Admin / Finance / Agen" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Target" type="number" value={form.target} onChange={e => setForm({...form, target: e.target.value})} />
          <Input label="Tercapai" type="number" value={form.achieved} onChange={e => setForm({...form, achieved: e.target.value})} />
        </div>
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setKpis(kpis.filter(k => k.id !== deleting.id)); setDeleting(null); showToast('KPI dihapus', 'danger'); }} title="Hapus KPI?" message={`KPI "${deleting?.name}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// ATTENDANCE
// ============================================================
const AttendanceView = ({ showToast }) => (
  <div className="fade-in">
    <PageHeader title="Absensi Karyawan" desc="Pencatatan kehadiran" action={<>
      <Btn variant="outline" icon={CalendarDays} className="mr-2">Pilih Tanggal</Btn>
      <Btn variant="primary" icon={Download} onClick={() => showToast('Absensi diexport')}>Export</Btn>
    </>} />
    <div className="grid grid-cols-4 gap-4 mb-6">
      <StatCard label="Hadir Hari Ini" value="14" icon={UserCheck} accent="light" sub="dari 16 karyawan" />
      <StatCard label="Terlambat" value="2" icon={Clock} accent="gold" />
      <StatCard label="Absen/Izin" value="0" icon={Coffee} sub="hari ini" />
      <StatCard label="Rata-rata Jam" value="9j 12m" icon={Timer} />
    </div>
    <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
      <div className="p-4 border-b border-[var(--line)]"><h3 className="font-display font-semibold">Absensi 13 Mei 2026</h3></div>
      <table className="w-full font-body text-sm">
        <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
          <tr>
            <th className="text-left px-4 py-3">Karyawan</th>
            <th className="text-center px-4 py-3">Check In</th>
            <th className="text-center px-4 py-3">Check Out</th>
            <th className="text-center px-4 py-3">Total Jam</th>
            <th className="text-left px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {ATTENDANCE.map((a, i) => (
            <tr key={i} className="border-t border-[var(--line)]">
              <td className="px-4 py-3 font-semibold">{a.name}</td>
              <td className="px-4 py-3 text-center font-mono">{a.in}</td>
              <td className="px-4 py-3 text-center font-mono">{a.out}</td>
              <td className="px-4 py-3 text-center font-mono font-bold">{a.hours}</td>
              <td className="px-4 py-3"><Badge variant={a.status === 'tepat waktu' ? 'success' : a.status === 'terlambat' ? 'warning' : 'info'}>{a.status}</Badge></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// ============================================================
// REPORTS — CRUD
// ============================================================
const ReportsView = ({ showToast }) => {
  const [reports, setReports] = useState([
    { id: 1, title: 'Laporan Penjualan Minggu 2 Mei', type: 'Mingguan', period: '06-12 Mei 2026', by: 'Rini K.', status: 'final' },
    { id: 2, title: 'Laporan Komisi Agen Mei 2026', type: 'Bulanan', period: 'Mei 2026', by: 'Hendra P.', status: 'draft' },
    { id: 3, title: 'Laporan Task & KPI Mei', type: 'Bulanan', period: 'Mei 2026', by: 'Bagus S.', status: 'final' },
    { id: 4, title: 'Laporan Absensi Minggu 2', type: 'Mingguan', period: '06-12 Mei 2026', by: 'Bagus S.', status: 'final' },
    { id: 5, title: 'Laporan RAB Q2 2026', type: 'Khusus', period: 'Q2 2026', by: 'Hendra P.', status: 'review' },
  ]);
  const [modal, setModal] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ title: '', type: 'Mingguan', period: '', by: '', status: 'draft' });
  
  return (
    <div className="fade-in">
      <PageHeader title="Laporan" desc="Laporan mingguan dan bulanan" action={<Btn variant="primary" icon={Plus} onClick={() => setModal(true)}>Buat Laporan</Btn>} />
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { title: 'Laporan Mingguan', desc: 'Minggu ke-2 Mei 2026', icon: Calendar, count: reports.filter(r => r.type === 'Mingguan').length + ' laporan', color: 'var(--emerald)' },
          { title: 'Laporan Bulanan', desc: 'Mei 2026 (berjalan)', icon: CalendarDays, count: reports.filter(r => r.type === 'Bulanan').length + ' laporan', color: 'var(--gold-dark)' },
          { title: 'Laporan Khusus', desc: 'Custom & per-event', icon: FileText, count: reports.filter(r => r.type === 'Khusus').length + ' laporan', color: 'var(--emerald-light)' },
        ].map((r, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-[var(--line)] hover:shadow-md cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{background: `${r.color}15`}}><r.icon size={22} style={{color: r.color}} /></div>
              <ChevronRight size={18} className="text-[var(--ink-mute)]" />
            </div>
            <p className="font-display text-lg font-bold">{r.title}</p>
            <p className="font-body text-xs text-[var(--ink-mute)] mt-1">{r.desc}</p>
            <p className="font-body text-xs text-[var(--emerald)] font-bold mt-2">{r.count}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <div className="p-4 border-b border-[var(--line)]"><h3 className="font-display font-semibold">Laporan Terbaru</h3></div>
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">Judul</th>
              <th className="text-left px-4 py-3">Tipe</th>
              <th className="text-left px-4 py-3">Periode</th>
              <th className="text-left px-4 py-3">Dibuat</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                <td className="px-4 py-3 font-semibold">{r.title}</td>
                <td className="px-4 py-3"><Badge variant={r.type === 'Mingguan' ? 'info' : r.type === 'Bulanan' ? 'success' : 'gold'}>{r.type}</Badge></td>
                <td className="px-4 py-3 text-xs text-[var(--ink-mute)]">{r.period}</td>
                <td className="px-4 py-3 text-xs">{r.by}</td>
                <td className="px-4 py-3"><Badge variant={r.status === 'final' ? 'success' : r.status === 'review' ? 'warning' : 'default'}>{r.status}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-end">
                    <button onClick={() => showToast('Membuka detail...')} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Eye size={14} /></button>
                    <button onClick={() => showToast('Mendownload PDF...')} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Download size={14} /></button>
                    <button onClick={() => setDeleting(r)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <Modal open={modal} onClose={() => setModal(false)} title="Buat Laporan Baru" footer={<>
        <Btn variant="ghost" onClick={() => setModal(false)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.title) { showToast('Judul wajib', 'warning'); return; }
          setReports([{ id: Date.now(), ...form }, ...reports]);
          setModal(false); setForm({ title: '', type: 'Mingguan', period: '', by: '', status: 'draft' });
          showToast('Laporan dibuat');
        }}>Buat</Btn>
      </>}>
        <Input label="Judul Laporan" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Tipe" value={form.type} onChange={e => setForm({...form, type: e.target.value})} options={[{value:'Mingguan',label:'Mingguan'},{value:'Bulanan',label:'Bulanan'},{value:'Khusus',label:'Khusus'}]} />
          <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'draft',label:'Draft'},{value:'review',label:'Review'},{value:'final',label:'Final'}]} />
        </div>
        <Input label="Periode" value={form.period} onChange={e => setForm({...form, period: e.target.value})} placeholder="Mei 2026" />
        <Input label="Dibuat Oleh" value={form.by} onChange={e => setForm({...form, by: e.target.value})} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setReports(reports.filter(r => r.id !== deleting.id)); setDeleting(null); showToast('Laporan dihapus', 'danger'); }} title="Hapus Laporan?" message={`"${deleting?.title}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// AFFILIATE — CRUD
// ============================================================
const AffiliateView = ({ showToast }) => {
  const [links, setLinks] = useState(INITIAL_AFFILIATE);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ name: '', paket: 'umroh-reguler' });
  
  return (
    <div className="fade-in">
      <PageHeader title="Link Affiliate" desc="Buat dan kelola link affiliate" action={<Btn variant="primary" icon={Plus} onClick={() => { setForm({name:'',paket:'umroh-reguler'}); setModal('add'); }}>Generate Link</Btn>} />
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Klik" value={links.reduce((s,l) => s+l.clicks, 0).toLocaleString()} icon={Link2} />
        <StatCard label="Konversi" value={links.reduce((s,l) => s+l.conv, 0)} icon={Target} accent="gold" />
        <StatCard label="CR" value={((links.reduce((s,l) => s+l.conv, 0) / links.reduce((s,l) => s+l.clicks, 0)) * 100).toFixed(1) + '%'} icon={TrendUp} accent="light" />
        <StatCard label="Total Earning" value={formatShort(links.reduce((s,l) => s+l.earning, 0))} icon={DollarSign} />
      </div>
      <div className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden">
        <table className="w-full font-body text-sm">
          <thead className="bg-[var(--cream)]/50 text-xs uppercase tracking-wider text-[var(--ink-mute)]">
            <tr>
              <th className="text-left px-4 py-3">Nama Campaign</th>
              <th className="text-left px-4 py-3">Link</th>
              <th className="text-center px-4 py-3">Klik</th>
              <th className="text-center px-4 py-3">Konversi</th>
              <th className="text-right px-4 py-3">Earning</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {links.map((l) => (
              <tr key={l.id} className="border-t border-[var(--line)] hover:bg-[var(--cream)]/30">
                <td className="px-4 py-3 font-semibold">{l.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--emerald)]">{l.url}</td>
                <td className="px-4 py-3 text-center font-mono">{l.clicks.toLocaleString()}</td>
                <td className="px-4 py-3 text-center"><span className="font-mono font-bold text-[var(--emerald)]">{l.conv}</span><span className="text-xs text-[var(--ink-mute)] ml-1">({((l.conv/l.clicks)*100).toFixed(1)}%)</span></td>
                <td className="px-4 py-3 text-right font-mono font-bold text-[var(--gold-dark)]">{formatIDR(l.earning)}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-end">
                    <button onClick={() => { navigator.clipboard?.writeText(l.url); showToast('Link disalin'); }} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Copy size={14} /></button>
                    <button onClick={() => { setForm({name: l.name, paket: 'umroh-reguler'}); setModal({edit: l}); }} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Edit size={14} /></button>
                    <button onClick={() => setDeleting(l)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Generate Link Affiliate' : 'Edit Link'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.name) { showToast('Nama wajib', 'warning'); return; }
          const slug = form.name.toLowerCase().replace(/\s+/g, '-');
          if (modal === 'add') {
            setLinks([{ id: Date.now(), name: form.name, url: `travel.id/ref/AHMAD2026/${slug}`, clicks: 0, conv: 0, earning: 0 }, ...links]);
            showToast('Link generated');
          } else {
            setLinks(links.map(l => l.id === modal.edit.id ? { ...l, name: form.name, url: `travel.id/ref/AHMAD2026/${slug}` } : l));
            showToast('Link diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Nama Campaign" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Promo Ramadhan 2026" />
        <Select label="Paket Tujuan" value={form.paket} onChange={e => setForm({...form, paket: e.target.value})} options={[
          {value:'umroh-reguler',label:'Umroh Reguler'},
          {value:'backpacker',label:'Backpacker'},
          {value:'furoda',label:'Haji Furoda'},
          {value:'all',label:'Semua Paket'},
        ]} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setLinks(links.filter(l => l.id !== deleting.id)); setDeleting(null); showToast('Link dihapus', 'danger'); }} title="Hapus Link?" message={`"${deleting?.name}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// LANDING — CRUD
// ============================================================
const LandingView = ({ showToast }) => {
  const [pages, setPages] = useState(INITIAL_LANDING);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ name: '', url: '', status: 'draft' });
  
  return (
    <div className="fade-in">
      <PageHeader title="Landing Page" desc="Buat dan kelola landing page" action={<Btn variant="primary" icon={Plus} onClick={() => { setForm({name:'',url:'',status:'draft'}); setModal('add'); }}>Buat Landing Page</Btn>} />
      <div className="grid grid-cols-2 gap-4">
        {pages.map((l) => (
          <div key={l.id} className="bg-white rounded-2xl overflow-hidden border border-[var(--line)]">
            <div className="h-32 bg-gradient-to-br from-[var(--emerald-dark)] to-[var(--emerald-light)] relative">
              <div className="absolute inset-0 flex items-center justify-center"><Layout size={40} className="text-white/40" /></div>
              <div className="absolute top-3 right-3"><Badge variant={l.status === 'aktif' ? 'success' : 'warning'}>{l.status}</Badge></div>
            </div>
            <div className="p-4">
              <p className="font-display font-bold text-lg">{l.name}</p>
              <p className="font-mono text-xs text-[var(--emerald)] mt-0.5">{l.url}</p>
              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-[var(--line)]">
                <div><p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">Views</p><p className="font-display font-bold">{l.views.toLocaleString()}</p></div>
                <div><p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">CR</p><p className="font-display font-bold text-[var(--emerald)]">{l.conversion}%</p></div>
              </div>
              <div className="flex gap-2 mt-3">
                <Btn variant="outline" icon={Edit} size="sm" className="flex-1" onClick={() => { setForm({name:l.name, url:l.url, status:l.status}); setModal({edit: l}); }}>Edit</Btn>
                <Btn variant="outline" icon={ExternalLink} size="sm" onClick={() => showToast('Membuka preview...')}></Btn>
                <Btn variant="ghost" icon={Trash2} size="sm" onClick={() => setDeleting(l)} className="text-[var(--danger)]"></Btn>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Buat Landing Page' : 'Edit Landing Page'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.name || !form.url) { showToast('Nama dan URL wajib', 'warning'); return; }
          if (modal === 'add') {
            setPages([{ id: Date.now(), ...form, views: 0, conversion: 0 }, ...pages]);
            showToast('Landing page dibuat');
          } else {
            setPages(pages.map(p => p.id === modal.edit.id ? { ...p, ...form } : p));
            showToast('Landing page diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Nama Halaman" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Umroh Ramadhan 2026" />
        <Input label="URL Path" required value={form.url} onChange={e => setForm({...form, url: e.target.value})} placeholder="/lp/ramadhan-26" />
        <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'aktif',label:'Aktif'},{value:'draft',label:'Draft'},{value:'arsip',label:'Arsip'}]} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setPages(pages.filter(p => p.id !== deleting.id)); setDeleting(null); showToast('Landing page dihapus', 'danger'); }} title="Hapus Landing Page?" message={`"${deleting?.name}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// BANNER — Upload & Manage
// ============================================================
const BannerView = ({ showToast }) => (
  <div className="fade-in">
    <PageHeader title="Banner Library" desc="Galeri banner siap pakai" action={<Btn variant="primary" icon={Upload} onClick={() => showToast('Banner diupload')}>Upload Banner</Btn>} />
    <div className="grid grid-cols-3 gap-4">
      {BANNERS.map((b, i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden border border-[var(--line)]">
          <div className="aspect-video bg-gradient-to-br from-[var(--emerald)] via-[var(--emerald-light)] to-[var(--gold)] relative flex items-center justify-center">
            <Image size={36} className="text-white/60" />
            <Badge variant="default" className="absolute bottom-2 left-2">{b.size}</Badge>
          </div>
          <div className="p-4">
            <p className="font-display font-semibold">{b.name}</p>
            <div className="flex justify-between items-center mt-2 text-xs">
              <span className="font-body text-[var(--ink-mute)]">{b.format}</span>
              <span className="font-body text-[var(--emerald)] font-bold flex items-center gap-1"><Download size={11} /> {b.downloads}</span>
            </div>
            <div className="flex gap-2 mt-3">
              <Btn variant="outline" icon={Download} size="sm" className="flex-1" onClick={() => showToast('File diunduh')}>Unduh</Btn>
              <Btn variant="ghost" icon={Trash2} size="sm" onClick={() => showToast('Banner dihapus', 'danger')} className="text-[var(--danger)]"></Btn>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
// COUPON — CRUD
// ============================================================
const CouponView = ({ showToast }) => {
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ code: '', discount: '5%', max: 'Rp 2.5jt', quota: 50, expires: '', status: 'aktif' });
  
  return (
    <div className="fade-in">
      <PageHeader title="Kupon & Voucher" desc="Sistem kupon diskon dan bonus" action={<Btn variant="primary" icon={Plus} onClick={() => { setForm({code:'',discount:'5%',max:'Rp 2.5jt',quota:50,expires:'',status:'aktif'}); setModal('add'); }}>Buat Kupon</Btn>} />
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Kupon Aktif" value={coupons.filter(c => c.status === 'aktif').length} icon={Tag} accent="light" />
        <StatCard label="Total Klaim" value={coupons.reduce((s,c) => s+c.used, 0)} icon={CheckCircle} />
        <StatCard label="Sisa Kuota" value={coupons.reduce((s,c) => s+(c.quota-c.used), 0)} icon={Gift} accent="gold" />
        <StatCard label="Conversion" value="68%" icon={Target} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {coupons.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-[var(--line)] overflow-hidden relative">
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--cream)]" />
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--cream)]" />
            <div className="p-5 flex gap-4">
              <div className="flex-shrink-0 bg-gradient-to-br from-[var(--gold-dark)] to-[var(--gold)] text-white rounded-xl p-4 text-center min-w-[100px]">
                <p className="font-body text-[10px] uppercase tracking-wider opacity-80">Diskon</p>
                <p className="font-display text-3xl font-bold">{c.discount}</p>
                <p className="font-body text-[10px] opacity-80 mt-0.5">Max {c.max}</p>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <Badge variant={c.status === 'aktif' ? 'success' : 'default'}>{c.status}</Badge>
                  <div className="flex gap-1">
                    <button onClick={() => { setForm({...c}); setModal({edit: c}); }} className="p-1.5 rounded-lg hover:bg-[var(--cream-warm)]"><Edit size={12} /></button>
                    <button onClick={() => setDeleting(c)} className="p-1.5 rounded-lg hover:bg-[var(--danger-pale)] text-[var(--danger)]"><Trash2 size={12} /></button>
                  </div>
                </div>
                <p className="font-mono font-bold text-lg mt-1 tracking-wider">{c.code}</p>
                <div className="mt-2 flex justify-between text-xs font-body">
                  <span className="text-[var(--ink-mute)]">Terpakai</span>
                  <span className="font-bold">{c.used}/{c.quota}</span>
                </div>
                <div className="h-1.5 bg-[var(--cream-warm)] rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-[var(--emerald)] rounded-full" style={{width: `${(c.used/c.quota)*100}%`}} />
                </div>
                <p className="font-body text-[11px] text-[var(--ink-mute)] mt-2">Berakhir: {c.expires}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <Modal open={modal !== null} onClose={() => setModal(null)} title={modal === 'add' ? 'Buat Kupon Baru' : 'Edit Kupon'} footer={<>
        <Btn variant="ghost" onClick={() => setModal(null)}>Batal</Btn>
        <Btn variant="primary" icon={Save} onClick={() => {
          if (!form.code) { showToast('Kode kupon wajib', 'warning'); return; }
          if (modal === 'add') {
            setCoupons([{ id: Date.now(), ...form, code: form.code.toUpperCase(), used: 0, quota: parseInt(form.quota) }, ...coupons]);
            showToast('Kupon dibuat');
          } else {
            setCoupons(coupons.map(c => c.id === modal.edit.id ? { ...c, ...form, code: form.code.toUpperCase(), quota: parseInt(form.quota) } : c));
            showToast('Kupon diupdate');
          }
          setModal(null);
        }}>Simpan</Btn>
      </>}>
        <Input label="Kode Kupon" required value={form.code} onChange={e => setForm({...form, code: e.target.value})} placeholder="RAMADHAN26" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Diskon" value={form.discount} onChange={e => setForm({...form, discount: e.target.value})} options={[{value:'5%',label:'5%'},{value:'10%',label:'10%'},{value:'15%',label:'15%'},{value:'20%',label:'20%'},{value:'0% Margin',label:'0% Margin (Cicilan)'}]} />
          <Input label="Max Potongan" value={form.max} onChange={e => setForm({...form, max: e.target.value})} placeholder="Rp 2.5jt" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Kuota" type="number" value={form.quota} onChange={e => setForm({...form, quota: e.target.value})} />
          <Input label="Berakhir" value={form.expires} onChange={e => setForm({...form, expires: e.target.value})} placeholder="30 Jun 2026" />
        </div>
        <Select label="Status" value={form.status} onChange={e => setForm({...form, status: e.target.value})} options={[{value:'aktif',label:'Aktif'},{value:'pause',label:'Pause'},{value:'arsip',label:'Arsip'}]} />
      </Modal>
      
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => { setCoupons(coupons.filter(c => c.id !== deleting.id)); setDeleting(null); showToast('Kupon dihapus', 'danger'); }} title="Hapus Kupon?" message={`Kode "${deleting?.code}" akan dihapus.`} danger />
    </div>
  );
};

// ============================================================
// SETTINGS
// ============================================================
const SettingsView = ({ showToast }) => (
  <div className="fade-in">
    <PageHeader title="Pengaturan" desc="Pengaturan sistem dan akun" />
    <div className="grid grid-cols-3 gap-4">
      {[
        { icon: Building2, title: 'Profil Perusahaan', desc: 'Nama, alamat, kontak, izin' },
        { icon: Users, title: 'Tim & Karyawan', desc: 'Kelola anggota tim' },
        { icon: Bell, title: 'Notifikasi', desc: 'Email, WA, push' },
        { icon: CreditCard, title: 'Metode Pembayaran', desc: 'Bank, VA, e-wallet' },
        { icon: Shield, title: 'Keamanan', desc: 'Password, 2FA, audit log' },
        { icon: Palette, title: 'Branding & Tema', desc: 'Logo, warna, font' },
      ].map((s, i) => (
        <div key={i} onClick={() => showToast(`Membuka ${s.title}...`)} className="bg-white rounded-2xl p-5 border border-[var(--line)] hover:shadow-md cursor-pointer">
          <div className="w-11 h-11 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center mb-3"><s.icon size={22} className="text-[var(--emerald)]" /></div>
          <p className="font-display font-bold">{s.title}</p>
          <p className="font-body text-xs text-[var(--ink-mute)] mt-1">{s.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
// SIDEBAR & TOPBAR
// ============================================================
const Sidebar = ({ role, activeMenu, setActiveMenu, collapsed, setCollapsed }) => {
  const allowedMenu = ROLES[role].menu;
  const grouped = {};
  allowedMenu.forEach(m => {
    if (MENU_ITEMS[m]) {
      const g = MENU_ITEMS[m].group;
      if (!grouped[g]) grouped[g] = [];
      grouped[g].push(m);
    }
  });
  
  return (
    <aside style={{ backgroundColor: '#082f1f' }} className={`text-white flex flex-col transition-all duration-300 flex-shrink-0 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className={`border-b border-white/10 ${collapsed ? 'p-3 flex flex-col items-center gap-2' : 'p-5 flex items-center gap-3'}`}>
        <div style={{ backgroundColor: '#c9a961' }} className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"><Crown size={20} style={{ color: '#082f1f' }} /></div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="font-display font-bold text-lg leading-tight">Travel Umroh</p>
            <p className="font-body text-[10px] opacity-60 uppercase tracking-wider">Admin Panel</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{ backgroundColor: '#c9a961', color: '#082f1f' }}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:opacity-90 flex-shrink-0 shadow-md"
        >
          {collapsed ? <ChevronRight size={14} strokeWidth={2.5} /> : <ChevronLeft size={14} strokeWidth={2.5} />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-3">
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} className="mb-4">
            {!collapsed && <p className="font-body text-[10px] uppercase tracking-widest text-white/40 px-5 py-1.5 font-semibold">{GROUP_LABELS[group]}</p>}
            {items.map(m => {
              const item = MENU_ITEMS[m];
              const Icon = item.icon;
              const active = activeMenu === m;
              return (
                <button key={m} onClick={() => setActiveMenu(m)} style={active ? { backgroundColor: '#0d5e3d', borderRight: '2px solid #c9a961' } : {}} className={`w-full flex items-center gap-3 px-5 py-2.5 transition-all ${active ? 'text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'}`}>
                  <Icon size={18} className="flex-shrink-0" />
                  {!collapsed && <span className="font-body text-sm font-medium">{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      {!collapsed && (
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5">
            <div style={{ backgroundColor: '#c9a961', color: '#082f1f' }} className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
              {role === 'super_admin' ? 'SW' : role === 'admin' ? 'RK' : role === 'finance' ? 'HP' : role === 'agen' ? 'AH' : 'BS'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-semibold truncate">
                {role === 'super_admin' ? 'Sutarno W.' : role === 'admin' ? 'Rini K.' : role === 'finance' ? 'Hendra P.' : role === 'agen' ? 'Ahmad H.' : 'Bagus S.'}
              </p>
              <p className="font-body text-[10px] opacity-60 uppercase tracking-wider">{ROLES[role].label}</p>
            </div>
            <button onClick={async () => { try { const m = await import('./lib/auth'); /* fallthrough */ } catch {} const a = await import('./lib/api'); a.setToken(null); location.href = '/'; }} title="Logout" className="p-1.5 hover:bg-white/10 rounded-lg"><LogOut size={14} /></button>
          </div>
        </div>
      )}
    </aside>
  );
};

const TopBar = ({ role, setRole }) => (
  <header className="bg-white border-b border-[var(--line)] px-6 py-3 flex items-center gap-4">
    <div className="relative flex-1 max-w-md">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)]" />
      <input placeholder="Cari jamaah, paket, transaksi..." className="w-full pl-9 pr-3 py-2 bg-[var(--cream)] rounded-lg text-sm font-body focus:outline-none" />
    </div>
    <div className="flex items-center gap-3 ml-auto">
      <div className="bg-[var(--cream)] rounded-xl px-3 py-2 flex items-center gap-2">
        <span className="text-xs font-body text-[var(--ink-mute)] font-semibold">VIEW AS:</span>
        <select value={role} onChange={e => setRole(e.target.value)} className="bg-transparent border-0 text-xs font-body font-bold focus:outline-none cursor-pointer text-[var(--emerald)]">
          {Object.entries(ROLES).map(([key, r]) => <option key={key} value={key}>{r.label}</option>)}
        </select>
      </div>
      <button className="relative w-10 h-10 rounded-xl bg-[var(--cream)] flex items-center justify-center hover:bg-[var(--cream-warm)]">
        <Bell size={18} />
        <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[var(--gold)]" />
      </button>
      <div className="w-10 h-10 rounded-xl bg-[var(--emerald)] text-white flex items-center justify-center font-display font-bold">
        {role === 'super_admin' ? 'SW' : role === 'admin' ? 'RK' : role === 'finance' ? 'HP' : role === 'agen' ? 'AH' : 'BS'}
      </div>
    </div>
  </header>
);

// ============================================================
// ROOT
// ============================================================
export default function Admin() {
  const [role, setRole] = useState('super_admin');
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' });
  
  const showToast = (msg, type = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: '', type: 'success' }), 2500);
  };
  
  useEffect(() => {
    if (!ROLES[role].menu.includes(activeMenu)) setActiveMenu('dashboard');
  }, [role, activeMenu]);
  
  const renderView = () => {
    switch(activeMenu) {
      case 'dashboard': return <DashboardView role={role} setActiveMenu={setActiveMenu} />;
      case 'users': return <UsersView showToast={showToast} />;
      case 'roles': return <RolesView showToast={showToast} />;
      case 'jamaah': return <JamaahView role={role} showToast={showToast} />;
      case 'packages': return <PackagesView role={role} showToast={showToast} />;
      case 'transactions': return <TransactionsView showToast={showToast} />;
      case 'commission': return <CommissionView role={role} showToast={showToast} />;
      case 'finance': return <FinanceView showToast={showToast} />;
      case 'rab': return <RABView showToast={showToast} />;
      case 'tasks': return <TasksView showToast={showToast} />;
      case 'kpi': return <KpiView showToast={showToast} />;
      case 'attendance': return <AttendanceView showToast={showToast} />;
      case 'reports': return <ReportsView showToast={showToast} />;
      case 'affiliate': return <AffiliateView showToast={showToast} />;
      case 'landing': return <LandingView showToast={showToast} />;
      case 'banner': return <BannerView showToast={showToast} />;
      case 'coupon': return <CouponView showToast={showToast} />;
      case 'settings': return <SettingsView showToast={showToast} />;
      default: return <DashboardView role={role} setActiveMenu={setActiveMenu} />;
    }
  };
  
  return (
    <div className="min-h-screen bg-[var(--cream)] flex font-body text-[var(--ink)]">
      <FontLoader />
      <Sidebar role={role} activeMenu={activeMenu} setActiveMenu={setActiveMenu} collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className="flex-1 flex flex-col min-w-0">
        <TopBar role={role} setRole={setRole} />
        <div className="flex-1 overflow-y-auto p-6 pattern-dots">{renderView()}</div>
      </main>
      <Toast msg={toast.msg} show={toast.show} type={toast.type} />
    </div>
  );
}
