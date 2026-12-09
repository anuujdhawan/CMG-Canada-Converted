"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./HomepageOfficeGallery.module.css";
import OfficeGalleryVisibility from "./OfficeGalleryVisibility";

const photos = [
  {
    file: "brampton-branded-client-lounge.webp",
    alt: "Commonwealth Migration Group's maple leaf sign beside client seating in the Brampton office",
    label: "A welcoming place to meet",
    eyebrow: "INSIDE OUR BRAMPTON OFFICE",
  },
  {
    file: "building-front.webp",
    alt: "Office building at 2250 Bovaird Drive East in Brampton, marked with the street number 2250",
    label: "Find us at 2250",
    eyebrow: "BRAMPTON · ONTARIO",
  },
  {
    file: "brampton-canadian-immigration-display.webp",
    alt: "Framed Canadian provinces and territories display in the Brampton office client area",
    label: "A Canadian immigration practice",
    eyebrow: "OUR OFFICE",
    objectPosition: "center 62%",
  },
  {
    file: "credentials-closeup.webp",
    alt: "Close view of framed professional credentials displayed in the office",
    label: "Professional credentials",
    eyebrow: "REGULATED GUIDANCE",
  },
];

const zoomLevels = [1, 1.5, 2, 3, 4, 6];

export default function HomepageOfficeGallery() {
  const [activePhoto, setActivePhoto] = useState(null);
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef(null);
  const viewportRef = useRef(null);
  const zoomFocusRef = useRef(null);

  const changeZoom = useCallback((direction) => {
    const viewport = viewportRef.current;
    zoomFocusRef.current = viewport
      ? {
          x: (viewport.scrollLeft + viewport.clientWidth / 2) / Math.max(viewport.scrollWidth, 1),
          y: (viewport.scrollTop + viewport.clientHeight / 2) / Math.max(viewport.scrollHeight, 1),
        }
      : { x: 0.5, y: 0.5 };

    setZoom((current) => {
      const currentIndex = zoomLevels.indexOf(current);
      const nextIndex = Math.max(0, Math.min(zoomLevels.length - 1, currentIndex + direction));
      if (nextIndex === currentIndex) zoomFocusRef.current = null;
      return zoomLevels[nextIndex];
    });
  }, []);

  const resetZoom = useCallback(() => {
    const viewport = viewportRef.current;
    zoomFocusRef.current = viewport
      ? {
          x: (viewport.scrollLeft + viewport.clientWidth / 2) / Math.max(viewport.scrollWidth, 1),
          y: (viewport.scrollTop + viewport.clientHeight / 2) / Math.max(viewport.scrollHeight, 1),
        }
      : null;
    setZoom(1);
  }, []);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const focus = zoomFocusRef.current;
    if (!viewport || !focus) return;

    viewport.scrollLeft = focus.x * viewport.scrollWidth - viewport.clientWidth / 2;
    viewport.scrollTop = focus.y * viewport.scrollHeight - viewport.clientHeight / 2;
    zoomFocusRef.current = null;
  }, [zoom]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePhoto && !dialog.open) dialog.showModal();
    if (!activePhoto && dialog.open) dialog.close();
  }, [activePhoto]);

  useEffect(() => {
    if (!activePhoto) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        changeZoom(1);
      } else if (event.key === "-") {
        event.preventDefault();
        changeZoom(-1);
      } else if (event.key === "0") {
        resetZoom();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhoto, changeZoom, resetZoom]);

  const openPhoto = (photo) => {
    zoomFocusRef.current = null;
    setZoom(1);
    setActivePhoto(photo);
  };

  const closeViewer = () => {
    zoomFocusRef.current = null;
    setActivePhoto(null);
    setZoom(1);
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) closeViewer();
  };

  return (
    <div id="homepage-office-gallery" className={`${styles.officeStory} reveal`} aria-labelledby="homepage-office-gallery-title">
      <OfficeGalleryVisibility targetId="homepage-office-gallery" />
      <div className={styles.storyHeader}>
        <div>
          <p className={styles.eyebrow}>Inside our office</p>
          <h3 id="homepage-office-gallery-title">A warm welcome in Brampton</h3>
        </div>
        <p className={styles.lead}>
          Take a look around the space where we meet with clients, share guidance and plan the next step together.
        </p>
      </div>

      <div className={styles.gallery} role="group" aria-label="Photos of the Commonwealth Migration Group Brampton office">
        {photos.map(({ file, alt, label, eyebrow, objectPosition }, index) => {
          const src = `/images/locations/brampton/home-gallery/${file}`;
          const photo = { src, alt, label, eyebrow };

          return (
            <figure className={styles.photo} key={file}>
              <button
                type="button"
                className={styles.photoButton}
                onClick={() => openPhoto(photo)}
                aria-label={`Open photo full screen: ${label}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="50vw"
                  className={styles.photoImage}
                  style={objectPosition ? { objectPosition } : undefined}
                />
                <span className={styles.photoNumber} aria-hidden="true">0{index + 1}</span>
                <span className={styles.photoAction} aria-hidden="true">
                  <ZoomIn width={14} height={14} />
                  <span>View photo</span>
                </span>
              </button>
              <figcaption className={styles.caption}>
                <span className={styles.captionEyebrow}>{eyebrow}</span>
                <strong>{label}</strong>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        className={styles.lightbox}
        ref={dialogRef}
        aria-labelledby="homepage-office-lightbox-title"
        aria-describedby="homepage-office-lightbox-help"
        onClick={handleBackdropClick}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClose={closeViewer}
      >
        {activePhoto ? (
          <div className={styles.lightboxPanel}>
            <header className={styles.lightboxToolbar}>
              <div className={styles.lightboxTitle}>
                <span className={styles.lightboxEyebrow}>{activePhoto.eyebrow}</span>
                <h2 id="homepage-office-lightbox-title">{activePhoto.label}</h2>
              </div>
              <div className={styles.lightboxControls} role="group" aria-label="Photo viewer controls">
                <button
                  type="button"
                  className={styles.lightboxControl}
                  onClick={() => changeZoom(-1)}
                  disabled={zoom === zoomLevels[0]}
                  aria-label="Zoom out"
                  title="Zoom out (−)"
                >
                  <ZoomOut width={19} height={19} aria-hidden="true" />
                </button>
                <span className={styles.zoomLevel} aria-live="polite">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  className={styles.lightboxControl}
                  onClick={() => changeZoom(1)}
                  disabled={zoom === zoomLevels[zoomLevels.length - 1]}
                  aria-label="Zoom in"
                  title="Zoom in (+)"
                >
                  <ZoomIn width={19} height={19} aria-hidden="true" />
                </button>
                <span className={styles.controlDivider} aria-hidden="true" />
                <button
                  type="button"
                  className={`${styles.lightboxControl} ${styles.closeControl}`}
                  onClick={closeViewer}
                  aria-label="Close photo viewer"
                  title="Close (Esc)"
                  autoFocus
                >
                  <X width={20} height={20} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              className={`${styles.lightboxViewport} ${zoom > 1 ? styles.lightboxViewportZoomed : ""}`}
              ref={viewportRef}
            >
              <div
                className={styles.lightboxStage}
                style={{
                  width: zoom === 1 ? "100%" : `${zoom * 100}%`,
                  height: zoom === 1 ? "100%" : `${zoom * 100}%`,
                }}
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  unoptimized
                  priority
                  sizes="100vw"
                  className={styles.lightboxImage}
                />
              </div>
            </div>

            <p className={styles.lightboxHint} id="homepage-office-lightbox-help">
              Zoom in to read certificate details. Scroll or swipe to pan; click outside or press Esc to close.
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
