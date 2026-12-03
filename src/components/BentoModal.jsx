import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import HiResImg from "./HiResImg.jsx";

// Full screen grid of every image in a multi-page project, with a Go Back button.
// Images keep their original shape and full resolution: nothing is cropped.
export default function BentoModal({ work, bg, onClose }) {
  const backRef = useRef(null);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    backRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Rendered into <body> so no animated parent can trap it under the navbar.
  return createPortal(
    <div className="bento-modal" role="dialog" aria-modal="true" aria-label={work.title} style={{ "--modal-bg": bg }}>
      <div className="bento-head">
        <button ref={backRef} className="go-back" onClick={onClose}>
          <span aria-hidden="true">←</span> Go Back
        </button>
        <div className="bento-title">
          {work.kind && <span className="eyebrow light">{work.kind}</span>}
          <h2>{work.title}</h2>
        </div>
      </div>
      {work.blurb && <p className="bento-blurb">{work.blurb}</p>}
      <div className="bento-grid">
        {work.set.map((it, i) => (
          <figure key={i} className={`bento-item ${i === 0 ? "lead-item" : ""}`} style={{ animationDelay: `${i * 70}ms` }}>
            {it.video ? (
              <video src={it.video} poster={it.poster} autoPlay muted loop playsInline controls />
            ) : (
              <a href={it.full} target="_blank" rel="noopener noreferrer" aria-label="Open full size image">
                <HiResImg src={it.src} full={it.full} alt={`${work.title} ${i + 1}`} />
              </a>
            )}
          </figure>
        ))}
      </div>
    </div>,
    document.body
  );
}
