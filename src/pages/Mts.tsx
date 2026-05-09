import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Users, Award, ShieldCheck } from 'lucide-react';

export default function Mts() {
  const features = [
    { title: 'Kurikulum Terpadu', desc: 'Integrasi kurikulum Kemenag dengan muatan lokal kepesantrenan.', icon: <BookOpen className="text-emerald-600" /> },
    { title: 'Pembinaan Karakter', desc: 'Fokus pada pembentukan akhlaqul karimah sejak dini.', icon: <ShieldCheck className="text-emerald-600" /> },
    { title: 'Ekstrakurikuler', desc: 'Pramuka, kaligrafi, tilawah, dan olahraga prestasi.', icon: <Award className="text-emerald-600" /> },
    { title: 'Lingkungan Asri', desc: 'Area belajar yang tenang dan mendukung konsentrasi.', icon: <Users className="text-emerald-600" /> },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-emerald-900 py-32 text-center text-white border-b-8 border-amber-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10 space-y-6">
          <div className="w-16 h-1 bg-amber-500 mx-auto"></div>
          <h1 className="text-6xl font-black uppercase tracking-tighter">MTs <span className="text-amber-400 font-serif normal-case italic">Daarul Iman</span></h1>
          <p className="text-emerald-100/70 max-w-2xl mx-auto font-medium uppercase text-xs tracking-[0.3em]">Madrasah Tsanawiyah • Pendidikan Menengah Pertama</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Pondasi Ilmu & Adab</h2>
              <p className="text-slate-600 leading-relaxed text-lg italic border-l-4 border-amber-500 pl-6">
                Jenjang Madrasah Tsanawiyah (MTs) di Daarul Iman dirancang sebagai fase krusial dalam menanamkan dasar-dasar ilmu syar'i dan penguatan karakter santri.
              </p>
            </div>
            
            <p className="text-slate-500 leading-relaxed">
              Kami menggabungkan kurikulum nasional dengan sistem madrasah yang intensif, memastikan santri tidak hanya unggul secara akademis tetapi juga memiliki kedalaman spiritual. Dengan rasio pengajar yang ideal, setiap santri mendapatkan perhatian yang cukup dalam perkembangan studinya.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div key={i} className="space-y-2">
                  <div className="w-10 h-10 bg-emerald-50 flex items-center justify-center rounded-lg">
                    {f.icon}
                  </div>
                  <h3 className="font-black text-emerald-950 uppercase text-[10px] tracking-widest">{f.title}</h3>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-slate-100 border-4 border-emerald-900 overflow-hidden shadow-[20px_20px_0px_rgba(245,158,11,1)]">
              <img src="https://images.unsplash.com/photo-1544717297-fa95b3ee51f3?q=80&w=2070&auto=format&fit=crop" alt="MTs Classes" className="w-full h-full object-cover grayscale" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-900 animate-pulse -z-10"></div>
          </div>
        </div>
      </section>

      {/* Stats/Call to Action */}
      <section className="bg-slate-50 py-24 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-2">
               <p className="text-4xl font-black text-emerald-950">100%</p>
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lulus Ujian Nasional</p>
            </div>
            <div className="space-y-2">
               <p className="text-4xl font-black text-emerald-950">15+</p>
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tenaga Pendidik Ahli</p>
            </div>
            <div className="space-y-2">
               <p className="text-4xl font-black text-emerald-950">500+</p>
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Alumni Tersebar</p>
            </div>
         </div>
      </section>
    </div>
  );
}
