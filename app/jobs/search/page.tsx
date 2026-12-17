'use client';
import { Suspense as SearchSuspense } from "react";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, MapPin, Briefcase, Clock, ChevronRight, SearchX } from 'lucide-react';

function SearchResults() {
  const searchParams = useSearchParams();
  const keyword = searchParams.get('keyword');
  const location = searchParams.get('location');
  const occupation = searchParams.get('occupation');
  const positionType = searchParams.get('positionType');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchAPI = async () => {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams();
        if (keyword) queryParams.append('keyword', keyword);
        if (location) queryParams.append('location', location);
        if (occupation) queryParams.append('occupation', occupation);
        if (positionType) queryParams.append('positionType', positionType);

        const res = await fetch(`/api/jobs/search?${queryParams.toString()}`);
        const data = await res.json();
        setJobs(data.jobs || []);
      } catch (e) {
        console.error('Failed to parse search API');
      } finally {
        setLoading(false);
      }
    };

    fetchSearchAPI();
  }, [keyword, location, occupation, positionType]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
         <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-[#012E4A]">Search Results</h1>
            <p className="text-gray-500 mt-2">
               Found {jobs.length} jobs matching your exact homepage criteria.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
               {keyword && <span className="bg-purple-50 text-purple-700 px-3 py-1 text-sm font-bold rounded-lg uppercase border border-purple-100">"{keyword}"</span>}
               {location && location !== 'all' && <span className="bg-blue-50 text-[#015C92] px-3 py-1 text-sm font-bold rounded-lg uppercase border border-blue-100">{location}</span>}
               {occupation && occupation !== 'all' && <span className="bg-green-50 text-[#6A8B28] px-3 py-1 text-sm font-bold rounded-lg uppercase border border-green-100">{occupation}</span>}
               {positionType && positionType !== 'all' && <span className="bg-gray-100 text-gray-700 px-3 py-1 text-sm font-bold rounded-lg uppercase border border-gray-200">{positionType}</span>}
               {!keyword && !location && !occupation && !positionType && <span className="bg-gray-100 text-gray-700 px-3 py-1 text-sm font-bold rounded-lg uppercase border border-gray-200">Global Query</span>}
            </div>
         </div>

         {loading ? (
           <div className="flex flex-col items-center justify-center py-24">
              <Loader2 className="w-12 h-12 text-[#AACE4C] animate-spin mb-4" />
              <p className="text-gray-500 font-medium">Scanning live database instances...</p>
           </div>
         ) : jobs.length === 0 ? (
           <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                 <SearchX className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No exact matches</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Try broadening your search parameters or returning to the main job boards.</p>
              <Link href="/jobs/physician" className="px-6 py-3 bg-[#015C92] hover:bg-[#012E4A] text-white font-bold rounded-xl transition shadow-md">
                 Browse All Active Jobs
              </Link>
           </div>
         ) : (
           <div className="space-y-4">
             {jobs.map((job: any) => (
              <div key={job._id} className="group bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-lg uppercase tracking-wider text-center">
                      {job.occupation}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#015C92] group-hover:text-blue-700 transition-colors">{job.title}</h2>
                  
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                      {job.specialty || 'General Practice'}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {job.positionType || 'Full-Time'}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-4 line-clamp-2 leading-relaxed max-w-3xl">
                    {job.description}
                  </p>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
                  <Link href={`/jobs/${job._id}`} className="inline-flex items-center justify-center px-4 py-2 bg-[#AACE4C] hover:bg-[#6A8B28] text-white text-sm font-bold rounded-lg hover:shadow-md transition-all">
                    Review Details
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
           </div>
         )}
    </div>
  );
}

export default function GlobalSearchResults() {
  return <SearchSuspense fallback={null}><SearchResults /></SearchSuspense>;
}
