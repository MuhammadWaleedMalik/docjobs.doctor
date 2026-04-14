const categories = [
  {
    title: 'Search Practice Jobs',
    image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Search CRNA Jobs',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Search PA Jobs',
    image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Search NP Jobs',
    image: 'https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    title: 'Search Locum Tenens Jobs',
    image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function JobCategories() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category, index) => (
          <a
            key={index}
            href="#"
            className="group block"
          >
            <div className="relative aspect-square rounded-lg overflow-hidden mb-3 shadow-md">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <h3 className="text-center text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {category.title}
            </h3>
          </a>
        ))}
      </div>
    </div>
  );
}
