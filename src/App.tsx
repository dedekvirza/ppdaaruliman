/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Register from '@/pages/Register';
import Schedule from '@/pages/Schedule';
import Donation from '@/pages/Donation';
import Quran from '@/pages/Quran';
import Reports from '@/pages/Reports';
import News from '@/pages/News';
import Mts from '@/pages/Mts';
import Ma from '@/pages/Ma';
import Admin from '@/pages/Admin';
import { AuthProvider } from '@/hooks/useAuth';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/schedule" element={<Schedule />} />
              <Route path="/donation" element={<Donation />} />
              <Route path="/quran" element={<Quran />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/news" element={<News />} />
              <Route path="/mts" element={<Mts />} />
              <Route path="/ma" element={<Ma />} />
              <Route path="/admin/*" element={<Admin />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-center" />
        </div>
      </AuthProvider>
    </Router>
  );
}
