import { Button } from '@/components/ui/button';

export default function TopBar() {
  return (
    <div className="bg-cyan-200 py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
        <div className="text-gray-700">
          Get started with Insight Into the American Job Market For Healthcare Workers
        </div>
        <Button
          variant="outline"
          size="sm"
          className="bg-white hover:bg-gray-50 text-gray-900 border-gray-300 text-xs h-7"
        >
          Request our Full Media Kit
        </Button>
      </div>
    </div>
  );
}
