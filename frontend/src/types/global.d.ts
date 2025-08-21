type GtagParams = {
  [key: string]: string | number | boolean | undefined | null | Record<string, unknown>;
};

declare global {
  interface Window {
    // Apollo Meetings Widget
    ApolloMeetings: {
      initWidget(config: {
        appId: string;
        schedulingLink: string;
        prefilledFields?: {
          name?: string;
          emailaddress?: string;
          companyname?: string;
          companysize?: string;
          industry?: string;
        };
      }): void;
    };

    // Calendly Widget
    Calendly?: {
      initInlineWidget: (config: {
        url: string;
        parentElement: HTMLElement | null;
        prefill?: Record<string, string | number | boolean>;
        utm?: Record<string, string>;
      }) => void;
    };

    // Analytics
    plausible?: (eventName: string, props?: { props: Record<string, string | number> }) => void;
    dataLayer: unknown[];
    gtag: (command: string, target: string | Date, params?: GtagParams) => void;
  }
}

export {};
