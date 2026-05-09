import { useState, useEffect } from 'react';
import { getSchedules } from '@/services/dataService';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, BookOpen, GraduationCap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Schedule() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getSchedules();
      if (data) setSchedules(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const classes = Array.from(new Set(schedules.map(s => s.class))).sort();

  return (
    <div className="bg-slate-50 py-16 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center justify-center gap-3">
            <Calendar className="w-10 h-10 text-emerald-600" />
            Jadwal Pelajaran
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Jadwal tetap kegiatan belajar mengajar di Pondok Pesantren Daarul Iman.
            Klik tab untuk melihat jadwal berdasarkan jenjang kelas.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400">Memuat jadwal...</div>
        ) : schedules.length > 0 ? (
          <Tabs defaultValue={classes[0] || 'semua'} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-slate-200/50 p-1 rounded-xl">
                {classes.map(c => (
                  <TabsTrigger key={c} value={c} className="rounded-lg px-8 py-2 data-[state=active]:bg-white data-[state=active]:text-emerald-600 font-bold uppercase text-xs tracking-widest">
                    {c}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {classes.map(currentClass => (
              <TabsContent key={currentClass} value={currentClass} className="space-y-6">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {days.map(day => {
                    const daySchedules = schedules.filter(s => s.day === day && s.class === currentClass);
                    if (daySchedules.length === 0) return null;
                    
                    return (
                      <Card key={day} className="border-none shadow-sm overflow-hidden bg-white">
                        <CardHeader className="bg-emerald-600 text-white py-4 px-6">
                          <CardTitle className="text-xl flex items-center gap-3">
                            <Clock className="w-5 h-5 opacity-80" />
                            {day}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <Table>
                            <TableHeader className="bg-slate-50">
                              <TableRow>
                                <TableHead className="w-32">Waktu</TableHead>
                                <TableHead>Mata Pelajaran</TableHead>
                                <TableHead>Ustadz/Ustadzah</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {daySchedules.map((item, idx) => (
                                <TableRow key={idx} className="hover:bg-emerald-50/30 transition-colors">
                                  <TableCell className="font-medium text-emerald-700">{item.time}</TableCell>
                                  <TableCell className="font-bold text-slate-900 flex items-center gap-2">
                                    <BookOpen className="w-4 h-4 text-emerald-400" />
                                    {item.subject}
                                  </TableCell>
                                  <TableCell className="text-slate-500 italic">
                                    <div className="flex items-center gap-2">
                                      <GraduationCap className="w-4 h-4" />
                                      {item.teacher}
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-slate-200">
            <h3 className="text-slate-400 font-medium">Jadwal pelajaran belum tersedia. SIlakan hubungi pengurus.</h3>
          </div>
        )}
      </div>
    </div>
  );
}
