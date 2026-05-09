import { useState, useEffect } from 'react';
import { getReports } from '@/services/dataService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Download, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Reports() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getReports();
      if (data) setReports(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="bg-slate-50 py-24 px-4 min-h-screen relative">
      <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 bg-emerald-900 text-amber-400 text-[10px] font-black uppercase tracking-[0.2em]">
            Transparansi Publik
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-emerald-950 uppercase tracking-tighter leading-none">
            Laporan <br /><span className="text-emerald-700">Bulanan</span>
          </h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
            Publikasi rutin kegiatan dan pengelolaan dana operasional Pondok Pesantren Daarul Iman Sukajaya.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold uppercase tracking-widest text-xs">Mengunduh data...</div>
        ) : reports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reports.map((report) => (
              <Card key={report.id} className="border-none shadow-none bg-white overflow-hidden rounded-none border-l-8 border-emerald-900 group shadow-[10px_10px_0px_rgba(0,0,0,0.03)] hover:shadow-[10px_10px_0px_rgba(245,158,11,0.2)] transition-all">
                <CardContent className="p-8 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-100 rounded-none flex flex-col items-center justify-center text-emerald-900 border-2 border-emerald-900/5 group-hover:bg-emerald-900 group-hover:text-white transition-colors">
                      <span className="text-[10px] font-black uppercase tracking-tighter leading-none">{report.month}</span>
                      <span className="text-xl font-black leading-none mt-1">{report.year}</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-emerald-950 uppercase tracking-tight group-hover:text-amber-600 transition-colors">{report.title}</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{report.content || 'Laporan rutin bulanan'}</p>
                    </div>
                  </div>
                  <a href={report.fileUrl || '#'} target="_blank" rel="noreferrer">
                    <Button variant="outline" size="icon" className="rounded-none border-2 border-slate-100 text-emerald-900 hover:bg-amber-500 hover:text-emerald-950 hover:border-amber-500 transition-all">
                      <Download className="w-5 h-5" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-none p-24 text-center border-4 border-dashed border-slate-100">
             <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <h3 className="text-slate-400 font-black uppercase tracking-widest text-xs">Arsip Kosong</h3>
          </div>
        )}
      </div>
    </div>
  );
}
