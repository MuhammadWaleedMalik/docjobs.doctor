'use client';

import { Button } from '@/components/ui/button';
import { Stethoscope } from 'lucide-react';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const navItems = [
  { label: 'Physician Jobs', href: '/jobs/physician' },
  { 
    label: 'Advanced Practice Jobs', 
    href: '/jobs/advanced',
    dropdown: [
      { label: 'Certified Anesthesiology Assistant Jobs', href: '/jobs/advanced?role=Certified Anesthesiologist Assistant' },
      { label: 'CRNA Jobs', href: '/jobs/advanced?role=CRNA' },
      { label: 'Nurse Practitioner Jobs', href: '/jobs/advanced?role=Nurse Practitioner' },
      { label: 'Midwife Jobs', href: '/jobs/advanced?role=Midwife' },
    ]
  },
  { label: 'Locum Tenens Jobs', href: '/jobs/locum' },
  { label: 'For Employers', href: '/auth/signup?role=employer' },
  { label: 'About Us', href: '#' },
  { label: 'Contact', href: '#' },
];

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Stethoscope className="w-8 h-8 text-[#015C92]" />
              <span className="text-2xl font-bold text-[#012E4A]">DocCafe</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              item.dropdown ? (
                <div key={item.label} className="relative group">
                  <Link href={item.href} className="text-sm font-medium text-gray-700 hover:text-[#015C92] transition-colors py-2">
                    {item.label}
                  </Link>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                    <div className="py-2">
                      {item.dropdown.map(dropItem => (
                        <Link 
                          key={dropItem.label} 
                          href={dropItem.href}
                          className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#015C92]"
                        >
                          {dropItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-[#015C92] transition-colors"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {status === 'loading' ? (
              <div className="w-32 h-10 bg-gray-100 animate-pulse rounded-lg"></div>
            ) : session ? (
              <>
                <Link href="/dashboard">
                  <Button variant="default" className="bg-[#AACE4C] hover:bg-[#88B038] text-white font-bold rounded-lg px-6">
                    DASHBOARD
                  </Button>
                </Link>
                <Button variant="outline" onClick={() => signOut()} className="border-red-500 text-red-600 hover:bg-red-50 font-bold rounded-lg">
                  LOG OUT
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signup">
                  <Button variant="default" className="bg-[#015C92] hover:bg-[#01426A] text-white font-bold rounded-lg px-6">
                    SIGN UP
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" className="border-gray-200 text-[#012E4A] hover:bg-gray-50 font-bold rounded-lg px-6">
                    LOG IN
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
