'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export default function PostJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    occupation: 'physician',
    specialty: '',
    positionType: 'full-time',
    degree: '',
    workEnvironment: '',
    locationState: '',
    locationCity: '',
    experienceYears: '',
    visaSponsorship: false,
    employerName: '',
    salaryMin: '',
    salaryMax: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formattedData = {
        title: formData.title,
        description: formData.description,
        occupation: formData.occupation,
        specialty: formData.specialty,
        positionType: formData.positionType,
        degree: formData.degree,
        workEnvironment: formData.workEnvironment,
        location: {
          state: formData.locationState,
          city: formData.locationCity,
        },
        experienceYears: Number(formData.experienceYears) || 0,
        visaSponsorship: formData.visaSponsorship,
        employerName: formData.employerName,
        salaryMin: Number(formData.salaryMin) || undefined,
        salaryMax: Number(formData.salaryMax) || undefined,
      };

      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formattedData)
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Job submitted! It will appear once approved by an Admin.");
        router.push('/dashboard/my-jobs');
      } else {
        toast.error(data.message || 'Failed to submit job.');
      }
    } catch (err) {
      toast.error('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // @ts-ignore
    const finalValue = type === 'checkbox' ? e.target.checked : value;
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-extrabold text-[#012E4A] mb-8">Post a New Job</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Job Title *</label>
            <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. Lead Cardiologist" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Occupation *</label>
            <select name="occupation" value={formData.occupation} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition cursor-pointer">
              <option value="Physician">Physician</option>
              <option value="Certified Anesthesiologist Assistant">Certified Anesthesiologist Assistant</option>
              <option value="CRNA">CRNA</option>
              <option value="Nurse Practitioner">Nurse Practitioner</option>
              <option value="Midwife">Midwife</option>
            </select>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Specialty</label>
            <input type="text" name="specialty" value={formData.specialty} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. Cardiology" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Position Type</label>
            <select name="positionType" value={formData.positionType} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition cursor-pointer">
              <option value="full-time">Full-Time</option>
              <option value="part-time">Part-Time</option>
              <option value="locum">Locum Tenens</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Degree Required</label>
            <select name="degree" value={formData.degree} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition cursor-pointer">
              <option value="">Any Degree</option>
              <option value="MD">MD</option>
              <option value="DO">DO</option>
              <option value="BSN">BSN</option>
              <option value="MSN">MSN</option>
              <option value="DNP">DNP</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Work Environment</label>
            <select name="workEnvironment" value={formData.workEnvironment} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition cursor-pointer">
              <option value="">Any Setting</option>
              <option value="Hospital">Hospital</option>
              <option value="Clinic">Clinic / Outpatient</option>
              <option value="Private Practice">Private Practice</option>
              <option value="Telehealth">Telehealth / Remote</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">City</label>
            <input type="text" name="locationCity" value={formData.locationCity} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. New York Core" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">State</label>
            <input type="text" name="locationState" value={formData.locationState} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. NY" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Experience Years</label>
            <input type="number" name="experienceYears" value={formData.experienceYears} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. 5" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Employer / Company Name</label>
            <input type="text" name="employerName" value={formData.employerName} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="e.g. Health Partners" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Minimum Salary (Hourly)</label>
            <input type="number" name="salaryMin" value={formData.salaryMin} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="$350" />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Maximum Salary (Hourly)</label>
            <input type="number" name="salaryMax" value={formData.salaryMax} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="$400" />
          </div>

          <div className="flex items-center space-x-3 pt-6">
            <input type="checkbox" id="visa" name="visaSponsorship" checked={formData.visaSponsorship} onChange={handleChange} className="w-5 h-5 text-[#015C92] rounded focus:ring-[#015C92]" />
            <label htmlFor="visa" className="text-sm font-medium text-gray-700">Supports Visa Sponsorship</label>
          </div>
        </div>

        <div className="space-y-1 mt-6">
          <label className="text-sm font-medium text-gray-700">Job Description *</label>
          <textarea required name="description" rows={6} value={formData.description} onChange={handleChange} className="w-full border-gray-300 rounded-lg p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-[#AACE4C] outline-none transition" placeholder="Describe the responsibilities and requirements..."></textarea>
        </div>

        <button disabled={loading} type="submit" className="w-full py-4 text-white font-bold rounded-xl bg-gradient-to-r from-[#015C92] to-[#012E4A] hover:shadow-lg transition-all flex justify-center items-center">
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Submit Job for Approval'}
        </button>

      </form>
    </div>
  );
}
