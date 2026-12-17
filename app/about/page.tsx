import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Target, Users, Globe, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar />
      <Header />
      
      <main className="flex-grow pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-[#012E4A] mb-4">About DocJobs</h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
               The premier network dedicated entirely to matching elite healthcare professionals with top-tier medical facilities nationwide.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100 mb-20">
             <div className="grid grid-cols-1 md:grid-cols-2">
                 <div className="p-12 md:p-16 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-[#015C92] mb-6">Our Mission</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                       At DocJobs, we believe that the foundation of exceptional patient care begins with correctly matching medical talent to the right clinical environment. We stream-line the complex hiring process in the healthcare sector, allowing physicians, advanced practice providers, and healthcare employers to connect seamlessly.
                    </p>
                    <ul className="space-y-4">
                       <li className="flex items-center gap-3 text-gray-700 font-medium">
                          <Target className="text-[#AACE4C] w-6 h-6" /> Precision Algorithm Matching
                       </li>
                       <li className="flex items-center gap-3 text-gray-700 font-medium">
                          <ShieldCheck className="text-[#AACE4C] w-6 h-6" /> Board-Certified Verifications
                       </li>
                       <li className="flex items-center gap-3 text-gray-700 font-medium">
                          <Users className="text-[#AACE4C] w-6 h-6" /> 500k+ Active Network Participants
                       </li>
                    </ul>
                 </div>
                 <div className="bg-gradient-to-br from-[#015C92] to-[#012E4A] p-12 md:p-16 text-white flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-6 text-white">Why We Stand Out</h2>
                    <div className="space-y-6">
                       <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
                          <h3 className="text-xl font-bold text-[#AACE4C] mb-2 pl-2 border-l-4 border-[#AACE4C]">Zero Middlemen</h3>
                          <p className="text-gray-200 text-sm leading-relaxed">We provide direct communication channels between providers and hospital recruiters. No agency barriers.</p>
                       </div>
                       <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
                          <h3 className="text-xl font-bold text-[#AACE4C] mb-2 pl-2 border-l-4 border-[#AACE4C]">Absolute Privacy</h3>
                          <p className="text-gray-200 text-sm leading-relaxed">Your data is masked and encrypted. Employers only see what you explicitly choose to share during application.</p>
                       </div>
                       <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
                          <h3 className="text-xl font-bold text-[#AACE4C] mb-2 pl-2 border-l-4 border-[#AACE4C]">Global Sourcing</h3>
                          <p className="text-gray-200 text-sm leading-relaxed">Whether you are looking for local locum tenens or permanent full-time international placements, our database scales with you.</p>
                       </div>
                    </div>
                 </div>
             </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
