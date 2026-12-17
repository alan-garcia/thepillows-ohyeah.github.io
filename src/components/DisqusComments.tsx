import { useEffect, useRef } from 'react';

const DISQUS_SHORTNAME = 'thepillows-ohyeah';
const DISQUS_PAGE_URL = 'https://thepillows-ohyeah.github.io/';
const DISQUS_SCRIPT_SELECTOR = 'script[src*="disqus.com/embed.js"]';

function loadDisqusComments(): void {
  // React StrictMode runs effects twice in development: never inject the
  // embed script more than once.
  if (document.querySelector(DISQUS_SCRIPT_SELECTOR)) {
    return;
  }

  window.disqus_config = function () {
    this.page.url = DISQUS_PAGE_URL;
    this.page.identifier = DISQUS_SHORTNAME;
  };

  const script = document.createElement('script');
  script.src = `https://${DISQUS_SHORTNAME}.disqus.com/embed.js`;
  script.async = true;
  script.setAttribute('data-timestamp', String(Date.now()));

  document.head.append(script);
}

/**
 * Lazily loads the Disqus embed when the comments section approaches the
 * viewport. IntersectionObserver replaces the previous manual scroll maths,
 * which also removes the null reference on `#disqus_thread`.
 */
export function DisqusComments() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasRequestedLoad = useRef(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const loadOnce = () => {
      if (hasRequestedLoad.current) {
        return;
      }

      hasRequestedLoad.current = true;
      loadDisqusComments();
    };

    if (typeof IntersectionObserver === 'undefined') {
      loadOnce();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadOnce();
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return <div id="disqus_thread" ref={containerRef} />;
}
