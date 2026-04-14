import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';
import Link from 'next/link';
import { SearchX, MapPin, Briefcase, Clock, ChevronRight } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export default async function LocumTenensJobsPage() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  await dbConnect();

  // Assuming Locum Tenens jobs are tagged appropriately inside `positionType`
  const jobs = await Job.find({ positionType: /locum/i, status: 'approved' })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold text-[#012E4A] tracking-tight">Locum Tenens Jobs</h1>
            <p className="mt-2 text-lg text-gray-500">Find flexible travel assignments tailored to your schedule.</p>
          </div>
          <div className="hidden sm:block">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-700">
              {jobs.length} Active Listings
            </span>
          </div>
        </div>
        
        {jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white rounded-3xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <SearchX className="w-12 h-12 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No Locum Jobs Present</h2>
            <p className="text-gray-500 max-w-md mb-8 text-lg">
              We're currently updating our temporary and travel assignments. Check back shortly for new locum tenens opportunities.
            </p>
            <div className="flex gap-4">
              {role === 'employer' && (
                <Link href="/dashboard/post-job" className="px-6 py-3 bg-gradient-to-r from-[#015C92] to-[#012E4A] text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all">
                  Post a Job
                </Link>
              )}
              <Link href="/" className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job: any) => (
              <div key={job._id.toString()} className="group bg-white shadow-sm hover:shadow-xl rounded-2xl p-8 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg uppercase tracking-wider">
                      {job.occupation}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#015C92] group-hover:text-blue-700 transition-colors">{job.title}</h2>
                  
                  <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      {job.specialty || 'General Practice'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {job.positionType || 'Full-Time'}
                    </div>
                  </div>
                  
                  <p className="text-base text-gray-500 mt-5 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>
                </div>
                <div className="mt-6 md:mt-0 md:ml-8 flex flex-col items-end">
                  <Link href={`/jobs/${job._id}`} className="inline-flex items-center justify-center px-6 py-3 bg-[#AACE4C] text-white font-medium rounded-xl hover:bg-[#88B038] transition-colors shadow-md">
                    View Details
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Link>
                  <span className="text-xs text-gray-400 mt-3">Posted recently</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
