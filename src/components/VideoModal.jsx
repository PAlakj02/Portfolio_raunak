import { useEffect } from "react";
import { createPortal } from "react-dom";

// Plays an embedded video (Instagram post) on top of the page.
export default function VideoModal({ src, title, link, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div className="video-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="video-box" role="dialog" aria-modal="true" aria-label={title}>
        <button className="contact-close" onClick={onClose} aria-label="Close">×</button>
        <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        <a className="video-ext" href={link} target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a>
      </div>
    </div>,
    document.body
  );
}
