'use client';

import Script from 'next/script';

export default function ApolloMeetingsScript() {
  return (
    <Script
      src="https://assets.apollo.io/js/meetings/meetings-widget.js"
      strategy="afterInteractive"
      onLoad={() => {
        console.log('Apollo Meetings widget script loaded');
      }}
      onError={(e) => {
        console.error('Failed to load Apollo Meetings widget script:', e);
      }}
    />
  );
}
