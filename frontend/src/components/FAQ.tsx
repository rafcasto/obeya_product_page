import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { trackSectionView } from '@/utils/analytics';

const faqs = [
  {
    question: "How long does it take to implement Obeya?",
    answer: "Teams can be up and running with Obeya in less than a day. Our guided onboarding process takes about 2 hours, and most teams see significant improvements in their decision-making process within the first week. Full organizational transformation typically occurs within 6-8 weeks."
  },
  {
    question: "Can Obeya integrate with our existing tools?",
    answer: "Yes, Obeya integrates seamlessly with popular tools including Slack, Microsoft Teams, Jira, Asana, and more. Our API also allows for custom integrations with your organization's specific tools and workflows."
  },
  {
    question: "What kind of support do you provide?",
    answer: "Every Obeya implementation includes dedicated support: 24/7 technical assistance, weekly check-ins for the first month, implementation guidance, and access to our customer success team. Enterprise plans include a dedicated success manager."
  },
  {
    question: "How do you ensure security and privacy?",
    answer: "Obeya is SOC 2 Type II certified and GDPR compliant. We use enterprise-grade encryption for all data, both in transit and at rest. Our platform undergoes regular security audits and penetration testing."
  },
  {
    question: "What&apos;s your pricing model?",
    answer: "We offer flexible pricing based on team size and needs. Plans start at $20/user/month for small teams. Enterprise pricing includes custom features, dedicated support, and volume discounts. All plans come with our 60-day satisfaction guarantee."
  },
  {
    question: "What happens to our data if we decide to leave?",
    answer: "You maintain full ownership of your data. We provide easy export options in standard formats, and you have 30 days after account closure to download all your information. We can also assist with secure data migration if needed."
  }
];

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      trackSectionView('faq', 9, 100);
    }
  }, [inView]);

  const toggleItem = (index: number) => {
    if (openItem === index) {
      setOpenItem(null);
    } else {
      setOpenItem(index);
    }
  };

  return (
    <section
      ref={ref}
      id="faq"
      className="py-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center mb-12">
            Frequently Asked Questions
          </h2>

          <dl className="space-y-6 divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={index} className="pt-6">
                <dt className="text-lg">
                  <button
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-start justify-between text-left text-gray-900"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      <svg
                        className={`h-6 w-6 transform ${
                          openItem === index ? 'rotate-180' : 'rotate-0'
                        } transition-transform duration-200 ease-in-out`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  className={`mt-2 pr-12 ${
                    openItem === index ? 'block' : 'hidden'
                  }`}
                >
                  <p className="text-base text-gray-600">
                    {faq.answer}
                  </p>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-16 text-center">
            <p className="text-base text-gray-600">
              Still have questions? We&apos;re here to help.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-500"
            >
              Contact our support team
              <svg
                className="ml-2 h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
