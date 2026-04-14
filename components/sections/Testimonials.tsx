const testimonials = [
  {
    quote:
      'DocCafe has been a trusted resource for our physician recruiting for over 8 years. We count on DocCafe to deliver the best candidate pool of physicians and advanced practice providers.',
    author: 'Tenet Healthcare',
  },
  {
    quote:
      'As a new business, you couldn\'t have been more helpful in getting us connected to our field recruitment source for physicians alike.',
    author: 'Cardinal Consulting Group, LLC',
  },
  {
    quote:
      'DocCafe has been a trusted part of our physician recruitment strategy. The extensive candidate database and easy-to-use platform makes it easy to find the right candidates.',
    author: 'Ridgecrest Regional Health',
  },
];

export default function Testimonials() {
  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-blue-600 opacity-20"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                {testimonial.quote}
              </p>
              <p className="text-blue-600 font-semibold text-sm">
                {testimonial.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
