import type { AppProps } from "next/app";
import { useEffect } from "react";
import pages from "@/data/pages.json";
// Existing DOM-based motion runs only after React hydration. Native links create
// a fresh document, releasing all animation observers/listeners between pages.
export default function App({ Component, pageProps, router }: AppProps) {
  useEffect(() => {
    const key = (
      router.pathname === "/" ? "index" : router.pathname.slice(1)
    ) as keyof typeof pages;
    const page = pages[key];
    if (!page) return;
    let cancelled = false;
    async function start() {
      for (const src of page.scripts) {
        if (cancelled) return;
        if (typeof document !== 'undefined' && document.querySelector('script[src="' + src + '"]')) continue;
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement("script");
          s.src = src;
          s.async = false;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error(`Could not load ${src}`));
          document.body.append(s);
        });
      }
      document.documentElement.dataset.portfolioReady = "true";
    }
    start().catch(console.error);
    return () => {
      cancelled = true;
    };
  }, [router.pathname]);
  return <Component {...pageProps} />;
}
