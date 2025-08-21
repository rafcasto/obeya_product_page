import { useState } from 'react';
import { trackCTAClick } from '@/utils/analytics';
import BookingForm, { BookingFormData } from './BookingForm';
import ApolloMeetingsWidget from './ApolloMeetingsWidget';

interface BookingCalendarProps {
  onBookingComplete: () => void;
  onClose: () => void;
}

type BookingStep = 'form' | 'schedule' | 'confirmation';

export default function BookingCalendar({ onBookingComplete, onClose }: BookingCalendarProps) {
  const [step, setStep] = useState<BookingStep>('form');
  const [formData, setFormData] = useState<BookingFormData | null>(null);
  const handleFormSubmit = (data: BookingFormData) => {
    setFormData(data);
    setStep('schedule');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-end justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="inline-block w-full max-w-2xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {step === 'form' && 'Schedule a Meeting'}
              {step === 'schedule' && 'Select a Time'}
              {step === 'confirmation' && 'Meeting Scheduled!'}
            </h2>
          </div>

          {/* Content */}
          <div>
            {step === 'form' && (
              <BookingForm
                onSubmit={handleFormSubmit}
                onCancel={onClose}
              />
            )}

            {step === 'schedule' && formData && (
              <div className="w-full min-h-[600px]">
                <ApolloMeetingsWidget 
                  formData={formData}
                  onScheduled={() => {
                    trackCTAClick('Book Audit', 'primary', 'booking-calendar', 1);
                    setStep('confirmation');
                    setTimeout(onBookingComplete, 2000);
                  }}
                />
              </div>
            )}

            {step === 'confirmation' && (
              <div className="text-center py-8">
                <div className="mb-4 text-green-500">
                  <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900">Your meeting has been scheduled!</h3>
                <div className="mt-4 p-6 bg-gray-50 rounded-lg max-w-md mx-auto">
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900">20-min Alignment Audit</h4>
                    {formData && (
                      <>
                        <p className="mt-2 text-sm text-gray-600">
                          <span className="font-medium">Attendee:</span> {formData.fullName}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Company:</span> {formData.companyName}
                        </p>
                      </>
                    )}
                    <div className="mt-4 flex items-center text-sm text-gray-600">
                      <svg className="mr-2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      You&apos;ll receive a calendar invitation shortly
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-600">
                      <svg className="mr-2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Check your email for meeting details
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}