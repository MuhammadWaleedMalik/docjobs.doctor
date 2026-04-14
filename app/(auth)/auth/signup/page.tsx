'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'job_seeker',
    age: '',
    company: '',
    profession: 'Physician',
    experience: '',
    description: '',
    city: '',
    state: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
       ...formData,
       age: formData.age ? Number(formData.age) : undefined,
       experience: formData.experience ? Number(formData.experience) : undefined,
    };

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Account created securely!");
        router.push('/auth/login');
      } else {
        toast.error(data.message || 'Signup failed');
      }
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#012E4A] py-12 px-4 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#AACE4C] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
         <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-[#4B93E6] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
         <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-[#015C92] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 md:p-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Join DocCafe</h1>
          <p className="text-blue-100">Create your comprehensive profile to get started.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Account details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Full Name</label>
              <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="Dr. John Doe" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Email Address</label>
              <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="john@example.com" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Password</label>
              <input required name="password" value={formData.password} onChange={handleChange} type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="••••••••" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Account Type</label>
              <select name="role" value={formData.role} onChange={handleChange} className="w-full bg-[#0d3b59] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#AACE4C]">
                <option value="job_seeker">Job Seeker</option>
                <option value="employer">Employer / Recruiter</option>
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Phone Number</label>
              <input name="phone" value={formData.phone} onChange={handleChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="(555) 123-4567" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white uppercase tracking-wider">Age (Optional)</label>
              <input name="age" value={formData.age} onChange={handleChange} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="35" />
            </div>
          </div>

          {/* Conditional Role Segments */}
          <div className="p-6 bg-black/20 rounded-2xl border border-white/5 space-y-6">
            <h3 className="text-white font-bold text-lg border-b border-white/10 pb-2">
               {formData.role === 'employer' ? "Employer Details" : "Professional Profile"}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white uppercase tracking-wider">City</label>
                <input required name="city" value={formData.city} onChange={handleChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="New York" />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-semibold text-white uppercase tracking-wider">State</label>
                <input required name="state" value={formData.state} onChange={handleChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="NY" />
              </div>

              {formData.role === 'employer' ? (
                <div className="space-y-1 md:col-span-2">
                  <label className="text-xs font-semibold text-white uppercase tracking-wider">Company / Facility Name</label>
                  <input required name="company" value={formData.company} onChange={handleChange} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="Health Partners Inc." />
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white uppercase tracking-wider">Profession</label>
                    <select name="profession" value={formData.profession} onChange={handleChange} className="w-full bg-[#0d3b59] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#AACE4C]">
                      <option value="Physician">Physician</option>
                      <option value="CRNA">CRNA</option>
                      <option value="Nurse Practitioner">Nurse Practitioner</option>
                      <option value="Midwife">Midwife</option>
                      <option value="Certified Anesthesiologist Assistant">Anesthesiologist Assistant</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-white uppercase tracking-wider">Years of Experience</label>
                    <input required name="experience" value={formData.experience} onChange={handleChange} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="5" />
                  </div>
                </>
              )}
            </div>
            
            <div className="space-y-1">
               <label className="text-xs font-semibold text-white uppercase tracking-wider">Short Bio / Description</label>
               <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-blue-200/50 focus:outline-none focus:ring-2 focus:ring-[#AACE4C]" placeholder="Briefly describe your background or facility..."></textarea>
            </div>
          </div>

          <button disabled={loading} type="submit" className="w-full py-4 bg-gradient-to-r from-[#AACE4C] to-[#88B038] hover:shadow-[0_0_20px_rgba(170,206,76,0.3)] text-white font-extrabold rounded-xl transition-all flex items-center justify-center transform active:scale-[0.98]">
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'CREATE SECURE ACCOUNT'}
          </button>
        </form>

        <p className="mt-8 text-center text-blue-100 text-sm">
          Already have an account?{' '}
          <Link href="/auth/login" className="font-bold text-[#AACE4C] hover:underline">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
}
