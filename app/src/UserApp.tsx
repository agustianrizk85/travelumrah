import React, { useState, useEffect } from 'react';
import { useAuth } from './lib/auth';
import { apiTabungan, apiPaket, apiPublic, apiDokumen, apiFamily, apiBooking, apiNotif, apiCicilan } from './lib/api';
import NotifPage from './NotifPage';
import {
  Home, Package, Wallet, BookOpen, User, ChevronRight, ChevronLeft,
  Calendar, MapPin, Star, Users, Copy, Check,
  ArrowUpRight, ArrowDownLeft, Plus, MessageCircle,
  Award, Heart, Phone, Mail, CreditCard,
  Clock, Flame, Crown, Backpack, Coins,
  PlayCircle, Search, Bell, X, Filter, Eye, EyeOff,
  Edit3, Trash2, FileText, Upload,
  Camera, Contact, Heart as HeartFamily, History,
  LogOut, AlertCircle, ScrollText, Lock,
} from 'lucide-react';

// ==================== STYLES ====================
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Amiri:wght@400;700&display=swap');

    :root {
      --emerald-deep: #073521;
      --emerald-dark: #0a4a30;
      --emerald: #0d5e3d;
      --emerald-light: #1a7a52;
      --emerald-pale: #d4e3da;
      --gold: #c9a961;
      --gold-light: #e0c896;
      --gold-dark: #9a7e3f;
      --gold-pale: #f5edd9;
      --cream: #faf6ee;
      --cream-warm: #f3ecdb;
      --ink: #1a1a1a;
      --ink-soft: #4a4a4a;
      --ink-mute: #8a8a8a;
      --line: #e8e3d4;
      --danger: #a23b3b;
      --danger-pale: #fce8e8;
    }

    * { -webkit-tap-highlight-color: transparent; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; }

    .font-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .font-body { font-family: 'Plus Jakarta Sans', sans-serif; }
    .font-arabic { font-family: 'Amiri', serif; }

    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.95) translateY(20px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    .fade-up { animation: fadeUp 0.5s ease-out forwards; }
    .modal-in { animation: modalIn 0.3s ease-out forwards; }
    .float-anim { animation: float 4s ease-in-out infinite; }

    .pattern-bg {
      background-image:
        radial-gradient(circle at 20% 30%, rgba(201, 169, 97, 0.08) 0%, transparent 40%),
        radial-gradient(circle at 80% 70%, rgba(13, 94, 61, 0.06) 0%, transparent 40%);
    }
    .pattern-dots {
      background-image: radial-gradient(circle, rgba(201, 169, 97, 0.15) 1px, transparent 1px);
      background-size: 16px 16px;
    }
  `}</style>
);

// ==================== ILLUSTRATIONS ====================
const KaabaScene = ({ className = '' }) => (
  <svg viewBox="0 0 400 280" className={className} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#073521"/>
        <stop offset="40%" stopColor="#0d5e3d"/>
        <stop offset="75%" stopColor="#1a7a52"/>
        <stop offset="100%" stopColor="#c9a961"/>
      </linearGradient>
      <radialGradient id="sun-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#fff5d4" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#e0c896" stopOpacity="0"/>
      </radialGradient>
      <pattern id="dots-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="10" cy="10" r="0.8" fill="rgba(255,255,255,0.15)"/>
      </pattern>
    </defs>
    <rect width="400" height="280" fill="url(#sky-grad)"/>
    <rect width="400" height="280" fill="url(#dots-pattern)"/>
    <circle cx="320" cy="100" r="80" fill="url(#sun-glow)"/>
    <circle cx="320" cy="100" r="22" fill="#fff5d4" opacity="0.9"/>
    <g fill="#fff" opacity="0.7">
      {[[50,40,0.8],[120,25,1.2],[180,55,0.6],[250,30,0.9],[80,80,0.5],[360,50,0.8]].map((s,i)=>(
        <circle key={i} cx={s[0]} cy={s[1]} r={s[2]}/>
      ))}
    </g>
    <g transform="translate(60, 60)">
      <path d="M 0 0 A 12 12 0 1 0 0 18 A 9 9 0 1 1 0 0" fill="#e0c896" opacity="0.85"/>
    </g>
    <g fill="#082f1f" opacity="0.55">
      <rect x="0" y="210" width="100" height="50"/>
      <path d="M 30 210 L 30 180 Q 45 165 60 180 L 60 210 Z"/>
      <circle cx="45" cy="175" r="12"/>
      <rect x="10" y="180" width="6" height="30"/>
      <rect x="80" y="175" width="6" height="35"/>
      <rect x="280" y="200" width="120" height="60"/>
      <path d="M 320 200 L 320 165 Q 340 145 360 165 L 360 200 Z"/>
      <circle cx="340" cy="160" r="15"/>
      <rect x="290" y="170" width="7" height="30"/>
      <rect x="375" y="170" width="7" height="30"/>
    </g>
    <g fill="#0a4a30">
      <rect x="120" y="170" width="160" height="90"/>
      <path d="M 175 170 L 175 130 Q 200 105 225 130 L 225 170 Z"/>
      <ellipse cx="200" cy="125" rx="28" ry="32"/>
      <rect x="130" y="135" width="8" height="45"/>
      <rect x="265" y="135" width="8" height="45"/>
    </g>
    <g transform="translate(196, 95)" fill="#c9a961">
      <path d="M 0 0 A 6 6 0 1 0 0 8 A 4 4 0 1 1 0 0"/>
    </g>
    <g transform="translate(170, 195)">
      <rect x="0" y="0" width="60" height="65" fill="#0a0a0a"/>
      <rect x="0" y="20" width="60" height="6" fill="#c9a961"/>
      <rect x="3" y="21" width="54" height="4" fill="#9a7e3f"/>
      <rect x="38" y="35" width="12" height="20" fill="#c9a961"/>
      <rect x="40" y="37" width="8" height="16" fill="#9a7e3f"/>
      <rect x="0" y="0" width="60" height="3" fill="#c9a961"/>
    </g>
    <ellipse cx="200" cy="260" rx="200" ry="20" fill="#082f1f" opacity="0.4"/>
  </svg>
);

const PromoIllustration = ({ type, className = '' }) => {
  const scenes = {
    ramadhan: (
      <svg viewBox="0 0 400 200" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g-ramadhan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a1a5a"/>
            <stop offset="50%" stopColor="#7a3a8a"/>
            <stop offset="100%" stopColor="#c9a961"/>
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#g-ramadhan)"/>
        <g fill="#fff5d4">
          {[[40,30,1.5],[100,50,1],[160,25,1.2],[260,40,0.8],[340,20,1.4],[80,80,0.7],[300,70,1]].map((s,i)=>(
            <circle key={i} cx={s[0]} cy={s[1]} r={s[2]}/>
          ))}
        </g>
        <g transform="translate(320, 80)">
          <circle cx="0" cy="0" r="35" fill="#fff5d4"/>
          <circle cx="12" cy="-5" r="32" fill="url(#g-ramadhan)"/>
        </g>
        <g transform="translate(60, 100)" opacity="0.9">
          <path d="M 0 0 L 30 0 L 35 30 L -5 30 Z" fill="#c9a961"/>
          <rect x="5" y="5" width="20" height="20" fill="#fff5d4" opacity="0.4"/>
        </g>
        <g fill="#1a0a2a" opacity="0.85">
          <rect x="0" y="160" width="400" height="40"/>
          <rect x="150" y="130" width="100" height="40"/>
          <ellipse cx="200" cy="130" rx="25" ry="20"/>
        </g>
      </svg>
    ),
    furoda: (
      <svg viewBox="0 0 400 200" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g-furoda" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1a1a"/>
            <stop offset="60%" stopColor="#4a3a1a"/>
            <stop offset="100%" stopColor="#c9a961"/>
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#g-furoda)"/>
        <g transform="translate(200, 70)" className="float-anim">
          <path d="M -30 0 L -15 -25 L 0 -10 L 15 -25 L 30 0 L 25 15 L -25 15 Z" fill="#e0c896"/>
        </g>
        <g fill="#fff5d4">
          {[[80,40],[330,60],[60,120],[340,130],[120,30],[280,40]].map((s,i)=>(
            <g key={i} transform={`translate(${s[0]},${s[1]})`}>
              <path d="M 0 -6 L 1.5 -1.5 L 6 0 L 1.5 1.5 L 0 6 L -1.5 1.5 L -6 0 L -1.5 -1.5 Z"/>
            </g>
          ))}
        </g>
        <g transform="translate(280, 110) rotate(-15)" fill="#fff5d4">
          <path d="M 0 0 L 40 -3 L 50 0 L 40 3 Z"/>
        </g>
        <g fill="#0a0a0a" opacity="0.7">
          <rect x="0" y="170" width="400" height="30"/>
          <path d="M 50 170 L 50 145 Q 70 125 90 145 L 90 170 Z"/>
        </g>
      </svg>
    ),
    backpacker: (
      <svg viewBox="0 0 400 200" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g-bp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d5e3d"/>
            <stop offset="100%" stopColor="#1a7a52"/>
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#g-bp)"/>
        <g fill="#073521" opacity="0.8">
          <path d="M 0 160 L 80 80 L 130 110 L 200 60 L 280 100 L 360 70 L 400 90 L 400 200 L 0 200 Z"/>
        </g>
        <g fill="#0a4a30" opacity="0.9">
          <path d="M 0 180 L 60 140 L 130 160 L 200 130 L 280 150 L 360 130 L 400 145 L 400 200 L 0 200 Z"/>
        </g>
        <circle cx="320" cy="50" r="25" fill="#e0c896" opacity="0.9"/>
        <g transform="translate(180, 90)">
          <path d="M 0 0 L 40 0 L 45 50 L -5 50 Z" fill="#c9a961"/>
          <rect x="10" y="-10" width="20" height="15" fill="#9a7e3f" rx="3"/>
          <rect x="5" y="15" width="30" height="12" fill="#9a7e3f"/>
        </g>
      </svg>
    ),
    cicilan: (
      <svg viewBox="0 0 400 200" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g-cic" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9a7e3f"/>
            <stop offset="100%" stopColor="#e0c896"/>
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#g-cic)"/>
        <g transform="translate(100, 130)">
          {[0,8,16,24,32].map((y,i)=>(
            <g key={i} transform={`translate(0, -${y})`}>
              <ellipse cx="0" cy="0" rx="35" ry="8" fill="#9a7e3f"/>
              <ellipse cx="0" cy="-2" rx="35" ry="8" fill="#fff5d4"/>
              <text x="0" y="2" textAnchor="middle" fill="#9a7e3f" fontSize="10" fontWeight="bold" fontFamily="serif">Rp</text>
            </g>
          ))}
        </g>
        <g transform="translate(280, 70)" className="float-anim">
          <rect x="0" y="0" width="60" height="70" rx="6" fill="#fff5d4" stroke="#9a7e3f" strokeWidth="2"/>
          <rect x="0" y="0" width="60" height="20" rx="6" fill="#0d5e3d"/>
          <text x="30" y="14" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">MEI</text>
          <text x="30" y="50" textAnchor="middle" fill="#0d5e3d" fontSize="24" fontWeight="bold" fontFamily="serif">15</text>
        </g>
      </svg>
    ),
    haji: (
      <svg viewBox="0 0 400 200" className={className} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g-haji" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#073521"/>
            <stop offset="100%" stopColor="#c9a961"/>
          </linearGradient>
        </defs>
        <rect width="400" height="200" fill="url(#g-haji)"/>
        <g transform="translate(200, 100)" opacity="0.3">
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>(
            <rect key={i} x="-1" y="-100" width="2" height="80" fill="#fff5d4" transform={`rotate(${a})`}/>
          ))}
        </g>
        <circle cx="200" cy="100" r="35" fill="#fff5d4" opacity="0.9"/>
        <g fill="#0a4a30" opacity="0.7">
          <path d="M 0 160 L 100 110 L 180 130 L 260 90 L 340 120 L 400 100 L 400 200 L 0 200 Z"/>
        </g>
        <g fill="#fff5d4">
          {[150, 180, 210, 240, 270].map((x,i)=>(
            <g key={i} transform={`translate(${x}, 150)`}>
              <circle cx="0" cy="0" r="4"/>
              <path d="M -5 4 L 5 4 L 7 25 L -7 25 Z"/>
            </g>
          ))}
        </g>
        <text x="200" y="40" textAnchor="middle" fill="#fff5d4" fontSize="14" fontFamily="serif" fontStyle="italic" opacity="0.9">Labbaik Allahumma Labbaik</text>
      </svg>
    ),
  };
  return scenes[type] || scenes.ramadhan;
};

// ==================== DATA ====================
const formatIDR = (n) => 'Rp ' + n.toLocaleString('id-ID');

const PROMO_BANNERS = [
  { id: 'ramadhan', type: 'ramadhan', title: 'Promo Ramadhan 2026', subtitle: 'Diskon hingga Rp 2.5jt', cta: 'Lihat Promo', tag: 'TERBATAS' },
  { id: 'furoda', type: 'furoda', title: 'Haji Furoda 2026', subtitle: 'Visa resmi, tanpa antri', cta: 'Daftar Sekarang', tag: 'VVIP' },
  { id: 'backpacker', type: 'backpacker', title: 'Backpacker Hemat', subtitle: 'Mulai Rp 19.9jt', cta: 'Pilih Paket', tag: 'HEMAT' },
  { id: 'cicilan', type: 'cicilan', title: 'Umroh Dulu, Bayar Kemudian', subtitle: '0% margin hingga 24 bulan', cta: 'Ajukan', tag: 'SYARIAH' },
  { id: 'haji', type: 'haji', title: 'Manasik Haji & Umroh', subtitle: 'Kajian gratis tiap Sabtu', cta: 'Gabung', tag: 'GRATIS' },
];

const PAKET_REGULER = [
  { id: 1, name: 'Umroh Reguler 9 Hari', price: 32500000, duration: '9 Hari', airline: 'Saudia', hotel: 'Bintang 4', date: '15 Jun 2026', seats: 8, popular: true, includes: ['Tiket PP', 'Visa', 'Hotel Mekkah ★4', 'Hotel Madinah ★4', 'Muthawif', 'Ziarah'] },
  { id: 2, name: 'Umroh Premium 12 Hari', price: 45900000, duration: '12 Hari', airline: 'Garuda', hotel: 'Bintang 5', date: '22 Jul 2026', seats: 5, includes: ['Tiket PP Garuda', 'Visa', 'Movenpick Mekkah ★5', 'Pullman Madinah ★5', 'Muthawif', 'Manasik'] },
  { id: 3, name: 'Umroh Plus Turki', price: 52000000, duration: '14 Hari', airline: 'Turkish', hotel: 'Bintang 5', date: '10 Agt 2026', seats: 12, includes: ['Umroh + Tour Istanbul', 'Visa Turki & Saudi', 'Hotel ★5', 'City Tour'] },
];

const PAKET_BACKPACKER = [
  { id: 1, name: 'Backpacker Hemat 9 Hari', price: 22500000, duration: '9 Hari', airline: 'Air Asia', hotel: 'Bintang 3', date: '20 Jun 2026', seats: 15, includes: ['Tiket transit', 'Visa', 'Hotel ★3 area Misfalah', 'Bus reguler'] },
  { id: 2, name: 'Backpacker Mahasiswa', price: 19900000, duration: '9 Hari', airline: 'Salam Air', hotel: 'Bintang 3', date: '05 Jul 2026', seats: 20, includes: ['Tiket via Muscat', 'Visa', 'Sharing 4 bed', 'Tanpa muthawif'] },
];

const PAKET_FURODA = [
  { id: 1, name: 'Haji Furoda VVIP 23 Hari', price: 295000000, duration: '23 Hari', airline: 'Garuda Bisnis', hotel: 'ZamZam ★5', date: '01 Jun 2026', seats: 3, includes: ['Visa Furoda Resmi', 'Tenda VIP Arafah-Mina', 'Garuda Business Class', 'Hotel Tower ZamZam'] },
  { id: 2, name: 'Haji Furoda Eksekutif', price: 245000000, duration: '25 Hari', airline: 'Saudia Bisnis', hotel: 'Bintang 5', date: '01 Jun 2026', seats: 6, includes: ['Visa Furoda', 'Tenda Eksekutif', 'Hotel Hilton ★5', 'Pembimbing Ustadz'] },
];

const DOA_LIST = [
  { cat: 'umroh', title: 'Niat Umroh', arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً', latin: 'Labbaikallahumma \'umratan', translation: 'Aku penuhi panggilan-Mu Ya Allah untuk melaksanakan umroh.' },
  { cat: 'umroh', title: 'Talbiyah', arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ', latin: 'Labbaika Allahumma labbaik, labbaika la syarika laka labbaik', translation: 'Aku penuhi panggilan-Mu Ya Allah, tidak ada sekutu bagi-Mu, aku penuhi panggilan-Mu.' },
  { cat: 'tawaf', title: 'Doa Tawaf (Tiap Putaran)', arabic: 'سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ', latin: 'Subhanallah walhamdulillah wa laa ilaaha illallah wallahu akbar', translation: 'Maha Suci Allah, segala puji bagi Allah, tiada Tuhan selain Allah, Allah Maha Besar.' },
  { cat: 'sai', title: 'Doa Sa\'i', arabic: 'رَبِّ اغْفِرْ وَارْحَمْ وَتَجَاوَزْ عَمَّا تَعْلَمُ', latin: 'Rabbighfir warham wa tajaawaz \'ammaa ta\'lam', translation: 'Ya Tuhanku, ampunilah, sayangilah, dan maafkanlah apa yang Engkau ketahui.' },
  { cat: 'haji', title: 'Niat Haji', arabic: 'لَبَّيْكَ اللَّهُمَّ حَجًّا', latin: 'Labbaikallahumma hajjan', translation: 'Aku penuhi panggilan-Mu Ya Allah untuk melaksanakan ibadah haji.' },
  { cat: 'haji', title: 'Doa Wukuf di Arafah', arabic: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ', latin: 'Laa ilaaha illallaahu wahdahu laa syariikalah', translation: 'Tiada Tuhan selain Allah Yang Esa, tiada sekutu bagi-Nya.' },
];

const DOA_CATS = [
  { id: 'all', label: 'Semua' },
  { id: 'umroh', label: 'Umroh' },
  { id: 'tawaf', label: 'Tawaf' },
  { id: 'sai', label: 'Sa\'i' },
  { id: 'haji', label: 'Haji' },
];

// ==================== REUSABLE COMPONENTS ====================
const Button = ({ children, variant = 'primary', onClick, className = '', icon: Icon, size = 'md' }) => {
  const variants = {
    primary: 'bg-[var(--emerald)] text-white active:bg-[var(--emerald-dark)]',
    gold: 'bg-gradient-to-r from-[var(--gold-dark)] to-[var(--gold)] text-white',
    outline: 'border-2 border-[var(--emerald)] text-[var(--emerald)] bg-transparent',
    ghost: 'bg-[var(--cream-warm)] text-[var(--ink)]',
    danger: 'bg-[var(--danger)] text-white',
    white: 'bg-white text-[var(--emerald)] shadow-sm',
  };
  const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-5 py-3 text-sm', lg: 'px-6 py-3.5 text-base' };
  return (
    <button onClick={onClick} className={`font-body font-semibold rounded-2xl transition-all active:scale-[0.97] flex items-center justify-center gap-2 ${variants[variant]} ${sizes[size]} ${className}`}>
      {Icon && <Icon size={size === 'sm' ? 14 : 16} />}
      {children}
    </button>
  );
};

const TopBar = ({ title, onBack, action }) => (
  <div className="sticky top-0 z-30 bg-[var(--cream)]/95 backdrop-blur-xl border-b border-[var(--cream-warm)]">
    <div className="flex items-center justify-between px-4 py-3.5">
      {onBack ? (
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm active:scale-95">
          <ChevronLeft size={20} />
        </button>
      ) : <div className="w-10" />}
      <h1 className="font-display text-lg font-semibold text-[var(--ink)]">{title}</h1>
      <div className="w-10 flex justify-end">{action}</div>
    </div>
  </div>
);

const Modal = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4" onClick={onClose}>
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col modal-in" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-[var(--line)] flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[var(--cream-warm)] flex items-center justify-center">
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 scrollbar-hide">{children}</div>
        {footer && <div className="p-5 border-t border-[var(--line)]">{footer}</div>}
      </div>
    </div>
  );
};

const ConfirmDialog = ({ open, onClose, onConfirm, title, message, danger }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full modal-in" onClick={e => e.stopPropagation()}>
        <div className={`w-12 h-12 rounded-full ${danger ? 'bg-[var(--danger-pale)]' : 'bg-[var(--emerald)]/10'} flex items-center justify-center mb-4`}>
          <AlertCircle size={22} className={danger ? 'text-[var(--danger)]' : 'text-[var(--emerald)]'} />
        </div>
        <h3 className="font-display font-bold text-lg">{title}</h3>
        <p className="font-body text-sm text-[var(--ink-soft)] mt-1">{message}</p>
        <div className="flex gap-2 mt-5">
          <Button variant="ghost" onClick={onClose} className="flex-1">Batal</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} className="flex-1">Konfirmasi</Button>
        </div>
      </div>
    </div>
  );
};

const Toast = ({ msg, show }) => {
  if (!show) return null;
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[var(--emerald)] text-white px-5 py-3 rounded-2xl text-sm font-semibold font-body shadow-xl z-50 fade-up">
      <div className="flex items-center gap-2"><Check size={16} />{msg}</div>
    </div>
  );
};

const Input = ({ label, value, onChange, type = 'text', placeholder, icon: Icon }) => (
  <div className="mb-3">
    {label && <label className="font-body text-xs font-semibold text-[var(--ink-soft)] mb-1.5 block">{label}</label>}
    <div className="relative">
      {Icon && <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)]" />}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-[var(--cream)] border border-[var(--cream-warm)] rounded-xl py-3 ${Icon ? 'pl-10 pr-3' : 'px-3'} font-body text-sm focus:outline-none focus:border-[var(--emerald)]`}
      />
    </div>
  </div>
);

