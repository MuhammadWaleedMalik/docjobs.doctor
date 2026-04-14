'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function SeekerAppliedPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await fetch('/api/seeker/applications');
        const data = await res.json();
        setApplications(data.applications || []);
      } catch (error) {
        toast.error('Failed to load applications');
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <div className="bg-gradient-to-br from-green-50 via-white to-gray-50 rounded-2xl shadow-lg border border-green-100 p-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8 border-b border-green-100 pb-6">
         <div className="w-12 h-12 bg-[#AACE4C] rounded-xl shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#015C92]"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
         </div>
         <h2 className="text-3xl font-extrabold text-[#012E4A]">My Applications</h2>
      </div>
      {loading ? <div className="text-center py-10 text-gray-500 font-medium">Loading applications...</div> : (
        <div className="space-y-5">
          {applications.map((app: any) => (
            <div key={app._id} className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-[#015C92]">{app.jobId?.title || 'Unknown Job'}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Location: {app.jobId?.location?.city || 'N/A'}, {app.jobId?.location?.state || 'N/A'}
                </p>
                {app.jobId?.status === 'filled' && (
                   <p className="text-red-500 text-xs font-semibold mt-1">This job is now closed/filled.</p>
                )}
              </div>
              <div className="mt-4 md:mt-0">
                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                  app.status === 'approved' ? 'bg-green-100 text-green-700' :
                  app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {app.status.replace('_', ' ')}
                </span>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <p className="text-gray-500 text-center py-6 border rounded-lg border-dashed">You haven't applied to any jobs yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
