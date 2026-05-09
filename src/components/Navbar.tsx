import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Menu, X, User as UserIcon, LogOut, LayoutDashboard, ScrollText, Calendar, Users, Heart, BookOpen, GraduationCap, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSettings } from '@/hooks/useSettings';

export default function Navbar() {
  const { user, isAdmin, login, logout } = useAuth();
  const { settings } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileProgramOpen, setMobileProgramOpen] = useState(false);

  const navLinks = [
    { name: 'Beranda', href: '/', icon: <BookOpen className="w-4 h-4" /> },
    { 
      name: 'Program', 
      href: '#', 
      icon: <GraduationCap className="w-4 h-4" />,
      subLinks: [
        { name: 'MTs Daarul Iman', href: '/mts' },
        { name: 'MA Daarul Iman', href: '/ma' },
      ]
    },
    { name: 'Pendaftaran', href: '/register', icon: <ScrollText className="w-4 h-4" /> },
    { name: 'Jadwal', href: '/schedule', icon: <Calendar className="w-4 h-4" /> },
    { name: 'Donasi', href: '/donation', icon: <Heart className="w-4 h-4" /> },
    { name: 'Al-Quran', href: '/quran', icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <nav className="bg-emerald-900 border-b-4 border-amber-500 sticky top-0 z-50 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center text-emerald-900 font-bold text-xl overflow-hidden">
                {settings.logoUrl ? <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : settings.siteName.charAt(0)}
              </div>
              <div className="hidden md:block">
                <span className="text-white font-bold text-lg block leading-none uppercase tracking-tight">{settings.siteName}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.subLinks ? (
                  <div className="flex flex-col">
                    <button className="text-emerald-50 hover:text-amber-400 px-1 py-2 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 cursor-pointer">
                      {link.name}
                      < ChevronRight className="w-3 h-3 rotate-90" />
                    </button>
                    {/* Dropdown on Hover */}
                    <div className="absolute top-full left-0 w-56 bg-white shadow-2xl border-t-4 border-amber-500 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
                      {link.subLinks.map(sub => (
                        <Link 
                          key={sub.name} 
                          to={sub.href}
                          className="block px-6 py-3 text-[10px] font-black text-emerald-950 uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-700 border-b border-slate-50 last:border-0"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className="text-emerald-50 hover:text-amber-400 px-1 py-2 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="sm" className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-emerald-950 font-bold uppercase text-[10px] tracking-widest">
                  <LayoutDashboard className="w-3 h-3 mr-2" />
                  Admin
                </Button>
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-emerald-800">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-tighter">{user.displayName}</span>
                  <span className="text-[9px] text-emerald-400 uppercase font-black">Online</span>
                </div>
                <button onClick={logout} className="text-emerald-300 hover:text-red-400 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button onClick={login} size="sm" className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold uppercase text-[10px] tracking-widest rounded-sm px-5">
                Masuk
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-1">
                  {link.subLinks ? (
                    <>
                      <button
                        onClick={() => setMobileProgramOpen(!mobileProgramOpen)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          {link.icon}
                          {link.name}
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileProgramOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {mobileProgramOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-10 space-y-1 bg-slate-50 rounded-md overflow-hidden"
                          >
                            {link.subLinks.map(sub => (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 text-sm font-medium text-slate-600 hover:text-emerald-600"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {link.icon}
                        {link.name}
                      </div>
                    </Link>
                  )}
                </div>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-emerald-600 hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <LayoutDashboard className="w-5 h-5" />
                    Admin Dashboard
                  </div>
                </Link>
              )}
              {!user ? (
                <button
                  onClick={() => { login(); setIsOpen(false); }}
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-emerald-600 hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <UserIcon className="w-5 h-5" />
                    Masuk
                  </div>
                </button>
              ) : (
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5" />
                    Keluar ({user.displayName?.split(' ')[0]})
                  </div>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
