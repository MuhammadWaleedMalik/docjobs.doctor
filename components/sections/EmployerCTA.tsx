import { Button } from '@/components/ui/button';

export default function EmployerCTA() {
  return (
    <div className="bg-gradient-to-r from-blue-400 to-blue-500 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Looking to hire physicians or advanced practice providers?
        </h2>
        <p className="text-white text-lg mb-8 max-w-3xl mx-auto">
          As the nation's most specialized resource for healthcare practitioners and employers. Contact us
          to learn how you can reach the premier healthcare providers you're looking for.
        </p>
        <Button
          className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-base font-semibold rounded-full"
        >
          LEARN MORE
        </Button>
      </div>
    </div>
  );
}
