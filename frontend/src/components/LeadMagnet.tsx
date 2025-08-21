import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { trackSectionView, trackFormInteraction } from '@/utils/analytics';

const resourceDetails = {
  title: "E3 Decision-Making Playbook",
  description: "A comprehensive guide to implementing efficient, effective, and engaging decision-making processes in your organization.",
  includes: [
    "Visual Decision Framework Templates",
    "Team Alignment Strategies",
    "Meeting Efficiency Guidelines",
    "ROI Calculator Spreadsheet",
    "Implementation Checklist"
  ]
};

const metrics = [
  {
    value: "47%",
    description: "Average reduction in decision cycle time"
  },
  {
    value: "89%",
    description: "Teams report improved clarity"
  }
];

const quotes = [
  {
    text: "The E3 Playbook transformed how we approach decisions. It&apos;s now our go-to framework.",
    author: "Michael Roberts",
    role: "CTO, InnovateCorp"
  },
  {
    text: "Implementing these strategies led to immediate improvements in our team&apos;s effectiveness.",
    author: "Lisa Chen",
    role: "Head of Product, TechFlow"
  },
  {
    text: "A must-have resource for any team looking to improve their decision-making process.",
    author: "James Wilson",
    role: "VP Operations, ScaleUp Inc"
  }
];

export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [formStartTime, setFormStartTime] = useState<number | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('lead-magnet', 8, 100);
    }
  }, [inView]);

  const handleEmailFocus = () => {
    if (!formStartTime) {
      setFormStartTime(Date.now());
      trackFormInteraction('start', 'lead_magnet', 'lead-magnet', 'playbook-download-form');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStartTime) {
      trackFormInteraction('submit', 'lead_magnet', 'lead-magnet', 'playbook-download-form', formStartTime);
    }
    // Handle form submission
    console.log('Email submitted:', email);
  };

  return (
    <section
      ref={ref}
      id="lead-magnet"
      className="py-16 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Resource Description */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                {resourceDetails.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {resourceDetails.description}
              </p>

              {/* What's Included */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  What&apos;s Included:
                </h3>
                <ul className="space-y-3">
                  {resourceDetails.includes.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {metrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <p className="text-3xl font-bold text-blue-600">{metric.value}</p>
                    <p className="text-sm text-gray-600">{metric.description}</p>
                  </div>
                ))}
              </div>

              {/* Testimonial Quotes */}
              <div className="space-y-4">
                {quotes.map((quote, index) => (
                  <blockquote key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                    <p className="text-gray-600 italic mb-2">{quote.text}</p>
                    <footer className="text-sm">
                      <strong className="text-gray-900">{quote.author}</strong>
                      <span className="text-gray-500"> — {quote.role}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="mb-6 relative h-48 w-full">
                  <Image
                    src="/playbook-preview.jpg"
                    alt="E3 Playbook Preview"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Download the E3 Playbook
                </h3>
                <p className="text-gray-600">
                  Get instant access to our proven decision-making framework
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Work Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@company.com"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={handleEmailFocus}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 py-3 px-4 rounded-md text-white font-medium hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Get the Playbook
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By downloading, you agree to receive occasional updates about our product and company.
                  You can unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
