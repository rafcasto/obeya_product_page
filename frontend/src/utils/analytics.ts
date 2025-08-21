// GA4 Configuration and Event Tracking
interface GtagParams {
  [key: string]: string | number | boolean | undefined | null | Record<string, unknown>;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (
      command: string,
      target: string | Date,
      params?: GtagParams
    ) => void;
  }
}

export const GA_TRACKING_ID = 'G-9XZKPG17H7';

// Initialize GA4
export const initGA = () => {
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_TRACKING_ID);
};

// Track page views
export const pageview = (url: string) => {
  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_location: url,
    user_agent: navigator.userAgent,
  });
};

// Track CTA clicks
export const trackCTAClick = (buttonText: string, ctaType: 'primary' | 'secondary', sectionName: string, sectionOrder: number) => {
  window.gtag('event', 'cta_click', {
    event_category: 'engagement',
    event_label: buttonText,
    cta_type: ctaType,
    cta_text: buttonText,
    page_location: sectionName,
    section_order: sectionOrder,
    time_on_page: Math.floor((Date.now() - performance.timing.navigationStart) / 1000),
    scroll_depth_at_click: getScrollDepth(),
  });
};

// Track form interactions
export const trackFormInteraction = (
  action: 'start' | 'submit',
  formType: 'lead_magnet' | 'newsletter' | 'contact',
  sectionName: string,
  formId: string,
  startTime?: number
) => {
  const eventName = action === 'start' ? 'form_start' : 'form_submit';
  const params: GtagParams = {
    event_category: action === 'start' ? 'lead_generation' : 'conversion',
    form_type: formType,
    form_location: sectionName,
    form_id: formId,
  };

  if (action === 'submit' && startTime) {
    params.form_completion_time = Math.floor((Date.now() - startTime) / 1000);
  }

  window.gtag('event', eventName, params);
};

// Track scroll depth
export const trackScrollDepth = (depth: number) => {
  window.gtag('event', 'scroll_depth', {
    event_category: 'engagement',
    percent_scrolled: depth,
    time_to_depth: Math.floor((Date.now() - performance.timing.navigationStart) / 1000),
    max_scroll_depth: getScrollDepth(),
  });
};

// Track section visibility
export const trackSectionView = (sectionName: string, sectionOrder: number, visiblePercentage: number) => {
  window.gtag('event', 'section_view', {
    event_category: 'content_engagement',
    section_name: sectionName,
    section_order: sectionOrder,
    time_in_view: Date.now(),
    viewport_percentage: visiblePercentage,
  });
};

// Helper function to get scroll depth
const getScrollDepth = (): number => {
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  return Math.floor((scrollTop + windowHeight) / documentHeight * 100);
};

// User session tracking
export const initUserSession = () => {
  return {
    sessionId: Date.now() + '_' + Math.random().toString(36).substr(2, 9),
    startTime: Date.now(),
    actions: [] as UserAction[],
    maxScrollDepth: 0,
    sectionsViewed: [] as string[],
    formsStarted: [] as string[],
    ctasClicked: [] as string[],
  };
};

// Track user actions
interface UserAction {
  timestamp: number;
  timeFromStart: number;
  actionType: string;
  [key: string]: unknown;
}

interface UserSession {
  sessionId: string;
  startTime: number;
  actions: UserAction[];
  maxScrollDepth: number;
  sectionsViewed: string[];
  formsStarted: string[];
  ctasClicked: string[];
}

export const trackUserAction = (
  userSession: UserSession,
  actionType: string,
  actionData: Record<string, unknown>
) => {
  const action: UserAction = {
    timestamp: Date.now(),
    timeFromStart: Date.now() - userSession.startTime,
    actionType,
    ...actionData,
  };

  userSession.actions.push(action);

  window.gtag('event', 'user_action_sequence', {
    event_category: 'user_journey',
    session_id: userSession.sessionId,
    action_sequence_number: userSession.actions.length,
    action_type: actionType,
    time_since_previous: userSession.actions.length > 1
      ? action.timestamp - userSession.actions[userSession.actions.length - 2].timestamp
      : 0,
    ...actionData,
  });
};
