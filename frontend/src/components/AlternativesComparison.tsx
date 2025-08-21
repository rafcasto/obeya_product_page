import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { trackSectionView } from '@/utils/analytics';

const alternatives = [
  {
    alternative: 'Traditional Meetings',
    problem: 'Time-consuming, often ineffective, and difficult to track decisions',
    advantage: 'Visual workflows reduce meeting time by 40% and ensure clear documentation',
  },
  {
    alternative: 'Project Management Tools',
    problem: 'Focus on tasks, not decisions; lack structured decision frameworks',
    advantage: 'Purpose-built for decision-making with integrated collaboration features',
  },
  {
    alternative: 'Email Threads & Chat',
    problem: 'Information gets scattered and context is lost over time',
    advantage: 'Centralized decision hub with complete context and audit trail',
  },
];

export default function AlternativesComparison() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('alternatives', 6, 100);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="alternatives"
      className="py-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
            Why Choose Obeya?
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            See how Obeya compares to traditional approaches and why teams prefer our solution.
          </p>
        </div>

        <div className="mt-12 max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-lg border border-gray-200 shadow">
            <table className="min-w-full divide-y divide-gray-200 bg-white">
              <thead>
                <tr className="bg-gray-50">
                  <th scope="col" className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Current Approach
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Common Challenge
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Obeya&apos;s Advantage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {alternatives.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {item.alternative}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {item.problem}
                    </td>
                    <td className="px-6 py-4 text-sm text-blue-600">
                      {item.advantage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
