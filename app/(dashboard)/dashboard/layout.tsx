'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Settings, 
  LogOut,
  FileText,
  Bookmark,
  Archive
} from 'lucide-react';
import { signOut } from 'next-auth/react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (status === 'unauthenticated') {
    return <div className="min-h-screen flex items-center justify-center">Access Denied</div>;
  }

  const role: string = (session?.user as any)?.role || 'job_seeker';

  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
          { name: 'All Jobs', href: '/dashboard/jobs', icon: Briefcase },
          { name: 'Old Jobs', href: '/dashboard/history', icon: Archive },
          { name: 'Users', href: '/dashboard/users', icon: Users },
        ];
      case 'employer':
        return [
          { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
          { name: 'Post a Job', href: '/dashboard/post-job', icon: FileText },
          { name: 'My Jobs', href: '/dashboard/my-jobs', icon: Briefcase },
          { name: 'Old Jobs', href: '/dashboard/history', icon: Archive },
          { name: 'Applications', href: '/dashboard/applications', icon: Users },
        ];
      case 'job_seeker':
      default:
        return [
          { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
          { name: 'Applied Jobs', href: '/dashboard/applied', icon: FileText },
          { name: 'Saved Jobs', href: '/dashboard/saved', icon: Bookmark },
          { name: 'Old Jobs', href: '/dashboard/history', icon: Archive },
          { name: 'Profile', href: '/dashboard/profile', icon: Settings },
        ];
    }
  };

  const links = getLinks();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:block shadow-xl z-10">
        <div className="h-full flex flex-col pt-6 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-6 mb-8">
            <h1 className="text-xl font-black tracking-tight text-white flex flex-col">
               <span className="text-sky-400">DocCafe</span>
               <span className="text-sm font-semibold text-slate-400 mt-0.5 tracking-wider uppercase">
                 {role.replace('_', ' ')} Portal
               </span>
            </h1>
          </div>
          <div className="mt-2 flex-grow flex flex-col">
            <nav className="flex-1 px-4 space-y-2 bg-transparent">
              {links.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center px-3 py-3 text-sm font-bold rounded-xl transition-all duration-200 ${
                      isActive
                        ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20 translate-x-1'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-sky-300'
                    }`}
                  >
                    <Icon
                      className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors ${
                        isActive ? 'text-white' : 'text-slate-500 group-hover:text-sky-400'
                      }`}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
            <div className="px-4 mt-auto pb-4 space-y-3 pt-6 border-t border-slate-800">
              <Link
                href="/"
                className="group flex w-full items-center px-3 py-2.5 text-sm font-semibold rounded-xl text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-3 flex-shrink-0 h-5 w-5 text-slate-400 group-hover:text-white"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                Main Website
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="group flex w-full items-center px-3 py-2.5 text-sm font-semibold rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors border border-transparent hover:border-red-500/20"
              >
                <LogOut className="mr-3 flex-shrink-0 h-5 w-5 opacity-70 group-hover:opacity-100" />
                Disconnect Session
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
