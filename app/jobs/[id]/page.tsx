'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { MapPin, Briefcase, Clock, ChevronLeft, Bookmark, CheckCircle2, BookmarkCheck, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const userRole = (session?.user as any)?.role;

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicationData, setApplicationData] = useState({ 
    coverLetter: '', 
    resumeUrl: '',
    availability: 'Negotiable' 
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jobRes = await fetch(`/api/jobs/details?id=${id}`);
        const jobData = await jobRes.json();
        if (jobData.job) {
          setJob(jobData.job);
        } else {
          toast.error('Job not found');
          router.push('/');
        }

        if (session) {
           const savedRes = await fetch('/api/seeker/saved');
           const savedData = await savedRes.json();
           const hasSaved = savedData.savedJobs?.some((j: any) => j._id === id);
           setIsSaved(hasSaved);
        }
      } catch (e) {
        toast.error('Error loading job details');
      } finally {
        setLoading(false);
      }
    };
    if (id) {
       fetchData();
    }
  }, [id, userRole, router]);

  const handleApply = async () => {
    if (!session) return router.push('/auth/login');
    if (userRole !== 'job_seeker') return toast.error('Only job seekers can apply.');
    
    setIsApplying(true);
    try {
      const res = await fetch(`/api/jobs/${id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(applicationData)
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setShowApplyForm(false);
      } else {
        toast.error(data.message);
      }
    } catch (e) {
      toast.error('Application failed');
    } finally {
      setIsApplying(false);
    }
  };

  const handleSave = async () => {
    if (!session) return router.push('/auth/login');
    if (userRole !== 'job_seeker') return toast.error('Only job seekers can save jobs.');
    
    setIsSaving(true);
    try {
      const res = await fetch(`/api/jobs/${id}/save`, {
        method: 'POST',
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setIsSaved(data.isSaved);
      } else {
        toast.error(data.message);
      }
    } catch (e) {
      toast.error('Action failed');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#015C92]" /></div>;
  }

  if (!job) return null;

  return (
    <div className="bg-gray-50/50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center text-gray-500 hover:text-[#015C92] mb-6 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>

        <div className="bg-white shadow-sm border border-gray-100 rounded-3xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-gray-100 pb-8">
            <div>
               <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wider mb-3">
                 {job.occupation}
               </span>
               <h1 className="text-3xl md:text-4xl font-extrabold text-[#012E4A] mb-2">{job.title}</h1>
               <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 font-medium">
                 <div className="flex items-center gap-1.5">
                   <MapPin className="w-4 h-4 text-gray-400" />
                   {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'}
                 </div>
                 <div className="flex items-center gap-1.5">
                   <Briefcase className="w-4 h-4 text-gray-400" />
                   {job.specialty || 'General'}
                 </div>
                 <div className="flex items-center gap-1.5">
                   <Clock className="w-4 h-4 text-gray-400" />
                   {job.positionType || 'Full-Time'}
                 </div>
               </div>
            </div>
            
            <div className="flex flex-col gap-3 w-full md:w-auto">
              {!showApplyForm && userRole === 'job_seeker' ? (
                <button 
                  onClick={() => setShowApplyForm(true)}
                  disabled={isApplying}
                  className="w-full md:w-48 py-3 px-6 bg-gradient-to-r from-[#4B93E6] to-[#015C92] hover:shadow-lg text-white font-bold rounded-xl transition-all disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center transform hover:scale-105 active:scale-95"
                >
                  <CheckCircle2 className="w-5 h-5 mr-2" /> Apply Now
                </button>
              ) : null}
              
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className={`w-full md:w-48 py-3 px-6 font-bold rounded-xl transition-all disabled:opacity-75 flex items-center justify-center border-2 
                  ${isSaved 
                    ? 'border-[#015C92] text-[#015C92] bg-blue-50 hover:bg-blue-100' 
                    : 'border-gray-200 text-gray-600 bg-white hover:bg-gray-50 hover:border-gray-300'
                  }`}
              >
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : isSaved ? (
                  <><BookmarkCheck className="w-5 h-5 mr-2" /> Saved</>
                ) : (
                  <><Bookmark className="w-5 h-5 mr-2" /> Save for Later</>
                )}
              </button>
            </div>
          </div>
          
          {showApplyForm && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8 mt-4 animate-in fade-in slide-in-from-top-4">
              <h3 className="font-bold text-lg text-blue-900 mb-4">Complete Application</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter (Optional)</label>
                  <textarea 
                    rows={4} 
                    className="w-full rounded-lg border-gray-300 p-3 focus:ring-[#4B93E6] focus:border-[#4B93E6] outline-none border"
                    placeholder="Tell the employer why you are a great fit..."
                    value={applicationData.coverLetter}
                    onChange={(e) => setApplicationData({...applicationData, coverLetter: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio / Resume URL (Optional)</label>
                  <input 
                    type="url" 
                    className="w-full rounded-lg border-gray-300 p-3 focus:ring-[#4B93E6] focus:border-[#4B93E6] outline-none border mb-4"
                    placeholder="https://linkedin.com/in/..."
                    value={applicationData.resumeUrl}
                    onChange={(e) => setApplicationData({...applicationData, resumeUrl: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Availability / Position Preference *</label>
                  <select 
                    className="w-full rounded-lg border-gray-300 p-3 focus:ring-[#4B93E6] focus:border-[#4B93E6] outline-none border cursor-pointer bg-white"
                    value={applicationData.availability}
                    onChange={(e) => setApplicationData({...applicationData, availability: e.target.value})}
                  >
                     <option value="Negotiable">Negotiable</option>
                     <option value="Full-Time">Strictly Full-Time</option>
                     <option value="Part-Time">Strictly Part-Time</option>
                     <option value="Locum Tenens">Locum Tenens (Contract)</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleApply} disabled={isApplying} className="px-6 py-2.5 bg-[#4B93E6] hover:bg-[#015C92] text-white font-bold rounded-lg flex items-center justify-center w-full md:w-auto">
                    {isApplying ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                    Submit Application
                  </button>
                  <button onClick={() => setShowApplyForm(false)} className="px-6 py-2.5 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 w-full md:w-auto">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Job Description</h3>
            <p className="whitespace-pre-wrap">{job.description}</p>
          </div>
          
          <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Required Exp.</p>
              <p className="font-semibold text-gray-900 mt-1">{job.experienceYears ? `${job.experienceYears}+ Years` : 'Not Specified'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Work Environment</p>
              <p className="font-semibold text-gray-900 mt-1">{job.workEnvironment || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Degree</p>
              <p className="font-semibold text-gray-900 mt-1">{job.degree || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Visa Sponsorship</p>
              <p className="font-semibold text-gray-900 mt-1">{job.visaSponsorship ? 'Supported' : 'Not Supported'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
