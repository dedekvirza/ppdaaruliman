import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, DocumentSnapshot, DocumentData } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface AppSettings {
  siteName: string;
  siteDescription: string;
  philosophy: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

const defaultSettings: AppSettings = {
  siteName: 'PP Daarul Iman',
  siteDescription: 'Pondok Pesantren Daarul Iman Sukajaya - Membentuk Generasi Qurani Berakhlaqul Karimah',
  philosophy: 'Mencetak kader ulama yang amilin, santri yang mandiri, dan generasi yang bertaqwa kepada Allah SWT dengan landasan Al-Quran dan Sunnah.',
  logoUrl: '',
  heroTitle: 'DAARUL IMAN',
  heroSubtitle: 'MENCETAK GENERASI QURANI BERAKHLAQUL KARIMAH',
  heroImageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=2070&auto=format&fit=crop',
  contactEmail: 'info@daaruliman.sch.id',
  contactPhone: '+62 812 3456 7890',
  address: 'Jl. Raya Sukajaya No. 12, Jawa Barat'
};

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'settings', 'global');
    const unsub = onSnapshot(docRef, (snapshot) => {
      if (snapshot.exists()) {
        setSettings({ ...defaultSettings, ...snapshot.data() } as AppSettings);
      } else {
        // Initialize if not exists
        setDoc(docRef, defaultSettings);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    await setDoc(doc(db, 'settings', 'global'), { ...settings, ...newSettings }, { merge: true });
  };

  return { settings, loading, updateSettings };
}
