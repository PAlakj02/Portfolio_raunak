export const EMAIL = "r2garhyan@gmail.com";
export const CV_URL = "/Raunak_Garhyan_CV.pdf";
// TODO: Raunak's Instagram profile URL was not in the brief or on raunakgarhyan.com. Replace when known.
export const INSTAGRAM_URL = "https://www.instagram.com/";
export const KIIT_INSTAGRAM_POST = "https://www.instagram.com/p/DS3-RiaEYKm/";

// Pages inside the site, in page-carousel order (matches the navbar).
export const PAGES = [
  { path: "/", label: "Design Projects", blurb: "Every piece of design work, in one reel" },
  { path: "/hci", label: "HCI / Other Projects", blurb: "Design and technology for every learner" },
  { path: "/about", label: "About", blurb: "Who I am and what I'm working on" },
];

// Nav items, in the order from the brief. Contact opens a mailto in a new tab; CV opens in a new tab.
export const NAV = [
  { to: "/", label: "Design Projects" },
  { to: "/hci", label: "HCI / Other Projects" },
  { to: "/about", label: "About" },
  { href: `mailto:${EMAIL}`, label: "Contact" },
  { href: CV_URL, label: "CV" },
];
