import { useEffect, useState } from "react";

// Shows the quick preview straight away, then swaps to the original-resolution file once it has
// fully downloaded and decoded, so there is never a blank or half-drawn image on screen.
const ready = new Set();
const pending = new Map();

export function preload(url) {
  if (!url || ready.has(url)) return Promise.resolve();
  if (!pending.has(url)) {
    const img = new Image();
    img.src = url;
    pending.set(
      url,
      img.decode().then(
        () => ready.add(url),
        () => pending.delete(url) // failed: keep showing the preview, allow a retry later
      )
    );
  }
  return pending.get(url);
}

// `hi` decides whether this image should be at original resolution right now. Turning it off
// (for cards far from the center) lets the browser free the memory of very large originals.
export default function HiResImg({ src, full, hi = true, ...rest }) {
  const [loaded, setLoaded] = useState(() => ready.has(full));
  useEffect(() => {
    if (!hi || !full || loaded) return;
    let live = true;
    preload(full).then(() => live && ready.has(full) && setLoaded(true));
    return () => { live = false; };
  }, [hi, full, loaded]);
  return <img src={hi && loaded ? full : src} {...rest} />;
}
