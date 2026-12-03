export const EMAIL = "r2garhyan@gmail.com";
export const CV_URL = "/Raunak_Garhyan_CV.pdf";
// TODO: Raunak's Instagram profile URL was not in the brief or on raunakgarhyan.com. Replace when known.
export const INSTAGRAM_URL = "https://www.instagram.com/";
export const KIIT_INSTAGRAM_POST = "https://www.instagram.com/p/DS3-RiaEYKm/";

// Nav items, in the order Raunak asked for. Contact opens a mailto in a new tab; CV opens in a new tab.
export const NAV = [
  { to: "/", label: "Design Projects" },
  { to: "/about", label: "About" },
  { to: "/hci", label: "HCI / Other Projects" },
  { href: `mailto:${EMAIL}`, label: "Contact" },
  { href: CV_URL, label: "CV" },
];
