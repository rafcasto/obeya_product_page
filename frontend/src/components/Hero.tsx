import { trackCTAClick, trackFormInteraction } from '@/utils/analytics';
import { useState } from 'react';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [formStartTime, setFormStartTime] = useState<number | null>(null);

  const handleEmailFocus = () => {
    if (!formStartTime) {
      setFormStartTime(Date.now());
      trackFormInteraction('start', 'newsletter', 'hero', 'hero-email-form');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStartTime) {
      trackFormInteraction('submit', 'newsletter', 'hero', 'hero-email-form', formStartTime);
    }
    // Handle form submission
    console.log('Email submitted:', email);
  };

  return (
    <section className="relative bg-white pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Core Headline */}
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-8">
            Make Better Decisions,{' '}
            <span className="text-blue-600">Faster</span>
          </h1>
          
          {/* Subheadline */}
          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            Visual collaboration that cuts decision time by 40% in 6 weeks, without endless meetings.
          </p>

          {/* Primary CTA */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => trackCTAClick('Book Alignment Audit', 'primary', 'hero', 1)}
              className="w-full sm:w-auto bg-blue-600 px-8 py-4 text-lg font-medium text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-full transition-colors duration-200"
            >
              Book a 20-min Alignment Audit
            </button>
          </div>

          {/* Key Metric */}
          <p className="mt-8 text-sm text-gray-500 flex items-center justify-center gap-2">
            <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Teams see 40% faster decisions in 6 weeks
          </p>

          {/* Secondary CTA */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-4">
              Not ready for a call? Get our decision-making playbook
            </p>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-x-2">
              <input
                type="email"
                placeholder="Work email"
                className="min-w-0 flex-auto rounded-full border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleEmailFocus}
                required
              />
              <button
                type="submit"
                className="flex-none rounded-full bg-gray-900 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
              >
                Get the Playbook
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
