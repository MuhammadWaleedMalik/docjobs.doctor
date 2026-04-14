'use client';
 
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">A critical error occurred.</h2>
          <button onClick={() => reset()} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Try again</button>
        </div>
      </body>
    </html>
  );
}
