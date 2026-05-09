import * as React from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  loginWithCredentials: (username: string, pass: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLocalAdmin, setIsLocalAdmin] = useState(false);

  useEffect(() => {
    const localAdmin = localStorage.getItem('isLocalAdmin') === 'true';
    setIsLocalAdmin(localAdmin);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Check if user is in admins collection or is the bootstrap admin
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        const isBootstrapAdmin = user.email === 'Dodimagis@gmail.com';
        setIsAdmin(adminDoc.exists() || isBootstrapAdmin || localAdmin);
      } else {
        setIsAdmin(localAdmin);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const loginWithCredentials = (username: string, pass: string) => {
    if (username === 'ppdaaruliman' && pass === '12345') {
      localStorage.setItem('isLocalAdmin', 'true');
      setIsLocalAdmin(true);
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = async () => {
    localStorage.removeItem('isLocalAdmin');
    setIsLocalAdmin(false);
    setIsAdmin(false);
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, logout, loginWithCredentials }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
