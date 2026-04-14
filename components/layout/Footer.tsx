import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

import Link from 'next/link';

const footerSections = [
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' }, 
      { name: 'Contact Us', href: '/contact' }
    ],
  },
  {
    title: 'Job Seekers',
    links: [
      { name: 'Sign Up', href: '/auth/signup' },
      { name: 'Login', href: '/auth/login' },
    ],
  },
  {
    title: 'For Employers',
    links: [
      { name: 'Post a Job', href: '/dashboard/post-job' },
      { name: 'Sign Up', href: '/auth/signup' }, 
      { name: 'Login', href: '/auth/login' }
    ],
  },
  {
    title: 'Career Resources',
    links: [
      { name: 'Physician FAQs', href: '/legal' },
      { name: 'PA FAQs', href: '/legal' },
      { name: 'CRNA FAQs', href: '/legal' },
      { name: 'NP FAQs', href: '/legal' },
      { name: 'Terms & Privacy', href: '/legal' },
    ],
  },
  {
    title: 'Community',
    links: [],
  },
];

export default function Footer() {
  return (
    <footer className="bg-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-white mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link: any, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {section.title === 'Community' && (
                <div className="flex gap-3 mt-4">
                  <a
                    href="#"
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-indigo-900" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Twitter className="w-4 h-4 text-indigo-900" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-indigo-900" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Youtube className="w-4 h-4 text-indigo-900" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-indigo-800 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-300">
            <div className="flex flex-wrap gap-4">
              <Link href="/legal" className="hover:text-white transition-colors">
                Terms of Use
              </Link>
              <Link href="/legal" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/legal" className="hover:text-white transition-colors">
                Do not sell or share my personal information
              </Link>
              <Link href="/legal" className="hover:text-white transition-colors">
                Cookies Settings
              </Link>
            </div>
            <div>© 2026 DocCafe.com</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
