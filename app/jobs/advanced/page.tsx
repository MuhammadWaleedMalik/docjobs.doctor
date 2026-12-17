import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';
import Link from 'next/link';
import { SearchX, MapPin, Briefcase, Clock, ChevronRight, Filter } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';

export default async function AdvancedPracticeJobsPage({
  searchParams: incomingSearchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const searchParams = await incomingSearchParams;
  const session = await getServerSession(authOptions);
  const userRole = (session?.user as any)?.role;
  const roleFilter = searchParams.role;
  
  await dbConnect();
  
  const query: any = {
    status: 'approved',
    occupation: { 
      $in: [
        new RegExp('^Certified Anesthesiologist Assistant$', 'i'),
        new RegExp('^CRNA$', 'i'),
        new RegExp('^Midwife$', 'i'),
        new RegExp('^Nurse Practitioner$', 'i')
      ] 
    }
  };

  if (roleFilter && roleFilter !== '') {
    query.occupation = new RegExp(`^${roleFilter}$`, 'i');
  }
  
  if (searchParams.specialty) query.specialty = new RegExp(searchParams.specialty, 'i');
  if (searchParams.positionType) query.positionType = searchParams.positionType;
  if (searchParams.degree) query.degree = new RegExp(searchParams.degree, 'i');
  if (searchParams.workEnvironment) query.workEnvironment = new RegExp(searchParams.workEnvironment, 'i');
  if (searchParams.experience) query.experienceYears = { $gte: Number(searchParams.experience) };
  if (searchParams.visa === 'true') query.visaSponsorship = true;
  if (searchParams.location) query['location.state'] = new RegExp(searchParams.location, 'i');

  const jobs = await Job.find(query).sort({ createdAt: -1 }).lean();

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start gap-8 max-w-7xl mx-auto">
      
      {/* Filtering Sidebar */}
      <div className="w-full lg:w-80 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:sticky lg:top-8 order-2 lg:order-1">
        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
          <Filter className="w-5 h-5 text-[#015C92]" /> Match Criteria
        </h2>
        
        <form method="GET" action="/jobs/advanced" className="space-y-5">
          <div className="space-y-2">
             <label className="text-sm font-semibold text-gray-700">Occupation</label>
             <select defaultValue={roleFilter || ''} name="role" className="w-full text-sm border-gray-200 rounded-lg focus:ring-[#AACE4C] focus:border-[#AACE4C]">
               <option value="">Any Advanced Practice</option>
               <option value="Certified Anesthesiologist Assistant">Certified Anesthesiologist Assistant</option>
               <option value="CRNA">CRNA</option>
               <option value="Nurse Practitioner">Nurse Practitioner</option>
               <option value="Midwife">Midwife</option>
             </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Specialty</label>
            <input defaultValue={searchParams.specialty || ''} type="text" name="specialty" placeholder="e.g. Cardiology" className="w-full text-sm border-gray-200 rounded-lg focus:ring-[#AACE4C] focus:border-[#AACE4C]" />
          </div>
          
          <div className="space-y-2">
             <label className="text-sm font-semibold text-gray-700">Position Type</label>
             <select defaultValue={searchParams.positionType || ''} name="positionType" className="w-full text-sm border-gray-200 rounded-lg focus:ring-[#AACE4C] focus:border-[#AACE4C]">
               <option value="">Any</option>
               <option value="full-time">Full-Time</option>
               <option value="part-time">Part-Time</option>
               <option value="locum">Locum Tenens</option>
             </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Location (State)</label>
            <input defaultValue={searchParams.location || ''} type="text" name="location" placeholder="e.g. NY" className="w-full text-sm border-gray-200 rounded-lg focus:ring-[#AACE4C] focus:border-[#AACE4C]" />
          </div>

          <div className="space-y-2">
             <label className="text-sm font-semibold text-gray-700">Min. Experience (Years)</label>
             <input defaultValue={searchParams.experience || ''} type="number" name="experience" placeholder="e.g. 5" min="0" className="w-full text-sm border-gray-200 rounded-lg focus:ring-[#AACE4C] focus:border-[#AACE4C]" />
          </div>

          <div className="space-y-2 flex items-center pt-2">
             <input defaultChecked={searchParams.visa === 'true'} type="checkbox" id="visa" name="visa" value="true" className="rounded text-[#015C92] focus:ring-[#015C92] mr-2" />
             <label htmlFor="visa" className="text-sm font-medium text-gray-700 bg-transparent translate-y-0 scale-100 peer-focus-static">Visa Sponsorship Needed</label>
          </div>

          <hr className="border-gray-100 my-4" />
          
          <div className="flex gap-2">
            <button type="submit" className="w-full bg-gradient-to-r from-[#AACE4C] to-[#88B038] text-white font-bold py-2 rounded-lg hover:shadow-md transition">
              Apply Filters
            </button>
            <Link href="/jobs/advanced" className="px-4 py-2 bg-gray-100 text-gray-600 font-bold rounded-lg hover:bg-gray-200 text-center text-sm flex items-center justify-center">
              Clear
            </Link>
          </div>
        </form>
      </div>

      <div className="flex-1 w-full">
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold text-[#012E4A] tracking-tight">
              Advanced Practice Jobs {roleFilter ? `- ${(roleFilter as string).toUpperCase()}` : ''}
            </h1>
            <p className="mt-2 text-lg text-gray-500">Explore premium roles tailored for you.</p>
          </div>
          <div className="hidden sm:block">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-[#AACE4C]/10 text-[#6A8B28]">
              {jobs.length} Active Listings
            </span>
          </div>
        </div>
        
        {jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white rounded-3xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="w-24 h-24 bg-[#AACE4C]/10 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <SearchX className="w-12 h-12 text-[#6A8B28]" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No matching jobs</h2>
            <p className="text-gray-500 max-w-md mb-8 text-lg">
              There are currently no listings perfectly matching this category or filters. Please try broadening options!
            </p>
            <div className="flex gap-4">
              <Link href="/jobs/advanced" className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                 Clear Filters
              </Link>
              {userRole === 'employer' && (
                <Link href="/dashboard/post-job" className="px-6 py-3 bg-gradient-to-r from-[#015C92] to-[#012E4A] text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all">
                  Post a Job
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job: any) => (
              <div key={job._id.toString()} className="group bg-white shadow-sm hover:shadow-md rounded-xl p-6 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wider text-center">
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
                  
                  <p className="text-sm text-gray-500 mt-4 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
                  <Link href={`/jobs/${job._id}`} className="inline-flex items-center justify-center px-4 py-2 bg-[#AACE4C] text-white text-sm font-bold rounded-lg hover:shadow-md transition-all">
                    Apply
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
