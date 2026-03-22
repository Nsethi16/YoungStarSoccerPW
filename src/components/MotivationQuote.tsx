'use client';
import { getMotivationQuote } from '@/lib/constants';
import { useState, useEffect } from 'react';

export default function MotivationQuote({ streak }: { streak: number }) {
  const [quote, setQuote] = useState('');
  useEffect(() => { setQuote(getMotivationQuote(streak)); }, [streak]);
  if (!quote) return null;
  return (
    <div className="bg-green-50 rounded-xl p-4 text-center">
      <p className="text-sm italic text-gray-600">{quote}</p>
    </div>
  );
}
