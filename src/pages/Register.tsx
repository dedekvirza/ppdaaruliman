import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { submitRegistration } from '@/services/dataService';
import { useAuth } from '@/hooks/useAuth';
import { CheckCircle2, User as UserIcon, Calendar, Phone, MapPin, ClipboardList } from 'lucide-react';

export default function Register() {
  const { user, login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm();

  const onSubmit = async (data: any) => {
    if (!user) {
      toast.error('Silakan masuk terlebih dahulu untuk melakukan pendaftaran.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await submitRegistration({
        ...data,
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName,
      });
      setIsSuccess(true);
      toast.success('Pendaftaran berhasil dikirim! Kami akan segera menghubungi Anda.');
      reset();
    } catch (error) {
      toast.error('Gagal mengirim pendaftaran. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-8">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-16 h-16" />
          </div>
        </motion.div>
        <h1 className="text-3xl font-bold text-slate-900">Pendaftaran Terkirim!</h1>
        <p className="text-slate-600 text-lg">
          Terima kasih telah mendaftar di Pondok Pesantren Daarul Iman. Formulir Anda sedang dalam tahap peninjauan oleh tim kami. Kami akan menghubungi Anda melalui nomor telepon yang terdaftar.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline" className="rounded-full">Kirim Pendaftaran Lain</Button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-emerald-900">Pendaftaran Santri Baru</h1>
            <p className="text-slate-600">Bergabunglah bersama kami untuk mencetak generasi yang berlandaskan Al-Quran dan Sunnah.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 text-lg">Prasyarat Pendaftaran</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-slate-600">
                <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                <span>Fotokopi Kartu Keluarga & Akta Kelahiran</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-600">
                <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                <span>Pas Foto Terbaru (3x4) sebanyak 4 lembar</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-600">
                <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                <span>Melunasi biaya administrasi pendaftaran</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-600">
                <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                <span>Sehat jasmani dan rohani (Surat Keterangan Dokter)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-8">
          {!user ? (
            <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-200 space-y-6">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto">
                <UserIcon className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Perlu Masuk Terlebih Dahulu</h2>
              <p className="text-slate-500 max-w-sm mx-auto">Untuk keamanan dan pendataan, Anda harus masuk menggunakan akun Google sebelum mengisi formulir pendaftaran.</p>
              <Button onClick={login} size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-12">
                Masuk dengan Google
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="flex gap-2 items-center text-slate-700">
                      <UserIcon className="w-4 h-4 text-emerald-600" /> Nama Lengkap Calon Santri
                    </Label>
                    <Input {...register('fullName', { required: true })} placeholder="Contoh: Ahmad Abdullah" />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex gap-2 items-center text-slate-700">
                      <Calendar className="w-4 h-4 text-emerald-600" /> Tanggal Lahir
                    </Label>
                    <Input {...register('birthDate', { required: true })} type="date" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="flex gap-2 items-center text-slate-700">
                      <UserIcon className="w-4 h-4 text-emerald-600" /> Nama Ayah / Wali
                    </Label>
                    <Input {...register('parentName', { required: true })} placeholder="Nama lengkap orang tua/wali" />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex gap-2 items-center text-slate-700">
                      <Phone className="w-4 h-4 text-emerald-600" /> Nomor Telepon / WhatsApp
                    </Label>
                    <Input {...register('phoneNumber', { required: true })} placeholder="08xxxxxxxxxx" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex gap-2 items-center text-slate-700">
                    <MapPin className="w-4 h-4 text-emerald-600" /> Alamat Lengkap
                  </Label>
                  <Textarea {...register('address', { required: true })} placeholder="Alamat rumah asal" className="min-h-[100px]" />
                </div>

                <Button disabled={isSubmitting} type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 py-6 text-lg rounded-xl shadow-lg shadow-emerald-600/20">
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
