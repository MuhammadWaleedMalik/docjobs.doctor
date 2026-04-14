'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Briefcase, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

export default function MyJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('/api/employer/jobs');
        const data = await res.json();
        setJobs(data.jobs || []);
      } catch (error) {
        toast.error('Failed to load your jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="bg-gradient-to-br from-purple-50 via-white to-gray-50 rounded-2xl shadow-lg border border-purple-100 p-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-purple-100 gap-4">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-purple-600 rounded-xl shadow-md flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
           </div>
           <h2 className="text-3xl font-extrabold text-[#012E4A]">My Posted Jobs</h2>
        </div>
        <Link href="/dashboard/post-job" className="px-5 py-2.5 bg-gradient-to-r from-[#AACE4C] to-[#88b038] hover:shadow-md text-white font-bold rounded-xl text-sm transition text-center">
          Post New Job
        </Link>
      </div>

      {loading ? <div className="text-center py-10 text-gray-500 font-medium">Loading your listings...</div> : (
        <div className="space-y-5">
          {jobs.map((job: any) => (
            <div key={job._id} className="border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-sm transition bg-gray-50/30">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-lg text-[#015C92]">{job.title}</h3>
                  <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    job.status === 'approved' ? 'bg-green-100 text-green-700' :
                    job.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    job.status === 'filled' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {job.status}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {job.location?.city || 'City'}, {job.location?.state || 'State'}
                  </div>
                  <div className="flex items-center gap-1.5 capitalize">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                    {job.occupation} {job.specialty ? `- ${job.specialty}` : ''}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    Posted {new Date(job.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-0 flex gap-2 w-full md:w-auto">
                {job.status === 'approved' && (
                  <Link href={`/jobs/${job._id}`} className="flex-1 md:flex-none text-center px-4 py-2 border border-gray-200 text-gray-600 bg-white font-medium rounded hover:bg-gray-50 text-sm transition">
                    View Live
                  </Link>
                )}
                <Link href="/dashboard/applications" className="flex-1 md:flex-none text-center px-4 py-2 bg-[#015C92] text-white font-medium rounded hover:bg-[#01426A] text-sm transition">
                   Manage Applicants
                </Link>
              </div>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="text-center py-10 border rounded-xl border-dashed border-gray-300">
               <p className="text-gray-500 mb-4">You have not posted any jobs yet.</p>
               <Link href="/dashboard/post-job" className="px-6 py-2.5 bg-[#AACE4C] text-white font-bold rounded-lg hover:bg-[#88B038]">
                 Create First Post
               </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
