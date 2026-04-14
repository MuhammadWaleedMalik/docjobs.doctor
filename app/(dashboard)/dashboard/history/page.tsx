'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Archive, MapPin, Briefcase, Calendar, Info } from 'lucide-react';
import Link from 'next/link';

export default function JobHistoryPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch('/api/jobs/history');
        const data = await res.json();
        setJobs(data.jobs || []);
      } catch (error) {
        toast.error('Failed to resolve historical vault');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-800 to-gray-900 rounded-2xl shadow-xl shadow-slate-900/20 border border-slate-700/50 p-8 max-w-5xl mx-auto text-slate-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-700 gap-4">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-slate-700 rounded-xl shadow-inner flex items-center justify-center border border-slate-600">
              <Archive className="text-slate-300 w-6 h-6" />
           </div>
           <div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">Old Jobs Vault</h2>
              <p className="text-sm text-slate-400 mt-1">Read-only historical archive of closed and filled listings.</p>
           </div>
        </div>
        <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg text-sm text-slate-300 flex items-center gap-2">
           <Info className="w-4 h-4 text-[#AACE4C]" /> Immutable Records
        </div>
      </div>

      {loading ? (
         <div className="text-center py-10 text-slate-400 font-medium animate-pulse">Decrypting legacy archives...</div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job: any) => (
            <div key={job._id} className="border border-slate-700/50 bg-slate-800/40 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center hover:bg-slate-800/80 hover:border-slate-600 transition-colors duration-300">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2.5">
                  <h3 className="font-bold text-lg text-slate-100">{job.title}</h3>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-700 text-slate-300 border border-slate-600">
                    {job.status === 'filled' ? 'Successfully Filled' : 'Closed/Rejected'}
                  </span>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
                  <div className="flex items-center gap-1.5 bg-slate-900/30 px-2 py-1 rounded">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'}
                  </div>
                  <div className="flex items-center gap-1.5 capitalize bg-slate-900/30 px-2 py-1 rounded">
                     <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                     {job.occupation}
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900/30 px-2 py-1 rounded">
                     <Calendar className="w-3.5 h-3.5 text-slate-500" />
                     Closed: {new Date(job.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-4 line-clamp-2 max-w-3xl leading-relaxed italic">
                   {job.description}
                </p>
              </div>

              <div className="mt-5 md:mt-0 md:ml-6 flex-shrink-0">
                 <Link href={`/jobs/${job._id}`} className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-lg text-sm transition-colors border border-slate-600 shadow-sm block text-center">
                    Review Listing
                 </Link>
              </div>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="text-center py-16 border rounded-2xl border-dashed border-slate-700 bg-slate-800/10">
               <Archive className="w-12 h-12 text-slate-600 mx-auto mb-4 opacity-50" />
               <h3 className="text-xl font-bold text-slate-300 mb-2">The Vault is Empty</h3>
               <p className="text-slate-500 max-w-sm mx-auto">None of the jobs attached to your profile have completed their lifecycle or closed yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
