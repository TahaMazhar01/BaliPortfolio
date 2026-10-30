import type { AppProps } from "next/app";
import { useEffect } from "react";
import pages from "@/data/pages.json";
// Fetch motion scripts concurrently, but execute in dependency order after hydration.
// Native navigation releases the DOM-based observers between pages.
export default function App({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    const key = (router.pathname === "/" ? "index" : router.pathname.slice(1)) as keyof typeof pages;
    const page = pages[key];
    if (!page) return;
    let cancelled = false;
    const loads = page.scripts.map(src => {
      if (document.querySelector('script[src="' + src + '"]')) return Promise.resolve();
      return new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        // Ordered dynamic scripts download in parallel. GSAP still executes first.
        script.async = false;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Could not load ${src}`));
        document.body.append(script);
      });
    });
    Promise.allSettled(loads).then(results => {
      if (cancelled) return;
      const failures = results.filter(result => result.status === 'rejected');
      document.documentElement.dataset.portfolioReady = failures.length ? 'degraded' : 'true';
      failures.forEach(result => { if (result.status === 'rejected') console.error(result.reason); });
    });
    return () => { cancelled = true; };
  }, [router.pathname]);
  return <Component {...pageProps} />;
}
