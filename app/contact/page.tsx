'use client';

import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar />
      <Header />
      
      <main className="flex-grow pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-[#012E4A] mb-4">Contact Us</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
               Have questions about your account, premium postings, or enterprise recruiting? Our specialized support team is here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 items-center flex flex-col text-center hover:shadow-md transition">
                  <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                     <Phone className="text-[#015C92] w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Call Us</h3>
                  <p className="text-gray-500 text-sm mb-3">Mon-Fri from 8am to 6pm EST</p>
                  <p className="font-bold text-[#015C92] text-xl">12345678</p>
               </div>
               
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 items-center flex flex-col text-center hover:shadow-md transition">
                  <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mb-4">
                     <Mail className="text-[#AACE4C] w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Email Support</h3>
                  <p className="text-gray-500 text-sm mb-3">We aim to reply within 24 hours</p>
                  <p className="font-bold text-[#015C92] text-lg">contact@docjobs.invalid</p>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 items-center flex flex-col text-center hover:shadow-md transition">
                  <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                     <MapPin className="text-[#012E4A] w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Headquarters</h3>
                  <p className="text-gray-500 text-sm mb-3">Visit our central office</p>
                  <p className="font-bold text-gray-800">123 Medical Plaza, Ste 400<br/>New York, NY 10001</p>
               </div>
            </div>

            {/* Email Form */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 md:p-12">
               <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <Send className="text-[#AACE4C] w-6 h-6" /> Send a Direct Message
               </h2>
               
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">First Name</label>
                        <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-[#015C92] focus:bg-white outline-none transition" placeholder="Dr. John" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Last Name</label>
                        <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-[#015C92] focus:bg-white outline-none transition" placeholder="Smith" />
                     </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="text-sm font-semibold text-gray-700">Email Address</label>
                     <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-[#015C92] focus:bg-white outline-none transition" placeholder="john.smith@hospital.org" />
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-semibold text-gray-700">Subject</label>
                     <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-[#015C92] focus:bg-white outline-none transition cursor-pointer">
                        <option>Account Assistance</option>
                        <option>Billing & Enterprise Plans</option>
                        <option>Technical Bug Report</option>
                        <option>Partnership Inquiry</option>
                     </select>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-semibold text-gray-700">Message</label>
                     <textarea rows={6} className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-[#015C92] focus:bg-white outline-none transition" placeholder="How can we help you today?"></textarea>
                  </div>

                  <button className="w-full py-4 bg-gradient-to-r from-[#015C92] to-[#012E4A] hover:shadow-lg text-white font-bold rounded-xl transition-all transform hover:-translate-y-0.5">
                     Submit Inquiry
                  </button>
               </form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
