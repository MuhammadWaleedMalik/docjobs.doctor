'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function SeekerSavedPage() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await fetch('/api/seeker/saved');
        const data = await res.json();
        setSavedJobs(data.savedJobs || []);
      } catch (error) {
        toast.error('Failed to load saved jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchSaved();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 rounded-2xl shadow-lg border border-blue-100 p-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8 border-b border-blue-100 pb-6">
         <div className="w-12 h-12 bg-[#015C92] rounded-xl shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
         </div>
         <h2 className="text-3xl font-extrabold text-[#012E4A]">Saved Jobs</h2>
      </div>
      {loading ? <div className="text-center py-10 text-gray-500 font-medium">Loading saved collection...</div> : (
        <div className="space-y-5">
          {savedJobs.map((job: any) => (
            <div key={job._id} className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-[#015C92]">{job.title}</h3>
                <p className="text-sm text-gray-500 mt-1 capitalize">
                  {job.occupation} • {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'}
                </p>
                {job.status !== 'approved' && (
                  <p className="text-xs text-red-500 font-semibold mt-1">Notice: Listing no longer active</p>
                )}
              </div>
              <div className="mt-4 md:mt-0">
                <Link href={`/jobs/${job._id}`} className="px-4 py-2 bg-[#AACE4C] text-white font-medium rounded hover:bg-[#88B038] text-sm">
                  View Detail
                </Link>
              </div>
            </div>
          ))}
          {savedJobs.length === 0 && (
            <p className="text-gray-500 text-center py-6 border rounded-lg border-dashed">You have no saved jobs.</p>
          )}
        </div>
      )}
    </div>
  );
}
