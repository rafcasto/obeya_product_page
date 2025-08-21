import { useEffect } from 'react';

interface ApolloMeetingsEmbedProps {
  formData: {
    fullName: string;
    email: string;
    companyName: string;
    companySize: string;
    industry: string;
  };
  onScheduled: () => void;
}

export default function ApolloMeetingsEmbed({ formData, onScheduled }: ApolloMeetingsEmbedProps) {
  useEffect(() => {
    const setupEmbed = async () => {
      try {
        // Get the embed URL from our API
        const response = await fetch(
          `/api/apollo/availability?` + 
          new URLSearchParams({
            start_date: new Date().toISOString().split('T')[0],
            end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
          })
        );
        
        if (!response.ok) {
          throw new Error('Failed to get meeting link');
        }
        
        const { embedUrl } = await response.json();
        
        // Create the iframe
        const iframe = document.createElement('iframe');
        iframe.src = `${embedUrl}&name=${encodeURIComponent(formData.fullName)}&email=${encodeURIComponent(formData.email)}&company=${encodeURIComponent(formData.companyName)}`;
        iframe.style.width = '100%';
        iframe.style.height = '600px';
        iframe.style.border = 'none';
        
        // Add the iframe to the container
        const container = document.getElementById('apollo-meetings-container');
        if (container) {
          container.innerHTML = '';
          container.appendChild(iframe);
        }

        // Listen for messages from the iframe
        window.addEventListener('message', (event) => {
          if (event.origin === 'https://meetings.apollo.io') {
            if (event.data.type === 'meeting_scheduled') {
              onScheduled();
            }
          }
        });
      } catch (error) {
        console.error('Error setting up Apollo Meetings embed:', error);
      }
    };

    setupEmbed();
  }, [formData, onScheduled]);

  return (
    <div id="apollo-meetings-container" className="w-full min-h-[600px] bg-gray-50">
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    </div>
  );
}
