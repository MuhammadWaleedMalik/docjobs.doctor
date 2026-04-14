'use client';

import { ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const companies = [
  {
    name: 'SSM Health',
    logo: 'SSM',
  },
  {
    name: 'University of Missouri School of Medicine',
    logo: 'UoM',
  },
  {
    name: 'SSM Health',
    logo: 'SSM',
  },
  {
    name: 'Excelsia Health Care',
    logo: 'EXC',
  },
  {
    name: 'Catalyst',
    logo: 'CAT',
  },
];

export default function FeaturedCompanies() {
  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Featured Companies
        </h2>

        <div className="relative">
          <div className="flex items-center justify-center gap-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-gray-300 hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-8 overflow-hidden">
              {companies.map((company, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-32 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center hover:border-blue-600 transition-colors cursor-pointer group"
                >
                  <div className="text-center">
                    <Building2 className="w-12 h-12 text-gray-400 group-hover:text-blue-600 transition-colors mx-auto mb-2" />
                    <p className="text-xs text-gray-600 font-medium">{company.name}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-gray-300 hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
