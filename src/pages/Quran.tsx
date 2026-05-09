import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Book, Search, BookOpen, ChevronRight, ChevronLeft, Music } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function Quran() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [surahs, setSurahs] = useState<any[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<any>(null);
  const [verses, setVerses] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'list' | 'detail'>('list');

  useEffect(() => {
    fetchSurahs();
    const type = searchParams.get('type');
    if (type === 'yasin') {
      fetchSurahDetail(36); // Yasin is 36
    }
  }, [searchParams]);

  const fetchSurahs = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://quran-api-id.vercel.app/surahs');
      const data = await res.json();
      setSurahs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchSurahDetail = async (number: number) => {
    setLoading(true);
    try {
      const res = await fetch(`https://quran-api-id.vercel.app/surahs/${number}`);
      const data = await res.json();
      setSelectedSurah(data);
      setVerses(data.ayahs);
      setView('detail');
      window.scrollTo(0, 0);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filteredSurahs = surahs.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.number.toString().includes(search)
  );

  return (
    <div className="bg-emerald-50/30 min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-emerald-900 flex items-center justify-center gap-3">
            <Book className="w-10 h-10" />
            Al-Quran & Yasin Online
          </h1>
          <p className="text-emerald-700/70">Membaca dan mentadabburi kalamullah kapan saja dan di mana saja.</p>
        </div>

        <AnimatePresence mode="wait">
          {view === 'list' ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 w-5 h-5" />
                <Input 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari Surah (contoh: Al-Fatihah, 36)" 
                  className="pl-12 h-14 bg-white rounded-2xl border-emerald-100 shadow-sm focus:ring-emerald-500"
                />
              </div>

              {loading ? (
                <div className="text-center py-20 text-emerald-600 font-bold animate-pulse">Memuat daftar surah...</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSurahs.map((surah) => (
                    <Card 
                      key={surah.number}
                      onClick={() => fetchSurahDetail(surah.number)}
                      className="cursor-pointer hover:border-emerald-500 hover:shadow-lg transition-all border-emerald-50 bg-white group"
                    >
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            {surah.number}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900">{surah.name}</h3>
                            <p className="text-[10px] text-slate-500 uppercase">{surah.translation} • {surah.numberOfAyahs} Ayat</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-serif text-xl font-bold text-emerald-700">{surah.arab}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="detail"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <Button 
                variant="ghost" 
                onClick={() => { setView('list'); setSearchParams({}); }}
                className="text-emerald-700 hover:bg-emerald-100 mb-4"
              >
                <ChevronLeft className="w-5 h-5 mr-1" /> Kembali ke Daftar
              </Button>

              <Card className="border-none bg-emerald-900 text-white overflow-hidden rounded-3xl shadow-2xl">
                <CardContent className="p-12 text-center space-y-4">
                  <div className="space-y-1">
                    <p className="text-emerald-400 font-bold tracking-widest text-sm uppercase">Surah {selectedSurah.number}</p>
                    <h2 className="text-5xl font-serif font-black">{selectedSurah.arab}</h2>
                    <h2 className="text-3xl font-bold">{selectedSurah.name}</h2>
                  </div>
                  <p className="text-emerald-100/70">{selectedSurah.translation} • {selectedSurah.numberOfAyahs} Ayat • {selectedSurah.revelation}</p>
                  <div className="pt-6 font-serif text-3xl opacity-90">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
                </CardContent>
              </Card>

              <div className="space-y-8">
                {verses.map((ayah) => (
                  <motion.div 
                    key={ayah.number.inSurah}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-50 space-y-6"
                  >
                    <div className="flex justify-between items-start gap-8">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                        {ayah.number.inSurah}
                      </div>
                      <p className="font-serif text-3xl md:text-4xl text-right leading-[2.5] text-slate-900 w-full" dir="rtl">
                        {ayah.arab}
                      </p>
                    </div>
                    <div className="space-y-2 border-t border-emerald-50 pt-4">
                      <p className="text-emerald-700 font-medium text-sm">{ayah.translation}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center pt-10">
                 <Button 
                  size="lg" 
                  onClick={() => { setView('list'); setVerses([]); }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-12"
                >
                  Selesai Membaca
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
