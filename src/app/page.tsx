'use client';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
  const { user, childProfile, loading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || loading) return;
    if (!user) router.replace('/login');
    else if (!childProfile) router.replace('/onboarding');
    else router.replace('/dashboard');
  }, [user, childProfile, loading, mounted, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-6xl mb-4">⚽</div>
        <h1 className="text-3xl font-bold text-gray-800">Young Star Soccer</h1>
        <p className="text-gray-500 mt-2">Loading...</p>
      </div>
    </div>
  );
}
