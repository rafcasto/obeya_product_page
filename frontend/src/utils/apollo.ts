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

export interface ApolloFormData {
  fullName?: string;
  email?: string;
  companyName?: string;
  companySize?: string;
  industry?: string;
}

interface ApolloConfig {
  appId: string;
  schedulingLink: string;
}

export const apolloConfig: ApolloConfig = {
  appId: "666c199595e0c717cc164111",
  schedulingLink: "caq-vb0-1ch",
};

export const COMPANY_SIZES = [
  '1-10',
  '11-50',
  '51-200',
  '201-1000',
  '1000+'
] as const;

export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Manufacturing',
  'Retail',
  'Other'
] as const;

export function loadApolloScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.ApolloMeetings) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://assets.apollo.io/js/meetings/meetings-widget.js';
    script.async = true;
    
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Apollo Meetings script'));

    document.head.appendChild(script);
  });
}
