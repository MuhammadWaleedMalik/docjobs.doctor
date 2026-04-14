'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function AdminJobsPage() {
  // Ideally fetched via server component, but we'll fetch via client for dynamic actions easily if needed, or better via Server Action / Server component.
  // Actually, Server Component with a Client component table is best, but client fetch is faster to implement.
  
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/admin/jobs'); // Need to create this GET route, or just do it in this file as a server component
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch (error) {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/jobs/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        toast.success(`Job marked as ${newStatus}`);
        fetchJobs();
      } else {
        toast.error('Failed to update status');
      }
    } catch (e) {
      toast.error('Error');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Manage Jobs</h2>
      {loading ? <p>Loading...</p> : (
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Title</th>
              <th className="py-2">Occupation</th>
              <th className="py-2">Current Status</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job: any) => (
              <tr key={job._id} className="border-b hover:bg-gray-50">
                <td className="py-3 font-medium">{job.title}</td>
                <td className="py-3 capitalize">{job.occupation}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${job.status === 'approved' ? 'bg-green-100 text-green-700' : job.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {job.status}
                  </span>
                </td>
                <td className="py-3 text-right space-x-2">
                  {job.status === 'pending' && (
                    <button onClick={() => handleStatusChange(job._id, 'approved')} className="text-green-600 hover:underline text-sm font-semibold">Approve</button>
                  )}
                  {job.status === 'pending' && (
                    <button onClick={() => handleStatusChange(job._id, 'rejected')} className="text-red-600 hover:underline text-sm font-semibold">Reject</button>
                  )}
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr><td colSpan={4} className="py-4 text-center text-gray-500">No jobs found</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
