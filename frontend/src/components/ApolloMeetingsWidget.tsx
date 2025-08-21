'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    ApolloMeetings: {
      initWidget: (config: {
        appId: string;
        schedulingLink: string;
        prefilledFields?: {
          name?: string;
          emailaddress?: string;
          companyname?: string;
          companysize?: string;
          industry?: string;
        };
      }) => void;
    };
  }
}

interface ApolloMeetingsWidgetProps {
  formData?: {
    fullName?: string;
    email?: string;
    companyName?: string;
    companySize?: string;
    industry?: string;
  };
  onScheduled?: () => void;
}

export default function ApolloMeetingsWidget({ formData, onScheduled }: ApolloMeetingsWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    let isDestroyed = false;
    let intervalId: ReturnType<typeof setInterval>;

    const initializeWidget = () => {
      if (!window.ApolloMeetings || !containerRef.current || isDestroyed || initialized.current) {
        return;
      }

      try {
        window.ApolloMeetings.initWidget({
          appId: "666c199595e0c717cc164111",
          schedulingLink: "caq-vb0-1ch",
          prefilledFields: {
            name: formData?.fullName || '',
            emailaddress: formData?.email || '',
            companyname: formData?.companyName || '',
            companysize: formData?.companySize || '',
            industry: formData?.industry || '',
          },
        });
        initialized.current = true;
        console.log('Apollo Meetings widget initialized');
      } catch (error) {
        console.error('Failed to initialize Apollo Meetings widget:', error);
      }
    };

    // Handle messages from the widget
    const handleMessage = (event: MessageEvent) => {
      if (!event.origin.endsWith('apollo.io')) return;

      try {
        if (event.data?.type === 'meeting_scheduled' && onScheduled) {
          onScheduled();
        }
      } catch (error) {
        console.error('Error handling Apollo widget message:', error);
      }
    };

    if (!initialized.current) {
      window.addEventListener('message', handleMessage);

      // Wait for the script to load and be ready
      let retryCount = 0;
      const maxRetries = 50; // 5 seconds total
      
      intervalId = setInterval(() => {
        if (isDestroyed) {
          clearInterval(intervalId);
          return;
        }

        if (window.ApolloMeetings) {
          clearInterval(intervalId);
          initializeWidget();
        } else if (retryCount >= maxRetries) {
          clearInterval(intervalId);
          console.error('Apollo Meetings script failed to load after 5 seconds');
        }
        retryCount++;
      }, 100);

    }

    return () => {
      isDestroyed = true;
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener('message', handleMessage);
    };
  }, [formData, onScheduled]);

  // Return a container for the widget to mount into
  return (
    <div 
      ref={containerRef}
      id="apollo-meetings-container" 
      className="w-full h-[600px] flex items-center justify-center"
    >
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading scheduling widget...</p>
      </div>
    </div>
  );
}
