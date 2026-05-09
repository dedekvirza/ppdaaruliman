import * as React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { 
  BarChart, Users, GraduationCap, Newspaper, 
  Megaphone, Calendar, Heart, FileText, 
  ChevronRight, LayoutDashboard, AlertCircle,
  Clock, CheckCircle, XCircle, Plus, Trash2, Edit,
  Settings as SettingsIcon, Image as ImageIcon,
  Save, Globe, Phone, Mail, MapPin
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dialog, DialogContent, DialogHeader, 
  DialogTitle, DialogTrigger, DialogFooter 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy, doc, updateDoc, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';
import { useSettings } from '@/hooks/useSettings';

// Helper to check if user is admin
const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, loading, loginWithCredentials } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  if (loading) return <div className="h-screen flex items-center justify-center font-black uppercase text-xs tracking-widest text-slate-400">Authenticating...</div>;
  
  if (!isAdmin) return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 bg-slate-50">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex w-16 h-16 bg-emerald-900 rounded-2xl items-center justify-center text-amber-400 shadow-xl border-b-4 border-amber-500 mb-2">
            <LayoutDashboard size={32} />
          </div>
          <h1 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Admin <span className="text-amber-500 font-serif italic normal-case">Access</span></h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Management Console</p>
        </div>

        <Card className="border-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)] rounded-none bg-white p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Username</Label>
              <Input 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="rounded-none border-2 border-slate-100 font-bold h-12 focus-visible:ring-emerald-900" 
                placeholder="Admin Username"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Password</Label>
              <Input 
                type="password"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="rounded-none border-2 border-slate-100 font-bold h-12 focus-visible:ring-emerald-900" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button 
            onClick={() => {
              const success = loginWithCredentials(username, password);
              if (!success) {
                toast.error('Kredensial tidak valid');
              } else {
                toast.success('Selamat datang, Admin');
              }
            }} 
            className="w-full bg-emerald-900 text-amber-400 font-black uppercase text-xs tracking-widest h-14 rounded-none shadow-[6px_6px_0px_rgba(245,158,11,1)] hover:translate-y-1 hover:shadow-none transition-all"
          >
            Authenticate
          </Button>

          <div className="text-center pt-4 border-t border-slate-50">
            <Link to="/" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-emerald-950 transition-colors">
              Kembali ke Beranda
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
  
  return <>{children}</>;
};

export default function Admin() {
  return (
    <AdminRoute>
      <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] bg-slate-50">
        {/* Sidebar */}
        <aside className="w-full md:w-72 bg-white border-r-4 border-emerald-900/5 p-6 space-y-2 shrink-0">
          <div className="mb-8 px-2">
            <div className="w-10 h-10 bg-emerald-900 rounded-sm flex items-center justify-center text-amber-400 font-black mb-4">
              A
            </div>
            <p className="text-[10px] font-black text-emerald-950 uppercase tracking-[0.2em]">Management Console</p>
          </div>
          
          <div className="space-y-1">
            <AdminNavLink to="/admin" exact icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <AdminNavLink to="/admin/settings" icon={<SettingsIcon size={18} />} label="Pengaturan Website" />
            <AdminNavLink to="/admin/students" icon={<Users size={18} />} label="Santri Baru" />
            <AdminNavLink to="/admin/news" icon={<Newspaper size={18} />} label="Berita & Artikel" />
            <AdminNavLink to="/admin/reports" icon={<FileText size={18} />} label="Laporan Bulanan" />
            <AdminNavLink to="/admin/donations" icon={<Heart size={18} />} label="Donasi" />
          </div>

          <div className="pt-8 space-y-1">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">Sistem</p>
            <AdminNavLink to="/admin/announcements" icon={<Megaphone size={18} />} label="Pengumuman" />
            <AdminNavLink to="/admin/schedule" icon={<Calendar size={18} />} label="Jadwal" />
          </div>
        </aside>

        {/* Content */}
        <div className="flex-grow p-6 md:p-12 overflow-y-auto">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/settings" element={<AdminSettings />} />
            <Route path="/students" element={<AdminStudents />} />
            <Route path="/news" element={<AdminNews />} />
            <Route path="/donations" element={<AdminDonations />} />
            <Route path="/reports" element={<AdminReports />} />
            <Route path="/announcements" element={<AdminAnnouncements />} />
            <Route path="/schedule" element={<AdminSchedule />} />
            <Route path="*" element={<div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs">Modul Sedang Dikerjakan</div>} />
          </Routes>
        </div>
      </div>
    </AdminRoute>
  );
}

