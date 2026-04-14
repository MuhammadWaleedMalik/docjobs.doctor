import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Hero from '@/components/sections/Hero';
import ExploreCard from '@/components/sections/ExploreCard';
import Stats from '@/components/sections/Stats';
import JobCategories from '@/components/sections/JobCategories';
import Perks from '@/components/sections/Perks';
import EmployerCTA from '@/components/sections/EmployerCTA';
import Testimonials from '@/components/sections/Testimonials';
import FeaturedCompanies from '@/components/sections/FeaturedCompanies';
import Organizations from '@/components/sections/Organizations';
import Footer from '@/components/layout/Footer';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';
import Link from 'next/link';

export default async function Home() {
  await dbConnect();
  
  // Fetch top 5 recent approved jobs
  const recentJobs = await Job.find({ status: 'approved' })
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <Hero />
      
      {/* Top 5 Recent Jobs Banner */}
      {recentJobs.length > 0 && (
        <section className="bg-gray-50 border-b border-gray-200 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="bg-[#AACE4C] w-2 h-6 mr-3 rounded-full"></span>
              Latest Approved Jobs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {recentJobs.map((job: any) => (
                <Link key={job._id.toString()} href={`/jobs/${job._id}`} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col h-full">
                  <h3 className="font-semibold text-blue-600 line-clamp-2 mb-1">{job.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{job.location?.city}, {job.location?.state}</p>
                  <div className="mt-auto">
                    <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded">
                      {job.occupation}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ExploreCard />
      <Stats />
      <JobCategories />
      <Perks />
      <EmployerCTA />
      <Testimonials />
      <FeaturedCompanies />
      <Organizations />
      <Footer />
    </div>
  );
}
