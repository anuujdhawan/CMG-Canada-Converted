"use client";

import { useEffect } from "react";

export default function OfficeGalleryVisibility({ targetId }) {
  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || !("IntersectionObserver" in window)) return undefined;

    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle("cmg-office-gallery-visible", entry.isIntersecting);
    });

    observer.observe(target);

    return () => {
      observer.disconnect();
      root.classList.remove("cmg-office-gallery-visible");
    };
  }, [targetId]);

  return null;
}
