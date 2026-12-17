import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';
import Link from 'next/link';
import { SearchX, MapPin, Briefcase, Clock, ChevronRight, Filter, Star, Calendar } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';

export default async function PhysicianJobsPage({
  searchParams: incomingSearchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const searchParams = await incomingSearchParams;
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  await dbConnect();

  // Complex Filter Builder
  const query: any = { status: 'approved' };
  
  if (searchParams.occupation && searchParams.occupation !== 'All') {
    query.occupation = new RegExp(`^${searchParams.occupation}$`, 'i');
  } else if (!searchParams.occupation) {
    query.occupation = new RegExp(`^Physician$`, 'i');
  }
  
  if (searchParams.specialty) query.specialty = new RegExp(searchParams.specialty, 'i');
  if (searchParams.positionType) query.positionType = searchParams.positionType;
  if (searchParams.degree) query.degree = new RegExp(searchParams.degree, 'i');
  if (searchParams.workEnvironment) query.workEnvironment = new RegExp(searchParams.workEnvironment, 'i');
  if (searchParams.experience && Number(searchParams.experience) > 0) {
    query.experienceYears = { $gte: Number(searchParams.experience) };
  }
  if (searchParams.location) query['location.state'] = new RegExp(searchParams.location, 'i');

  let jobs = await Job.find(query).sort({ createdAt: -1 }).lean();
  
  // Also if searchParams.keywords is present, do a simple text match against title/description
  if (searchParams.keywords) {
    const keywordRegex = new RegExp(searchParams.keywords, 'i');
    jobs = jobs.filter((job: any) => keywordRegex.test(job.title) || keywordRegex.test(job.description) || keywordRegex.test(job.specialty));
  }

  const occupationsList = [
    'Certified Anesthesiologist Assistant',
    'CRNA',
    'Midwife',
    'Nurse Practitioner',
    'Physician'
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Header */}
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#202020]">Physician Jobs</h1>
        </div>

        {/* Top Horizontal Search Bar */}
        <div className="bg-white rounded-full shadow-sm border border-gray-200 py-3 px-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-gray-200 px-4">
              <label className="text-xs text-gray-700 font-semibold block mb-0.5">Keywords</label>
              <input defaultValue={searchParams.keywords || ''} type="text" placeholder="Keywords" className="w-full text-sm outline-none bg-transparent placeholder-gray-400" />
           </div>
           <div className="flex-1 w-full border-b md:border-b-0 md:border-r border-gray-200 px-4">
              <label className="text-xs text-gray-700 font-semibold block mb-0.5">Occupation</label>
              <select defaultValue={searchParams.occupation || 'Physician'} name="occupation" className="w-full text-sm outline-none bg-transparent text-gray-700 cursor-pointer">
                 <option value="All">All Occupations</option>
                 <option value="Physician">Physician</option>
                 <option value="Nurse Practitioner">Nurse Practitioner</option>
                 <option value="CRNA">CRNA</option>
                 <option value="Certified Anesthesiologist Assistant">Anesthesiologist Assistant</option>
                 <option value="Midwife">Midwife</option>
              </select>
           </div>
           <div className="flex-1 w-full px-4">
              <label className="text-xs text-gray-700 font-semibold block mb-0.5">Location</label>
              <input type="text" placeholder="City, State or Country" className="w-full text-sm outline-none bg-transparent placeholder-gray-400" />
           </div>
           <div className="px-4 w-full md:w-auto">
              <button className="w-full md:w-auto px-8 py-2.5 bg-[#4B93E6] text-white rounded-full font-bold text-sm tracking-wide hover:bg-blue-600 transition">
                SEARCH
              </button>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10">
          
          {/* Left Vertical Filtering Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <form method="GET" action="/jobs/physician" className="space-y-6">
              
              {/* Keywords */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Keywords</label>
                <input defaultValue={searchParams.keywords || ''} type="text" name="keywords" placeholder="e.g. Pediatric Urgent Care" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] placeholder-gray-400" />
              </div>

              {/* Occupation Checkboxes */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-gray-800">Occupation</label>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                     <input 
                       type="radio" 
                       name="occupation" 
                       value="All" 
                       defaultChecked={searchParams.occupation === 'All'}
                       id={`occ-All`}
                       className="mt-0.5 w-3.5 h-3.5 text-[#4B93E6] focus:ring-[#4B93E6] border-gray-300"
                     />
                     <label htmlFor={`occ-All`} className="text-xs font-bold text-[#015C92] cursor-pointer hover:text-gray-900 leading-tight">
                       All Occupations
                     </label>
                  </div>
                  {occupationsList.map((occ) => (
                    <div key={occ} className="flex items-start gap-2">
                       <input 
                         type="radio" 
                         name="occupation" 
                         value={occ} 
                         defaultChecked={(searchParams.occupation || 'Physician') === occ}
                         id={`occ-${occ}`}
                         className="mt-0.5 w-3.5 h-3.5 text-[#4B93E6] focus:ring-[#4B93E6] border-gray-300"
                       />
                       <label htmlFor={`occ-${occ}`} className="text-xs text-gray-600 cursor-pointer hover:text-gray-900 leading-tight">
                         {occ}
                       </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialty */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Specialty</label>
                <select defaultValue={searchParams.specialty || ''} name="specialty" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] bg-white text-gray-600">
                  <option value="">Select Specialty</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                </select>
              </div>
              
              {/* Position Type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Position Type</label>
                <select defaultValue={searchParams.positionType || ''} name="positionType" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] bg-white text-gray-600">
                  <option value="">Select Position Type</option>
                  <option value="full-time">Full-Time</option>
                  <option value="part-time">Part-Time</option>
                  <option value="locum">Locum / Travel</option>
                </select>
              </div>

              {/* Degree */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Degree</label>
                <select defaultValue={searchParams.degree || ''} name="degree" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] bg-white text-gray-600">
                  <option value="">Select Degree</option>
                  <option value="MD">MD</option>
                  <option value="DO">DO</option>
                </select>
              </div>

              {/* Work Environment */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Work Environment</label>
                <select defaultValue={searchParams.workEnvironment || ''} name="workEnvironment" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] bg-white text-gray-600">
                  <option value="">Select Work Environment</option>
                  <option value="Hospital">Hospital</option>
                  <option value="Clinic">Clinic</option>
                </select>
              </div>

              {/* Location */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Location</label>
                <input defaultValue={searchParams.location || ''} type="text" name="location" placeholder="Location" className="w-full text-sm border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:border-[#4B93E6] placeholder-gray-400" />
              </div>

              {/* Experience */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800">Experience (years)</label>
                <input defaultValue={searchParams.experience || '0'} type="range" name="experience" min="0" max="20" className="w-full accent-[#4B93E6]" />
                <div className="text-xs text-gray-500">{searchParams.experience || 0} years +</div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button type="submit" className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm rounded-lg transition">
                  Apply Filters
                </button>
              </div>

            </form>
          </div>

          {/* Right Main Content */}
          <div className="flex-1 w-full space-y-6">
            
            {/* Context Info & Controls */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                   <p className="text-xs text-gray-600">
                     Search "{jobs.length} {searchParams.occupation || 'Physician'} Jobs" on DocJobs
                   </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold text-[#4B93E6]">
                   <button className="hover:underline">SAVE AS</button>
                   <Link href="/jobs/physician" className="text-gray-500 hover:text-gray-800">CLEAR</Link>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fbbc04] text-white text-xs font-bold shadow-sm">
                   {searchParams.occupation || 'Physician'} <SearchX className="w-3 h-3 cursor-pointer hover:opacity-80" />
                 </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between text-xs text-gray-600 font-medium pb-4 border-b border-gray-200">
                <div>Displaying 1 - {jobs.length} jobs out of {jobs.length}</div>
                <div className="flex items-center gap-6 mt-2 md:mt-0">
                   <div>Order by: <span className="font-bold text-gray-900">Posted Date <ChevronRight className="inline w-3 h-3 rotate-90" /></span></div>
                   <div>Results per page: <span className="font-bold text-gray-900">30 <ChevronRight className="inline w-3 h-3 rotate-90" /></span></div>
                </div>
              </div>

              <div className="mt-4">
                 <button className="px-5 py-2.5 bg-gray-500 text-white text-xs font-bold rounded-full opacity-50 cursor-not-allowed">
                   APPLY TO SELECTED JOBS
                 </button>
              </div>
            </div>

            {/* Job Listings */}
            {jobs.length === 0 ? (
               <div className="text-center py-20 bg-white border border-gray-100 rounded-xl shadow-sm">
                 <h2 className="text-xl font-bold text-gray-900 mb-2">No matching jobs</h2>
                 <p className="text-gray-500 text-sm">We couldn't find any jobs perfectly matching those exact filters.</p>
               </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job: any) => (
                  <div key={job._id.toString()} className="bg-white rounded-xl shadow-[0_2px_8px_rgb(0,0,0,0.04)] border border-gray-100 p-6 flex items-start gap-4 hover:border-blue-200 transition">
                    
                    {/* Checkbox placeholder */}
                    <div className="pt-1">
                      <input type="checkbox" className="w-4 h-4 border-gray-300 rounded text-[#4B93E6] focus:ring-[#4B93E6]" />
                    </div>

                    <div className="flex-1">
                       <div className="flex items-start justify-between">
                         <div>
                            <h3 className="text-sm font-bold text-[#1a5f8a] hover:underline cursor-pointer pr-4 leading-relaxed">
                              {job.title} in {job.location?.city || 'Any City'}, {job.location?.state || 'Any State'} 
                              {(job.salaryMin && job.salaryMax) ? ` - Make $${job.salaryMin}/hr - $${job.salaryMax}/hr` : ''}
                            </h3>
                            <p className="text-xs text-gray-800 font-medium mt-1">{job.employerName || 'DocJobs Partner'}</p>
                         </div>
                         <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-[#4B93E6]">
                           <Star className="w-3 h-3 fill-current" /> Featured Job
                         </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 mt-5">
                          <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                            <Briefcase className="w-3.5 h-3.5 text-[#4B93E6]" />
                            {job.occupation}, {job.specialty || 'General'}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-[#4B93E6]" />
                            {job.location?.city || 'City'}, {job.location?.state || 'State'}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                            <Clock className="w-3.5 h-3.5 text-[#4B93E6]" />
                            {job.positionType || 'Locums/Travel'}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                            <Calendar className="w-3.5 h-3.5 text-[#4B93E6]" />
                            {new Date(job.createdAt).toLocaleDateString()}
                          </div>
                       </div>

                       <div className="mt-6 flex items-center gap-4">
                         <Link href={`/jobs/${job._id}`} className="px-5 py-1.5 bg-[#4B93E6] text-white text-[11px] font-bold rounded-full hover:bg-blue-500 transition shadow-sm">
                           VIEW JOB
                         </Link>
                         <button className="text-[11px] font-bold text-gray-500 hover:text-[#4B93E6] transition uppercase">
                           SAVE JOB
                         </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
