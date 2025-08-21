import { trackSectionView } from '@/utils/analytics';
import { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

interface PainPoint {
  id: string;
  text: string;
}

const painPoints: PainPoint[] = [
  {
    id: 'meetings',
    text: 'You spend 60% of your week in meetings, yet key decisions still take weeks to finalize'
  },
  {
    id: 'alignment',
    text: 'Team alignment feels like herding cats - everyone leaves meetings with different interpretations'
  },
  {
    id: 'visibility',
    text: 'You lack visibility into bottlenecks until they become critical issues'
  },
  {
    id: 'documentation',
    text: 'Important decisions and their context get lost in endless email threads and chat messages'
  },
  {
    id: 'remote',
    text: 'Remote collaboration makes it harder to get everyone on the same page quickly'
  }
];

export default function RecognizeYourself() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('recognize', 2, 100);
    }
  }, [inView]);

  return (
    <section 
      ref={ref}
      id="recognize"
      className="py-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Recognize These Challenges?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            If any of these scenarios sound familiar, you're not alone.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="space-y-4">
            {painPoints.map((point) => (
              <div
                key={point.id}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200"
              >
                <p className="text-gray-700">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
