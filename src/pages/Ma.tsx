import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Cpu, Globe, BookOpen, GraduationCap } from 'lucide-react';

export default function Ma() {
  const specials = [
    { title: 'Persiapan PTN', desc: 'Program intensif sukses masuk Perguruan Tinggi Negeri ternama.', icon: <GraduationCap className="text-amber-600" /> },
    { title: 'Digital Skills', desc: 'Pelatihan IT modern, pemrograman dasar, dan literasi digital.', icon: <Cpu className="text-amber-600" /> },
    { title: 'Kitab Kuning', desc: 'Kajian mendalam kitab turats sebagai identitas santri.', icon: <BookOpen className="text-amber-600" /> },
    { title: 'Leadership', desc: 'Organisasi santri yang mandiri dan berwawasan global.', icon: <Globe className="text-amber-600" /> },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-emerald-950 py-32 text-center text-white border-b-8 border-amber-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')]"></div>
        <div className="relative z-10 space-y-6">
          <div className="w-16 h-1 bg-amber-500 mx-auto"></div>
          <h1 className="text-6xl font-black uppercase tracking-tighter">MA <span className="text-amber-400 font-serif normal-case italic">Daarul Iman</span></h1>
          <p className="text-emerald-100/70 max-w-2xl mx-auto font-medium uppercase text-xs tracking-[0.3em]">Madrasah Aliyah • Pendidikan Menengah Atas</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center reverse">
           <div className="order-2 lg:order-1 relative">
            <div className="aspect-[3/4] bg-slate-900 border-4 border-amber-500 overflow-hidden shadow-[-20px_20px_0px_rgba(6,78,87,1)]">
               <img src="https://images.unsplash.com/photo-1523050853064-826f030ae047?q=80&w=2070&auto=format&fit=crop" alt="MA Students" className="w-full h-full object-cover grayscale brightness-75" />
            </div>
            <div className="absolute top-10 right-10 p-10 bg-amber-500/90 backdrop-blur-sm -z-10 w-full h-full"></div>
          </div>

          <div className="order-1 lg:order-2 space-y-10">
            <div className="space-y-4 text-right lg:text-left">
              <h2 className="text-5xl font-black text-emerald-950 uppercase tracking-tighter leading-none">Masa Depan <br />Berawal Di Sini</h2>
              <div className="w-24 h-2 bg-emerald-900 ml-auto lg:ml-0"></div>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed font-medium">
              Madrasah Aliyah (MA) Daarul Iman berfokus pada kemandirian intelektual dan spiritual. Kami menyiapkan santri untuk tantangan zaman dengan membekali mereka ilmu agama yang kokoh dan keahlian praktis yang relevan.
            </p>

            <div className="space-y-6">
               {specials.map((s, i) => (
                 <div key={i} className="flex flex-col lg:flex-row items-center lg:items-start gap-6 p-6 border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <div className="shrink-0 w-12 h-12 bg-amber-50 flex items-center justify-center border border-amber-100">
                      {s.icon}
                    </div>
                    <div className="space-y-2 text-center lg:text-left">
                       <h3 className="font-black text-emerald-950 uppercase tracking-widest text-xs">{s.title}</h3>
                       <p className="text-xs text-slate-500 leading-relaxed max-w-sm">{s.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program Unggulan */}
      <section className="bg-emerald-950 py-32 text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-10 relative z-10">
           <h2 className="text-4xl font-black uppercase tracking-tighter">Peminatan Akademik</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 border-2 border-emerald-800 bg-emerald-900/50 space-y-4">
                 <h3 className="text-2xl font-bold text-amber-400">Keagamaan</h3>
                 <p className="text-sm text-emerald-100/60 leading-relaxed uppercase tracking-widest font-black text-[9px]">Fokus pada Bahasa Arab, Tafsir, Hadits, dan Fiqh Syafi'i.</p>
              </div>
              <div className="p-10 border-2 border-amber-800 bg-amber-900/10 space-y-4">
                 <h3 className="text-2xl font-bold text-emerald-400">Umum (IPA/IPS)</h3>
                 <p className="text-sm text-emerald-100/60 leading-relaxed uppercase tracking-widest font-black text-[9px]">Penguasaan Sains dan Sosial dengan kurikulum nasional berkualitas.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
