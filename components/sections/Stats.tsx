const stats = [
  {
    value: '378K+',
    label: 'Staff positions',
    subLabel: 'job seekers',
  },
  {
    value: '25K+',
    label: 'Applications submitted',
    subLabel: 'each month',
  },
  {
    value: '36K+',
    label: 'Active job seekers',
    subLabel: 'per month',
  },
  {
    value: '4K+',
    label: 'New registering',
    subLabel: 'monthly',
  },
];

export default function Stats() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              {stat.value}
            </div>
            <div className="text-gray-700 font-medium">
              {stat.label}
            </div>
            <div className="text-sm text-gray-500">
              {stat.subLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
