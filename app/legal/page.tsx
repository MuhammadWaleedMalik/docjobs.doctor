import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Shield, FileWarning, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function ResourcePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar />
      <Header />
      
      <main className="flex-grow pt-16 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-[#012E4A] mb-4">Legal & Resources</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
               Please review our terms of service, privacy policies, and comprehensive FAQ frameworks.
            </p>
          </div>

          <div className="space-y-8">
             
             {/* Privacy Policy Block */}
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-4">
                   <Shield className="w-8 h-8 text-[#AACE4C]" />
                   <h2 className="text-2xl font-bold text-gray-900">Privacy Policy (Mock)</h2>
                </div>
                <div className="prose max-w-none text-gray-600 space-y-4">
                   <p>Your privacy is critically important to us. This mock privacy policy outlines exactly how we handle your core metadata.</p>
                   <ul className="list-disc pl-5 space-y-2 font-medium">
                      <li>We encrypt all user passwords using Bcrypt hashing frameworks in backend architectures.</li>
                      <li>Contact details like Phones and Emails are ONLY shared when explicitly submitting Applications to verified employers.</li>
                      <li>We utilize standard browser cookies strictly to maintain protected login sessions.</li>
                      <li>Under zero circumstances do we sell aggregated candidate data to external third-party scraping entities.</li>
                   </ul>
                </div>
             </div>

             {/* Terms of Use Block */}
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-4">
                   <FileWarning className="w-8 h-8 text-blue-500" />
                   <h2 className="text-2xl font-bold text-gray-900">Terms of Use (Mock)</h2>
                </div>
                <div className="prose max-w-none text-gray-600 space-y-4">
                   <p>By registering on the DocJobs platform either as a Job Seeker or an Employer, you agree to abide by safe-recruiting protocols.</p>
                   <ul className="list-disc pl-5 space-y-2 font-medium">
                      <li>Employers must possess active hiring licenses and true intents when posting roles.</li>
                      <li>Spamming applicants or running fraudulent clinical networks will result in permanent Admin banning.</li>
                      <li>Job Seekers must verify their credentials. Misrepresenting medical capabilities is explicitly strictly forbidden.</li>
                   </ul>
                </div>
             </div>

             {/* FAQ Block */}
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10">
                <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-4">
                   <HelpCircle className="w-8 h-8 text-indigo-500" />
                   <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                </div>
                
                <div className="space-y-6">
                   <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <h3 className="font-bold text-lg text-[#015C92] mb-2">Q: How do Employers review applicants?</h3>
                      <p className="text-gray-600">A: When a job is posted in Employer Dashboards, all incoming applications load dynamically under the "Applications" tab with complete Seeker profile metadata.</p>
                   </div>
                   <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <h3 className="font-bold text-lg text-[#015C92] mb-2">Q: How much does it cost to apply for jobs?</h3>
                      <p className="text-gray-600">A: Using the platform as a Job Seeker is 100% free indefinitely. Employers bear the cost of system maintenance and recruitment licensing.</p>
                   </div>
                   <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <h3 className="font-bold text-lg text-[#015C92] mb-2">Q: How do I delete my profile?</h3>
                      <p className="text-gray-600">A: Currently, account deletions are manually parsed. Please visit the <Link href="/contact" className="text-blue-500 underline">Contact Us</Link> page to request data purging.</p>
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