// ==================== BANNER CAROUSEL ====================
const BannerCarousel = ({ onClick }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % PROMO_BANNERS.length), 4500);
    return () => clearInterval(id);
  }, []);
  const banner = PROMO_BANNERS[index];

  return (
    <div className="px-4 mt-5">
      <div onClick={() => onClick && onClick(banner)} className="rounded-3xl overflow-hidden shadow-lg cursor-pointer relative">
        <div className="relative h-40">
          <PromoIllustration type={banner.type} className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <span className="bg-[var(--gold)] text-[var(--ink)] text-[10px] font-bold px-2 py-1 rounded-full font-body self-start">
              {banner.tag}
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-white drop-shadow">{banner.title}</h3>
              <p className="font-body text-sm text-white/90 mt-1">{banner.subtitle}</p>
              <button className="mt-3 bg-white/95 backdrop-blur text-[var(--emerald)] text-xs font-bold px-4 py-2 rounded-full inline-flex items-center gap-1">
                {banner.cta} <ArrowUpRight size={12} />
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-2 right-3 flex gap-1">
          {PROMO_BANNERS.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all ${i === index ? 'w-5 bg-white' : 'w-1 bg-white/40'}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== HOME ====================
const HomeScreen = ({ go, user }) => {
  const [saldo, setSaldo] = useState(0);
  const [target, setTarget] = useState(32500000);
  const [paketList, setPaketList] = useState([]);
  const [kajianList, setKajianList] = useState([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    apiTabungan.get().then(r => {
      setSaldo(Number(r.tabungan?.saldo || 0));
      if (r.tabungan?.target_amount) setTarget(Number(r.tabungan.target_amount));
    }).catch(() => {});
    apiPaket.list('reguler').then(r => setPaketList((r.paket || []).slice(0, 3))).catch(() => {});
    apiPublic.kajian().then(r => setKajianList((r.kajian || []).slice(0, 2))).catch(() => {});
    apiNotif.list().then(r => setUnread((r.notifikasi || []).filter(n => !n.dibaca).length)).catch(() => {});
  }, []);

  const pct = target > 0 ? Math.min(100, Math.round((saldo / target) * 100)) : 0;
  const ill = (id) => id?.toString().endsWith('1') ? 'ramadhan' : id?.toString().endsWith('2') ? 'haji' : 'backpacker';

  return (
  <div className="pattern-bg min-h-full pb-4">
    <div className="relative overflow-hidden">
      <KaabaScene className="w-full h-72" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--cream)]" />
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-body text-white/80 tracking-widest uppercase drop-shadow">Assalamu'alaikum</p>
          <p className="font-display text-base font-semibold text-white drop-shadow">{user?.nama || 'Jamaah'}</p>
        </div>
        <button onClick={() => go('notif')} className="relative w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
          <Bell size={18} className="text-white" />
          {unread > 0 && <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] text-[9px] font-bold flex items-center justify-center">{unread}</span>}
        </button>
      </div>
      <div className="absolute top-1/3 left-0 right-0 px-5 text-center">
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--gold-light)] mb-1 drop-shadow">Perjalanan Suci</p>
        <h2 className="font-display text-3xl font-light italic text-white leading-tight drop-shadow-lg">
          Langkahkan kaki<br />menuju <span className="font-semibold not-italic">Baitullah</span>
        </h2>
      </div>
    </div>

    <div className="px-4 -mt-10 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl p-5 border border-[var(--cream-warm)]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase tracking-wider">Saldo Tabungan</p>
            <p className="font-display text-2xl font-bold text-[var(--emerald)]">{formatIDR(saldo)}</p>
          </div>
          <button onClick={() => go('tabungan')} className="text-[var(--gold-dark)] flex items-center gap-1 text-xs font-bold">
            Detail <ChevronRight size={14} />
          </button>
        </div>
        <div className="h-2 bg-[var(--cream-warm)] rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)] rounded-full" style={{width: pct + '%'}} />
        </div>
        <div className="flex justify-between mt-1.5 text-[11px] font-body">
          <span className="text-[var(--emerald)] font-bold">{pct}% dari target</span>
          <span className="text-[var(--ink-mute)]">Target {formatIDR(target)}</span>
        </div>
      </div>
    </div>

    <div className="px-4 mt-6">
      <div className="grid grid-cols-4 gap-3">
        {[
          { icon: Package, label: 'Reguler', tab: 'paket', color: 'var(--emerald)' },
          { icon: Backpack, label: 'Backpack', tab: 'backpacker', color: 'var(--emerald-light)' },
          { icon: Crown, label: 'Furoda', tab: 'furoda', color: 'var(--gold-dark)' },
          { icon: Wallet, label: 'Tabungan', tab: 'tabungan', color: 'var(--gold-dark)' },
          { icon: CreditCard, label: 'Cicilan', tab: 'cicilan', color: 'var(--emerald-light)' },
          { icon: BookOpen, label: 'Doa', tab: 'doa', color: 'var(--gold-dark)' },
          { icon: MessageCircle, label: 'Kajian', tab: 'komunitas', color: 'var(--emerald)' },
          { icon: History, label: 'Riwayat', tab: 'akun-history', color: 'var(--gold-dark)' },
        ].map((item, i) => (
          <button key={i} onClick={() => go(item.tab)} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[var(--cream-warm)]">
              <item.icon size={22} style={{color: item.color}} />
            </div>
            <span className="font-body text-[10px] font-semibold text-[var(--ink-soft)]">{item.label}</span>
          </button>
        ))}
      </div>
    </div>

    <BannerCarousel onClick={(b) => {
      if (b.id === 'cicilan') go('cicilan');
      else if (b.id === 'furoda') go('furoda');
      else if (b.id === 'backpacker') go('backpacker');
      else if (b.id === 'haji') go('komunitas');
      else go('paket');
    }} />

    <div className="px-4 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg font-semibold">Paket Pilihan</h3>
        <button onClick={() => go('paket')} className="text-xs text-[var(--emerald)] font-bold">Lihat semua</button>
      </div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
        {(paketList.length ? paketList : PAKET_REGULER.slice(0,3)).map(p => (
          <div key={p.id} onClick={() => go('paket')} className="min-w-[260px] bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--cream-warm)] cursor-pointer">
            <div className="h-28 relative">
              <PromoIllustration type={p.illustration || ill(p.id)} className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {p.popular && (
                <span className="absolute top-2 right-2 bg-[var(--gold)] text-[var(--ink)] text-[9px] font-bold px-2 py-1 rounded-full font-body">★ POPULER</span>
              )}
              <div className="absolute bottom-2 left-3 text-white">
                <p className="font-body text-[10px] opacity-90">{p.durasi_hari || p.duration} Hari • {p.airline}</p>
                <p className="font-display font-bold text-sm leading-tight drop-shadow">{p.nama || p.name}</p>
              </div>
            </div>
            <div className="p-3">
              <div className="flex justify-between items-center mb-1">
                <span className="font-body text-[10px] text-[var(--ink-mute)] flex items-center gap-1"><Calendar size={10} />{(p.tgl_berangkat || p.date || '').toString().slice(0, 10)}</span>
                <span className="font-body text-[10px] text-[var(--gold-dark)] font-bold">Sisa {p.sisa_kuota ?? p.seats}</span>
              </div>
              <p className="font-display text-lg font-bold text-[var(--emerald)]">{formatIDR(Number(p.harga || p.price))}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="px-4 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg font-semibold">Kajian Terbaru</h3>
        <button onClick={() => go('komunitas')} className="text-xs text-[var(--emerald)] font-bold">Semua</button>
      </div>
      {(kajianList.length ? kajianList : [
        { judul: 'Persiapan Mental & Spiritual Umroh', ustadz: 'Ust. Abdul Somad', tanggal: '2026-05-15 20:00' },
        { judul: 'Manasik Haji & Umroh Lengkap', ustadz: 'Ust. Khalid Basalamah', tanggal: '2026-05-16 09:00' },
      ]).map((k, i) => (
        <div key={i} onClick={() => go('komunitas')} className="bg-white rounded-2xl p-3 mb-2 border border-[var(--cream-warm)] flex gap-3 cursor-pointer">
          <div className="w-12 h-12 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center flex-shrink-0">
            <PlayCircle size={20} className="text-[var(--emerald)]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-sm leading-tight">{k.judul || k.title}</p>
            <p className="font-body text-[11px] text-[var(--ink-mute)] mt-0.5">{k.ustadz} • {new Date(k.tanggal).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

// ==================== PAKET ====================
const PaketScreen = ({ go, type = 'reguler', showToast }) => {
  const fallback = type === 'backpacker' ? PAKET_BACKPACKER : type === 'furoda' ? PAKET_FURODA : PAKET_REGULER;
  const [data, setData] = useState(fallback);
  const [busy, setBusy] = useState(null);
  const title = type === 'backpacker' ? 'Umroh Backpacker' : type === 'furoda' ? 'Haji Furoda' : 'Paket Umroh';

  useEffect(() => {
    apiPaket.list(type).then(r => {
      if (r.paket && r.paket.length) {
        setData(r.paket.map(p => ({
          ...p,
          id: p.id,
          name: p.nama,
          price: Number(p.harga),
          duration: p.durasi_hari + ' Hari',
          date: p.tgl_berangkat,
          seats: p.sisa_kuota,
          includes: p.includes || [],
        })));
      }
    }).catch(() => {});
  }, [type]);

  async function book(p) {
    if (busy) return;
    setBusy(p.id);
    try {
      await apiBooking.create(p.id, 1);
      showToast && showToast('Booking berhasil! Cek riwayat.');
    } catch (e) {
      showToast && showToast(e.message || 'Gagal booking');
    } finally { setBusy(null); }
  }

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title={title} onBack={() => go('home')} />
      <div className="px-4 pt-4">
        <div className="rounded-2xl overflow-hidden h-36 relative">
          <PromoIllustration type={type === 'furoda' ? 'furoda' : type === 'backpacker' ? 'backpacker' : 'ramadhan'} className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-5">
            <div className="text-white">
              <p className="font-body text-[10px] tracking-widest uppercase opacity-80">
                {type === 'furoda' ? 'Visa Resmi' : type === 'backpacker' ? 'Paket Hemat' : 'Pilihan Premium'}
              </p>
              <p className="font-display text-2xl font-bold">{title}</p>
              <p className="font-body text-xs opacity-90 mt-1">
                {type === 'furoda' ? 'Berangkat haji tahun ini' : type === 'backpacker' ? 'Untuk jamaah mandiri muda' : 'Layanan profesional & amanah'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {data.map(p => (
          <div key={p.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[var(--cream-warm)]">
            <div className="h-28 relative">
              <PromoIllustration type={type === 'furoda' ? 'furoda' : type === 'backpacker' ? 'backpacker' : 'ramadhan'} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              {p.popular && (
                <span className="absolute top-3 right-3 bg-[var(--gold)] text-[var(--ink)] text-[10px] font-bold px-2 py-1 rounded-full font-body">★ POPULER</span>
              )}
              <div className="absolute bottom-3 left-4 text-white">
                <p className="font-body text-[10px] uppercase tracking-wider opacity-80">{p.duration} • {p.airline}</p>
                <p className="font-display font-bold text-base">{p.name}</p>
                <p className="font-body text-[11px] opacity-90 flex items-center gap-1"><Star size={10} fill="currentColor" />{p.hotel}</p>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-3 text-xs font-body">
                <span className="text-[var(--ink-mute)] flex items-center gap-1"><Calendar size={11} />{p.date}</span>
                <span className="text-[var(--gold-dark)] font-bold flex items-center gap-1"><Flame size={11} />Sisa {p.seats}</span>
              </div>
              <div className="space-y-1 mb-3">
                {p.includes.map((inc, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-body text-[var(--ink-soft)]">
                    <Check size={11} className="text-[var(--emerald)] flex-shrink-0" />{inc}
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">Mulai dari</p>
                  <p className="font-display text-xl font-bold text-[var(--emerald)]">{formatIDR(p.price)}</p>
                </div>
                <Button variant={type === 'furoda' ? 'gold' : 'primary'} size="sm" onClick={() => book(p)}>{busy === p.id ? '...' : 'Daftar'}</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==================== TABUNGAN ====================
const TabunganScreen = ({ go, showToast }) => {
  const [showSaldo, setShowSaldo] = useState(true);
  const [copied, setCopied] = useState(false);
  const [setorModal, setSetorModal] = useState(false);
  const [setorAmt, setSetorAmt] = useState('');
  const [tab, setTab] = useState({ saldo: 0, va_number: '8808 0421 5567 8932', target_amount: 32500000 });
  const [txs, setTxs] = useState([]);

  async function loadTab() {
    try {
      const r = await apiTabungan.get();
      setTab(r.tabungan);
      setTxs(r.transactions || []);
    } catch {}
  }
  useEffect(() => { loadTab(); }, []);

  const va = (tab.va_number || '').toString().replace(/(\d{4})/g, '$1 ').trim();
  const saldo = Number(tab.saldo || 0);
  const target = Number(tab.target_amount || 0);
  const pct = target > 0 ? Math.min(100, Math.round((saldo / target) * 100)) : 0;

  async function doSetor() {
    const amt = parseInt(setorAmt.replace(/\D/g, '')) || 0;
    if (amt < 50000) { showToast('Min setoran Rp 50.000'); return; }
    try {
      await apiTabungan.setor(amt, 'Setoran via App');
      setSetorModal(false); setSetorAmt('');
      showToast('Setor berhasil');
      loadTab();
    } catch (e) { showToast(e.message || 'Gagal setor'); }
  }

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Tabungan Umroh" onBack={() => go('home')} />

      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-[var(--emerald-deep)] via-[var(--emerald)] to-[var(--emerald-light)] rounded-3xl p-5 text-white relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-[var(--gold)]/15 blur-2xl" />
          <div className="absolute inset-0 pattern-dots opacity-50" />
          <div className="relative">
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="font-body text-[10px] opacity-80 uppercase tracking-wider">Saldo Tabungan</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="font-display text-3xl font-bold">{showSaldo ? formatIDR(saldo) : 'Rp ••••••••'}</p>
                  <button onClick={() => setShowSaldo(!showSaldo)}>
                    {showSaldo ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              </div>
              <Coins size={28} className="text-[var(--gold-light)]" />
            </div>

            <div className="bg-white/10 backdrop-blur rounded-2xl p-3 mb-3 border border-white/20">
              <p className="font-body text-[10px] opacity-70 uppercase tracking-wider">Virtual Account BSI</p>
              <div className="flex justify-between items-center mt-1">
                <div>
                  <p className="font-mono text-base font-bold tracking-wider">{va}</p>
                  <p className="font-body text-[10px] opacity-70 mt-0.5">a/n AHMAD HIDAYAT</p>
                </div>
                <button onClick={() => { navigator.clipboard?.writeText(va.replace(/\s/g, '')); setCopied(true); setTimeout(() => setCopied(false), 2000); showToast('VA berhasil disalin'); }} className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setSetorModal(true)} className="flex-1 bg-[var(--gold)] text-[var(--ink)] py-2.5 rounded-xl font-body font-bold text-xs flex items-center justify-center gap-1">
                <Plus size={14} /> Setor
              </button>
              <button className="flex-1 bg-white/10 backdrop-blur border border-white/30 py-2.5 rounded-xl font-body font-bold text-xs flex items-center justify-center gap-1">
                <ArrowUpRight size={14} /> Tarik
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl p-4 border border-[var(--cream-warm)]">
          <div className="flex justify-between items-center mb-2">
            <div>
              <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase tracking-wider">Target Umroh</p>
              <p className="font-display font-semibold">Umroh Reguler 9 Hari</p>
            </div>
            <button className="text-[11px] text-[var(--emerald)] font-bold flex items-center gap-0.5"><Edit3 size={11} /> Ubah</button>
          </div>
          <div className="h-2.5 bg-[var(--cream-warm)] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[var(--emerald)] to-[var(--gold)] rounded-full" style={{width: pct + '%'}} />
          </div>
          <div className="flex justify-between mt-1.5 text-[11px] font-body">
            <span className="text-[var(--emerald)] font-bold">{pct}%</span>
            <span className="text-[var(--ink-mute)]">{formatIDR(saldo)} / {formatIDR(target)}</span>
          </div>
          <div className="mt-2 bg-[var(--cream-warm)]/60 rounded-xl p-2.5">
            <p className="font-body text-[11px] text-[var(--ink-soft)]">💡 Setor <span className="font-bold text-[var(--emerald)]">Rp 2jt/bulan</span> → target tercapai <span className="font-bold">12 bulan</span></p>
          </div>
        </div>
      </div>

      <div className="px-4 mt-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-display font-semibold">Riwayat Tabungan</h3>
          <button className="text-[11px] text-[var(--emerald)] font-bold flex items-center gap-0.5"><Filter size={11} /> Filter</button>
        </div>
        {txs.length === 0 ? (
          <p className="text-center text-xs text-[var(--ink-mute)] py-4">Belum ada transaksi</p>
        ) : txs.map((t, i) => (
          <div key={t.id || i} className="bg-white rounded-2xl p-3 mb-2 border border-[var(--cream-warm)] flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${t.tipe === 'in' ? 'bg-[var(--emerald)]/10' : 'bg-[var(--gold-dark)]/10'}`}>
              {t.tipe === 'in' ? <ArrowDownLeft size={16} className="text-[var(--emerald)]" /> : <ArrowUpRight size={16} className="text-[var(--gold-dark)]" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-body font-semibold text-sm">{t.label}</p>
              <p className="font-body text-[11px] text-[var(--ink-mute)]">{new Date(t.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })} • {t.method || '-'}</p>
            </div>
            <p className={`font-body font-bold text-sm ${t.tipe === 'in' ? 'text-[var(--emerald)]' : 'text-[var(--gold-dark)]'}`}>
              {t.tipe === 'in' ? '+' : '-'}{formatIDR(Number(t.amount))}
            </p>
          </div>
        ))}
      </div>

      <Modal open={setorModal} onClose={() => setSetorModal(false)} title="Setor Tabungan"
        footer={<Button variant="primary" className="w-full" onClick={doSetor}>Konfirmasi Setor</Button>}>
        <Input label="Jumlah Setoran" value={setorAmt} onChange={e => setSetorAmt(e.target.value)} placeholder="Contoh: 2000000" />
        <div className="bg-[var(--cream)] rounded-xl p-3">
          <p className="font-body text-xs text-[var(--ink-soft)] font-semibold mb-2">Cara Setor:</p>
          <p className="font-body text-xs text-[var(--ink-mute)] leading-relaxed">Transfer ke VA BSI <span className="font-mono font-bold text-[var(--emerald)]">{va}</span>. Klik "Konfirmasi Setor" setelah transfer berhasil.</p>
        </div>
      </Modal>
    </div>
  );
};

// ==================== DOA ====================
const DoaScreen = ({ go }) => {
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');
  const [list, setList] = useState([]);

  useEffect(() => {
    apiPublic.doa(cat).then(r => {
      if (r.doa && r.doa.length) {
        setList(r.doa.map(d => ({ cat: d.kategori, title: d.judul, arabic: d.arabic, latin: d.latin, translation: d.arti })));
      } else {
        setList(DOA_LIST.filter(d => cat === 'all' || d.cat === cat));
      }
    }).catch(() => setList(DOA_LIST.filter(d => cat === 'all' || d.cat === cat)));
  }, [cat]);

  const filtered = list.filter(d => d.title.toLowerCase().includes(search.toLowerCase()) || d.translation.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Doa Umroh & Haji" onBack={() => go('home')} />
      <div className="px-4 pt-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari doa..." className="w-full bg-white border border-[var(--cream-warm)] rounded-2xl pl-10 pr-3 py-3 font-body text-sm focus:outline-none focus:border-[var(--emerald)]" />
        </div>
      </div>
      <div className="px-4 mt-3 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {DOA_CATS.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`flex-shrink-0 px-4 py-2 rounded-full font-body text-xs font-semibold ${cat === c.id ? 'bg-[var(--emerald)] text-white' : 'bg-white text-[var(--ink-soft)] border border-[var(--cream-warm)]'}`}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="px-4 mt-4 space-y-3">
        {filtered.map((d, i) => (
          <div key={i} className="bg-white rounded-3xl p-4 border border-[var(--cream-warm)] shadow-sm fade-up">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-body text-[10px] uppercase tracking-widest text-[var(--gold-dark)] font-bold">{d.cat}</p>
                <h4 className="font-display font-bold text-base text-[var(--emerald)]">{d.title}</h4>
              </div>
              <button className="w-8 h-8 rounded-full bg-[var(--cream-warm)] flex items-center justify-center"><Heart size={14} /></button>
            </div>
            <div className="bg-[var(--cream-warm)]/40 rounded-2xl p-3 mb-2 border border-[var(--gold)]/15">
              <p className="font-arabic text-2xl text-right leading-loose" dir="rtl">{d.arabic}</p>
            </div>
            <p className="font-body text-xs italic text-[var(--ink-soft)] mb-1">{d.latin}</p>
            <p className="font-body text-xs text-[var(--ink)] leading-relaxed">"{d.translation}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==================== CICILAN ====================
const CicilanScreen = ({ go, showToast }) => {
  const [tenor, setTenor] = useState(12);
  const [pakets, setPakets] = useState(PAKET_REGULER);
  const [paket, setPaket] = useState(PAKET_REGULER[0]);
  const plans = [{tenor: 6, dp: 30, bunga: 0}, {tenor: 12, dp: 25, bunga: 5}, {tenor: 18, dp: 20, bunga: 7}, {tenor: 24, dp: 15, bunga: 9}];
  const plan = plans.find(p => p.tenor === tenor);

  useEffect(() => {
    apiPaket.list('reguler').then(r => {
      if (r.paket && r.paket.length) {
        const mapped = r.paket.map(p => ({ ...p, id: p.id, name: p.nama, price: Number(p.harga), duration: p.durasi_hari + ' Hari' }));
        setPakets(mapped);
        setPaket(mapped[0]);
      }
    }).catch(() => {});
  }, []);

  const dpAmt = paket.price * (plan.dp / 100);
  const sisa = paket.price - dpAmt;
  const total = sisa * (1 + plan.bunga / 100);
  const cic = total / tenor;

  async function ajukan() {
    try {
      await apiCicilan.create({
        paket_id: paket.id,
        tenor_bulan: tenor,
        dp_persen: plan.dp,
        margin_persen: plan.bunga,
        dp_amount: Math.round(dpAmt),
        total_amount: Math.round(total),
        cicilan_per_bulan: Math.round(cic),
      });
      showToast('Pengajuan cicilan terkirim');
    } catch (e) { showToast(e.message || 'Gagal'); }
  }

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Cicilan Umroh" onBack={() => go('home')} />
      <div className="px-4 pt-3">
        <div className="rounded-2xl overflow-hidden h-32 relative">
          <PromoIllustration type="cicilan" className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-5">
            <div className="text-white">
              <p className="font-body text-[10px] tracking-widest uppercase opacity-80">Syariah Compliant</p>
              <p className="font-display text-xl font-bold">Umroh Dulu, Bayar Kemudian</p>
              <p className="font-body text-xs opacity-90 mt-1">Berangkat setelah DP, lunasi setelahnya</p>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 mt-4">
        <p className="font-display font-semibold mb-2 text-sm">Pilih Paket</p>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-1">
          {pakets.map(p => (
            <button key={p.id} onClick={() => setPaket(p)} className={`flex-shrink-0 text-left p-3 rounded-2xl border-2 ${paket.id === p.id ? 'border-[var(--emerald)] bg-[var(--emerald)]/5' : 'border-[var(--cream-warm)] bg-white'}`} style={{minWidth: '170px'}}>
              <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">{p.duration}</p>
              <p className="font-display font-semibold text-xs mt-0.5">{p.name}</p>
              <p className="font-body font-bold text-[var(--emerald)] text-xs mt-1">{formatIDR(p.price)}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 mt-4">
        <p className="font-display font-semibold mb-2 text-sm">Tenor</p>
        <div className="grid grid-cols-2 gap-2">
          {plans.map(c => (
            <button key={c.tenor} onClick={() => setTenor(c.tenor)} className={`p-3 rounded-2xl border-2 text-left ${tenor === c.tenor ? 'border-[var(--emerald)] bg-[var(--emerald)]/5' : 'border-[var(--cream-warm)] bg-white'}`}>
              <div className="flex justify-between items-start">
                <p className="font-display font-bold">{c.tenor} bln</p>
                {c.bunga === 0 && <span className="bg-[var(--gold)]/20 text-[var(--gold-dark)] text-[9px] font-bold px-1.5 py-0.5 rounded font-body">0%</span>}
              </div>
              <p className="font-body text-[11px] text-[var(--emerald)] font-bold mt-1">DP {c.dp}% • {c.bunga}% margin</p>
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 mt-4">
        <div className="bg-white rounded-3xl p-4 border border-[var(--cream-warm)]">
          <p className="font-display font-semibold mb-2 text-sm">Simulasi</p>
          <div className="space-y-1.5 font-body text-xs">
            <div className="flex justify-between"><span className="text-[var(--ink-mute)]">Harga Paket</span><span className="font-bold">{formatIDR(paket.price)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--ink-mute)]">DP {plan.dp}%</span><span className="font-bold text-[var(--gold-dark)]">{formatIDR(dpAmt)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--ink-mute)]">Sisa + Margin</span><span className="font-bold">{formatIDR(Math.round(total))}</span></div>
            <div className="border-t border-[var(--cream-warm)] pt-2 mt-2 flex justify-between items-end">
              <div>
                <p className="text-[10px] text-[var(--ink-mute)]">Cicilan/bulan</p>
                <p className="font-display text-xl font-bold text-[var(--emerald)]">{formatIDR(Math.round(cic))}</p>
              </div>
              <p className="text-[11px] text-[var(--ink-mute)]">× {tenor}x</p>
            </div>
          </div>
          <Button variant="primary" className="w-full mt-3" onClick={ajukan}>Ajukan Cicilan</Button>
        </div>
      </div>
    </div>
  );
};

// ==================== KOMUNITAS ====================
const KomunitasScreen = ({ go, showToast }) => {
  const [groups, setGroups] = useState([]);
  const [kajian, setKajian] = useState([]);
  useEffect(() => {
    apiPublic.komunitas().then(r => setGroups(r.groups || [])).catch(() => {});
    apiPublic.kajian().then(r => setKajian(r.kajian || [])).catch(() => {});
  }, []);
  const groupFallback = [
    { nama: 'Calon Jamaah Umroh 2026', jumlah_anggota: 487, link: '#' },
    { nama: 'Kajian Motivasi Haji', jumlah_anggota: 1240, link: '#' },
    { nama: 'Tabungan Umroh Bersama', jumlah_anggota: 892, link: '#' },
  ];
  const groupList = groups.length ? groups : groupFallback;
  const kajianList = kajian.length ? kajian : [
    { judul: 'Persiapan Mental Umroh', ustadz: 'Ust. Abdul Somad', tanggal: '2026-05-15 20:00:00' },
    { judul: 'Manasik Lengkap', ustadz: 'Ust. Khalid Basalamah', tanggal: '2026-05-16 09:00:00' },
    { judul: 'Motivasi Niat Lurus', ustadz: 'Ust. Adi Hidayat', tanggal: '2026-05-17 19:30:00' },
  ];

  return (
  <div className="pattern-bg min-h-full pb-6">
    <TopBar title="Komunitas & Kajian" onBack={() => go('home')} />
    <div className="px-4 pt-3">
      <div className="rounded-2xl overflow-hidden h-28 relative">
        <PromoIllustration type="haji" className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-5">
          <div className="text-white">
            <p className="font-display text-xl font-bold">Bergabung Bersama</p>
            <p className="font-body text-xs opacity-90">2.700+ jamaah dalam komunitas</p>
          </div>
        </div>
      </div>
    </div>
    <div className="px-4 mt-4">
      <p className="font-display font-semibold text-base mb-2">Group WhatsApp</p>
      {groupList.map((g, i) => (
        <div key={g.id || i} className="bg-white rounded-2xl p-3 mb-2 border border-[var(--cream-warm)] flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#25D366]/10 flex items-center justify-center"><MessageCircle size={20} className="text-[#25D366]" /></div>
          <div className="flex-1 min-w-0">
            <p className="font-body font-semibold text-sm">{g.nama || g.name}</p>
            <p className="font-body text-[11px] text-[var(--emerald)] font-bold">{g.jumlah_anggota || g.members} anggota</p>
          </div>
          <button onClick={() => { if (g.link && g.link !== '#') window.open(g.link, '_blank'); else showToast('Link belum tersedia'); }} className="bg-[#25D366] text-white text-[11px] font-bold px-3 py-2 rounded-xl">Gabung</button>
        </div>
      ))}
    </div>
    <div className="px-4 mt-5">
      <p className="font-display font-semibold text-base mb-2">Jadwal Kajian</p>
      {kajianList.map((k, i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden mb-2 border border-[var(--cream-warm)]">
          <div className="h-20 relative">
            <PromoIllustration type={['ramadhan', 'haji', 'furoda'][i]} className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-4">
              <PlayCircle size={28} className="text-white/90" />
              <div className="ml-3 text-white">
                <p className="font-display font-bold text-sm leading-tight">{k.judul || k.title}</p>
                <p className="font-body text-[10px] opacity-80">{k.ustadz}</p>
              </div>
            </div>
          </div>
          <div className="p-3 flex justify-between items-center">
            <p className="font-body text-[11px] text-[var(--ink-mute)] flex items-center gap-1"><Clock size={10} />{new Date(k.tanggal || k.time).toLocaleString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</p>
            <Button variant="primary" size="sm" onClick={async () => { try { if (k.id) { const m = await import('./lib/api'); await m.api('/kajian/' + k.id + '/register', { method: 'POST' }); showToast('Terdaftar di kajian!'); } else showToast('Terdaftar di kajian!'); } catch(e){ showToast(e.message); } }}>Daftar</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

// ==================== AKUN ====================
const AkunScreen = ({ go, user, onLogout }) => (
  <div className="pattern-bg min-h-full pb-6">
    <TopBar title="Akun Saya" />
    <div className="px-4 pt-4">
      <div className="bg-gradient-to-br from-[var(--emerald-deep)] to-[var(--emerald-light)] rounded-3xl p-5 text-white relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-30" />
        <div className="relative flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[var(--gold)] flex items-center justify-center font-display text-2xl font-bold text-[var(--emerald-deep)]">{user?.avatar_initial || user?.nama?.[0] || 'U'}</div>
          <div className="flex-1">
            <p className="font-display text-lg font-bold">{user?.nama || '—'}</p>
            <p className="font-body text-xs opacity-80">{user?.email || ''}</p>
            <div className="inline-flex items-center gap-1 bg-[var(--gold)]/30 backdrop-blur px-2 py-0.5 rounded-full mt-1.5">
              <Award size={11} />
              <span className="font-body text-[10px] font-bold tracking-wider">{user?.role === 'agen' ? `AGEN ${(user?.agen_tier || '').toUpperCase()}` : 'JAMAAH TERDAFTAR'}</span>
            </div>
          </div>
          <button onClick={() => go('akun-profile')} className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"><Edit3 size={14} /></button>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/10 rounded-xl py-2">
            <p className="font-display font-bold text-lg">3</p>
            <p className="font-body text-[9px] opacity-80 uppercase">Trip</p>
          </div>
          <div className="bg-white/10 rounded-xl py-2">
            <p className="font-display font-bold text-lg">12</p>
            <p className="font-body text-[9px] opacity-80 uppercase">Poin</p>
          </div>
          <div className="bg-white/10 rounded-xl py-2">
            <p className="font-display font-bold text-lg">4</p>
            <p className="font-body text-[9px] opacity-80 uppercase">Mahram</p>
          </div>
        </div>
      </div>
    </div>

    <div className="px-4 mt-4">
      <p className="font-body text-[10px] uppercase tracking-widest text-[var(--ink-mute)] font-bold px-1 mb-2">Personal</p>
      <div className="bg-white rounded-2xl border border-[var(--cream-warm)] overflow-hidden">
        {[
          { icon: User, label: 'Profil Saya', desc: 'Data pribadi', tab: 'akun-profile' },
          { icon: Contact, label: 'Dokumen Saya', desc: 'Paspor, KTP, foto', tab: 'akun-documents' },
          { icon: HeartFamily, label: 'Mahram & Keluarga', desc: '4 anggota terdaftar', tab: 'akun-family' },
          { icon: History, label: 'Riwayat Perjalanan', desc: '3 trip selesai', tab: 'akun-history' },
        ].map((m, i, arr) => (
          <button key={i} onClick={() => go(m.tab)} className={`w-full p-4 flex items-center gap-3 text-left ${i !== arr.length - 1 ? 'border-b border-[var(--cream-warm)]' : ''}`}>
            <div className="w-9 h-9 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center"><m.icon size={16} className="text-[var(--emerald)]" /></div>
            <div className="flex-1">
              <p className="font-body font-semibold text-sm">{m.label}</p>
              <p className="font-body text-[11px] text-[var(--ink-mute)]">{m.desc}</p>
            </div>
            <ChevronRight size={16} className="text-[var(--ink-mute)]" />
          </button>
        ))}
      </div>
    </div>

    <div className="px-4 mt-4">
      <p className="font-body text-[10px] uppercase tracking-widest text-[var(--ink-mute)] font-bold px-1 mb-2">Layanan</p>
      <div className="bg-white rounded-2xl border border-[var(--cream-warm)] overflow-hidden">
        {[
          { icon: CreditCard, label: 'Cicilan Saya', desc: 'Umroh dulu, bayar nanti', tab: 'cicilan' },
          { icon: Backpack, label: 'Paket Backpacker', desc: 'Paket hemat', tab: 'backpacker' },
          { icon: Crown, label: 'Haji Furoda', desc: 'Visa furoda resmi', tab: 'furoda' },
          { icon: MessageCircle, label: 'Komunitas & Kajian', desc: 'Group WA & jadwal', tab: 'komunitas' },
        ].map((m, i, arr) => (
          <button key={i} onClick={() => go(m.tab)} className={`w-full p-4 flex items-center gap-3 text-left ${i !== arr.length - 1 ? 'border-b border-[var(--cream-warm)]' : ''}`}>
            <div className="w-9 h-9 rounded-xl bg-[var(--gold)]/15 flex items-center justify-center"><m.icon size={16} className="text-[var(--gold-dark)]" /></div>
            <div className="flex-1">
              <p className="font-body font-semibold text-sm">{m.label}</p>
              <p className="font-body text-[11px] text-[var(--ink-mute)]">{m.desc}</p>
            </div>
            <ChevronRight size={16} className="text-[var(--ink-mute)]" />
          </button>
        ))}
      </div>
    </div>

    <div className="px-4 mt-4">
      <p className="font-body text-[10px] uppercase tracking-widest text-[var(--ink-mute)] font-bold px-1 mb-2">Sistem</p>
      <div className="bg-white rounded-2xl border border-[var(--cream-warm)] overflow-hidden">
        {[
          { icon: Bell, label: 'Notifikasi', onClick: () => go('notif') },
          { icon: Lock, label: 'Keamanan & Privasi' },
          { icon: Phone, label: 'Bantuan & CS', onClick: () => window.open('https://wa.me/6281234567890', '_blank') },
          { icon: LogOut, label: 'Keluar', danger: true, onClick: onLogout },
        ].map((m, i, arr) => (
          <button key={i} onClick={m.onClick} className={`w-full p-4 flex items-center gap-3 text-left ${i !== arr.length - 1 ? 'border-b border-[var(--cream-warm)]' : ''}`}>
            <m.icon size={16} className={m.danger ? 'text-[var(--danger)]' : 'text-[var(--ink-soft)]'} />
            <span className={`font-body font-medium text-sm flex-1 ${m.danger ? 'text-[var(--danger)]' : ''}`}>{m.label}</span>
            {!m.danger && <ChevronRight size={14} className="text-[var(--ink-mute)]" />}
          </button>
        ))}
      </div>
    </div>

    <p className="text-center mt-4 font-body text-[10px] text-[var(--ink-mute)]">v2.0 • Travel Umroh Mitra</p>
  </div>
);

// ==================== AKUN: PROFILE ====================
const AkunProfileScreen = ({ go, showToast, user }) => {
  const [profile, setProfile] = useState({
    nama: user?.nama || '', email: user?.email || '', phone: user?.phone || '',
    nik: user?.nik || '', tgl_lahir: user?.tgl_lahir || '', kota: user?.kota || '', alamat: user?.alamat || ''
  });
  const [editing, setEditing] = useState(false);
  const { refresh } = useAuth();

  async function save() {
    try {
      const { email, ...patch } = profile;
      await (await import('./lib/api')).apiAuth.updateProfile(patch);
      await refresh();
      showToast('Profil disimpan');
      setEditing(false);
    } catch (e) { showToast(e.message || 'Gagal simpan'); }
  }

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Profil Saya" onBack={() => go('akun')} action={
        <button onClick={() => editing ? save() : setEditing(true)} className="w-9 h-9 rounded-full bg-[var(--emerald)] text-white flex items-center justify-center">
          {editing ? <Check size={16} /> : <Edit3 size={14} />}
        </button>
      } />

      <div className="px-4 pt-4 text-center">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[var(--emerald)] to-[var(--emerald-light)] flex items-center justify-center font-display text-4xl font-bold text-white mx-auto">{user?.avatar_initial || user?.nama?.[0] || 'U'}</div>
          <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-[var(--gold)] flex items-center justify-center shadow-md"><Camera size={14} className="text-white" /></button>
        </div>
        <p className="font-display text-xl font-bold mt-3">{profile.nama}</p>
        <p className="font-body text-xs text-[var(--ink-mute)]">Member sejak {user?.member_sejak ? new Date(user.member_sejak).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) : '—'}</p>
      </div>

      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-4 border border-[var(--cream-warm)]">
          <p className="font-display font-semibold mb-3 text-sm">Data Pribadi</p>
          {Object.entries({
            nama: { label: 'Nama Lengkap', icon: User },
            email: { label: 'Email', icon: Mail },
            phone: { label: 'No. HP', icon: Phone },
            nik: { label: 'NIK', icon: Contact },
            tgl_lahir: { label: 'Tgl Lahir', icon: Calendar },
            kota: { label: 'Kota', icon: MapPin },
          }).map(([key, meta]) => (
            <div key={key} className="mb-3 last:mb-0">
              <label className="font-body text-[11px] font-semibold text-[var(--ink-soft)] flex items-center gap-1 mb-1"><meta.icon size={11} />{meta.label}</label>
              {editing ? (
                <input value={profile[key]} onChange={e => setProfile({...profile, [key]: e.target.value})} className="w-full bg-[var(--cream)] border border-[var(--cream-warm)] rounded-xl px-3 py-2.5 font-body text-sm focus:outline-none focus:border-[var(--emerald)]" />
              ) : (
                <p className="font-body text-sm font-semibold">{profile[key]}</p>
              )}
            </div>
          ))}
          <div className="mb-1">
            <label className="font-body text-[11px] font-semibold text-[var(--ink-soft)] flex items-center gap-1 mb-1"><Home size={11} />Alamat</label>
            {editing ? (
              <textarea value={profile.alamat} onChange={e => setProfile({...profile, alamat: e.target.value})} rows={2} className="w-full bg-[var(--cream)] border border-[var(--cream-warm)] rounded-xl px-3 py-2.5 font-body text-sm focus:outline-none focus:border-[var(--emerald)]" />
            ) : (
              <p className="font-body text-sm font-semibold">{profile.alamat || '—'}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== AKUN: DOCUMENTS ====================
const AkunDocumentsScreen = ({ go, showToast }) => {
  const [docs, setDocs] = useState([]);

  async function load() {
    try {
      const r = await apiDokumen.list();
      const iconMap = { 'KTP': Contact, 'Paspor': ScrollText, 'Foto Paspor 4x6': Camera };
      setDocs((r.dokumen || []).map(d => ({
        id: d.id, name: d.jenis, status: d.status,
        date: d.uploaded_at ? new Date(d.uploaded_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Belum upload',
        expire: d.expire_date ? 'Berlaku hingga ' + new Date(d.expire_date).getFullYear() : null,
        icon: iconMap[d.jenis] || FileText,
      })));
    } catch {}
  }
  useEffect(() => { load(); }, []);

  async function upload(jenis) {
    try {
      await apiDokumen.upload({ jenis, nama_file: 'file.pdf' });
      showToast('Dokumen di-upload');
      load();
    } catch (e) { showToast(e.message || 'Gagal'); }
  }

  const statusColor = { verified: 'text-[var(--emerald)] bg-[var(--emerald)]/10', pending: 'text-[var(--gold-dark)] bg-[var(--gold)]/15', rejected: 'text-[var(--danger)] bg-[var(--danger-pale)]' };
  const statusLabel = { verified: 'Terverifikasi', pending: 'Belum Upload', rejected: 'Ditolak — Upload Ulang' };

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Dokumen Saya" onBack={() => go('akun')} />
      <div className="px-4 pt-3 mb-3">
        <div className="bg-[var(--emerald)]/8 border border-[var(--emerald)]/20 rounded-2xl p-3">
          <p className="font-body text-xs text-[var(--emerald-deep)]"><b>📑 Dokumen Wajib Umroh & Haji</b> — Pastikan semua dokumen terverifikasi minimal 30 hari sebelum keberangkatan.</p>
        </div>
      </div>
      <div className="px-4 space-y-2">
        {docs.map(d => {
          const Icon = d.icon;
          return (
            <div key={d.id} className="bg-white rounded-2xl p-4 border border-[var(--cream-warm)]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center"><Icon size={18} className="text-[var(--emerald)]" /></div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-sm">{d.name}</p>
                  <p className="font-body text-[11px] text-[var(--ink-mute)]">{d.date}{d.expire ? ` • ${d.expire}` : ''}</p>
                </div>
                <span className={`text-[9px] font-bold px-2 py-1 rounded-md ${statusColor[d.status]}`}>{statusLabel[d.status]}</span>
              </div>
              <div className="flex gap-2 mt-2">
                {d.status === 'verified' ? (
                  <>
                    <Button variant="outline" icon={Eye} size="sm" className="flex-1">Lihat</Button>
                    <Button variant="ghost" icon={Upload} size="sm" onClick={() => showToast('Ganti file...')}>Ganti</Button>
                  </>
                ) : (
                  <Button variant="primary" icon={Upload} size="sm" className="flex-1" onClick={() => upload(d.name)}>Upload</Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==================== AKUN: FAMILY ====================
const AkunFamilyScreen = ({ go, showToast }) => {
  const [family, setFamily] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({ nama: '', hubungan: 'Istri', umur: '', nik: '' });

  async function load() {
    try {
      const r = await apiFamily.list();
      setFamily(r.family || []);
    } catch {}
  }
  useEffect(() => { load(); }, []);

  async function submit() {
    try {
      const data = { nama: form.nama, hubungan: form.hubungan, umur: parseInt(form.umur) || 0, nik: form.nik, is_mahram: ['Istri','Suami','Ayah','Ibu'].includes(form.hubungan) ? 1 : 0 };
      if (editing) {
        await apiFamily.update(editing.id, data);
        showToast('Data keluarga diupdate');
      } else {
        await apiFamily.create(data);
        showToast('Keluarga ditambahkan');
      }
      setModal(false); setEditing(null);
      load();
    } catch (e) { showToast(e.message || 'Gagal'); }
  }

  async function doDelete() {
    try {
      await apiFamily.remove(deleting.id);
      setDeleting(null);
      showToast('Data dihapus');
      load();
    } catch (e) { showToast(e.message || 'Gagal'); }
  }

  return (
    <div className="pattern-bg min-h-full pb-6">
      <TopBar title="Mahram & Keluarga" onBack={() => go('akun')} action={
        <button onClick={() => { setEditing(null); setForm({nama:'', hubungan:'Istri', umur:'', nik:''}); setModal(true); }} className="w-9 h-9 rounded-full bg-[var(--emerald)] text-white flex items-center justify-center"><Plus size={18} /></button>
      } />
      <div className="px-4 pt-3 mb-3">
        <div className="bg-[var(--gold)]/10 border border-[var(--gold)]/20 rounded-2xl p-3">
          <p className="font-body text-xs text-[var(--ink-soft)]"><b>💖 Mahram</b> — Wajib bagi jamaah wanita yang belum berusia 45 tahun. Tambahkan untuk memudahkan pendaftaran bersama.</p>
        </div>
      </div>
      <div className="px-4 space-y-2">
        {family.length === 0 ? (
          <p className="text-center text-xs text-[var(--ink-mute)] py-6">Belum ada anggota keluarga</p>
        ) : family.map(f => (
          <div key={f.id} className="bg-white rounded-2xl p-3 border border-[var(--cream-warm)] flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--emerald)] to-[var(--gold)] flex items-center justify-center font-display text-xl font-bold text-white">{f.nama?.[0] || '?'}</div>
            <div className="flex-1 min-w-0">
              <p className="font-body font-semibold text-sm">{f.nama}</p>
              <p className="font-body text-[11px] text-[var(--ink-mute)]">{f.hubungan} • {f.umur} tahun{f.is_mahram ? ' • Mahram' : ''}</p>
              <p className="font-mono text-[10px] text-[var(--ink-mute)] mt-0.5">{f.nik || '-'}</p>
            </div>
            <div className="flex flex-col gap-1">
              <button onClick={() => { setEditing(f); setForm({nama: f.nama, hubungan: f.hubungan, umur: f.umur, nik: f.nik || ''}); setModal(true); }} className="w-7 h-7 rounded-lg bg-[var(--cream-warm)] flex items-center justify-center"><Edit3 size={11} /></button>
              <button onClick={() => setDeleting(f)} className="w-7 h-7 rounded-lg bg-[var(--danger-pale)] text-[var(--danger)] flex items-center justify-center"><Trash2 size={11} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title={editing ? 'Edit Keluarga' : 'Tambah Keluarga'} footer={
        <Button variant="primary" className="w-full" onClick={submit}>{editing ? 'Simpan' : 'Tambah'}</Button>
      }>
        <Input label="Nama Lengkap" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})} placeholder="Contoh: Fatimah Az-Zahra" />
        <label className="font-body text-xs font-semibold text-[var(--ink-soft)] mb-1.5 block">Hubungan</label>
        <select value={form.hubungan} onChange={e => setForm({...form, hubungan: e.target.value})} className="w-full bg-[var(--cream)] border border-[var(--cream-warm)] rounded-xl px-3 py-3 font-body text-sm mb-3">
          {['Istri', 'Suami', 'Anak', 'Ayah', 'Ibu', 'Kakak', 'Adik'].map(r => <option key={r}>{r}</option>)}
        </select>
        <Input label="Umur" value={form.umur} onChange={e => setForm({...form, umur: e.target.value})} type="number" placeholder="35" />
        <Input label="NIK" value={form.nik} onChange={e => setForm({...form, nik: e.target.value})} placeholder="16 digit NIK" />
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={doDelete} title="Hapus dari Keluarga?" message={`Data "${deleting?.nama}" akan dihapus.`} danger />
    </div>
  );
};

// ==================== AKUN: HISTORY ====================
const AkunHistoryScreen = ({ go }) => {
  const [bookings, setBookings] = useState([]);
  useEffect(() => { apiBooking.list().then(r => setBookings(r.bookings || [])).catch(() => {}); }, []);

  const list = bookings.length ? bookings.map(b => ({
    name: b.paket_nama,
    date: b.tgl_berangkat ? new Date(b.tgl_berangkat).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }) : '-',
    status: ['selesai','berangkat'].includes(b.status) ? 'selesai' : 'aktif',
    type: b.illustration || 'ramadhan',
    step: b.step || 'Diproses',
    rating: b.rating || 5,
  })) : [
    { name: 'Umroh Reguler 9H', date: 'Jun 2026', status: 'aktif', type: 'ramadhan', step: 'Menunggu Visa' },
  ];
  const selesai = list.filter(x => x.status === 'selesai').length;
  const aktif = list.filter(x => x.status === 'aktif').length;

  return (
  <div className="pattern-bg min-h-full pb-6">
    <TopBar title="Riwayat Perjalanan" onBack={() => go('akun')} />
    <div className="px-4 pt-3 grid grid-cols-3 gap-2 mb-3">
      <div className="bg-white rounded-2xl p-3 border border-[var(--cream-warm)]">
        <p className="font-display font-bold text-xl">{selesai}</p>
        <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">Selesai</p>
      </div>
      <div className="bg-white rounded-2xl p-3 border border-[var(--cream-warm)]">
        <p className="font-display font-bold text-xl text-[var(--emerald)]">{aktif}</p>
        <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">Aktif</p>
      </div>
      <div className="bg-white rounded-2xl p-3 border border-[var(--cream-warm)]">
        <p className="font-display font-bold text-xl text-[var(--gold-dark)]">{selesai * 4}</p>
        <p className="font-body text-[10px] text-[var(--ink-mute)] uppercase">Poin</p>
      </div>
    </div>
    <div className="px-4 space-y-3">
      {list.map((t, i) => (
        <div key={i} className="bg-white rounded-3xl overflow-hidden border border-[var(--cream-warm)]">
          <div className="h-24 relative">
            <PromoIllustration type={t.type} className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
              <div className="text-white flex-1">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full font-body ${t.status === 'aktif' ? 'bg-[var(--gold)] text-[var(--ink)]' : 'bg-white/20 backdrop-blur'}`}>
                  {t.status === 'aktif' ? '🟢 AKTIF' : '✓ SELESAI'}
                </span>
                <p className="font-display font-bold text-base mt-1">{t.name}</p>
                <p className="font-body text-[11px] opacity-90">{t.date}</p>
              </div>
            </div>
          </div>
          <div className="p-3">
            {t.status === 'aktif' ? (
              <>
                <p className="font-body text-[11px] text-[var(--gold-dark)] font-bold mb-2">📍 Status: {t.step}</p>
                <Button variant="primary" size="sm" className="w-full">Lihat Detail</Button>
              </>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className={s <= t.rating ? 'text-[var(--gold)] fill-[var(--gold)]' : 'text-[var(--cream-warm)]'} />)}
                </div>
                <Button variant="ghost" size="sm" icon={FileText}>Sertifikat</Button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

// ==================== BOTTOM NAV ====================
const BottomNav = ({ active, go }) => {
  const tabs = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'paket', label: 'Paket', icon: Package },
    { id: 'tabungan', label: 'Tabungan', icon: Wallet },
    { id: 'doa', label: 'Doa', icon: BookOpen },
    { id: 'akun', label: 'Akun', icon: User },
  ];
  return (
    <div className="sticky bottom-0 bg-white/95 backdrop-blur-xl border-t border-[var(--cream-warm)] px-2 py-2 z-40">
      <div className="flex justify-around">
        {tabs.map(t => (
          <button key={t.id} onClick={() => go(t.id)} className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl ${active === t.id ? 'text-[var(--emerald)]' : 'text-[var(--ink-mute)]'}`}>
            <t.icon size={20} strokeWidth={active === t.id ? 2.5 : 2} />
            <span className={`font-body text-[10px] ${active === t.id ? 'font-bold' : 'font-medium'}`}>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ==================== ROOT ====================
export default function UserApp() {
  const { user, logout } = useAuth();
  const [screen, setScreen] = useState('home');
  const [toast, setToast] = useState({ show: false, msg: '' });

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 2200);
  };

  const go = (s) => { setScreen(s); window.scrollTo(0, 0); };

  const renderScreen = () => {
    switch(screen) {
      case 'home': return <HomeScreen go={go} user={user} />;
      case 'paket': return <PaketScreen go={go} type="reguler" showToast={showToast} />;
      case 'backpacker': return <PaketScreen go={go} type="backpacker" showToast={showToast} />;
      case 'furoda': return <PaketScreen go={go} type="furoda" showToast={showToast} />;
      case 'tabungan': return <TabunganScreen go={go} showToast={showToast} />;
      case 'doa': return <DoaScreen go={go} />;
      case 'cicilan': return <CicilanScreen go={go} showToast={showToast} />;
      case 'komunitas': return <KomunitasScreen go={go} showToast={showToast} />;
      case 'akun': return <AkunScreen go={go} user={user} onLogout={logout} />;
      case 'akun-profile': return <AkunProfileScreen go={go} showToast={showToast} user={user} />;
      case 'akun-documents': return <AkunDocumentsScreen go={go} showToast={showToast} />;
      case 'akun-family': return <AkunFamilyScreen go={go} showToast={showToast} />;
      case 'akun-history': return <AkunHistoryScreen go={go} />;
      case 'notif': return <NotifPage onBack={() => go('home')} />;
      default: return <HomeScreen go={go} user={user} />;
    }
  };

  const showBottomNav = ['home', 'paket', 'tabungan', 'doa', 'akun'].includes(screen);

  return (
    <div className="min-h-screen bg-[var(--cream)] font-body text-[var(--ink)]">
      <FontLoader />
      <div className="max-w-md mx-auto bg-[var(--cream)] min-h-screen flex flex-col shadow-2xl relative">
        <div className="flex-1 overflow-y-auto">{renderScreen()}</div>
        {showBottomNav && <BottomNav active={screen} go={go} />}
        <Toast msg={toast.msg} show={toast.show} />
      </div>
    </div>
  );
}
