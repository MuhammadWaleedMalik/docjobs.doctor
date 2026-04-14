'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, Briefcase, FileText } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('all');
  const [occupation, setOccupation] = useState('all');
  const [jobType, setJobType] = useState('all');

  const handleSearch = () => {
     router.push(`/jobs/search?keyword=${encodeURIComponent(keyword)}&location=${location}&occupation=${occupation}&positionType=${jobType}`);
  };

  return (
    <div
      className="relative bg-cover bg-center py-24 px-4"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(https://images.pexels.com/photos/4167541/pexels-photo-4167541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find the physician or advanced practice job that is right for you.
          </h1>

          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job Title, Keywords, or Specialties" 
                className="w-full pl-4 pr-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="ny">New York</SelectItem>
                    <SelectItem value="ca">California</SelectItem>
                    <SelectItem value="tx">Texas</SelectItem>
                    <SelectItem value="fl">Florida</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Select value={occupation} onValueChange={setOccupation}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Exact Occupation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Occupations</SelectItem>
                    <SelectItem value="Physician">Physician</SelectItem>
                    <SelectItem value="Certified Anesthesiologist Assistant">Certified Anesth. Assistant</SelectItem>
                    <SelectItem value="CRNA">CRNA</SelectItem>
                    <SelectItem value="Nurse Practitioner">Nurse Practitioner</SelectItem>
                    <SelectItem value="Midwife">Midwife</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Select value={jobType} onValueChange={setJobType}>
                  <SelectTrigger className="pl-10">
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="full-time">Full-Time</SelectItem>
                    <SelectItem value="part-time">Part-Time</SelectItem>
                    <SelectItem value="locum">Locum Tenens</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={handleSearch} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              SEARCH
            </Button>

            <div className="flex flex-wrap gap-4 text-sm text-blue-600">
              <a href="#" className="hover:underline">Search by Specialty</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Search by Location</a>
              <span className="text-gray-400">|</span>
              <a href="#" className="hover:underline">Advanced Job Search</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
