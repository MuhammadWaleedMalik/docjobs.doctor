import { Award } from 'lucide-react';

const organizations = [
  { name: 'NUPR', fullName: 'National Union of Professional Representatives' },
  { name: 'NAPCO', fullName: 'National Association of Professional Care Organizations' },
  { name: 'NAPR', fullName: 'National Association of Physician Recruiters' },
  { name: 'ACHE', fullName: 'American College of Healthcare Executives' },
];

export default function Organizations() {
  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-blue-600 mb-8">
          Proud Member of the Following Organizations
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-12">
          {organizations.map((org, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                <Award className="w-10 h-10 text-gray-600 group-hover:text-blue-600 transition-colors" />
              </div>
              <div className="text-xs font-bold text-gray-900">{org.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
