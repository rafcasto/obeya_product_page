import Link from 'next/link';
import { trackCTAClick } from '@/utils/analytics';

export default function Navigation() {
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link 
              href="/" 
              className="flex-shrink-0 flex items-center"
              onClick={() => trackCTAClick('Logo', 'secondary', 'navigation', 0)}
            >
              <span className="text-xl font-bold text-gray-900">Obeya</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="#recognize" 
              className="text-gray-600 hover:text-gray-900"
              onClick={() => trackCTAClick('Recognize', 'secondary', 'navigation', 0)}
            >
              Why Obeya?
            </Link>
            <Link 
              href="#how-we-deliver" 
              className="text-gray-600 hover:text-gray-900"
              onClick={() => trackCTAClick('How We Deliver', 'secondary', 'navigation', 0)}
            >
              How It Works
            </Link>
            <Link 
              href="#social-proof" 
              className="text-gray-600 hover:text-gray-900"
              onClick={() => trackCTAClick('Social Proof', 'secondary', 'navigation', 0)}
            >
              Success Stories
            </Link>
            <button
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              onClick={() => trackCTAClick('Book Demo', 'primary', 'navigation', 0)}
            >
              Book Demo
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
