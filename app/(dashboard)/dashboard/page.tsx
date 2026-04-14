import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/auth/login');
  }

  const role = (session?.user as any)?.role;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Welcome back, {session?.user?.name || 'User'}!</h1>
      
      <div className="bg-white rounded-lg shadow p-6">
        {role === 'admin' && (
           <div>
             <h2 className="text-xl font-bold mb-4">Admin Overview</h2>
             <p className="text-gray-600">Review jobs and manage users here.</p>
           </div>
        )}

        {role === 'employer' && (
           <div>
             <h2 className="text-xl font-bold mb-4">Employer Overview</h2>
             <p className="text-gray-600">Post new jobs and review submitted applications.</p>
           </div>
        )}

        {role === 'job_seeker' && (
           <div>
             <h2 className="text-xl font-bold mb-4">Job Seeker Overview</h2>
             <p className="text-gray-600">Browse jobs, view your saved listings, and check application statuses.</p>
           </div>
        )}
      </div>
    </div>
  );
}
