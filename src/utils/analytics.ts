import { track as vercelTrack } from '@vercel/analytics/react';

// Vercel custom events only report on Pro plans.
// Google Analytics is already on the site and is free, so send the event there too.
// Google Analytics shows the events under Reports, then Engagement, then Events.

type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

export const trackClick = (name: string, params?: Record<string, string>) => {
  vercelTrack(name, params);
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === 'function') {
    gtag('event', name, params);
  }
};
