'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service if needed
    console.error('App specific error caught:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center">
      <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle className="w-12 h-12 text-red-500" />
      </div>
      <h2 className="text-3xl font-extrabold text-[#012E4A] mb-3">Something went wrong!</h2>
      <p className="text-gray-500 max-w-md mb-8">
        We encountered an unexpected issue while trying to process your request. 
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-[#015C92] hover:bg-[#01426A] text-white font-bold rounded-xl transition"
        >
          Try again
        </button>
        <Link href="/">
          <button className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition">
            Go Home
          </button>
        </Link>
      </div>
    </div>
  );
}
