declare global {
  interface Window {
    Calendly: {
      initInlineWidget: (config: {
        url: string;
        parentElement: HTMLElement | null;
        prefill?: Record<string, string | number | boolean>;
        utm?: Record<string, string>;
      }) => void;
    };
  }
}

export {};
