
'use client';

import type { User, UserRole } from '@/lib/types';
import { useRouter, usePathname } from 'next/navigation';
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, type User as FirebaseUser } from 'firebase/auth';
import { auth, getDb } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { Logo } from '../logo';
import { useToast } from '@/hooks/use-toast';

// Helper for anonymous ID generation
const adjectives = ["Creative", "Brave", "Clever", "Gentle", "Happy", "Wise", "Witty", "Sunny", "Calm", "Kind"];
const nouns = ["Panda", "Tiger", "Badger", "Fox", "Eagle", "Lion", "Bear", "Wolf", "Hawk", "Jaguar"];

const generateAnonymousId = () => {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const num = Math.floor(Math.random() * 100);
    return `${adj}${noun}${num}`;
}


export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string, role: UserRole, name: string, academicYear?: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    if (!auth) return;
    const sessionAuth = auth;
    const unsubscribe = onAuthStateChanged(sessionAuth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        const userDoc = await getDoc(doc(getDb(), 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          const userWithUid: User = { 
              uid: firebaseUser.uid,
              name: userData.name,
              email: userData.email,
              role: userData.role,
              status: userData.status,
              anonymousId: userData.anonymousId,
              academicYear: userData.academicYear
           };
          setUser(userWithUid);
        } else {
          // If user exists in Auth but not Firestore, log them out.
          await signOut(sessionAuth);
          setUser(null);
          router.push('/');
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const signIn = async (email: string, pass: string) => {
    if (!auth) return;
    setAuthLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const firebaseUser = userCredential.user;
      const userDoc = await getDoc(doc(getDb(), 'users', firebaseUser.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
         if ((userData.role === 'Counsellor' || userData.role === 'Volunteer') && userData.status !== 'Approved') {
            throw new Error(`Your ${userData.role} account is pending approval from an administrator.`);
        }
        const userWithUid: User = {
            uid: firebaseUser.uid,
            name: userData.name,
            email: userData.email,
            role: userData.role,
            status: userData.status,
            anonymousId: userData.anonymousId,
            academicYear: userData.academicYear
        };
        setUser(userWithUid);
        router.push(`/${userWithUid.role.toLowerCase()}`);
      } else {
        throw new Error("User data not found in Firestore.");
      }
    } catch (e: any) {
      setError(e.message);
      console.error(e);
    } finally {
      setAuthLoading(false);
    }
  };
  
  const signUp = async (email: string, pass: string, role: UserRole, name: string, academicYear?: string) => {
    if (!auth) return;
    setAuthLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const firebaseUser = userCredential.user;
      
      const newUser: Omit<User, 'uid'> = {
        name,
        email: firebaseUser.email!,
        role,
        anonymousId: generateAnonymousId(),
        status: (role === 'Student' || role === 'Admin') ? 'Approved' : 'Pending', // Auto-approve students & admins
        ...(role === 'Student' && { academicYear }),
      };

      await setDoc(doc(getDb(), 'users', firebaseUser.uid), newUser);
      const userWithUid: User = { ...newUser, uid: firebaseUser.uid };
      
      if (userWithUid.status === 'Pending') {
          toast({
              title: "Registration Successful!",
              description: "Your account has been created and is pending approval from an administrator.",
          });
          logout();
      } else {
          setUser(userWithUid);
          router.push(`/${userWithUid.role.toLowerCase()}`);
      }


    } catch (e: any) {
      setError(e.message);
      console.error(e);
    } finally {
        setAuthLoading(false);
    }
  };

  const logout = async () => {
    if (!auth) return;
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      router.push('/');
    } catch (e: any) {
      setError(e.message);
      console.error(e);
    } finally {
        setLoading(false);
    }
  };
  
  const publicPage = pathname === '/' || pathname === '/demo' || pathname === '/about';
  useEffect(() => {
    if (publicPage) return;
    const pages: Record<string, string> = {
      auth: 'Sign in', journal: 'Journal', forums: 'Campus discussions',
      student: 'Student dashboard', 'student-profile': 'Student profile',
      counsellor: 'Counsellor dashboard', 'counsellor-profile': 'Counsellor profile',
      volunteer: 'Volunteer dashboard', admin: 'Administration',
      'medical-tests': 'Self-assessments', 'self-help-resources': 'Student resources',
      meditation: 'Meditation',
    };
    const label = pathname === '/admin/profile' ? 'Administrator profile' : pages[pathname.split('/')[1]];
    document.title = (auth ? label || 'Campus' : 'Guest access') + ' | hearMeOut';
  }, [pathname, publicPage]);

  if (!auth && !publicPage) {
    return (
      <main className="grid min-h-screen place-content-center gap-5 bg-[#faf8f1] p-6 text-[#153f38]">
        <Logo />
        <h1 className="font-headline text-4xl font-bold">Explore as a guest</h1>
        <p>This area uses a campus account. You can still explore a check-in, journal, sample booking and discussion without signing in.</p>
        <a href="/demo" className="w-fit rounded-full bg-[#15594f] px-5 py-3 text-white">Open student demo</a>
        <a href="/about" className="underline">How the demo works</a>
      </main>
    );
  }

  if (loading && !user && !publicPage) {
     return (
       <div className="flex min-h-screen w-full flex-col items-center justify-center p-4">
        <Logo />
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading: authLoading, error, signIn, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
