"use client";

import { useEffect, useRef } from "react";

const WIDGET_SRC = "https://widgets.sociablekit.com/google-reviews/widget.js";

// The widget renders in its own shadow root, so page CSS can't reach it.
// These match the home page palette in home.css.
const DARK_THEME = `
  :host(.sk-ww-google-reviews.sk-ww-google-reviews) {
    --widget-bg-color: transparent !important;
    background: transparent !important;
    border-color: transparent !important;
  }
  :host(.sk-ww-google-reviews) .sk-badge__write.sk-badge__write {
    background: #D7FF00 !important;
    color: #050505 !important;
  }
  .sk-card { background: #181818 !important; border-color: #303030 !important; }
  .sk-badge__name, .sk-badge__value, .sk-card__name, .sk-card__reply-name,
  .sk-card__source-label, .sk-card__share { color: #FFFFFF !important; }
  .sk-card__body, .sk-card__body *, .sk-card__reply-text,
  .sk-card__date, .sk-card__share-icon { color: #A6A6A6 !important; }
  .sk-card__body .sk-star-rating, .sk-card__body .sk-star-rating * { color: #FDC700 !important; }
  .sk-card__body .sk-read-more, .sk-card__body .sk-hide-text,
  .sk_branding a { color: #D7FF00 !important; }
  .sk-card__reply { background: #0D0D0D !important; }
  .sk-card__header, .sk-card__footer { border-color: #303030 !important; }
  .sk-badge__avatar { border-color: #181818 !important; }
  .sk-slider__btn { background: #181818 !important; color: #FFFFFF !important; }
  .sk-dots__dot { background: #303030 !important; }
  .sk-dots__dot--active { background: #D7FF00 !important; }
`;

export default function GoogleReviews() {
  const ref = useRef<HTMLDivElement>(null);

  // The SociableKit loader only scans the page when it runs, so run it on every
  // mount; otherwise the widget stays empty after client-side navigation.
  useEffect(() => {
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  // The shadow root appears only once the widget has loaded, so wait for it.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const root = ref.current?.shadowRoot;
      if (!root) return;
      const style = document.createElement("style");
      style.textContent = DARK_THEME;
      root.appendChild(style);
      window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div style={{ marginTop: 40 }}>
      <div ref={ref} className="sk-ww-google-reviews" data-embed-id="25663233" />
    </div>
  );
}
