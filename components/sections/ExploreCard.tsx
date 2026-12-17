import { Button } from '@/components/ui/button';
import { ArrowRight, Activity } from 'lucide-react';

export default function ExploreCard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-blue-100 rounded-lg p-8 flex items-start gap-6">
        <div className="bg-blue-600 rounded-lg p-4 flex-shrink-0">
          <Activity className="w-12 h-12 text-white" />
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
            EXPLORE. APPLY. THRIVE.
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            The #1 Site for Doctor Jobs and Advanced Practice Opportunities
          </h2>
          <p className="text-gray-700 mb-4">
            DocJobs is the premier recruitment marketplace for physicians and advanced practice
            providers to help you advance your healthcare career.
          </p>
        </div>

        <Button variant="outline" className="flex-shrink-0 gap-2 bg-white hover:bg-gray-50">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
