import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { trackSectionView } from '@/utils/analytics';

const steps = [
  {
    number: 1,
    title: 'Visual Mapping',
    description: 'Map your decision-making process with intuitive visual boards that keep everyone aligned and informed.',
    icon: (
      <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    )
  },
  {
    number: 2,
    title: 'Structured Workflows',
    description: 'Follow our proven decision frameworks that guide your team through efficient collaboration and consensus-building.',
    icon: (
      <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    )
  },
  {
    number: 3,
    title: 'Progress Tracking',
    description: 'Monitor decision progress in real-time with analytics that highlight bottlenecks and celebrate wins.',
    icon: (
      <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  }
];

export default function HowWeDeliver() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('how-we-deliver', 4, 100);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="how-we-deliver"
      className="py-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
            How We Deliver Results
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            Our three-step process transforms how your team makes decisions, ensuring clarity and efficiency at every stage.
          </p>
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg opacity-0 group-hover:opacity-100 transition duration-200 blur"></div>
                <div className="relative bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 mb-4">
                    {step.icon}
                  </div>
                  <div className="h-full flex flex-col">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.number}. {step.title}
                    </h3>
                    <p className="text-gray-600 flex-grow">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
