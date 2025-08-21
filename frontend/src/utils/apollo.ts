declare global {
  interface Window {
    ApolloMeetings: {
      initWidget: (config: {
        appId: string;
        schedulingLink: string;
        parentElement?: HTMLElement;
      }) => void;
    };
  }
}

interface ApolloConfig {
  appId: string;
  schedulingLink: string;
}

export const apolloConfig: ApolloConfig = {
  appId: process.env.NEXT_PUBLIC_APOLLO_APP_ID || '',
  schedulingLink: process.env.NEXT_PUBLIC_APOLLO_SCHEDULING_LINK || '',
};

// Validate configuration
if (!apolloConfig.appId || !apolloConfig.schedulingLink) {
  console.error(
    'Apollo configuration is missing. Please make sure NEXT_PUBLIC_APOLLO_APP_ID and NEXT_PUBLIC_APOLLO_SCHEDULING_LINK are set in your .env.local file'
  );
}

// Initialize Apollo Meetings widget
export function initApolloCalendar(elementId: string): void {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found`);
    return;
  }

  // Check if configuration is valid
  if (!apolloConfig.appId || !apolloConfig.schedulingLink) {
    console.error('Apollo configuration is missing. Please check your environment variables.');
    return;
  }

  // First, add the script with onload configuration
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = 'https://assets.apollo.io/js/meetings/meetings-widget.js';
  
  // Set up the onload configuration before loading the script
  const onloadCode = `window.ApolloMeetings.initWidget({
    appId: "${apolloConfig.appId}",
    schedulingLink: "${apolloConfig.schedulingLink}",
    fields: {
      email: {
        type: 'text',
        required: true,
        label: 'Email',
        name: 'email'
      },
      fullName: {
        type: 'text',
        required: true,
        label: 'Full name',
        name: 'fullname'
      },
      company: {
        type: 'text',
        required: false,
        label: 'Company name',
        name: 'company'
      },
      companySize: {
        type: 'select',
        required: false,
        label: 'Company size',
        name: 'companysize',
        options: [
          { label: '1-10', value: '1-10' },
          { label: '11-50', value: '11-50' },
          { label: '51-200', value: '51-200' },
          { label: '201-1000', value: '201-1000' },
          { label: '1000+', value: '1000+' }
        ]
      },
      industry: {
        type: 'select',
        required: false,
        label: 'Company industry',
        name: 'industry',
        options: [
          { label: 'Technology', value: 'technology' },
          { label: 'Finance', value: 'finance' },
          { label: 'Healthcare', value: 'healthcare' },
          { label: 'Manufacturing', value: 'manufacturing' },
          { label: 'Retail', value: 'retail' },
          { label: 'Other', value: 'other' }
        ]
      }
    }
  })`;
  
  script.onload = () => {
    // Execute the configuration code
    eval(onloadCode);
  };

  // Remove any existing scripts
  const existingScript = document.getElementById('apollo-meetings-script');
  if (existingScript) {
    existingScript.remove();
  }

  // Add the new script
  script.id = 'apollo-meetings-script';
  document.head.appendChild(script);
}
