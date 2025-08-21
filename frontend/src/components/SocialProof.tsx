import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { trackSectionView, trackCTAClick } from '@/utils/analytics';

const companies = [
  { name: 'Company 1', logo: '/company1.svg' },
  { name: 'Company 2', logo: '/company2.svg' },
  { name: 'Company 3', logo: '/company3.svg' },
];

const testimonial = {
  text: "Obeya transformed how our global team makes decisions. We've cut our decision time by 45% and significantly improved our cross-functional alignment.",
  author: "Sarah Chen",
  title: "VP of Product, TechCorp",
  image: "/testimonial-avatar.jpg"
};

const metrics = [
  { label: 'Faster Decisions', value: '40%' },
  { label: 'Team Alignment', value: '85%' },
  { label: 'Active Users', value: '10K+' }
];

export default function SocialProof() {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('social-proof', 5, 100);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="social-proof"
      className="py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Logos */}
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm font-semibold text-gray-500 mb-8">
            TRUSTED BY INNOVATIVE TEAMS AT
          </p>
          <div className="grid grid-cols-3 gap-8 items-center justify-items-center">
            {companies.map((company) => (
              <div key={company.name} className="col-span-1">
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={120}
                  height={40}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                  style={{ width: 'auto', height: '40px' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Featured Testimonial */}
        <div className="mt-16">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 sm:p-12">
            <div className="space-y-6">
              <svg className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="text-xl text-gray-700 italic">
                {testimonial.text}
              </p>
              <div className="flex items-center space-x-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.author}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="text-gray-900 font-semibold">{testimonial.author}</p>
                  <p className="text-gray-600">{testimonial.title}</p>
                </div>
              </div>
              <div className="pt-6">
                <button
                  onClick={() => trackCTAClick('Watch Case Study', 'secondary', 'social-proof', 5)}
                  className="text-blue-600 hover:text-blue-500 font-medium flex items-center space-x-2"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Watch Case Study (2 min)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-16">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="text-4xl font-bold text-blue-600">{metric.value}</p>
                  <p className="mt-2 text-gray-600">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Invite */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Join Our Community of Decision-Makers
            </h3>
            <p className="text-gray-600 mb-6">
              Connect with other leaders and share best practices in our exclusive community.
            </p>
            <button
              onClick={() => trackCTAClick('Join Community', 'secondary', 'social-proof', 5)}
              className="inline-flex items-center px-6 py-3 border border-blue-600 text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Join the Community
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
