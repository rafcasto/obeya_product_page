import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { trackSectionView, trackCTAClick } from '@/utils/analytics';
import dynamic from 'next/dynamic';

const BookingCalendar = dynamic(() => import('./BookingCalendar'), {
  ssr: false
});

export default function FinalCTA() {
  const [showCalendar, setShowCalendar] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('final-cta', 11, 100);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="final-cta"
      className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-8">
            Transform Your Team&apos;s Decision-Making Today
          </h2>
          
          <div className="space-y-8">
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              Obeya transforms how teams make decisions through visual collaboration and structured workflows, delivering 40% faster decision-making and 85% improved alignment in just 6 weeks. Our comprehensive platform combines intuitive visual boards with proven decision frameworks, real-time progress tracking, and seamless integration capabilities. Backed by enterprise-grade security and supported by our expert customer success team, Obeya empowers organizations to turn decisions into action efficiently and effectively, all while maintaining complete context and transparency throughout the process.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => {
                  trackCTAClick('Book Demo', 'primary', 'final-cta', 11);
                  setShowCalendar(true);
                }}
                className="w-full sm:w-auto bg-white px-8 py-4 text-lg font-semibold text-blue-600 rounded-md shadow-sm hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-blue-600"
              >
                Book a 20-min Demo
              </button>
              <button
                onClick={() => trackCTAClick('Get Playbook', 'secondary', 'final-cta', 11)}
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-md hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-blue-600"
              >
                Get the E3 Playbook
              </button>
            </div>

            <div className="flex justify-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-white">40%</div>
                <div className="text-sm text-blue-100">Faster Decisions</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white">85%</div>
                <div className="text-sm text-blue-100">Team Alignment</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white">6wk</div>
                <div className="text-sm text-blue-100">To See Results</div>
              </div>
            </div>

            <div className="text-sm text-blue-100">
              Start your journey to better decision-making with our 60-day satisfaction guarantee
            </div>
          </div>
        </div>
      </div>
      {showCalendar && (
        <BookingCalendar
          onBookingComplete={() => {
            console.log('Booking completed');
            setShowCalendar(false);
          }}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </section>
  );
}
