"use client";

import { useRef, type ReactNode } from "react";
import styles from "./home.module.css";

/** Horizontal strip of app screens; arrow buttons help mouse users scroll it. */
export function GalleryStrip({ children, labels }: { children: ReactNode; labels: [string, string] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (direction: -1 | 1) => {
    const list = ref.current;
    if (!list) return;
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className={styles.galleryWrap}>
      <ul ref={ref} className={styles.gallery}>{children}</ul>
      <div className={styles.arrows}>
        <button type="button" onClick={() => scroll(-1)} aria-label={labels[0]}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m10 3-5 5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={labels[1]}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
