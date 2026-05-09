import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-white border-t border-slate-200 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-900 rounded-sm flex items-center justify-center text-amber-400 font-black text-xl overflow-hidden">
                {settings.logoUrl ? <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : settings.siteName.charAt(0)}
              </div>
              <div>
                <span className="text-xl font-black block text-emerald-950 uppercase tracking-tighter">{settings.siteName}</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              {settings.siteDescription}
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 bg-slate-100 flex items-center justify-center text-emerald-900 hover:bg-amber-500 hover:text-emerald-950 transition-all rounded-sm"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 bg-slate-100 flex items-center justify-center text-emerald-900 hover:bg-amber-500 hover:text-emerald-950 transition-all rounded-sm"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 bg-slate-100 flex items-center justify-center text-emerald-900 hover:bg-amber-500 hover:text-emerald-950 transition-all rounded-sm"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-950 border-l-4 border-amber-500 pl-4">Navigasi</h3>
            <ul className="space-y-3 text-sm font-bold text-slate-500">
              <li><Link to="/" className="hover:text-amber-600 transition-colors">Beranda</Link></li>
              <li><Link to="/register" className="hover:text-amber-600 transition-colors">Pendaftaran</Link></li>
              <li><Link to="/schedule" className="hover:text-amber-600 transition-colors">Jadwal Pelajaran</Link></li>
              <li><Link to="/donation" className="hover:text-amber-600 transition-colors">Donasi Pesantren</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-950 border-l-4 border-amber-500 pl-4">Digital</h3>
            <ul className="space-y-3 text-sm font-bold text-slate-500">
              <li><Link to="/quran" className="hover:text-amber-600 transition-colors">Al-Quran Online</Link></li>
              <li><Link to="/reports" className="hover:text-amber-600 transition-colors">Laporan Bulanan</Link></li>
              <li><Link to="/news" className="hover:text-amber-600 transition-colors">Berita Terkini</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-950 border-l-4 border-amber-500 pl-4">Kontak</h3>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="leading-tight capitalize">{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span>{settings.contactPhone}</span>
              </li>
              {settings.contactEmail && (
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>{settings.contactEmail}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-20 h-10 bg-slate-200 text-slate-500 text-[10px] px-8 flex items-center justify-between font-bold uppercase tracking-widest">
        <div>© {new Date().getFullYear()} {settings.siteName}. Built for Ummah.</div>
        <div className="hidden md:flex gap-6">
          <span>Al-Akhlaqul Karimah</span>
          <span className="text-slate-300">|</span>
          <Link to="/admin" className="hover:text-emerald-950 transition-colors">Admin Login</Link>
          <span className="text-slate-300">|</span>
          <span>Sistem Terpadu v2.1</span>
        </div>
      </div>
    </footer>
  );
}

