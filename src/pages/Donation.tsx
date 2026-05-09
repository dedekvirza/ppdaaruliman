import * as React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Copy, CheckCircle2, DollarSign, Wallet, Building } from 'lucide-react';
import { toast } from 'sonner';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Donation() {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const bankAccounts = [
    { bank: 'Bank Syariah Indonesia (BSI)', number: '7123-xxxx-xxxx', holder: 'Ponpes Daarul Iman' },
    { bank: 'Bank Riau Kepri', number: '1010-xxxx-xxxx', holder: 'Yayasan Daarul Iman' },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Nomor rekening disalin!');
  };

  const handleDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !name) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'donations'), {
        donatorName: name,
        amount: parseFloat(amount),
        date: serverTimestamp(),
        status: 'pending_verification'
      });
      setIsSuccess(true);
      toast.success('Terima kasih! Konfirmasi donasi Anda telah kami terima.');
    } catch (error) {
      toast.error('Gagal mengirim konfirmasi. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center space-y-8">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-red-600">
            <Heart className="w-16 h-16 fill-current" />
          </div>
        </motion.div>
        <h1 className="text-3xl font-bold text-slate-900">Jazaakumullahu Khairan!</h1>
        <p className="text-slate-600 text-lg">
          Terima kasih atas donasi Anda. Setiap kontribusi sangat berarti bagi perkembangan sarana dan prasarana Pondok Pesantren Daarul Iman. Semoga menjadi amal jariyah yang tidak terputus.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline" className="rounded-full">Donasi Lain</Button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-emerald-900 text-amber-400 text-[10px] font-black uppercase tracking-[0.2em]">
              Sedekah Jariyah
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-emerald-950 uppercase tracking-tighter leading-none">
              Infaq & <br /><span className="text-amber-500 font-serif normal-case italic">Wakaf</span>
            </h1>
            <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
              Investasi akhirat untuk pembangunan sarana pendidikan dan kesejahteraan santri penghafal Al-Quran di Sukajaya.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="font-black text-emerald-950 text-xs uppercase tracking-widest flex items-center gap-3">
              <span className="w-8 h-[2px] bg-amber-500"></span> Rekening Resmi
            </h3>
            <div className="grid gap-4">
              {bankAccounts.map((acc, i) => (
                <div key={i} className="bg-white border-2 border-emerald-900/10 p-6 flex items-center justify-between shadow-[8px_8px_0px_rgba(0,0,0,0.02)] border-l-8 border-l-emerald-900 group hover:border-l-amber-500 transition-all">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">{acc.bank}</p>
                    <p className="text-xl font-black text-emerald-950 tracking-tight">{acc.number}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{acc.holder}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(acc.number)} className="hover:bg-amber-500/10 hover:text-amber-600">
                    <Copy className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-emerald-900 p-8 md:p-16 relative overflow-hidden flex flex-col justify-center border-b-8 border-amber-500 shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 -rotate-45 translate-x-16 -translate-y-16"></div>
          <form onSubmit={handleDonation} className="space-y-10 relative z-10">
            <div className="space-y-3">
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Konfirmasi</h2>
              <div className="w-12 h-1 bg-amber-500"></div>
              <p className="text-emerald-100/60 text-xs font-bold uppercase tracking-widest">Validasi Transaksi Anda</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Nama Lengkap Donatur</Label>
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hamba Allah / Nama Anda" 
                  className="rounded-none h-14 bg-emerald-950/50 border-emerald-800 text-white placeholder:text-emerald-800 focus:ring-amber-500 font-bold"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Nominal Donasi (IDR)</Label>
                <Input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Contoh: 100000" 
                  className="rounded-none h-14 bg-emerald-950/50 border-emerald-800 text-white placeholder:text-emerald-800 focus:ring-amber-500 font-bold"
                />
              </div>
            </div>

            <Button disabled={isSubmitting} type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950 h-16 rounded-none font-black uppercase text-xs tracking-[0.3em] shadow-[8px_8px_0px_rgba(0,0,0,0.3)] transition-all active:translate-x-1 active:translate-y-1 active:shadow-none">
              {isSubmitting ? 'Memproses...' : 'Kirim Konfirmasi'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
