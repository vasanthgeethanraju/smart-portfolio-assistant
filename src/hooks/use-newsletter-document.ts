import { useEffect } from "react";

export function useNewsletterDocument(title: string, edition = false) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    document.documentElement.classList.add("newsletter-document");
    if (edition) document.body.classList.add("newsletter-print");
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove("newsletter-document");
      document.body.classList.remove("newsletter-print");
      cancelAnimationFrame(frame);
    };
  }, [title, edition]);
}
