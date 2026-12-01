const LOGOS = [
  { src: "/logos/scholastic.png", name: "Scholastic Art & Writing Awards" },
  { src: "/logos/iama.png", name: "International Art Museum of America" },
  { src: "/logos/youngarts.png", name: "YoungArts" },
  { src: "/logos/bowseat.png", name: "Bow Seat Ocean Awareness", href: "https://bowseat.org/gallery/our-moment/" },
  { src: "/logos/pausd.png", name: "Palo Alto Unified School District", href: "https://pausd.org" },
  { src: "/logos/cca.png", name: "California College of the Arts" },
];

// "Work Exhibited, Showcased and Awarded" logo strip (bottom of Design Projects).
export default function Logos() {
  return (
    <section className="band-green logos-band" aria-label="Work exhibited, showcased and awarded">
      <p className="logos-caption">Work Exhibited, Showcased and Awarded</p>
      <div className="marquee">
        <div className="marquee-track">
          {[...LOGOS, ...LOGOS].map((l, i) => {
            const dup = i >= LOGOS.length;
            const img = <img src={l.src} alt={dup ? "" : l.name} />;
            return l.href ? (
              <a className="logo-tile" key={i} href={l.href} target="_blank" rel="noopener noreferrer"
                 aria-hidden={dup} tabIndex={dup ? -1 : undefined} title={l.name}>
                {img}
              </a>
            ) : (
              <div className="logo-tile" key={i} aria-hidden={dup} title={l.name}>{img}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
