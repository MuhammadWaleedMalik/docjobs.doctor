'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Loader2, UserCircle } from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function SeekerProfilePage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    profession: '',
    experience: '',
    city: '',
    state: '',
    phone: '',
    description: ''
  });

  useEffect(() => {
    // Note: To fetch properly, ideally construct a GET /api/user/profile endpoint
    // For now, since user fields are sent to applications, let's create a profile fetching route.
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/user/profile');
        const data = await res.json();
        if (data.user) {
          setFormData({
            ...data.user,
            age: data.user.age || '',
            experience: data.user.experience || ''
          });
        }
      } catch (e) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...formData,
        age: formData.age ? Number(formData.age) : undefined,
        experience: formData.experience ? Number(formData.experience) : undefined
      };
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) toast.success("Profile updated seamlessly");
      else toast.error(data.message || 'Failed to update');
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-8 max-w-4xl mx-auto border border-gray-100">
      <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-[#015C92]">
          <UserCircle className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Professional Profile</h2>
          <p className="text-gray-500">Update your details. These will be sent to employers when applying.</p>
        </div>
      </div>

      {loading ? <p>Loading profile...</p> : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Full Name</label>
              <input name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Phone</label>
              <input name="phone" value={formData.phone} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Profession</label>
              <select name="profession" value={formData.profession} onChange={handleChange} className="w-full bg-white border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]">
                 <option value="Physician">Physician</option>
                 <option value="CRNA">CRNA</option>
                 <option value="Nurse Practitioner">Nurse Practitioner</option>
                 <option value="Certified Anesthesiologist Assistant">Anesthesiologist Assistant</option>
                 <option value="Midwife">Midwife</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Years of Experience</label>
              <input name="experience" type="number" value={formData.experience} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">City</label>
              <input name="city" value={formData.city} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">State</label>
              <input name="state" value={formData.state} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Age</label>
              <input name="age" type="number" value={formData.age} onChange={handleChange} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]" />
            </div>
          </div>

          <div className="space-y-1">
             <label className="text-sm font-semibold text-gray-700">Professional Bio</label>
             <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#4B93E6]"></textarea>
          </div>

          <button type="submit" disabled={saving} className="w-full md:w-auto px-8 py-3 bg-[#015C92] hover:bg-[#01426A] text-white font-bold rounded-lg transition-colors flex items-center justify-center">
            {saving ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : 'Update Profile'}
          </button>
        </form>
      )}
    </div>
  );
}
