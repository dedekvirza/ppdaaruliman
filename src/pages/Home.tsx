import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Bell, Calendar, ChevronRight, PlayCircle, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { getLatestNews, getAnnouncements, getActivities } from '@/services/dataService';
import { useSettings } from '@/hooks/useSettings';

export default function Home() {
  const [news, setNews] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const { settings } = useSettings();

  useEffect(() => {
    const fetchData = async () => {
      const newsData = await getLatestNews(3);
      const annData = await getAnnouncements(4);
      const actData = await getActivities(6);
      if (newsData) setNews(newsData);
      if (annData) setAnnouncements(annData);
      if (actData) setActivities(actData);
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-emerald-900 border-b-8 border-amber-500">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="absolute inset-0 z-0">
          <img 
            src={settings.heroImageUrl} 
            alt="Pesantren Background" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="inline-block px-4 py-1.5 bg-amber-500 text-emerald-950 text-[10px] uppercase font-black tracking-[0.3em] mb-4">
              Selamat Datang
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 uppercase">
              {settings.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-emerald-100/70 max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
              {settings.heroSubtitle}
            </p>
          </motion.div>
          
          {/* ... */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Link to="/register">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-emerald-950 px-10 py-8 rounded-none text-xs font-black uppercase tracking-widest shadow-[8px_8px_0px_rgba(0,0,0,0.2)]">
                Pendaftaran Santri
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <a href="#programs">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-emerald-900 px-10 py-8 rounded-none text-xs font-black uppercase tracking-widest">
                Pelajari Program
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Program Pendidikan Section */}
      <section id="programs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="w-12 h-1 bg-amber-500 mx-auto"></div>
          <h2 className="text-5xl font-black text-emerald-950 uppercase tracking-tighter">Program <span className="text-amber-500 font-serif normal-case italic">Pendidikan</span></h2>
          <p className="text-slate-500 font-medium uppercase text-[10px] tracking-[0.4em]">Jenjang Pendidikan {settings.siteName}</p>
        </div>

        {/* ... */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            whileHover={{ y: -10 }}
            className="group relative bg-emerald-900 p-1 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
          >
            <div className="bg-white p-10 space-y-8 h-full border-b-6 border-amber-500 transition-all group-hover:bg-emerald-50">
              <div className="flex justify-between items-start">
                <div className="p-4 bg-emerald-900 text-amber-500 rounded-none shadow-[8px_8px_0px_rgba(245,158,11,1)]">
                  <BookOpen size={32} />
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Level: MTs</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter italic leading-none">MTs <br /> <span className="font-sans normal-case not-italic text-2xl">{settings.siteName}</span></h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">Pembinaan dasar aqidah, ibadah, dan penguatan literasi kitab kuning bagi santri tingkat menengah pertama.</p>
              </div>
              <Link to="/mts" className="inline-block mt-4">
                <Button className="bg-emerald-950 text-white font-black uppercase text-[10px] tracking-widest px-8 rounded-none h-12 shadow-[6px_6px_0px_rgba(245,158,11,1)] group-hover:translate-x-2 group-hover:shadow-none transition-all">
                  Detail Program MTs
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="group relative bg-emerald-950 p-1 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
          >
            <div className="bg-white p-10 space-y-8 h-full border-b-6 border-emerald-900 transition-all group-hover:bg-amber-50">
              <div className="flex justify-between items-start">
                <div className="p-4 bg-amber-500 text-emerald-950 rounded-none shadow-[8px_8px_0px_rgba(6,78,87,1)]">
                  <GraduationCap size={32} />
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Level: MA</span>
              </div>
              <div className="space-y-4">
                <h3 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter italic leading-none">MA <br /> <span className="font-sans normal-case not-italic text-2xl">{settings.siteName}</span></h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">Persiapan akademik lanjut, penguasaan IT, dan kemandirian ekonomi santri tingkat menengah atas.</p>
              </div>
              <Link to="/ma" className="inline-block mt-4">
                <Button className="bg-amber-500 text-emerald-950 font-black uppercase text-[10px] tracking-widest px-8 rounded-none h-12 shadow-[6px_6px_0px_rgba(6,78,87,1)] group-hover:translate-x-2 group-hover:shadow-none transition-all">
                  Detail Program MA
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1577083281111-f21c27aa6088?q=80&w=2070&auto=format&fit=crop" 
                alt="Pesantren Activities"
                className="w-full aspect-[4/3] object-cover"
              />
            </motion.div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full -z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-emerald-100 rounded-full -z-0 opacity-50"></div>
          </div>

          <div className="space-y-8 p-8 bg-white border-l-8 border-amber-500 shadow-xl">
            <div className="space-y-2">
              <span className="text-amber-600 font-black uppercase tracking-widest text-[10px]">Filosofi Kami</span>
              <h2 className="text-4xl md:text-5xl font-black text-emerald-950 uppercase leading-none tracking-tighter">Mencetak Ulama <br />Masa Depan</h2>
            </div>
            
            <p className="text-slate-600 text-lg leading-relaxed border-l-2 border-slate-200 pl-6 italic">
              {settings.philosophy}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 border-2 border-emerald-900/5 bg-slate-50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-900/5 -rotate-45 translate-x-8 -translate-y-8 transition-transform group-hover:bg-emerald-900/10"></div>
                <h3 className="font-black text-emerald-950 uppercase tracking-wider text-xs mb-2">Visi Terpadu</h3>
                <p className="text-xs text-slate-500 font-medium">Hafidz Quran yang berwawasan global dan mandiri ekonomi.</p>
              </div>

              <div className="p-6 border-2 border-amber-900/5 bg-slate-50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 -rotate-45 translate-x-8 -translate-y-8 transition-transform group-hover:bg-amber-500/10"></div>
                <h3 className="font-black text-amber-900 uppercase tracking-wider text-xs mb-2">Misi Utama</h3>
                <p className="text-xs text-slate-500 font-medium">Kurikulum adaptif berbasis Kitab Kuning dan IT Modern.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements & Updates */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3 space-y-6">
            <h2 className="text-3xl font-bold font-serif italic text-emerald-400">Pusat Informasi</h2>
            <p className="text-slate-400">Tetap terhubung dengan perkembangan terbaru dan pengumuman dari {settings.siteName}.</p>
            <div className="space-y-4 pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Bell className="text-emerald-500 w-5 h-5" />
                <span>Pengumuman Pendaftaran 2026/2027</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="text-emerald-500 w-5 h-5" />
                <span>Kalender Akademik Semester Genap</span>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {announcements.length > 0 ? announcements.map((ann, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full tracking-tighter">Terbaru</span>
                  <span className="text-[10px] text-slate-500">{new Date(ann.date?.toDate()).toLocaleDateString()}</span>
                </div>
                <p className="text-slate-200 font-medium leading-relaxed">{ann.content || ann.text}</p>
              </motion.div>
            )) : (
              <div className="col-span-2 text-center py-10 text-slate-500">
                Belum ada pengumuman terbaru.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12 border-b-2 border-emerald-900/10 pb-6">
          <div className="space-y-4">
            <div className="w-12 h-1 bg-amber-500"></div>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950 uppercase tracking-tighter">Warta {settings.siteName}</h2>
            <p className="text-slate-500 font-medium">Dokumentasi kegiatan dan prestasi santri {settings.siteName}.</p>
          </div>
          <Link to="/news" className="text-emerald-900 font-black text-xs uppercase tracking-widest flex items-center hover:text-amber-600 transition-all border-b-2 border-transparent hover:border-amber-600 pb-1">
            Lihat Arsip Berita
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {news.length > 0 ? news.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="bg-white border-2 border-slate-100 shadow-[10px_10px_0px_rgba(0,0,0,0.03)] transition-all group-hover:border-emerald-900 group-hover:shadow-[10px_10px_0px_rgba(6,78,87,0.1)] h-full overflow-hidden flex flex-col">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-emerald-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={item.imageUrl || "https://images.unsplash.com/photo-1518655061710-5ccf392c275a?q=80&w=2074&auto=format&fit=crop"} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-amber-500 text-emerald-950 px-2 py-1 text-[9px] font-black uppercase tracking-widest">
                    Terbaru
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1 flex flex-col">
                  <p className="text-emerald-600 font-black text-[10px] uppercase tracking-[0.2em]">{new Date(item.date?.toDate()).toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  <h3 className="text-xl font-black text-emerald-950 leading-tight uppercase tracking-tight group-hover:text-emerald-700 transition-colors line-clamp-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm font-medium line-clamp-3 leading-relaxed flex-1">{item.content}</p>
                </div>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-3 text-center py-20 bg-slate-50 border-4 border-dashed border-slate-200">
              <h3 className="text-slate-400 font-black uppercase tracking-widest text-xs">Arsip Berita Kosong</h3>
            </div>
          )}
        </div>
      </section>

      {/* Quick Access CTA */}
      <section className="bg-emerald-900 py-24 mx-4 sm:mx-8 border-t-8 border-amber-500 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full translate-x-32 -translate-y-32"></div>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-10 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Pendaftaran Telah Dibuka</h2>
          <p className="text-emerald-100/70 text-lg font-medium max-w-2xl mx-auto">Kami mengundang putra-putri terbaik untuk mendalami ilmu agama dan menempa karakter di lingkungan yang asri dan kondusif di {settings.siteName}.</p>
          <div className="flex justify-center gap-6">
            <Link to="/register">
              <Button size="lg" className="bg-amber-500 text-emerald-950 font-black uppercase text-xs tracking-[0.2em] hover:bg-amber-600 px-12 rounded-none h-16 shadow-[10px_10px_0px_rgba(0,0,0,0.3)]">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
