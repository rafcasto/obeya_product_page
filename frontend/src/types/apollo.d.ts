declare global {
  interface Window {
    ApolloMeetings: {
      initWidget: (config: {
        appId: string;
        schedulingLink: string;
      }) => void;
    };
  }
}

export {};
