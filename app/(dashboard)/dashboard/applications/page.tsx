'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function EmployerApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await fetch('/api/employer/applications');
      const data = await res.json();
      setApplications(data.applications || []);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/applications/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        toast.success(`Application marked as ${newStatus.replace('_', ' ')}`);
        if (newStatus === 'approved') {
          toast.success("Job is now marked as filled and removed from listings!");
        }
        fetchApplications();
      } else {
        toast.error('Failed to update status');
      }
    } catch (e) {
      toast.error('Error');
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-gray-50 rounded-2xl shadow-lg border border-indigo-100 p-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8 border-b border-indigo-100 pb-6">
         <div className="w-12 h-12 bg-indigo-600 rounded-xl shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
         </div>
         <h2 className="text-3xl font-extrabold text-[#012E4A]">Incoming Applications</h2>
      </div>

      {loading ? <div className="text-center py-10 text-gray-500 font-medium">Scanning applicant databases...</div> : (
        <div className="space-y-6">
          {applications.map((app: any) => (
            <div key={app._id} className="bg-white border text-gray-800 border-gray-200 rounded-2xl shadow-sm p-6 hover:shadow-md transition">
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                
                {/* Applicant Summary */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                      Target Role: {app.jobId?.title || 'Unknown Role'}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      app.status === 'approved' ? 'bg-green-100 text-green-700' :
                      app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      app.status === 'under_review' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{app.seekerId?.name || 'Anonymous User'}</h3>
                  <p className="text-sm font-medium text-gray-500 mb-4">{app.seekerId?.profession || 'Professional'} • {app.seekerId?.experience || 0}+ Years Exp.</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 rounded-xl p-4 mb-4 text-xs font-medium border border-gray-100">
                    <div>
                      <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Email / Phone</p>
                      <p>{app.seekerId?.email}</p>
                      <p>{app.seekerId?.phone || 'No phone provided'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Location</p>
                      <p>{app.seekerId?.city || 'N/A'}, {app.seekerId?.state || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Age / Demographics</p>
                      <p>{app.seekerId?.age ? `${app.seekerId.age} yrs` : 'Not stated'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 uppercase text-[10px] tracking-wider mb-0.5">Current Facility</p>
                      <p>{app.seekerId?.company || 'Independent/Other'}</p>
                    </div>
                  </div>

                  {app.seekerId?.description && (
                    <div className="mb-4">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Professional Bio</h4>
                      <p className="text-sm text-gray-700 leading-relaxed bg-indigo-50/50 p-4 rounded-xl border border-indigo-50/80">
                        {app.seekerId.description}
                      </p>
                    </div>
                  )}

                  {app.coverLetter && (
                    <div className="mb-4">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Application Cover Letter</h4>
                      <p className="text-sm text-gray-700 leading-relaxed bg-green-50/30 p-4 rounded-xl border border-green-50/80 italic">
                        "{app.coverLetter}"
                      </p>
                    </div>
                  )}

                  {app.resumeUrl && (
                    <div className="mt-2 text-sm">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Attached Resume/Portfolio</p>
                      <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-bold underline bg-indigo-50 px-3 py-1.5 rounded-lg">
                        View Attached Document
                      </a>
                    </div>
                  )}

                </div>
                
                {/* Actions */}
                <div className="lg:w-48 flex flex-col justify-end lg:justify-start gap-2 pt-2 border-t lg:border-t-0 lg:border-l border-gray-100 lg:pl-6">
                  {app.status !== 'approved' && app.status !== 'rejected' ? (
                    <>
                      <button onClick={() => handleStatusChange(app._id, 'under_review')} className="w-full px-4 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-bold transition">Mark Reviewing</button>
                      <button onClick={() => handleStatusChange(app._id, 'approved')} className="w-full px-4 py-2 mt-4 text-sm bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-md font-bold transition">Approve & Hire</button>
                      <button onClick={() => handleStatusChange(app._id, 'rejected')} className="w-full px-4 py-2 mt-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-bold transition">Decline User</button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full bg-gray-50 rounded-xl border border-gray-100 p-4 text-center">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status Finalized</p>
                      <p className={`text-sm font-bold ${app.status === 'approved' ? 'text-green-600' : 'text-red-500'} capitalize`}>{app.status}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-dashed border-indigo-200">
               <p className="text-gray-500 font-medium text-lg">No applications received yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