function AdminNavLink({ to, icon, label, exact = false }: any) {
  const location = useLocation();
  const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);
  
  return (
    <Link to={to}>
      <Button
        variant={isActive ? 'secondary' : 'ghost'}
        className={`w-full justify-start gap-3 rounded-none h-12 px-4 transition-all ${
          isActive 
            ? 'bg-emerald-900 text-amber-400 font-black border-l-4 border-amber-500 shadow-[4px_4px_0px_rgba(0,0,0,0.1)]' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-emerald-900 border-l-4 border-transparent'
        }`}
      >
        <span className={`${isActive ? 'text-amber-400' : 'text-slate-300'}`}>{icon}</span>
        <span className="text-[11px] uppercase tracking-wider">{label}</span>
      </Button>
    </Link>
  );
}

// Sub-pages
function AdminDashboard() {
  const [stats, setStats] = useState({ students: 0, news: 0, donations: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const studentSnap = await getDocs(collection(db, 'students'));
      const newsSnap = await getDocs(collection(db, 'news'));
      const donationSnap = await getDocs(collection(db, 'donations'));
      setStats({
        students: studentSnap.size,
        news: newsSnap.size,
        donations: donationSnap.size
      });
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div className="w-12 h-1 bg-amber-500"></div>
        <h2 className="text-5xl font-black text-emerald-950 uppercase tracking-tighter">System Overview</h2>
        <p className="text-slate-500 font-medium border-l-4 border-slate-200 pl-4 tracking-tight uppercase text-xs">Monitoring operasional website PP Daarul Iman</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Pendaftar" value={stats.students} icon={<Users />} color="emerald" />
        <StatCard title="Warta" value={stats.news} icon={<Newspaper />} color="emerald" />
        <StatCard title="Infaq" value={stats.donations} icon={<Heart />} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-[15px_15px_0px_rgba(0,0,0,0.02)] rounded-none bg-white">
          <CardHeader className="border-b border-slate-50">
            <CardTitle className="text-xs font-black uppercase tracking-widest text-emerald-900">Aktivitas Terkini</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-50">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-black text-emerald-950 uppercase">Update Data Konfirmasi</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Aksi diperlukan</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-[15px_15px_0px_rgba(0,0,0,0.02)] rounded-none bg-emerald-900 text-white">
          <CardHeader className="border-b border-white/10">
            <CardTitle className="text-xs font-black uppercase tracking-widest text-amber-400">Status Server</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-emerald-200">
                <span>Database</span>
                <span className="text-amber-400">Stable</span>
              </div>
              <div className="h-1 bg-emerald-800 w-full">
                <div className="h-full bg-amber-500 w-[94%]"></div>
              </div>
            </div>
            <div className="space-y-4 pt-4 border-t border-white/5">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-widest">Firestore Online</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-widest">Auth Service Ready</span>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: any) {
  const colors: any = {
    emerald: 'bg-emerald-900 text-amber-400',
    amber: 'bg-amber-500 text-emerald-950',
    slate: 'bg-slate-100 text-slate-900',
  };

  return (
    <Card className="border-none shadow-[10px_10px_0px_rgba(0,0,0,0.03)] bg-white rounded-none border-l-4 border-l-emerald-900 group hover:border-l-amber-500 transition-all">
      <CardContent className="p-8 flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</p>
          <p className="text-4xl font-black text-emerald-950 tracking-tighter">{value}</p>
        </div>
        <div className={`w-14 h-14 flex items-center justify-center border-2 border-emerald-900/5 group-hover:scale-110 transition-transform ${colors[color]}`}>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

function AdminStudents() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    setStudents(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const docRef = doc(db, 'students', id);
    await updateDoc(docRef, { status: newStatus });
    toast.success(`Status pendaftaran diperbarui menjadi ${newStatus}`);
    setStudents(students.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Pendaftar <span className="text-amber-600 font-serif italic normal-case">Santri</span></h2>
        <div className="w-16 h-1 bg-amber-500"></div>
      </div>
      
      {loading ? <div className="text-xs font-black uppercase tracking-widest text-slate-400">Synchronizing...</div> : (
        <Card className="border-none shadow-none bg-white overflow-hidden rounded-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-emerald-900 text-amber-400 text-[9px] font-black uppercase tracking-[0.2em] border-b-4 border-amber-500">
                <tr>
                  <th className="px-8 py-5">Identitas</th>
                  <th className="px-8 py-5">Or Orang Tua</th>
                  <th className="px-8 py-5">Tanggal</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Manajemen</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-slate-50">
                {students.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="font-black text-emerald-950 uppercase tracking-tight">{student.fullName}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">ID: {student.id.substring(0, 8)}</p>
                    </td>
                    <td className="px-8 py-5 text-xs font-bold text-slate-600">
                      <p>{student.parentName}</p>
                      <p className="text-[10px] text-emerald-600">{student.phoneNumber}</p>
                    </td>
                    <td className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-tighter">
                      {student.createdAt?.toDate ? new Date(student.createdAt.toDate()).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-widest ${
                        student.status === 'accepted' ? 'bg-emerald-900 text-amber-400 border border-emerald-800' :
                        student.status === 'rejected' ? 'bg-red-50 text-red-700 border border-red-100' :
                        'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right space-x-2">
                       <Button size="icon" variant="outline" className="border-2 border-emerald-900/10 text-emerald-600 hover:bg-emerald-900 hover:text-white rounded-none transition-all" onClick={() => updateStatus(student.id, 'accepted')}>
                         <CheckCircle size={18} />
                       </Button>
                       <Button size="icon" variant="outline" className="border-2 border-emerald-900/10 text-red-600 hover:bg-red-600 hover:text-white rounded-none transition-all" onClick={() => updateStatus(student.id, 'rejected')}>
                         <XCircle size={18} />
                       </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

// Implement missing AdminNews, AdminDonations, AdminReports, AdminSchedule, AdminAnnouncements
function AdminNews() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNews, setCurrentNews] = useState<any>({ title: '', content: '', imageUrl: '' });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    const q = query(collection(db, 'news'), orderBy('date', 'desc'));
    const snap = await getDocs(q);
    setNews(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  const handleSave = async () => {
    if (!currentNews.title || !currentNews.content) return toast.error('Isi semua field yang wajib');
    
    try {
      if (currentNews.id) {
        await updateDoc(doc(db, 'news', currentNews.id), { ...currentNews, date: serverTimestamp() });
        toast.success('Berita diperbarui');
      } else {
        await addDoc(collection(db, 'news'), { ...currentNews, date: serverTimestamp() });
        toast.success('Berita baru ditambahkan');
      }
      fetchNews();
      setIsEditing(false);
      setCurrentNews({ title: '', content: '', imageUrl: '' });
    } catch (e) {
      toast.error('Gagal menyimpan berita');
    }
  };

  const deleteNews = async (id: string) => {
    if (!confirm('Hapus berita ini?')) return;
    await deleteDoc(doc(db, 'news', id));
    fetchNews();
    toast.error('Berita dihapus');
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Berita & <span className="text-amber-600 font-serif italic normal-case">Artikel</span></h2>
          <div className="w-16 h-1 bg-amber-500"></div>
        </div>
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogTrigger render={
            <Button className="bg-emerald-900 text-amber-400 font-black text-xs uppercase tracking-widest rounded-none px-8 py-6 shadow-[6px_6px_0px_rgba(245,158,11,1)]">
              <Plus className="mr-2 w-4 h-4" /> Tambah Berita
            </Button>
          } />
          <DialogContent className="max-w-2xl bg-white rounded-none border-t-8 border-amber-500">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-emerald-950 uppercase tracking-tighter">Formulir Content</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Judul Artikel</Label>
                <Input value={currentNews.title} onChange={e => setCurrentNews({...currentNews, title: e.target.value})} className="rounded-none border-2 border-slate-100 font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Kapasitas Gambar (URL)</Label>
                <Input value={currentNews.imageUrl} onChange={e => setCurrentNews({...currentNews, imageUrl: e.target.value})} className="rounded-none border-2 border-slate-100 font-bold" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-emerald-900">Konten Utama</Label>
                <Textarea value={currentNews.content} onChange={e => setCurrentNews({...currentNews, content: e.target.value})} className="rounded-none border-2 border-slate-100 font-bold min-h-[200px]" />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setIsEditing(false)} variant="outline" className="rounded-none font-bold uppercase text-[10px] tracking-widest">Batal</Button>
              <Button onClick={handleSave} className="bg-emerald-900 text-amber-400 rounded-none font-black uppercase text-[10px] tracking-widest px-8">Simpan Publikasi</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map(item => (
          <Card key={item.id} className="border-none shadow-none rounded-none bg-white p-8 flex gap-6 shadow-[15px_15px_0px_rgba(0,0,0,0.02)] border-l-8 border-emerald-900 group">
            <div className="w-24 h-24 bg-slate-100 shrink-0 overflow-hidden border-2 border-emerald-900/5">
              <img src={item.imageUrl} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest">PUBLISHED • {item.date?.toDate ? new Date(item.date.toDate()).toLocaleDateString() : 'Pending'}</p>
              <h3 className="text-xl font-black text-emerald-950 uppercase tracking-tight line-clamp-1">{item.title}</h3>
              <p className="text-[10px] font-bold text-slate-400 line-clamp-2 uppercase leading-relaxed tracking-tight">{item.content}</p>
              <div className="flex gap-4 pt-4">
                <button onClick={() => { setCurrentNews(item); setIsEditing(true); }} className="text-[10px] font-black text-emerald-900 uppercase tracking-widest flex items-center gap-1 hover:text-amber-600 transition-colors">
                  <Edit size={14} /> Edit
                </button>
                <button onClick={() => deleteNews(item.id)} className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1 hover:text-red-700 transition-colors">
                  <Trash2 size={14} /> Hapus
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AdminDonations() {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    const q = query(collection(db, 'donations'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    setDonations(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setLoading(false);
  };

  const deleteDonation = async (id: string) => {
    if (!confirm('Hapus record donasi ini?')) return;
    await deleteDoc(doc(db, 'donations', id));
    fetchDonations();
    toast.error('Record donasi dihapus');
  };

  return (
    <div className="space-y-10">
       <div className="space-y-2">
        <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Konfirmasi <span className="text-amber-600 font-serif italic normal-case">Donasi</span></h2>
        <div className="w-16 h-1 bg-amber-500"></div>
      </div>

      <Card className="border-none shadow-none bg-white overflow-hidden rounded-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-emerald-900 text-amber-400 text-[9px] font-black uppercase tracking-[0.2em] border-b-4 border-amber-500">
              <tr>
                <th className="px-8 py-5">Donatur</th>
                <th className="px-8 py-5">Nominal (IDR)</th>
                <th className="px-8 py-5">Waktu Transfer</th>
                <th className="px-8 py-5 text-right">Manajemen</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-50">
              {donations.map(d => (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="px-8 py-5">
                    <p className="font-black text-emerald-950 uppercase tracking-tight">{d.name}</p>
                    <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-widest">VIA BANK TRANSFER</p>
                  </td>
                  <td className="px-8 py-5 font-black text-lg text-emerald-900 tracking-tighter">
                    Rp {Number(d.amount).toLocaleString('id-ID')}
                  </td>
                  <td className="px-8 py-5 text-xs font-bold text-slate-400 uppercase">
                    {d.createdAt?.toDate ? new Date(d.createdAt.toDate()).toLocaleString() : 'N/A'}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Button size="icon" variant="outline" className="border-2 border-red-900/10 text-red-500 hover:bg-red-600 hover:text-white rounded-none" onClick={() => deleteDonation(d.id)}>
                      <Trash2 size={18} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {donations.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-400 font-black uppercase tracking-widest text-[10px]">Arsip Donasi Kosong</div>
          )}
        </div>
      </Card>
    </div>
  );
}

function AdminReports() {
  const [reports, setReports] = useState<any[]>([]);
  const [current, setCurrent] = useState({ month: '', year: '', title: '', fileUrl: '' });
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => { fetchReports(); }, []);

  const fetchReports = async () => {
    const snap = await getDocs(query(collection(db, 'reports'), orderBy('year', 'desc'), orderBy('month', 'desc')));
    setReports(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleSave = async () => {
    await addDoc(collection(db, 'reports'), current);
    toast.success('Laporan bulanan diterbitkan');
    fetchReports();
    setIsAdding(false);
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'reports', id));
    fetchReports();
    toast.error('Laporan dihapus');
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Laporan <span className="text-emerald-700 font-serif italic normal-case">Bulanan</span></h2>
          <div className="w-16 h-1 bg-amber-500"></div>
        </div>
        <Button onClick={() => setIsAdding(true)} className="bg-emerald-900 text-amber-400 font-black text-xs uppercase tracking-widest rounded-none px-8 py-6 shadow-[6px_6px_0px_rgba(245,158,11,1)]">
           <Plus className="mr-2 w-4 h-4" /> Publikasi Baru
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reports.map(r => (
          <div key={r.id} className="bg-white p-6 border-l-8 border-emerald-900 border-2 border-emerald-900/5 flex items-center justify-between shadow-[10px_10px_0px_rgba(0,0,0,0.02)] transition-all hover:-translate-y-1">
             <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-slate-100 border-2 border-emerald-900/5 flex flex-col items-center justify-center text-emerald-900">
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">{r.month}</span>
                  <span className="text-xl font-black leading-none">{r.year}</span>
                </div>
                <div>
                   <h4 className="font-black text-emerald-950 uppercase tracking-tight">{r.title}</h4>
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate max-w-[200px]">{r.fileUrl}</p>
                </div>
             </div>
             <Button variant="ghost" size="icon" onClick={() => handleDelete(r.id)} className="text-red-400 hover:text-red-600">
               <Trash2 size={16} />
             </Button>
          </div>
        ))}
      </div>

      <Dialog open={isAdding} onOpenChange={setIsAdding}>
        <DialogContent className="rounded-none border-t-8 border-amber-500 bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-emerald-950 uppercase tracking-tighter">Arsip Laporan</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <Label className="text-[9px] font-black uppercase tracking-widest">Bulan</Label>
                  <Input placeholder="JAN, FEB..." value={current.month} onChange={e => setCurrent({...current, month: e.target.value.toUpperCase()})} className="rounded-none font-bold" />
               </div>
               <div>
                  <Label className="text-[9px] font-black uppercase tracking-widest">Tahun</Label>
                  <Input placeholder="2023" value={current.year} onChange={e => setCurrent({...current, year: e.target.value})} className="rounded-none font-bold" />
               </div>
            </div>
            <div>
               <Label className="text-[9px] font-black uppercase tracking-widest">Judul Laporan</Label>
               <Input value={current.title} onChange={e => setCurrent({...current, title: e.target.value})} className="rounded-none font-bold" />
            </div>
            <div>
               <Label className="text-[9px] font-black uppercase tracking-widest">File URL (PDF/DOC)</Label>
               <Input value={current.fileUrl} onChange={e => setCurrent({...current, fileUrl: e.target.value})} className="rounded-none font-bold" />
            </div>
          </div>
          <DialogFooter>
             <Button onClick={handleSave} className="w-full bg-emerald-900 text-amber-400 font-black uppercase text-xs tracking-widest h-14 rounded-none">Simpan & Publikasikan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [text, setText] = useState('');

  useEffect(() => { fetchAnnouncements(); }, []);

  const fetchAnnouncements = async () => {
    const snap = await getDocs(query(collection(db, 'announcements'), orderBy('date', 'desc')));
    setAnnouncements(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleAdd = async () => {
    if (!text) return;
    await addDoc(collection(db, 'announcements'), { content: text, date: serverTimestamp() });
    setText('');
    fetchAnnouncements();
    toast.success('Pengumuman berhasil diposting');
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'announcements', id));
    fetchAnnouncements();
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Manajemen <span className="text-amber-600 font-serif italic normal-case">Pengumuman</span></h2>
        <div className="w-16 h-1 bg-amber-500"></div>
      </div>

      <div className="bg-emerald-900 p-8 border-b-8 border-amber-500 shadow-2xl space-y-6">
        <Label className="text-[10px] font-black uppercase tracking-widest text-amber-400">Tulis Pengumuman Baru</Label>
        <Textarea 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Tulis informasi penting untuk ditampilkan di halaman depan..."
          className="rounded-none border-2 border-emerald-800 bg-emerald-950/50 text-white placeholder:text-emerald-700 font-bold min-h-[120px]" 
        />
        <Button onClick={handleAdd} className="bg-amber-500 text-emerald-950 font-black uppercase text-xs tracking-widest w-full h-14 rounded-none">Update Pengumuman Utama</Button>
      </div>

      <div className="space-y-4 pt-10">
         <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Riwayat Pengumuman</h3>
         <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className="bg-white p-6 border-2 border-slate-100 flex items-center justify-between group">
                 <div className="space-y-1">
                   <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">{a.date?.toDate ? new Date(a.date.toDate()).toLocaleDateString() : 'Baru Saja'}</p>
                   <p className="font-bold text-emerald-950 tracking-tight">{a.content}</p>
                 </div>
                 <Button variant="ghost" size="icon" onClick={() => handleDelete(a.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                   <Trash2 size={16} />
                 </Button>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function AdminSchedule() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [form, setForm] = useState({ day: '1', time: '', subject: '', teacher: '' });

  useEffect(() => { fetchSchedules(); }, []);

  const fetchSchedules = async () => {
    const snap = await getDocs(query(collection(db, 'schedules'), orderBy('day'), orderBy('time')));
    setSchedules(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleAdd = async () => {
    await addDoc(collection(db, 'schedules'), form);
    fetchSchedules();
    toast.success('Jadwal diperbarui');
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'schedules', id));
    fetchSchedules();
  };

  const days = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Konfigurasi <span className="text-amber-600 font-serif italic normal-case">Kurikulum</span></h2>
        <div className="w-16 h-1 bg-amber-500"></div>
      </div>

      <div className="bg-white p-8 border-l-8 border-emerald-900 shadow-[10px_10px_0px_rgba(0,0,0,0.02)] grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="space-y-2">
          <Label className="text-[9px] font-black uppercase">Hari</Label>
          <select value={form.day} onChange={e => setForm({...form, day: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 p-3 text-xs font-bold font-sans uppercase rounded-none focus:outline-none focus:border-emerald-900">
            {days.map((d, i) => <option key={i} value={i+1}>{d}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <Label className="text-[9px] font-black uppercase">Jam</Label>
          <Input placeholder="07:30" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className="rounded-none font-bold" />
        </div>
        <div className="space-y-2">
          <Label className="text-[9px] font-black uppercase">Materi</Label>
          <Input placeholder="Fiqih Safinah" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="rounded-none font-bold" />
        </div>
        <div className="space-y-2">
          <Label className="text-[9px] font-black uppercase">Pengajar</Label>
          <Input placeholder="Ustadz..." value={form.teacher} onChange={e => setForm({...form, teacher: e.target.value})} className="rounded-none font-bold" />
        </div>
        <Button onClick={handleAdd} className="md:col-span-4 bg-emerald-900 text-amber-400 font-black uppercase text-[10px] tracking-widest h-12 rounded-none mt-4">Update Database Jadwal</Button>
      </div>

      <div className="space-y-8">
        {days.map((d, i) => (
          <div key={i} className="space-y-4">
             <div className="flex items-center gap-4">
                <span className="w-8 h-[2px] bg-amber-500"></span>
                <h3 className="text-sm font-black uppercase tracking-widest text-emerald-950">{d}</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {schedules.filter(s => s.day === String(i+1)).map(s => (
                  <div key={s.id} className="bg-white p-4 border-2 border-slate-50 flex items-center justify-between group shadow-sm hover:border-emerald-900 transition-colors">
                     <div>
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">{s.time}</p>
                        <p className="text-xs font-black text-slate-900 uppercase leading-tight">{s.subject}</p>
                        <p className="text-[9px] font-bold text-slate-400 italic">By {s.teacher}</p>
                     </div>
                     <button onClick={() => handleDelete(s.id)} className="text-slate-200 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                       <Trash2 size={14} />
                     </button>
                  </div>
                ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ImageUploader({ label, value, onChange, path }: { label: string, value: string, onChange: (url: string) => void, path: string }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      onChange(url);
      toast.success('Gambar berhasil diupload');
    } catch (e) {
      console.error(e);
      toast.error('Gagal mengupload gambar. Pastikan ukuran file tidak terlalu besar.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-[10px] font-black uppercase tracking-widest">{label}</Label>
      <div className="flex gap-4">
        <Input 
          value={value} 
          onChange={e => onChange(e.target.value)} 
          className="rounded-none font-bold" 
          placeholder="URL Gambar..." 
        />
        <div className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            id={`upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
            disabled={uploading}
          />
          <label 
            htmlFor={`upload-${label.replace(/\s+/g, '-').toLowerCase()}`} 
            className={cn(buttonVariants({ variant: "outline" }), "rounded-none border-2 border-slate-200 h-10 px-4 cursor-pointer hover:bg-slate-50 flex items-center gap-2")}
          >
            <Plus size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">{uploading ? '...' : 'Upload'}</span>
          </label>
        </div>
      </div>
    </div>
  );
}

function AdminSettings() {
  const { settings, updateSettings, loading } = useSettings();
  const [formData, setFormData] = useState(settings);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSave = async () => {
    try {
      await updateSettings(formData);
      toast.success('Pengaturan berhasil disimpan');
    } catch (e) {
      toast.error('Gagal menyimpan pengaturan');
    }
  };

  if (loading) return <div className="text-xs font-black uppercase text-slate-400">Loading Configuration...</div>;

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-emerald-950 uppercase tracking-tighter">Site <span className="text-amber-600 font-serif italic normal-case">Configuration</span></h2>
          <div className="w-16 h-1 bg-amber-500"></div>
        </div>
        <Button onClick={handleSave} className="bg-emerald-900 text-amber-400 font-black text-xs uppercase tracking-widest rounded-none px-8 py-6 shadow-[6px_6px_0px_rgba(245,158,11,1)]">
          <Save className="mr-2 w-4 h-4" /> Simpan Perubahan
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Identitas Website */}
        <Card className="border-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)] rounded-none bg-white p-8 space-y-6">
          <h3 className="text-sm font-black text-emerald-950 uppercase tracking-widest border-b border-slate-50 pb-4 flex items-center gap-2">
            <Globe size={16} className="text-amber-500" /> Identitas Website
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Nama Website / Lembaga</Label>
              <Input value={formData.siteName} onChange={e => setFormData({...formData, siteName: e.target.value})} className="rounded-none font-bold" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Deskripsi Singkat (SEO)</Label>
              <Textarea value={formData.siteDescription} onChange={e => setFormData({...formData, siteDescription: e.target.value})} className="rounded-none font-bold min-h-[80px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Filosofi / Visi Misi</Label>
              <Textarea value={formData.philosophy} onChange={e => setFormData({...formData, philosophy: e.target.value})} className="rounded-none font-bold min-h-[120px]" />
            </div>
            <ImageUploader 
              label="Logo Website" 
              value={formData.logoUrl} 
              onChange={url => setFormData({...formData, logoUrl: url})} 
              path="assets/logo"
            />
          </div>
        </Card>

        {/* Home Hero Content */}
        <Card className="border-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)] rounded-none bg-white p-8 space-y-6">
          <h3 className="text-sm font-black text-emerald-950 uppercase tracking-widest border-b border-slate-50 pb-4 flex items-center gap-2">
            <ImageIcon size={16} className="text-amber-500" /> Hero & Visual
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Judul Utama (Hero Title)</Label>
              <Input value={formData.heroTitle} onChange={e => setFormData({...formData, heroTitle: e.target.value})} className="rounded-none font-bold" />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Sub-judul (Hero Subtitle)</Label>
              <Input value={formData.heroSubtitle} onChange={e => setFormData({...formData, heroSubtitle: e.target.value})} className="rounded-none font-bold" />
            </div>
            <ImageUploader 
              label="Background Hero Utama" 
              value={formData.heroImageUrl} 
              onChange={url => setFormData({...formData, heroImageUrl: url})} 
              path="assets/hero"
            />
            <div className="aspect-video bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
               {formData.heroImageUrl ? <img src={formData.heroImageUrl} className="w-full h-full object-cover" /> : <span className="text-[9px] font-black uppercase text-slate-300">Preview Image</span>}
            </div>
          </div>
        </Card>

        {/* Kontak & Alamat */}
        <Card className="border-none shadow-[20px_20px_0px_rgba(0,0,0,0.02)] rounded-none bg-white p-8 space-y-6 lg:col-span-2">
          <h3 className="text-sm font-black text-emerald-950 uppercase tracking-widest border-b border-slate-50 pb-4 flex items-center gap-2">
            <Phone size={16} className="text-amber-500" /> Informasi Kontak
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Email Resmi</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
                <Input value={formData.contactEmail} onChange={e => setFormData({...formData, contactEmail: e.target.value})} className="rounded-none font-bold pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Phone / WhatsApp</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
                <Input value={formData.contactPhone} onChange={e => setFormData({...formData, contactPhone: e.target.value})} className="rounded-none font-bold pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest">Alamat Lengkap</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
                <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="rounded-none font-bold pl-10" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
