declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track: (event: string, data?: Record<string, unknown>) => void;
      page: () => void;
    };
  }
}

export type MarketingEventName =
  | 'PageView'
  | 'ViewContent'
  | 'AddToCart'
  | 'InitiateCheckout'
  | 'Purchase'
  | 'Lead'
  | 'Search';

/**
 * Dispatches standard e-commerce tracking events to Facebook Pixel and TikTok Pixel
 * whenever pixel scripts are configured in production.
 */
export function trackMarketingEvent(
  event: MarketingEventName,
  payload?: Record<string, unknown>
): void {
  try {
    if (typeof window === 'undefined') return;
    if (typeof window.fbq === 'function') {
      window.fbq('track', event, payload);
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track(event, payload);
    }
  } catch {
    // Keep tracking resilient without disrupting shopping flows
  }
}

export function updateDocumentSEO(title: string, description: string): void {
  if (typeof document === 'undefined') return;
  document.title = title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', description);
  }
}
