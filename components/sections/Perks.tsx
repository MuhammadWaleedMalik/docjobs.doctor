import { Search, UserCheck, Lock, Book } from 'lucide-react';

const perks = [
  {
    icon: Search,
    title: 'Job Search',
    description:
      'Access the largest online database of physician and advanced practice jobs. Our intuitive platform allows you to search by specialty, location, and other criteria.',
  },
  {
    icon: UserCheck,
    title: 'Professional Profile',
    description:
      'Attract employers with a complete page that includes your CV, credentials, and professional information.',
  },
  {
    icon: Lock,
    title: 'Confidentiality',
    description:
      'Decide which information you want to share and when you want to share it with employers - search results.',
  },
  {
    icon: Book,
    title: 'Resident Physician Guide',
    description:
      'Educate your network with free e-book to help you understand the resources for making every step of your first job search.',
  },
];

export default function Perks() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-8">Perks</h2>

            {perks.map((perk, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-start gap-3">
                  <perk.icon className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{perk.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {perk.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Healthcare professional"
              className="rounded-lg shadow-xl w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
