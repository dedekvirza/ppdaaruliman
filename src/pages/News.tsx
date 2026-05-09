import { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function News() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const q = query(collection(db, 'news'), orderBy('date', 'desc'));
        const snap = await getDocs(q);
        setNews(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="w-12 h-1.5 bg-amber-500 mx-auto"></div>
          <h1 className="text-5xl font-black text-emerald-950 uppercase tracking-tighter">Warta <span className="text-amber-500 font-serif italic normal-case">Terbaru</span></h1>
          <p className="text-slate-500 font-medium uppercase text-xs tracking-widest">Update harian aktivitas Daarul Iman</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-none shadow-sm animate-pulse h-96"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-none shadow-[15px_15px_0px_rgba(0,0,0,0.02)] rounded-none bg-white overflow-hidden group border-b-6 border-transparent hover:border-amber-500 transition-all">
                  <div className="aspect-video bg-emerald-900 overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-amber-400 font-black text-4xl">D</div>
                    )}
                  </div>
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-widest">
                      <Calendar size={12} />
                      {item.date?.toDate ? new Date(item.date.toDate()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Baru'}
                    </div>
                    <h2 className="text-xl font-black text-emerald-950 uppercase tracking-tight leading-tight group-hover:text-emerald-700 transition-colors">{item.title}</h2>
                    <p className="text-slate-500 text-sm font-medium line-clamp-3 leading-relaxed">{item.content}</p>
                    <div className="pt-4 flex items-center gap-2 text-[10px] font-black text-emerald-900 uppercase tracking-widest group-hover:gap-4 transition-all">
                      Baca Selengkapnya <ChevronRight size={14} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {news.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-black uppercase tracking-widest">Belum ada warta untuk ditampilkan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
