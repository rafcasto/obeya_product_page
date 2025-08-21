import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { trackSectionView } from '@/utils/analytics';

const objections = [
  {
    concern: "Will our team actually use it?",
    solution: "90% adoption rate within 2 weeks thanks to our intuitive interface and guided onboarding process."
  },
  {
    concern: "How long until we see results?",
    solution: "Teams typically see a 40% reduction in decision time within 6 weeks of implementation."
  },
  {
    concern: "What about our existing tools?",
    solution: "Seamless integration with popular tools like Slack, MS Teams, and project management software."
  },
  {
    concern: "Is it secure enough for sensitive decisions?",
    solution: "Enterprise-grade security with SOC 2 Type II compliance and end-to-end encryption."
  },
  {
    concern: "What if it doesn't work for us?",
    solution: "60-day money-back guarantee with full implementation support and training included."
  }
];

export default function BarriersAndRisks() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('barriers', 7, 100);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="barriers"
      className="py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
            Common Concerns, Addressed
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            We&apos;ve helped hundreds of teams transform their decision-making process. Here&apos;s how we address common concerns.
          </p>
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
          <dl className="space-y-8">
            {objections.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <dt className="text-lg font-semibold text-gray-900 flex items-center mb-3">
                  <svg className="h-6 w-6 text-blue-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {item.concern}
                </dt>
                <dd className="text-gray-600 ml-9">
                  {item.solution}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Risk Reversal Banner */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Our Risk-Free Guarantee
            </h3>
            <p className="text-gray-600 mb-6">
              Try Obeya risk-free with our 60-day money-back guarantee. Full support, training, and implementation assistance included.
            </p>
            <div className="flex justify-center space-x-4">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">60-Day Guarantee</span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">Full Support</span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-600">Implementation Help</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
